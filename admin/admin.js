{
  const $ = id => document.getElementById(id);
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const roles = { student: T('Student'), counselor: T('Counselor'), admin: T('Admin') };
  // Ten characters, leaving out ones that look alike.
  const newPass = () => { const abc = 'abcdefghjkmnpqrstuvwxyz23456789'; let s = ''; while (s.length < 10) { const [n] = crypto.getRandomValues(new Uint8Array(1)); if (n < 248) s += abc[n % 31]; } return s; };
  const oops = e => e.text ? T(e.text) : T('That didn’t work. Check your connection and try again.');
  let people = [];

  const handOver = (name, login, pass) => {
    const site = new URL('../', location.href).href, box = $('made'), copy = el('button', 'plain-btn', T('Copy')); copy.type = 'button';
    const rows = [[T('Website'), site], [T('Login'), login], [T('Password'), pass]];
    copy.onclick = async () => { try { await navigator.clipboard.writeText(rows.map(r => r.join(': ')).join('\n')); copy.textContent = T('Copied'); } catch { copy.textContent = T('Couldn’t copy. Select the text instead'); } };
    box.replaceChildren(el('h2', '', T('Give this to {0}', name)), ...rows.map(([k, v]) => { const p = el('p', '', k + ': '); p.append(el('code', '', v)); return p; }), el('p', 'small', T('This password won’t be shown again. If it gets lost, reset it below.')), copy);
    box.hidden = false; box.scrollIntoView({ block: 'center' });
  };
  const act = (b, sure, run, msg) => async () => {
    if (sure && b.dataset.sure !== '1') { b.dataset.sure = '1'; b.dataset.was = b.textContent; b.textContent = sure; return; }
    const was = b.dataset.was || b.textContent; b.disabled = true; b.textContent = T('Working…'); msg.textContent = '';
    try { await run(); await load(); } catch (e) { msg.textContent = oops(e); b.disabled = false; b.dataset.sure = ''; b.textContent = was; }
  };
  const draw = () => {
    const q = $('find').value.trim().toLowerCase(), rows = people.filter(p => !q || (p.name + ' ' + p.login).toLowerCase().includes(q));
    $('list').replaceChildren(...rows.map(p => {
      const r = el('article', p.active ? 'person' : 'person off'), who = el('p'), what = el('p', '', p.login), acts = el('div', 'acts'), msg = el('p', 'msg'); msg.setAttribute('role', 'alert');
      who.append(el('b', '', p.name), document.createTextNode(` ${p.owner ? T('Owner') : roles[p.role]}${p.active ? p.must_change ? T(', hasn’t signed in yet') : '' : T(', turned off')}`));
      if (!p.owner && (p.role !== 'admin' || window.me.owner)) {
        const add = (text, sure, run) => { const b = el('button', 'link', text); b.type = 'button'; b.setAttribute('aria-label', `${text}: ${p.name}`); b.onclick = () => { b.removeAttribute('aria-label'); return act(b, sure, run, msg)(); }; acts.append(b); };
        add(T('Reset password'), T('Tap again to reset'), async () => { const pass = newPass(); await store.accounts({ action: 'reset', user_id: p.user_id, password: pass }); handOver(p.name, p.login, pass); });
        add(p.active ? T('Turn off') : T('Turn on'), '', () => store.accounts({ action: 'active', user_id: p.user_id, active: !p.active }));
        add(T('Remove'), T('Tap again to delete them and all their data'), () => store.accounts({ action: 'remove', user_id: p.user_id }));
      }
      r.append(who, what, acts, msg); return r;
    }));
    if (!rows.length) $('list').append(el('p', '', T('Nobody matches that.')));
  };
  const load = async () => { try { people = await store.members(); $('d-msg').textContent = ''; $('demo').hidden = !people.some(p => p.demo); draw(); } catch { $('d-msg').textContent = T('The list couldn’t load. Reload the page to try again.'); } };
  $('demo-off').onclick = async () => {
    const b = $('demo-off'); if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = T('Tap again to remove it for good'); return; }
    b.disabled = true; b.textContent = T('Working…'); $('demo-msg').textContent = '';
    try { await store.accounts({ action: 'remove_demo' }); $('made').hidden = true; } catch (e) { $('demo-msg').textContent = oops(e); }
    await load(); b.disabled = false; b.dataset.sure = ''; b.textContent = T('Remove all demo data');
  };
  $('find').oninput = draw;
  $('add').onsubmit = async e => {
    e.preventDefault(); const name = $('a-name').value.trim(), login = $('a-login').value.trim().toLowerCase(), password = $('a-pass').value.trim(), b = $('add').querySelector('button');
    $('a-msg').textContent = ''; if (!name || !login) { $('a-msg').textContent = T('Add a name and a login.'); return; }
    b.disabled = true; b.textContent = T('Working…');
    try { await store.accounts({ action: 'create', name, login, password, role: $('a-role').value }); handOver(name, login, password); const role = $('a-role').value; $('add').reset(); $('a-role').value = role; $('a-pass').value = newPass(); await load(); }
    catch (err) { $('a-msg').textContent = oops(err); }
    b.disabled = false; b.textContent = T('Add person');
  };
  $('a-pass').value = newPass();
  addEventListener('mb-in', () => { if (window.me.owner) $('a-role').append(new Option(T('Admin'), 'admin')); load(); });
}
