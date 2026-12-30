// Drives the site in Chromium against a stand-in for Supabase. Needs playwright: node tests/site.test.mjs [screenshot folder]
import { createRequire } from 'node:module'; import http from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, extname, normalize } from 'node:path'; import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = fileURLToPath(new URL('..', import.meta.url)), shots = process.argv[2];
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const srv = http.createServer(async (q, r) => { let p = normalize(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  try { const b = await readFile(join(root, p)); r.writeHead(200, { 'content-type': types[extname(p)] || 'text/plain' }); r.end(b); } catch { r.writeHead(404); r.end(); } }).listen(0);
const base = `http://localhost:${srv.address().port}/`;
let fails = 0; const ok = (n, p, extra = '') => { console.log(p ? 'ok  ' : 'FAIL', n, p ? '' : extra); if (!p) fails++; };
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
const token = id => `${b64({ alg: 'HS256' })}.${b64({ sub: id, exp: 4e9, role: 'authenticated' })}.x`;
const backend = DB => async route => {
  const q = route.request(), u = new URL(q.url()), json = (b, s = 200) => route.fulfill({ status: s, contentType: 'application/json', headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }, body: b === null ? '' : JSON.stringify(b) });
  if (q.method() === 'OPTIONS') return json({});
  if (DB.down) return json({ message: 'down' }, 503);
  const p = u.pathname, body = q.postData() ? JSON.parse(q.postData()) : null;
  if (p.endsWith('/signup') || p.endsWith('/token')) { const id = p.endsWith('/token') ? 'staff' : 'stu'; if (id === 'staff' && body.password !== 'right') return json({ code: 400, error_code: 'invalid_credentials', msg: 'Invalid' }, 400); return json({ access_token: token(id), refresh_token: 'r', token_type: 'bearer', expires_in: 1e6, expires_at: 4e9, user: { id, aud: 'authenticated', is_anonymous: id === 'stu' } }); }
  if (p.endsWith('/logout')) return json({}, 204);
  if (p.endsWith('/staff')) return json([{ display_name: 'C' }]);
  if (p.endsWith('/rpc/cancel_booking')) { DB.bookings.find(b => b.id === body.booking).status = 'cancelled'; return json(null, 204); }
  if (p.endsWith('/rpc/erase_my_data')) { DB.moods = []; DB.bookings = []; return json(null, 204); }
  const t = p.split('/').pop();
  if (q.method() === 'POST') { if (t === 'moods') { DB.moods = DB.moods.filter(m => m.day !== body.day); DB.moods.push(body); } else DB.bookings.push({ id: 'b' + DB.bookings.length, status: 'requested', staff_note: '', created_at: '', ...body }); return json(null, 201); }
  if (q.method() === 'PATCH') { const b = DB.bookings.find(b => 'eq.' + b.id === u.searchParams.get('id') && 'eq.' + b.status === u.searchParams.get('status')); if (b) Object.assign(b, body); return json(b ? [{ id: b.id }] : []); }
  return json(DB[t]);
};
const br = await chromium.launch(); const errors = [];
await Promise.all([['desktop', 1366, 860], ['phone', 390, 844], ['small', 340, 640], ['tablet', 821, 1100], ['foldable', 280, 653], ['large', 430, 932], ['landscape', 844, 390], ['wide', 1920, 1000]].map(async ([name, w, h]) => {
  const DB = { moods: [], bookings: [], down: false };
  const cx = await br.newContext({ viewport: { width: w, height: h } }); await cx.route('**/*.supabase.co/**', backend(DB));
  const pg = await cx.newPage(); pg.on('pageerror', e => errors.push(e.message)); pg.on('console', m => m.type() === 'error' && !/503|400/.test(m.text()) && errors.push(m.text())); pg.on('request', r => { if (!r.url().startsWith(base) && !r.url().includes('supabase.co') && !r.url().startsWith('data:')) errors.push('outside request ' + r.url()); });
  const shot = async n => shots && pg.screenshot({ path: `${shots}/${name}-${n}.png` });
  const fits = async n => ok(`${name}: ${n} has no sideways scroll`, await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await pg.goto(base); await pg.waitForTimeout(200); await fits('check in'); await shot('0');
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
  await pg.locator('input[name=day]').nth(2).check(); await pg.click('#b-send'); ok(`${name}: booking needs a name`, /name/.test(await pg.innerText('#b-msg')));
  await pg.fill('#b-name', 'Asha <b>'); await pg.fill('#b-topic', 'Boards are close'); await pg.click('#b-send'); await pg.waitForSelector('#mine article'); ok(`${name}: booking is saved and listed`, DB.bookings.length === 1); await shot('book');
  if (shots) await pg.screenshot({ path: `${shots}/${name}-bookfull.png`, fullPage: true });
  const st = await cx.newPage(); st.on('pageerror', e => errors.push(e.message)); await st.goto(base + 'staff/'); await st.fill('#email', 'c@school.test'); await st.fill('#pass', 'wrong'); await st.click('#login button'); await st.waitForFunction(() => /don’t match/.test(document.getElementById('l-msg').textContent)); await st.fill('#pass', 'right'); await st.click('#login button'); await st.waitForSelector('.req');
  await st.fill('.req textarea', '12:40 in Room 104'); if (shots) await st.screenshot({ path: `${shots}/${name}-staff.png` }); ok(`${name}: staff page fits`, await st.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await st.click('text=Confirm'); await st.waitForSelector('h2:has-text("Confirmed (1)")'); await st.close();
  await pg.reload(); await pg.waitForSelector('#mine article.confirmed'); ok(`${name}: student sees the answer`, /12:40/.test(await pg.innerText('#mine'))); ok(`${name}: staff sign-in leaves the student alone`, DB.moods.length === 1);
  await pg.click('#mine .link'); await pg.click('#mine .link'); await pg.waitForFunction(() => /Nothing yet/.test(document.getElementById('mine').textContent)); ok(`${name}: student can cancel`, DB.bookings[0].status === 'cancelled');
  await pg.click('#nav a[href="#calm"]'); await fits('calm'); await pg.click('#tide-btn'); await pg.waitForTimeout(3300); ok(`${name}: breathing counts in`, /Breathe in, 4/.test(await pg.innerText('#breath'))); await shot('calm'); await pg.waitForTimeout(1000); ok(`${name}: then out`, /Breathe out/.test(await pg.innerText('#breath')));
  await pg.click('#nav a[href="#talk"]'); await pg.click('#nav a[href="#calm"]'); ok(`${name}: leaving stops breathing`, await pg.innerText('#tide-btn') === 'Start two minutes');
  await pg.click('#t-go'); await pg.waitForTimeout(1300); await pg.click('#t-go'); const t1 = await pg.innerText('#t-clock'); await pg.waitForTimeout(1200); ok(`${name}: timer runs and pauses`, t1 !== '25:00' && t1 === await pg.innerText('#t-clock'));
  if (shots) await pg.screenshot({ path: `${shots}/${name}-calmfull.png`, fullPage: true });
  await pg.click('#sos'); ok(`${name}: help opens with 3 numbers`, await pg.locator('#help a[href^=tel]').count() === 3 && await pg.locator('#help').isVisible()); await shot('help'); await pg.keyboard.press('Escape'); ok(`${name}: Escape closes help`, !(await pg.locator('#help').isVisible()));
  await pg.evaluate(() => { HTMLDialogElement.prototype.showModal = HTMLDialogElement.prototype.close = undefined; }); await pg.click('#sos'); ok(`${name}: help opens on old phones`, await pg.locator('#help a[href="tel:14416"]').isVisible()); await shot('oldhelp'); await pg.click('#help .close'); ok(`${name}: and closes`, !(await pg.locator('#help').isVisible()));
  await pg.click('#erase'); await pg.click('#erase'); await pg.waitForFunction(() => document.getElementById('erase-msg').textContent === 'Erased.'); ok(`${name}: erase clears everything`, !DB.moods.length && !DB.bookings.length);
  await cx.close();
}));
ok('no script errors or outside requests', !errors.length, errors.join(' | ')); await br.close(); srv.close(); console.log(fails ? `${fails} failed` : 'all passed'); process.exit(fails ? 1 : 0);
