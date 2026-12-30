-- MindBridge database. Students sign in anonymously (no email, no password).
-- Moods are visible to the student only. Bookings are visible to the student and to staff.

create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create table public.staff (
  user_id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 80),
  created_at timestamptz not null default now()
);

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

create function private.is_staff() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.staff where user_id = (select auth.uid()));
$$;
revoke all on function private.is_staff() from public, anon;
grant execute on function private.is_staff() to authenticated;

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

alter table public.staff enable row level security;
alter table public.moods enable row level security;
alter table public.bookings enable row level security;

revoke all on public.staff, public.moods, public.bookings from anon, authenticated;
grant select on public.staff to authenticated;
grant select, insert, update, delete on public.moods to authenticated;
grant select on public.bookings to authenticated;
grant insert (student_name, grade, counselor, day, part, mode, topic) on public.bookings to authenticated;
grant update (status, staff_note) on public.bookings to authenticated;

create policy "staff read own row" on public.staff for select to authenticated
  using (user_id = (select auth.uid()));

create policy "own moods" on public.moods for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create policy "read own or as staff" on public.bookings for select to authenticated
  using (user_id = (select auth.uid()) or (select private.is_staff()));
create policy "request own" on public.bookings for insert to authenticated
  with check (user_id = (select auth.uid()) and status = 'requested');
create policy "staff answer" on public.bookings for update to authenticated
  using ((select private.is_staff())) with check ((select private.is_staff()));

-- Students may cancel their own booking, and erase everything they saved.
create function public.cancel_booking(booking uuid) returns void
language sql security definer set search_path = '' as $$
  update public.bookings set status = 'cancelled'
  where id = booking and user_id = (select auth.uid()) and status in ('requested', 'confirmed');
$$;
create function public.erase_my_data() returns void
language sql security definer set search_path = '' as $$
  delete from public.moods where user_id = (select auth.uid());
  delete from public.bookings where user_id = (select auth.uid());
$$;
revoke all on function public.cancel_booking(uuid), public.erase_my_data() from public, anon;
grant execute on function public.cancel_booking(uuid), public.erase_my_data() to authenticated;
