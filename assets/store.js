// Signing in, saving and loading. The database decides what each account can reach.
{
  const { supabaseUrl, supabaseKey } = window.MB;
  // Arriving from a reset email. Noted before Supabase reads and clears the address, and kept through a refresh.
  const arrived = new URLSearchParams(location.hash.slice(1));
  if (arrived.get('type') === 'recovery' && arrived.get('access_token')) sessionStorage.setItem('mb-recover', '1');
  const deadLink = arrived.has('error_code') || arrived.has('error');
  if (deadLink) history.replaceState(null, '', location.pathname);
  const db = window.supabase.createClient(supabaseUrl, supabaseKey);
  const must = ({ data, error }) => { if (error) throw error; return data; };
  const uid = async () => {
    const id = must(await db.auth.getSession()).session?.user.id;
    if (!id) throw { code: 'signed-out' };
    return id;
  };
  // Logins without an @ are stored as an address that can never receive mail.
  const address = login => { const l = login.trim().toLowerCase(); return l.includes('@') ? l : `${l}@users.mindbridge.invalid`; };

  window.store = {
    db, deadLink,
    recovering: () => sessionStorage.getItem('mb-recover') === '1',
    async sendReset(email) { must(await db.auth.resetPasswordForEmail(email, { redirectTo: new URL('./', location.origin + location.pathname).href })); },
    async signIn(login, password) { must(await db.auth.signInWithPassword({ email: address(login), password })); },
    async signOut() { sessionStorage.removeItem('mb-recover'); await db.auth.signOut({ scope: 'local' }); },
    // null: nobody is signed in. Throws if we can't tell.
    async member() {
      const { session } = must(await db.auth.getSession()); if (!session) return null;
      return must(await db.from('members').select('*').eq('user_id', session.user.id).maybeSingle()) || { active: false };
    },
    async newPassword(password) { must(await db.auth.updateUser({ password })); must(await db.rpc('password_changed')); sessionStorage.removeItem('mb-recover'); },
    async moods() { return must(await db.from('moods').select('day,mood').eq('user_id', await uid()).order('day', { ascending: false }).limit(14)); },
    async setMood(day, mood) { must(await db.from('moods').upsert({ user_id: await uid(), day, mood })); },
    async bookings() { return must(await db.from('bookings').select('*').eq('user_id', await uid()).order('day')); },
    async book(b) { await uid(); must(await db.from('bookings').insert(b)); },
    async cancel(id) { must(await db.rpc('cancel_booking', { booking: id })); },
    async erase() { must(await db.rpc('erase_my_data')); },
    async members() { return must(await db.from('members').select('*').order('name')); },
    async accounts(body) {
      const { error } = await db.functions.invoke('accounts', { body }); if (!error) return;
      let text; try { text = (await error.context.json()).error; } catch { /* no readable answer */ }
      throw { text };
    },
  };
  window.explain = e => e?.code === '22023' ? T(e.message)
    : !navigator.onLine ? T('You seem to be offline. Nothing was saved. Try again when you’re connected.')
    : e?.code === 'signed-out' || e?.code === '42501' ? T('You’re signed out, or your account is off. Reload the page and sign in again.')
    : T('That didn’t save. Please try again, or go to the guidance room in person.');
}
