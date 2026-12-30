-- Demo people, moods and requests. Remove them with "Remove all demo data" on the People page.
-- Nobody can sign in as them until an admin resets their password there.
with p(login, name, role) as (values
  ('demo.asha', 'Asha (Demo)', 'student'), ('demo.kabir', 'Kabir (Demo)', 'student'),
  ('demo.meera', 'Meera (Demo)', 'student'), ('demo.arjun', 'Arjun (Demo)', 'student'),
  ('demo.zoya', 'Zoya (Demo)', 'student'), ('demo.counselor', 'Counselor (Demo)', 'counselor')),
u as (
  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, recovery_token, email_change_token_new, email_change)
  select '00000000-0000-0000-0000-000000000000', gen_random_uuid(), 'authenticated', 'authenticated', login || '@users.mindbridge.invalid', '', now(),
    '{"provider":"email","providers":["email"]}', '{}', now(), now(), '', '', '', '' from p
  returning id, email),
i as (
  insert into auth.identities (id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
  select gen_random_uuid(), id, id::text, 'email', json_build_object('sub', id::text, 'email', email, 'email_verified', true), now(), now(), now() from u)
insert into public.members (user_id, name, login, role, must_change, demo)
select u.id, p.name, p.login, p.role, false, true from p join u on u.email = p.login || '@users.mindbridge.invalid';

insert into public.moods (user_id, day, mood)
select m.user_id, (now() at time zone 'Asia/Kolkata')::date - n,
  (array['good', 'okay', 'stressed', 'great', 'good', 'down', 'okay'])[1 + (n * 3 + length(m.login) + ascii(right(m.login, 1))) % 7]
from public.members m, generate_series(0, 13) n
where m.demo and m.role = 'student' and (n + length(m.login)) % 5 <> 0;

insert into public.bookings (user_id, student_name, grade, counselor, day, part, mode, topic, status, staff_note)
select m.user_id, m.name, b.grade, b.counselor, d.day + case when extract(isodow from d.day) = 7 then 1 else 0 end, b.part, b.mode, b.topic, b.status, b.note
from (values
  ('demo.asha', '9-10', 'Ms. Priya Sharma', 2, 'lunch', 'in-person', 'Board exams are close and I can’t keep up with revision.', 'requested', ''),
  ('demo.kabir', '11-12', 'Mr. Rohan Mehta', 3, 'after', 'online', 'Confused between engineering and design after Class 12.', 'requested', ''),
  ('demo.meera', '6-8', 'Dr. Ananya Nair', 4, 'morning', 'in-person', 'My friends have stopped sitting with me.', 'requested', ''),
  ('demo.arjun', '9-10', 'Ms. Priya Sharma', 5, 'lunch', 'in-person', 'I need help making a study timetable.', 'confirmed', 'See you at 12:40 in the guidance room.'),
  ('demo.zoya', '11-12', 'Dr. Ananya Nair', 6, 'after', 'online', '', 'confirmed', '4:15 pm. We’ll share the call link in class.'),
  ('demo.asha', '9-10', 'Mr. Rohan Mehta', 8, 'morning', 'in-person', 'Choosing subjects for next year.', 'declined', 'Mr. Mehta is away that day. Please pick another.'),
  ('demo.kabir', '11-12', 'Ms. Priya Sharma', 9, 'lunch', 'in-person', 'Feeling tired all the time.', 'cancelled', '')
) b(login, grade, counselor, ahead, part, mode, topic, status, note)
join public.members m on m.login = b.login and m.demo,
lateral (select (now() at time zone 'Asia/Kolkata')::date + b.ahead as day) d;
