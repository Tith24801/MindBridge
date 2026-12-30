{
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const cfg = window.MB, still = matchMedia('(prefers-reduced-motion: reduce)');

  // Days are always Indian days, as YYYY-MM-DD. Arithmetic is done in UTC so no clock change can shift them.
  const isoToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: cfg.timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const asDate = iso => new Date(iso + 'T00:00:00Z');
  const plus = (iso, n) => { const d = asDate(iso); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const fmt = (iso, o) => new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', ...o }).format(asDate(iso));
  const longDay = iso => fmt(iso, { weekday: 'long', day: 'numeric', month: 'long' });

  const openHelp = () => { const h = $('help'); if (h.showModal) h.showModal(); else h.setAttribute('open', ''); };

  // Pages
  const views = ['checkin', 'talk', 'book', 'calm'];
  const show = focus => {
    const id = views.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'checkin';
    if (location.hash === '#main') return;
    for (const v of views) $(v).hidden = v !== id;
    for (const a of $('nav').children) a.hash === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    if (id !== 'calm') stopTide();
    if (id === 'book') { drawDays(); loadMine(); }
    if (id === 'checkin') loadMoods();
    if (focus) { scrollTo(0, 0); $('main').focus({ preventScroll: true }); }
  };

  // Check in
  const moods = {
    great: ['Great', 'Clear skies. Notice what made today good, so you can find it again.', '', ''],
    good: ['Good', 'Bright, with a cloud or two. That’s a good day.', '', ''],
    okay: ['Okay', 'Grey is a kind of weather too. An ordinary day is allowed.', '', ''],
    stressed: ['Stressed', 'Stormy in there. Two slow minutes can take the edge off.', 'calm', 'Breathe with the tide'],
    down: ['Down', 'Heavy rain. You don’t have to walk through it by yourself.', 'talk', 'Find some help'],
  };
  let mine = {}, moodSeq = 0;
  $('scene').innerHTML = window.bridgeScene;
  for (const [key, [label]] of Object.entries(moods)) {
    const b = el('button'); b.type = 'button'; b.dataset.mood = key; b.setAttribute('aria-pressed', 'false');
    b.innerHTML = window.glyph(key); b.append(el('span', '', label)); $('moods').append(b);
    b.onclick = async () => {
      const day = isoToday(), before = mine[day], seq = ++moodSeq;
      mine[day] = key; drawMood();
      try { await store.setMood(day, key); }
      catch (e) { if (seq !== moodSeq) return; if (before) mine[day] = before; else delete mine[day]; drawMood(); $('mood-text').textContent = explain(e); $('mood-link').hidden = true; }
    };
  }
  const drawMood = () => {
    const today = isoToday(), m = mine[today];
    $('today').textContent = longDay(today);
    $('sky').dataset.mood = m || '';
    for (const b of $('moods').children) b.setAttribute('aria-pressed', String(b.dataset.mood === m));
    const [, text, to, link] = moods[m] || [, 'Pick one. Only you can see it, and you can change it any time today.'];
    $('mood-text').textContent = text;
    $('mood-link').hidden = !link; if (link) { $('mood-link').href = '#' + to; $('mood-link').textContent = link; }
    $('days').replaceChildren(...Array.from({ length: 14 }, (_, i) => {
      const day = plus(today, i - 13), li = el('li'), k = mine[day];
      li.innerHTML = k ? window.glyph(k) : '<i></i>';
      li.append(el('span', '', String(+day.slice(8))));
      li.setAttribute('aria-label', `${longDay(day)}: ${k ? moods[k][0] : 'no check-in'}`);
      return li;
    }));
  };
  const loadMoods = async () => {
    drawMood(); const seq = moodSeq;
    try { const rows = await store.moods(); if (seq === moodSeq) { mine = Object.fromEntries(rows.map(r => [r.day, r.mood])); drawMood(); } }
    catch { /* past check-ins are a nicety; the page still works */ }
  };
  for (const c of cfg.counselors) {
    const li = el('li'), a = el('a'); a.href = '#book';
    a.append(el('b', '', c.name), el('span', '', c.focus), el('em', '', 'Ask for a time'));
    a.onclick = () => { const r = [...document.getElementsByName('who')].find(r => r.value === c.name); if (r) r.checked = true; };
    li.append(a); $('team').append(li);
  }

  // Talk
  const H = window.MBHelp;
  const answer = (said, r) => {
    const you = el('p', 'you', said), box = el('div', r.crisis ? 'reply urgent' : 'reply');
    if (r.crisis) {
      box.append(el('p', '', 'I’m really glad you said that. Please talk to a person about it now. You matter, and you don’t have to explain it perfectly.'));
      const ul = document.querySelector('#help .lines').cloneNode(true); box.append(ul);
      box.append(el('p', '', `At school, go to ${cfg.room}, or tell any adult you trust.`));
    } else {
      for (const t of r.text) box.append(el('p', '', t));
      const a = el('a', 'go', r.link[1]); a.href = '#' + r.link[0]; box.append(a);
    }
    $('log').append(you, box);
    you.scrollIntoView({ block: 'start', behavior: still.matches ? 'auto' : 'smooth' });
  };
  const clearLog = () => { const d = el('div', 'reply'); d.append(el('p', '', 'Hi. Start wherever you like.')); $('log').replaceChildren(d); };
  for (const t of H.topics) { const b = el('button', '', t.label); b.type = 'button'; b.onclick = () => answer(t.label, t); $('topics').append(b); }
  $('say').onsubmit = e => { e.preventDefault(); const v = $('say-text').value.trim(); if (!v) return; $('say-text').value = ''; answer(v, H.reply(v)); };
  $('wipe-log').onclick = clearLog; clearLog();

  // Book
  cfg.counselors.forEach((c, i) => {
    const l = el('label'), r = el('input'), s = el('span'); r.type = 'radio'; r.name = 'who'; r.value = c.name; r.checked = i === 0;
    s.append(el('b', '', c.name), document.createTextNode(c.focus)); l.append(r, s); $('who').append(l);
  });
  const drawDays = () => {
    const today = isoToday(); if ($('when').dataset.from === today) return;
    $('when').dataset.from = today; const out = [];
    for (let n = 1; out.length < 12; n++) {
      const day = plus(today, n); if (asDate(day).getUTCDay() === 0) continue;
      const l = el('label'), r = el('input'), s = el('span'); r.type = 'radio'; r.name = 'day'; r.value = day; r.setAttribute('aria-label', longDay(day));
      s.append(el('small', '', fmt(day, { weekday: 'short' })), el('b', '', String(+day.slice(8))), el('small', '', fmt(day, { month: 'short' }))); l.append(r, s); out.push(l);
    }
    $('when').replaceChildren(...out);
  };
  const pick = n => document.querySelector(`input[name="${n}"]:checked`)?.value;
  const say = (t, good) => { $('b-msg').textContent = t; $('b-msg').classList.toggle('good', !!good); };
  $('booking').onsubmit = async e => {
    e.preventDefault(); const name = $('b-name').value.trim();
    if (!pick('day')) { say('Pick a day first.'); document.querySelector('input[name="day"]').focus(); return; }
    if (!name) { say('Add your name or a nickname.'); $('b-name').focus(); return; }
    const btn = $('b-send'), topic = $('b-topic').value.trim(); btn.disabled = true; say('');
    try {
      await store.book({ student_name: name, grade: $('b-grade').value, counselor: pick('who'), day: pick('day'), part: pick('part'), mode: pick('mode'), topic });
      $('b-topic').value = ''; document.querySelector('input[name="day"]:checked').checked = false;
      say('Sent. Your request is in the list on this page.', true);
      if (H.reply(topic).crisis) openHelp();
      await loadMine();
    } catch (err) { say(explain(err)); }
    btn.disabled = false;
  };
  const words = { requested: 'Waiting for an answer', confirmed: 'Confirmed', declined: 'Can’t do this time', cancelled: 'Cancelled' };
  const parts = { morning: 'Morning', lunch: 'Lunch break', after: 'After school' };
  const loadMine = async () => {
    let rows; try { rows = await store.bookings(); } catch { $('mine').replaceChildren(el('p', '', 'Your requests couldn’t load. Check your connection and open this page again.')); return; }
    rows = rows.filter(b => b.day >= isoToday() && b.status !== 'cancelled');
    if (!rows.length) { $('mine').replaceChildren(el('p', '', 'Nothing yet. A request you send will show up here.')); return; }
    $('mine').replaceChildren(...rows.map(b => {
      const d = el('article', b.status); d.append(el('strong', '', words[b.status]), el('h3', '', longDay(b.day)), el('p', '', `${parts[b.part]}, ${b.mode === 'online' ? 'online' : 'in person'}, with ${b.counselor}`));
      if (b.staff_note) d.append(el('p', 'note', b.staff_note));
      if (b.status !== 'declined') {
        const c = el('button', 'link', 'Cancel this'); c.type = 'button';
        c.onclick = async () => {
          if (c.dataset.sure !== '1') { c.dataset.sure = '1'; c.textContent = 'Tap again to cancel it'; return; }
          c.disabled = true; try { await store.cancel(b.id); await loadMine(); } catch (e) { c.disabled = false; c.textContent = 'Didn’t work. Try again'; }
        }; d.append(c);
      }
      return d;
    }));
  };

  // Tide: four seconds in, four seconds out, for two minutes
  let tideTimer = null;
  const stopTide = done => {
    clearInterval(tideTimer); tideTimer = null; $('tide').className = 'tide';
    $('breath').textContent = done ? 'That’s two minutes. Notice how your shoulders feel.' : 'In as the water rises, out as it falls.';
    $('tide-btn').textContent = done ? 'Go again' : 'Start two minutes';
  };
  $('tide-btn').onclick = () => {
    if (tideTimer) return stopTide();
    const t0 = Date.now(); let last = -1; $('tide-btn').textContent = 'Stop';
    const tick = () => {
      const s = Math.floor((Date.now() - t0) / 1000); if (s >= 120) return stopTide(true);
      const phase = Math.floor(s / 4); $('breath').textContent = `${phase % 2 ? 'Breathe out' : 'Breathe in'}, ${s % 4 + 1}`;
      if (phase !== last) { last = phase; $('tide').className = 'tide on ' + (phase % 2 ? 'out' : 'in'); }
    };
    tideTimer = setInterval(tick, 200); tick();
  };

  // Senses
  [[5, 'you can see'], [4, 'you can touch'], [3, 'you can hear'], [2, 'you can smell'], [1, 'you can taste']].forEach(([n, what]) => {
    const row = el('div', 'sense'); row.append(el('b', '', n), el('span', '', what)); const dots = el('div');
    for (let i = 1; i <= n; i++) { const c = el('input'); c.type = 'checkbox'; c.setAttribute('aria-label', `Thing ${i} ${what}`); dots.append(c); }
    row.append(dots); $('senses').append(row);
  });

  // Study timer runs off the clock, so a sleeping phone doesn't slow it
  let work = true, left = 1500, ends = 0, tt = null;
  const drawT = () => { $('t-clock').textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`; $('t-go').textContent = tt ? 'Pause' : 'Start'; };
  const tickT = () => {
    left = Math.max(0, Math.ceil((ends - Date.now()) / 1000));
    if (!left) { clearInterval(tt); tt = null; work = !work; left = work ? 1500 : 300; $('t-label').textContent = work ? 'Break over. Ready for another 25 minutes?' : 'Well done. Stand up and stretch for 5 minutes.'; }
    drawT();
  };
  $('t-go').onclick = () => { if (tt) { tickT(); clearInterval(tt); tt = null; } else { ends = Date.now() + left * 1000; tt = setInterval(tickT, 250); } drawT(); };
  $('t-reset').onclick = () => { clearInterval(tt); tt = null; work = true; left = 1500; $('t-label').textContent = '25 minutes of work, then a 5 minute break.'; drawT(); };

  // Help and erase. iPhones before iOS 15.4 have no showModal, so the box is opened by hand there.
  $('room').textContent = cfg.room;
  $('sos').onclick = openHelp;
  document.querySelector('#help form').onsubmit = e => { if (!$('help').close) { e.preventDefault(); $('help').removeAttribute('open'); } };
  $('help').onclick = e => { if (e.target === $('help') && $('help').close) $('help').close(); };
  $('erase').onclick = async () => {
    const b = $('erase');
    if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Tap again to erase everything'; return; }
    b.disabled = true;
    try { await store.erase(); moodSeq++; mine = {}; drawMood(); clearLog(); $('booking').reset(); say(''); await loadMine(); $('erase-msg').textContent = 'Erased.'; }
    catch { $('erase-msg').textContent = 'That didn’t work. Please try again.'; }
    b.disabled = false; b.dataset.sure = ''; b.textContent = 'Erase my check-ins and requests';
  };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) show(); });
  addEventListener('hashchange', () => show(true));
  show();
}
