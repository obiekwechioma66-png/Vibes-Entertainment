create table if not exists public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  phone text not null,
  event_type text not null,
  event_date date not null,
  event_place text not null,
  needs text[] not null default '{}',
  notes text not null default '',
  entrance_song text not null default '',
  first_dance text not null default '',
  must_play text not null default '',
  do_not_play text not null default '',
  music_styles text[] not null default '{}',
  is_urgent boolean not null default false,
  status text not null default 'New'
    check (status in ('New', 'Contacted', 'Deposit paid', 'Confirmed', 'Declined'))
);

alter table public.booking_requests enable row level security;

grant insert on table public.booking_requests to anon, authenticated;

drop policy if exists "Public can submit booking requests" on public.booking_requests;
create policy "Public can submit booking requests"
  on public.booking_requests
  for insert
  to anon, authenticated
  with check (status = 'New');

create or replace function public.set_booking_request_urgent()
returns trigger
language plpgsql
as $$
begin
  new.is_urgent := new.event_date < ((now() at time zone 'Africa/Lagos')::date + 7);
  return new;
end;
$$;

drop trigger if exists booking_requests_set_urgent on public.booking_requests;
create trigger booking_requests_set_urgent
  before insert on public.booking_requests
  for each row
  execute function public.set_booking_request_urgent();
