-- MindBridge database. The admin creates every account; see supabase/functions/accounts.
-- A login alone opens nothing: each rule also needs an active row in public.members.
-- Moods are visible to the student only. Bookings are visible to the student, counselors and the admin.

create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create table public.members (
  user_id uuid primary key references auth.users (id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 60),
  login text not null unique check (char_length(login) between 3 and 120),
  role text not null check (role in ('student', 'counselor', 'admin')),
  active boolean not null default true,
  must_change boolean not null default true, -- still on the password the admin gave them
  owner boolean not null default false check (not owner or role = 'admin'), -- the one person who manages admins
  demo boolean not null default false check (not demo or role <> 'admin'), -- made by demo.sql
  created_at timestamptz not null default now()
);
create unique index one_owner on public.members (owner) where owner;

create table public.moods (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  day date not null,
  mood text not null check (mood in ('great', 'good', 'okay', 'stressed', 'down')),
  primary key (user_id, day)
);

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  student_name text not null check (char_length(btrim(student_name)) between 1 and 60),
  grade text not null check (grade in ('6-8', '9-10', '11-12')),
  counselor text not null check (char_length(counselor) between 1 and 80),
  day date not null,
  part text not null check (part in ('morning', 'lunch', 'after')),
  mode text not null check (mode in ('in-person', 'online')),
  topic text not null default '' check (char_length(topic) <= 600),
  status text not null default 'requested'
    check (status in ('requested', 'confirmed', 'declined', 'cancelled')),
  staff_note text not null default '' check (char_length(staff_note) <= 300),
  created_at timestamptz not null default now()
);
create index bookings_user_idx on public.bookings (user_id);
create index bookings_day_idx on public.bookings (day);

create function private.has_role(roles text[]) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.members
    where user_id = (select auth.uid()) and active and not must_change and role = any (roles));
$$;
revoke all on function private.has_role(text[]) from public, anon;
grant execute on function private.has_role(text[]) to authenticated;

-- Dates are judged in Indian time. At most five open requests per student.
create function private.check_booking() returns trigger
language plpgsql security definer set search_path = '' as $$
declare today date := (now() at time zone 'Asia/Kolkata')::date;
begin
  if new.day <= today or new.day > today + 60 then
    raise exception 'Pick a day within the next 60 days.' using errcode = '22023';
  end if;
  if extract(isodow from new.day) = 7 then
    raise exception 'The guidance room is closed on Sundays.' using errcode = '22023';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(new.user_id::text, 0));
  if (select count(*) from public.bookings
      where user_id = new.user_id and status in ('requested', 'confirmed') and day >= today) >= 5 then
    raise exception 'You already have five open requests.' using errcode = '22023';
  end if;
  return new;
end $$;
revoke all on function private.check_booking() from public, anon, authenticated;
create trigger check_booking before insert on public.bookings
  for each row execute function private.check_booking();

alter table public.members enable row level security;
alter table public.moods enable row level security;
alter table public.bookings enable row level security;

revoke all on public.members, public.moods, public.bookings from anon, authenticated;
grant select on public.members to authenticated;
grant select, insert, update, delete on public.members to service_role;
grant select, insert, update, delete on public.moods to authenticated;
grant select on public.bookings to authenticated;
grant insert (student_name, grade, counselor, day, part, mode, topic) on public.bookings to authenticated;
grant update (status, staff_note) on public.bookings to authenticated;

create policy "own row, or all as admin" on public.members for select to authenticated
  using (user_id = (select auth.uid()) or (select private.has_role(array['admin'])));

create policy "own moods" on public.moods for all to authenticated
  using (user_id = (select auth.uid()) and (select private.has_role(array['student', 'counselor', 'admin'])))
  with check (user_id = (select auth.uid()) and (select private.has_role(array['student', 'counselor', 'admin'])));

create policy "read own or as staff" on public.bookings for select to authenticated
  using ((user_id = (select auth.uid()) and (select private.has_role(array['student', 'counselor', 'admin'])))
    or (select private.has_role(array['counselor', 'admin'])));
create policy "request own" on public.bookings for insert to authenticated
  with check (user_id = (select auth.uid()) and status = 'requested'
    and (select private.has_role(array['student', 'counselor', 'admin'])));
create policy "staff answer" on public.bookings for update to authenticated
  using ((select private.has_role(array['counselor', 'admin']))) with check ((select private.has_role(array['counselor', 'admin'])));

-- Students may cancel their own booking, and erase everything they saved.
create function public.cancel_booking(booking uuid) returns void
language sql security definer set search_path = '' as $$
  update public.bookings set status = 'cancelled'
  where id = booking and user_id = (select auth.uid()) and status in ('requested', 'confirmed')
    and (select private.has_role(array['student', 'counselor', 'admin']));
$$;
create function public.erase_my_data() returns void
language sql security definer set search_path = '' as $$
  delete from public.moods where user_id = (select auth.uid());
  delete from public.bookings where user_id = (select auth.uid());
$$;
-- Called right after someone replaces the password the admin gave them.
create function public.password_changed() returns void
language sql security definer set search_path = '' as $$
  update public.members set must_change = false where user_id = (select auth.uid()) and active;
$$;
revoke all on function public.cancel_booking(uuid), public.erase_my_data(), public.password_changed() from public, anon;
grant execute on function public.cancel_booking(uuid), public.erase_my_data(), public.password_changed() to authenticated;
