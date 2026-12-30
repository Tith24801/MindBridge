{
  const $ = id => document.getElementById(id);
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const cfg = window.MB;
  // Separate storage key, so signing in here never replaces a student's anonymous account on the same browser.
  const db = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey, { auth: { storageKey: 'mindbridge-staff' } });
  const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: cfg.timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const nice = d => new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'long' }).format(new Date(d + 'T00:00:00Z'));
  const parts = { morning: 'Morning', lunch: 'Lunch break', after: 'After school' };
  const words = { requested: 'Waiting', confirmed: 'Confirmed', declined: 'Declined', cancelled: 'Cancelled by student' };
  const groups = [['Waiting for an answer', b => b.status === 'requested'], ['Confirmed', b => b.status === 'confirmed'], ['Declined or cancelled', b => b.status === 'declined' || b.status === 'cancelled']];

  const page = async () => {
    const { data: { session } } = await db.auth.getSession();
    $('login').hidden = !!session; $('desk').hidden = $('out').hidden = !session;
    if (!session) return;
    $('d-msg').textContent = ''; 
    const me = await db.from('staff').select('display_name').eq('user_id', session.user.id).maybeSingle();
    if (me.error) { $('d-msg').textContent = 'Couldn’t load. Check your connection and press Refresh.'; return; }
    if (!me.data) { $('list').replaceChildren(); $('d-msg').textContent = 'This account isn’t on the guidance team list yet. Ask whoever runs MindBridge to add it.'; return; }
    const { data, error } = await db.from('bookings').select('*').gte('day', today()).order('day').order('created_at');
    if (error) { $('d-msg').textContent = 'Requests couldn’t load. Press Refresh to try again.'; return; }
    $('list').replaceChildren(...groups.flatMap(([title, f]) => {
      const rows = data.filter(f); if (!rows.length && title !== groups[0][0]) return [];
      return [el('h2', '', `${title} (${rows.length})`), ...(rows.length ? rows.map(card) : [el('p', 'small', 'No one is waiting.')])];
    }));
  };
  const card = b => {
    const r = el('article', 'req'), a = el('div'), m = el('div'), c = el('div');
    a.append(el('h3', '', nice(b.day)), el('p', '', `${parts[b.part]}, ${b.mode === 'online' ? 'online' : 'in person'}`));
    m.append(el('h3', '', b.student_name), el('p', '', `Class ${b.grade.replace('-', ' to ')}. Asked for ${b.counselor}.`)); if (b.topic) m.append(el('blockquote', '', b.topic));
    if (b.status === 'cancelled') { c.append(el('strong', '', words.cancelled)); r.append(a, m, c); return r; }
    const l = el('label', '', 'Note the student will see'), t = el('textarea'); t.id = l.htmlFor = 'n' + b.id; t.rows = 2; t.maxLength = 300; t.value = b.staff_note; t.placeholder = b.mode === 'online' ? 'Time and how to join' : 'Time and room';
    const acts = el('div', 'acts'), msg = el('p', 'msg');
    for (const [status, text, cls] of [['confirmed', b.status === 'confirmed' ? 'Save note' : 'Confirm', 'main-btn'], ['declined', 'Decline', 'plain-btn']]) {
      if (b.status === 'declined' && status === 'declined') continue;
      const x = el('button', cls, text); x.type = 'button';
      x.onclick = async () => {
        for (const y of acts.children) y.disabled = true;
        // Only answers it if the student hasn't changed it in the meantime.
        const { data, error } = await db.from('bookings').update({ status, staff_note: t.value.trim() }).eq('id', b.id).eq('status', b.status).select('id');
        if (error) { msg.textContent = 'That didn’t save. Try again.'; for (const y of acts.children) y.disabled = false; return; }
        await page(); if (!data.length) $('d-msg').textContent = 'That request changed while you had it open. The list is now up to date.';
      }; acts.append(x);
    }
    c.append(l, t, acts, msg); r.append(a, m, c); return r;
  };
  $('login').onsubmit = async e => {
    e.preventDefault(); $('l-msg').textContent = '';
    const { error } = await db.auth.signInWithPassword({ email: $('email').value.trim(), password: $('pass').value });
    if (error) { $('l-msg').textContent = error.status === 400 ? 'That email and password don’t match.' : 'Couldn’t sign in. Check your connection and try again.'; return; }
    $('pass').value = ''; page();
  };
  $('again').onclick = page;
  $('out').onclick = async () => { await db.auth.signOut({ scope: 'local' }); $('list').replaceChildren(); page(); };
  page();
}
