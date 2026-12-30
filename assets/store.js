// Saving and loading. A student gets an anonymous account the first time they save something.
{
  const { supabaseUrl, supabaseKey } = window.MB;
  const db = window.supabase.createClient(supabaseUrl, supabaseKey);
  const must = ({ data, error }) => { if (error) throw error; return data; };
  const session = async () => must(await db.auth.getSession()).session;
  let joining;
  const join = async () => {
    if (await session()) return;
    joining = joining || db.auth.signInAnonymously().then(must).finally(() => { joining = null; });
    await joining;
  };
  const uid = async () => (await session())?.user.id;

  window.store = {
    db,
    async moods() {
      const id = await uid(); if (!id) return [];
      return must(await db.from('moods').select('day,mood').eq('user_id', id).order('day', { ascending: false }).limit(14));
    },
    async setMood(day, mood) { await join(); must(await db.from('moods').upsert({ user_id: await uid(), day, mood })); },
    async bookings() {
      const id = await uid(); if (!id) return [];
      return must(await db.from('bookings').select('*').eq('user_id', id).order('day'));
    },
    async book(b) { await join(); must(await db.from('bookings').insert(b)); },
    async cancel(id) { must(await db.rpc('cancel_booking', { booking: id })); },
    async erase() { if (!(await session())) return; must(await db.rpc('erase_my_data')); await db.auth.signOut(); },
  };
  window.explain = e => e?.code === '22023' ? e.message
    : !navigator.onLine ? 'You seem to be offline. Nothing was saved. Try again when you’re connected.'
    : 'That didn’t save. Please try again, or go to the guidance room in person.';
}
