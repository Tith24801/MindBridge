// Drives the site in Chromium against a stand-in for Supabase. Needs playwright: node tests/site.test.mjs [screenshot folder]
import { createRequire } from 'node:module'; import http from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, extname, normalize } from 'node:path'; import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = fileURLToPath(new URL('..', import.meta.url)), shots = process.argv[2], only = process.argv[3]; // only: en or gu, to run half
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const srv = http.createServer(async (q, r) => { let p = normalize(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  try { const b = await readFile(join(root, p)); r.writeHead(200, { 'content-type': types[extname(p)] || 'text/plain' }); r.end(b); } catch { r.writeHead(404); r.end(); } }).listen(0);
const base = `http://localhost:${srv.address().port}/`;
let fails = 0; const ok = (n, p, extra = '') => { console.log(p ? 'ok  ' : 'FAIL', n, p ? '' : extra); if (!p) fails++; };
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
const fresh = () => ({ mailed: [], moods: [], bookings: [], down: false, pass: { 'asha@users.mindbridge.invalid': 'right-one', 'c@school.test': 'right-one', 'boss@school.test': 'right-one', 'gone@school.test': 'right-one' }, members: [['stu', 'Asha', 'asha', 'student', true, true], ['cou', 'Ms. C', 'c@school.test', 'counselor', true, false], ['adm', 'Boss', 'boss@school.test', 'admin', true, false], ['off', 'Gone', 'gone@school.test', 'student', false, false]].map(([user_id, name, login, role, active, must_change]) => ({ user_id, name, login, role, active, must_change, owner: user_id === 'adm', demo: false })).concat({ user_id: 'dem', name: 'Zed (Demo)', login: 'demo.zed', role: 'student', active: true, must_change: false, owner: false, demo: true }) });
const mail = l => l.includes('@') ? l : l + '@users.mindbridge.invalid';
const token = id => `${b64({ alg: 'HS256' })}.${b64({ sub: id, exp: 4e9, role: 'authenticated' })}.x`;
const backend = DB => async route => {
  const q = route.request(), u = new URL(q.url()), json = (b, s = 200) => route.fulfill({ status: s, contentType: 'application/json', headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }, body: b === null ? '' : JSON.stringify(b) });
  if (q.method() === 'OPTIONS') return json({});
  if (DB.down) return json({ message: 'down' }, 503);
  const p = u.pathname, body = q.postData() ? JSON.parse(q.postData()) : null;
  const meId = (() => { try { return JSON.parse(Buffer.from(q.headers().authorization.split('.')[1], 'base64url')).sub; } catch { return ''; } })();
  if (p.endsWith('/token')) { const m = DB.members.find(m => mail(m.login) === body.email); if (!m || DB.pass[body.email] !== body.password) return json({ code: 400, error_code: 'invalid_credentials', msg: 'Invalid' }, 400); return json({ access_token: token(m.user_id), refresh_token: 'r', token_type: 'bearer', expires_in: 1e6, expires_at: 4e9, user: { id: m.user_id, aud: 'authenticated' } }); }
  if (p.endsWith('/recover')) { DB.mailed.push([body.email, u.searchParams.get('redirect_to')]); return json({}); }
  if (p.endsWith('/user') && q.method() === 'GET') return json({ id: meId, aud: 'authenticated' });
  if (p.endsWith('/user')) { DB.pass[mail(DB.members.find(m => m.user_id === meId).login)] = body.password; return json({ id: meId, aud: 'authenticated' }); }
  if (p.endsWith('/rpc/password_changed')) { DB.members.find(m => m.user_id === meId).must_change = false; return json(null, 204); }
  if (p.endsWith('/functions/v1/accounts')) {
    if (DB.members.find(m => m.user_id === meId)?.role !== 'admin') return json({ error: 'no' }, 403);
    const m = DB.members.find(m => m.user_id === body.user_id);
    if (body.action === 'create') { if (DB.members.some(m => m.login === body.login)) return json({ error: 'That login is already in use.' }, 400); DB.members.push({ user_id: 'n' + DB.members.length, name: body.name, login: body.login, role: body.role, active: true, must_change: false, owner: false }); DB.pass[mail(body.login)] = body.password; }
    if (body.action === 'remove_demo') DB.members = DB.members.filter(m => !m.demo);
    if (body.action === 'reset') { m.must_change = true; DB.pass[mail(m.login)] = body.password; }
    if (body.action === 'active') m.active = body.active;
    if (body.action === 'remove') DB.members = DB.members.filter(x => x !== m);
    return json({ ok: true });
  }
  if (p.endsWith('/logout')) return json({}, 204);
  if (p.endsWith('/members')) { const one = u.searchParams.get('user_id'); return json(one ? DB.members.filter(m => 'eq.' + m.user_id === one) : DB.members); }
  if (p.endsWith('/rpc/cancel_booking')) { DB.bookings.find(b => b.id === body.booking).status = 'cancelled'; return json(null, 204); }
  if (p.endsWith('/rpc/erase_my_data')) { DB.moods = []; DB.bookings = []; return json(null, 204); }
  const t = p.split('/').pop();
  if (q.method() === 'POST') { if (t === 'moods') { DB.moods = DB.moods.filter(m => m.day !== body.day); DB.moods.push(body); } else DB.bookings.push({ id: 'b' + DB.bookings.length, status: 'requested', staff_note: '', created_at: '', ...body }); return json(null, 201); }
  if (q.method() === 'PATCH') { const b = DB.bookings.find(b => 'eq.' + b.id === u.searchParams.get('id') && 'eq.' + b.status === u.searchParams.get('status')); if (b) Object.assign(b, body); return json(b ? [{ id: b.id }] : []); }
  return json(DB[t]);
};
const refs = (await Promise.all(['index.html', 'staff/index.html', 'admin/index.html'].map(f => readFile(join(root, f), 'utf8')))).join('').match(/(?:src|href)="[^":]+\.(?:js|css)[^"]*"/g);
ok('every script and style carries the same version', refs.length > 15 && refs.every(r => /\?v=\d+"$/.test(r)) && new Set(refs.map(r => r.split('?v=')[1])).size === 1);
const br = await chromium.launch(); const errors = [];
await Promise.all([['desktop', 1366, 860], ['phone', 390, 844], ['small', 340, 640], ['tablet', 821, 1100], ['foldable', 280, 653], ['large', 430, 932], ['landscape', 844, 390], ['wide', 1920, 1000]].filter(() => only !== 'gu').map(async ([name, w, h]) => {
  const DB = fresh();
  const cx = await br.newContext({ viewport: { width: w, height: h } }); await cx.route('**/*.supabase.co/**', backend(DB));
  const pg = await cx.newPage(); pg.on('pageerror', e => errors.push(e.message)); pg.on('console', m => m.type() === 'error' && !/503|400/.test(m.text()) && errors.push(m.text())); pg.on('request', r => { if (!r.url().startsWith(base) && !r.url().includes('supabase.co') && !r.url().startsWith('data:')) errors.push('outside request ' + r.url()); });
  const shot = async n => shots && pg.screenshot({ path: `${shots}/${name}-${n}.png` });
  const fits = async n => ok(`${name}: ${n} has no sideways scroll`, await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  const enter = async (p, login, pass) => { await p.fill('#in-login', login); await p.fill('#in-pass', pass); await p.click('#sign-in .main-btn'); };
  await pg.goto(base); await pg.waitForSelector('#in-login'); await fits('sign in'); await shot('login');
  ok(`${name}: nothing shows before signing in`, !(await pg.locator('main, nav, footer, .account').evaluateAll(a => a.some(e => e.offsetParent || e.getClientRects().length))));
  await pg.click('#sos'); ok(`${name}: help works signed out`, await pg.locator('#help a[href="tel:14416"]').isVisible()); await pg.click('#help .close');
  await enter(pg, 'asha', 'wrong'); await pg.waitForFunction(() => /don’t match/.test(document.getElementById('in-msg').textContent)); ok(`${name}: wrong password refused`, true);
  await pg.click('#forgot'); await fits('forgot'); await pg.fill('#fp-email', 'asha'); await pg.click('#reset .main-btn'); ok(`${name}: login ID is told to ask the admin`, /no email to send to/.test(await pg.innerText('#fp-msg')) && !DB.mailed.length);
  await pg.fill('#fp-email', 'C@school.test'); await pg.click('#reset .main-btn'); await pg.waitForSelector('#fp-msg.good'); await shot('forgot'); ok(`${name}: reset email asked for, back to this site`, DB.mailed[0][0] === 'c@school.test' && DB.mailed[0][1] === base); await pg.click('#fp-back');
  { const c3 = await br.newContext({ viewport: { width: w, height: h } }); await c3.route('**/*.supabase.co/**', backend(DB)); const rp = await c3.newPage(); rp.on('pageerror', e => errors.push(e.message));
    await rp.goto(base + '#error=access_denied&error_code=otp_expired'); await rp.waitForFunction(() => /expired/.test(document.getElementById('in-msg').textContent)); ok(`${name}: old link explains itself`, true);
    await rp.goto('about:blank'); await rp.goto(`${base}#access_token=${token('cou')}&refresh_token=r&expires_in=3600&expires_at=4000000000&token_type=bearer&type=recovery`); await rp.waitForSelector('#np-1', { state: 'visible' }); ok(`${name}: link opens new password`, !rp.url().includes('access_token'));
    await rp.reload(); await rp.waitForSelector('#np-1', { state: 'visible' }); await rp.goto(base + 'staff/'); await rp.waitForURL(base); await rp.waitForSelector('#np-1', { state: 'visible' }); ok(`${name}: it can’t be skipped`, true);
    await rp.fill('#np-1', 'brand-new-1'); await rp.fill('#np-2', 'brand-new-1'); await rp.click('#new-pass .main-btn'); await rp.waitForSelector('#moods button', { state: 'visible' }); ok(`${name}: new password saved`, DB.pass['c@school.test'] === 'brand-new-1'); DB.pass['c@school.test'] = 'right-one'; await c3.close(); }
  await enter(pg, 'gone@school.test', 'right-one'); await pg.waitForFunction(() => /isn’t switched on/.test(document.getElementById('in-msg').textContent)); ok(`${name}: turned-off account refused`, true);
  await enter(pg, ' Asha ', 'right-one'); await pg.waitForSelector('#np-1'); await shot('newpass'); await fits('new password');
  await pg.reload(); await pg.waitForSelector('#np-1'); ok(`${name}: refresh can’t skip the new password`, true);
  await pg.fill('#np-1', 'my-own-pass'); await pg.fill('#np-2', 'other-pass'); await pg.click('#new-pass .main-btn'); ok(`${name}: passwords must match`, /don’t match/.test(await pg.innerText('#np-msg')));
  await pg.fill('#np-2', 'my-own-pass'); await pg.click('#new-pass .main-btn'); await pg.waitForSelector('#moods button'); ok(`${name}: student gets in, without staff links`, !(await pg.locator('.account [data-role]').evaluateAll(a => a.some(e => e.getClientRects().length))));
  for (const d of ['staff/', 'admin/']) { await pg.goto(base + d); await pg.waitForURL(base); ok(`${name}: student is turned away from ${d}`, true); } await pg.waitForSelector('#moods button');
  await pg.waitForTimeout(200); await fits('check in'); await shot('0');
  for (const m of ['great', 'okay', 'stressed']) { await pg.click(`[data-mood=${m}]:is(button)`); await pg.waitForTimeout(150); if (name !== 'small') await shot(m); }
  ok(`${name}: one mood is kept per day`, DB.moods.length === 1 && DB.moods[0].mood === 'stressed');
  await pg.reload(); await pg.waitForTimeout(200); ok(`${name}: mood survives a refresh`, await pg.getAttribute('button[data-mood=stressed]', 'aria-pressed') === 'true');
  if (shots) await pg.screenshot({ path: `${shots}/${name}-full.png`, fullPage: true });
  DB.down = true; await pg.click('button[data-mood=good]'); await pg.waitForFunction(() => /didn’t save/.test(document.getElementById('mood-text').textContent), null, { timeout: 15000 }).then(() => ok(`${name}: failed save says so`, true), () => ok(`${name}: failed save says so`, false)); DB.down = false;
  await pg.click('#nav a[href="#talk"]'); await fits('talk'); await pg.fill('#say-text', 'I am stressed about boards'); await pg.click('#say button'); await shot('talk');
  ok(`${name}: exam message gets exam advice`, /three that carry/.test(await pg.innerText('#log'))); await pg.fill('#say-text', '<img src=x onerror=alert(1)> i want to die'); await pg.click('#say button'); await pg.waitForTimeout(500);
  ok(`${name}: crisis message shows helplines`, await pg.locator('#log a[href="tel:14416"]').isVisible()); ok(`${name}: typed text is never markup`, await pg.locator('#log img').count() === 0); await shot('crisis'); await fits('crisis');
  await pg.click('#nav a[href="#book"]'); await fits('book'); await pg.click('#b-send'); ok(`${name}: booking needs a day`, /Pick a day/.test(await pg.innerText('#b-msg')));
  const days = await pg.locator('input[name=day]').evaluateAll(a => a.map(i => new Date(i.value + 'T00:00:00Z').getUTCDay())); ok(`${name}: 12 days, no Sundays`, days.length === 12 && !days.includes(0));
  await pg.locator('input[name=day]').nth(2).check(); await pg.click('#b-send'); ok(`${name}: name is filled in`, true); await pg.waitForSelector('#mine article'); await pg.click('#mine .link'); await pg.click('#mine .link'); await pg.waitForFunction(() => /Nothing yet/.test(document.getElementById('mine').textContent)); DB.bookings = []; await pg.locator('input[name=day]').nth(2).check(); await pg.fill('#b-name', ''); await pg.click('#b-send'); ok(`${name}: booking needs a name`, /name/.test(await pg.innerText('#b-msg')));
  await pg.fill('#b-name', 'Asha <b>'); await pg.fill('#b-topic', 'Boards are close'); await pg.click('#b-send'); await pg.waitForSelector('#mine article'); ok(`${name}: booking is saved and listed`, DB.bookings.length === 1); await shot('book');
  if (shots) await pg.screenshot({ path: `${shots}/${name}-bookfull.png`, fullPage: true });
  const c2 = await br.newContext({ viewport: { width: w, height: h } }); await c2.route('**/*.supabase.co/**', backend(DB)); const st = await c2.newPage(); st.on('pageerror', e => errors.push(e.message));
  await st.goto(base + 'staff/'); await st.waitForSelector('#in-login'); ok(`${name}: staff page needs sign in`, true); await enter(st, 'c@school.test', 'right-one'); await st.waitForSelector('#moods button'); await st.click('.account a:has-text("Requests")'); await st.waitForSelector('.req');
  await st.fill('.req textarea', '12:40 in Room 104'); if (shots) await st.screenshot({ path: `${shots}/${name}-staff.png` }); ok(`${name}: staff page fits`, await st.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await st.click('text=Confirm'); await st.waitForSelector('h2:has-text("Confirmed (1)")');
  await st.goto(base + 'admin/'); await st.waitForURL(base); ok(`${name}: counselor is turned away from admin`, true); await st.waitForSelector('.account .sign-out'); await st.click('.account .sign-out'); await st.waitForSelector('#in-login');
  await enter(st, 'boss@school.test', 'right-one'); await st.waitForSelector('#moods button'); await st.click('.account a:has-text("People")'); await st.waitForSelector('.person');
  if (shots) await st.screenshot({ path: `${shots}/${name}-demo.png` }); const before = DB.members.length; await st.click('#demo-off'); ok(`${name}: demo removal asks first`, DB.members.length === before); await st.click('#demo-off'); await st.waitForSelector('#demo', { state: 'hidden' }); ok(`${name}: only demo people go`, DB.members.length === before - 1 && !DB.members.some(m => m.demo));
  await st.fill('#a-name', 'Ravi <i>'); await st.fill('#a-login', 'Ravi.K'); const given = await st.inputValue('#a-pass'); ok(`${name}: a password is suggested`, given.length === 10); await st.click('#add .main-btn'); await st.waitForSelector('#made:not([hidden])');
  ok(`${name}: admin adds a person`, DB.members.some(m => m.login === 'ravi.k') && (await st.innerText('#made')).includes(given)); ok(`${name}: people page fits`, await st.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); if (shots) await st.screenshot({ path: `${shots}/${name}-people.png`, fullPage: true });
  await st.fill('#a-name', 'Twin'); await st.fill('#a-login', 'ravi.k'); await st.click('#add .main-btn'); await st.waitForFunction(() => /already in use/.test(document.getElementById('a-msg').textContent)); ok(`${name}: same login refused`, true);
  const ravi = st.locator('.person', { hasText: 'Ravi' }), press = async i => { await ravi.locator('button').nth(i).click(); };
  await press(1); await st.waitForSelector('.person.off:has-text("Ravi")'); ok(`${name}: turn off works`, DB.members.find(m => m.login === 'ravi.k').active === false); await press(1); await st.waitForFunction(() => ![...document.querySelectorAll('.person.off')].some(e => /Ravi/.test(e.textContent)));
  await press(0); await press(0); await st.waitForFunction(g => !document.getElementById('made').textContent.includes(g), given); ok(`${name}: reset gives a new password`, DB.pass['ravi.k@users.mindbridge.invalid'] !== given);
  await st.waitForTimeout(200); await press(2); await press(2); await st.waitForFunction(() => !/Ravi/.test(document.getElementById('list').textContent)); ok(`${name}: remove works`, !DB.members.some(m => m.login === 'ravi.k')); ok(`${name}: nobody can remove the owner`, await st.locator('.person', { hasText: 'Boss' }).locator('button').count() === 0);
  await st.fill('#a-name', 'Deputy'); await st.fill('#a-login', 'deputy'); await st.selectOption('#a-role', 'admin'); const dp = await st.inputValue('#a-pass'); await st.click('#add .main-btn'); await st.waitForSelector('.person:has-text("Deputy")'); ok(`${name}: owner adds an admin`, DB.members.some(m => m.login === 'deputy' && m.role === 'admin') && await st.locator('.person', { hasText: 'Deputy' }).locator('button').count() === 3);
  await st.click('.account .sign-out'); await st.waitForSelector('#in-login'); await enter(st, 'deputy', dp); await st.waitForSelector('#moods button'); await st.click('.account a:has-text("People")'); await st.waitForSelector('.person');
  ok(`${name}: other admins can’t manage admins`, await st.locator('#a-role option').count() === 2 && await st.locator('.person', { hasText: 'Deputy' }).locator('button').count() === 0 && await st.locator('.person', { hasText: 'Asha' }).locator('button').count() === 3); await c2.close();
  await pg.reload(); await pg.waitForSelector('#mine article.confirmed'); ok(`${name}: student sees the answer`, /12:40/.test(await pg.innerText('#mine'))); ok(`${name}: student data untouched`, DB.moods.length === 1);
  await pg.click('#mine .link'); await pg.click('#mine .link'); await pg.waitForFunction(() => /Nothing yet/.test(document.getElementById('mine').textContent)); ok(`${name}: student can cancel`, DB.bookings[0].status === 'cancelled');
  await pg.click('#nav a[href="#calm"]'); await fits('calm'); await pg.click('#tide-btn'); await pg.waitForTimeout(3300); ok(`${name}: breathing counts in`, /Breathe in, 4/.test(await pg.innerText('#breath'))); await shot('calm'); await pg.waitForTimeout(1000); ok(`${name}: then out`, /Breathe out/.test(await pg.innerText('#breath')));
  await pg.click('#nav a[href="#talk"]'); await pg.click('#nav a[href="#calm"]'); ok(`${name}: leaving stops breathing`, await pg.innerText('#tide-btn') === 'Start two minutes');
  await pg.click('#t-go'); await pg.waitForTimeout(1300); await pg.click('#t-go'); const t1 = await pg.innerText('#t-clock'); await pg.waitForTimeout(1200); ok(`${name}: timer runs and pauses`, t1 !== '25:00' && t1 === await pg.innerText('#t-clock'));
  if (shots) await pg.screenshot({ path: `${shots}/${name}-calmfull.png`, fullPage: true });
  await pg.click('#sos'); ok(`${name}: help opens with 3 numbers`, await pg.locator('#help a[href^=tel]').count() === 3 && await pg.locator('#help').isVisible()); await shot('help'); await pg.keyboard.press('Escape'); ok(`${name}: Escape closes help`, !(await pg.locator('#help').isVisible()));
  await pg.evaluate(() => { HTMLDialogElement.prototype.showModal = HTMLDialogElement.prototype.close = undefined; }); await pg.click('#sos'); ok(`${name}: help opens on old phones`, await pg.locator('#help a[href="tel:14416"]').isVisible()); await shot('oldhelp'); await pg.click('#help .close'); ok(`${name}: and closes`, !(await pg.locator('#help').isVisible()));
  await pg.click('#erase'); await pg.click('#erase'); await pg.waitForFunction(() => document.getElementById('erase-msg').textContent === 'Erased.'); ok(`${name}: erase clears everything`, !DB.moods.length && !DB.bookings.length);
  await pg.click('.account .sign-out'); await pg.waitForSelector('#in-login'); await pg.reload(); await pg.waitForSelector('#in-login'); ok(`${name}: sign out sticks`, true);
  await cx.close();
}));
// The whole site again in Gujarati. Anything still in English letters fails, apart from names and addresses.
await Promise.all([['gu-desktop', 1366, 860], ['gu-phone', 390, 844], ['gu-small', 340, 640], ['gu-foldable', 280, 653], ['gu-landscape', 844, 390]].filter(() => only !== 'en').map(async ([name, w, h]) => {
  const DB = fresh(), cx = await br.newContext({ viewport: { width: w, height: h } }); await cx.route('**/*.supabase.co/**', backend(DB));
  const pg = await cx.newPage(); pg.setDefaultTimeout(15000); pg.on('pageerror', e => errors.push(e.message));
  const check = async (n, full) => {
    const r = await pg.evaluate(() => { const left = new Set(T.missing), allow = /MindBridge|Gone|\basha(\.p)?\b|Tele-MANAS|https?:\S+|Asha|Boss|Ms\. C|Zed|Ravi|Demo|\bID\b|English|asha\.p|[a-z0-9._]+@school\.test|demo\.zed|ravi\.k/g;
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const e = w.currentNode.parentElement; if (!e.closest('script,noscript,code,#a-pass')) { const s = w.currentNode.data.replace(allow, ''); if (/[a-z]/i.test(s)) left.add(s.trim()); } }
      for (const e of document.querySelectorAll('[placeholder],[aria-label]')) for (const a of ['placeholder', 'aria-label']) { const s = (e.getAttribute(a) || '').replace(allow, ''); if (/[a-z]/i.test(s)) left.add(s); }
      const cut = [...document.querySelectorAll('button,nav a,.pills span,.when small,h1,h2')].filter(e => e.getClientRects().length && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline').map(e => e.textContent);
      return { left: [...left], cut, wide: document.documentElement.scrollWidth > innerWidth }; });
    ok(`${name}: ${n} is all in Gujarati`, !r.left.length, r.left.join(' | ')); ok(`${name}: ${n} fits`, !r.wide && !r.cut.length, r.cut.join(' | '));
    if (shots) await pg.screenshot({ path: `${shots}/${name}-${n}.png`, fullPage: !!full });
  };
  const enter = async (login, pass) => { await pg.fill('#in-login', login); await pg.fill('#in-pass', pass); await pg.click('#sign-in .main-btn'); };
  await pg.goto(base); await pg.waitForSelector('#in-login', { state: 'visible' }); await pg.click('#lang'); await pg.waitForSelector('html[lang=gu] #in-login', { state: 'visible' }); await check('login');
  await pg.click('#sos'); await check('help'); await pg.click('#help .close');
  await pg.click('#sign-in .main-btn'); await check('empty'); await enter('asha', 'wrong'); await pg.waitForFunction(() => /મળતા નથી/.test(document.getElementById('in-msg').textContent)); await check('wrong');
  await pg.click('#forgot'); await pg.fill('#fp-email', 'asha'); await pg.click('#reset .main-btn'); await check('forgot'); await pg.click('#fp-back');
  await enter('asha', 'right-one'); await pg.waitForSelector('#np-1', { state: 'visible' }); await pg.fill('#np-1', 'my-own-pass'); await check('newpass'); await pg.fill('#np-2', 'my-own-pass'); await pg.click('#new-pass .main-btn'); await pg.waitForSelector('#moods button', { state: 'visible' });
  for (const m of ['great', 'good', 'okay', 'down', 'stressed']) { await pg.click(`button[data-mood=${m}]`); await check('mood-' + m, m === 'stressed'); }
  await pg.click('#nav a[href="#talk"]'); for (let i = 0; i < 7; i++) await pg.locator('#topics button').nth(i).click(); await pg.fill('#say-text', '૧૨૩'); await pg.click('#say button'); await check('talk', true);
  await pg.fill('#say-text', 'મારે જીવવું નથી'); await pg.click('#say button'); ok(`${name}: Gujarati crisis message shows helplines`, await pg.locator('#log a[href="tel:14416"]').isVisible()); await pg.waitForFunction(() => { const r = document.querySelector('#log .urgent').getBoundingClientRect(); return r.top >= 0 && r.top < innerHeight * .75; }, null, { timeout: 5000 }).then(() => ok(`${name}: and scrolls to them`, true), () => ok(`${name}: and scrolls to them`, false)); await check('crisis');
  await pg.click('#nav a[href="#book"]'); await pg.click('#b-send'); await check('noday'); await pg.locator('input[name=day]').nth(1).check(); await pg.click('#b-send'); await pg.waitForSelector('#mine article'); await check('book', true); await pg.click('#mine .link'); await check('cancel');
  ok(`${name}: the counselor is saved under one name`, DB.bookings[0].counselor === 'Ms. Priya Sharma' && DB.bookings[0].part === 'lunch' && DB.bookings[0].mode === 'in-person');
  await pg.click('#nav a[href="#calm"]'); await pg.click('#tide-btn'); await pg.waitForTimeout(300); await check('breathe'); await pg.click('#t-go'); await check('calm', true); await pg.click('#erase'); await check('erase');
  await pg.click('.account .sign-out'); await pg.waitForSelector('#in-login', { state: 'visible' }); await enter('boss@school.test', 'right-one'); await pg.waitForSelector('#moods button', { state: 'visible' });
  for (const s of ['declined', 'confirmed', 'cancelled']) DB.bookings.push({ ...DB.bookings[0], id: s, status: s, mode: 'online' });
  await pg.goto(base + 'staff/'); await pg.waitForSelector('.req'); await check('requests', true);
  await pg.goto(base + 'admin/'); await pg.waitForSelector('.person'); await pg.click('#add .main-btn'); await check('people', true); await pg.fill('#a-name', 'Ravi'); await pg.fill('#a-login', 'asha'); await pg.click('#add .main-btn'); await pg.waitForFunction(() => /વપરાય/.test(document.getElementById('a-msg').textContent)); await pg.fill('#a-login', 'ravi.k'); await pg.click('#add .main-btn'); await pg.waitForSelector('#made:not([hidden])');
  const r = pg.locator('.person', { hasText: 'Ravi' }).locator('button'); await r.nth(0).click(); await r.nth(2).click(); await pg.click('#demo-off'); await check('added', true);
  await pg.click('#lang'); await pg.waitForSelector('html[lang="en-IN"] .person'); ok(`${name}: and back to English`, /Everyone/.test(await pg.innerText('main'))); await cx.close();
}));
ok('no script errors or outside requests', !errors.length, errors.join(' | ')); await br.close(); srv.close(); console.log(fails ? `${fails} failed` : 'all passed'); process.exit(fails ? 1 : 0);
