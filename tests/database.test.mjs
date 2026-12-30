// Runs setup.sql on an in-memory Postgres and checks who can see and change what.
// npm i --no-save @electric-sql/pglite && node tests/database.test.mjs
import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
const db = new PGlite();
await db.exec(`create role anon; create role authenticated; create schema auth; grant usage on schema auth to anon, authenticated;
create table auth.users(id uuid primary key);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('app.uid', true),'')::uuid $$;
alter default privileges in schema public grant all on tables to anon, authenticated;`);
await db.exec(readFileSync(new URL('../supabase/setup.sql', import.meta.url), 'utf8'));
const [A, B, S] = [1, 2, 3].map(n => `00000000-0000-0000-0000-00000000000${n}`);
await db.exec(`insert into auth.users values('${A}'),('${B}'),('${S}'); insert into public.staff values('${S}','Counselor')`);
const as = async (uid, sql, role = 'authenticated') => {
  await db.exec(`set app.uid='${uid}'; set role ${role}`);
  try { return (await db.query(sql)).rows; } finally { await db.exec('reset role'); }
};
let fails = 0;
const ok = (name, pass) => { console.log(pass ? 'ok  ' : 'FAIL', name); if (!pass) fails++; };
const denied = async (name, p) => ok(name, await p.then(() => false, () => true));
const day = n => { const d = new Date(Date.now() + 5.5 * 36e5); d.setUTCDate(d.getUTCDate() + n); return d; };
const iso = d => d.toISOString().slice(0, 10);
let n = 2; while (day(n).getUTCDay() === 0) n++; const good = iso(day(n));
let m = 1; while (day(m).getUTCDay() !== 0) m++; const sunday = iso(day(m));
const book = (d = good) => `insert into public.bookings(student_name,grade,counselor,day,part,mode) values('Asha','9-10','X','${d}','lunch','in-person') returning id`;

const [{ id }] = await as(A, book());
await as(A, `insert into public.moods(day,mood) values('${good}','down')`);
ok('student sees own booking', (await as(A, 'select * from public.bookings')).length === 1);
ok('other student sees no booking', (await as(B, 'select * from public.bookings')).length === 0);
ok('other student sees no mood', (await as(B, 'select * from public.moods')).length === 0);
ok('staff see booking', (await as(S, 'select * from public.bookings')).length === 1);
ok('staff see no mood', (await as(S, 'select * from public.moods')).length === 0);
await denied('signed-out visitor cannot read bookings', as('', 'select * from public.bookings', 'anon'));
await denied('signed-out visitor cannot erase', as('', 'select public.erase_my_data()', 'anon'));
await denied('student cannot set status on insert', as(A, `insert into public.bookings(student_name,grade,counselor,day,part,mode,status) values('A','9-10','X','${good}','lunch','online','confirmed')`));
await denied('student cannot become staff', as(A, `insert into public.staff values('${A}','me')`));
ok('student cannot confirm own booking', (await as(A, `update public.bookings set status='confirmed' returning id`)).length === 0);
await denied('Sunday refused', as(A, book(sunday)));
await denied('past day refused', as(A, book(iso(day(-1)))));
await as(B, `select public.cancel_booking('${id}')`);
ok('other student cannot cancel it', (await as(A, 'select status from public.bookings'))[0].status === 'requested');
await denied('staff cannot rewrite the topic', as(S, `update public.bookings set topic='x'`));
ok('staff can confirm', (await as(S, `update public.bookings set status='confirmed', staff_note='Room 104' returning id`)).length === 1);
await as(A, `select public.cancel_booking('${id}')`);
ok('student can cancel', (await as(A, 'select status from public.bookings'))[0].status === 'cancelled');
for (let i = 0; i < 5; i++) await as(A, book());
await denied('sixth open request refused', as(A, book()));
await as(B, book()); await as(A, 'select public.erase_my_data()');
ok('erase clears only own data', (await as(S, 'select * from public.bookings')).length === 1 && (await as(A, 'select * from public.moods')).length === 0);
console.log(fails ? `${fails} failed` : 'all passed'); process.exit(fails ? 1 : 0);
