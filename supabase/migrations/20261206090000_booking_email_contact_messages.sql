-- Public booking submission returns only the new UUID; it does not grant public read access.
create or replace function public.submit_booking_request(p_request jsonb)
returns uuid
language plpgsql
security definer
set search_path = ''
as $function$
declare
  new_id uuid;
begin
  if nullif(trim(coalesce(p_request->>'full_name', '')), '') is null
    or nullif(trim(coalesce(p_request->>'phone', '')), '') is null
    or nullif(trim(coalesce(p_request->>'event_type', '')), '') is null
    or nullif(trim(coalesce(p_request->>'event_place', '')), '') is null
    or nullif(trim(coalesce(p_request->>'event_date', '')), '') is null then
    raise exception 'Required booking fields are missing';
  end if;

  insert into public.booking_requests (
    full_name, phone, event_type, event_date, event_place, needs, notes,
    entrance_song, first_dance, must_play, do_not_play, music_styles, is_urgent, status
  ) values (
    left(trim(coalesce(p_request->>'full_name', '')), 160),
    left(trim(coalesce(p_request->>'phone', '')), 80),
    left(trim(coalesce(p_request->>'event_type', '')), 80),
    (p_request->>'event_date')::date,
    left(trim(coalesce(p_request->>'event_place', '')), 240),
    coalesce(array(select jsonb_array_elements_text(p_request->'needs')), '{}'),
    left(trim(coalesce(p_request->>'notes', '')), 5000),
    left(trim(coalesce(p_request->>'entrance_song', '')), 500),
    left(trim(coalesce(p_request->>'first_dance', '')), 2000),
    left(trim(coalesce(p_request->>'must_play', '')), 2000),
    left(trim(coalesce(p_request->>'do_not_play', '')), 2000),
    coalesce(array(select jsonb_array_elements_text(p_request->'music_styles')), '{}'),
    false,
    'New'
  ) returning id into new_id;
  return new_id;
end;
$function$;

revoke all on function public.submit_booking_request(jsonb) from public;
grant execute on function public.submit_booking_request(jsonb) to anon, authenticated;

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null default '',
  email text not null default '',
  message text not null,
  is_read boolean not null default false
);

alter table public.contact_messages enable row level security;
revoke all on table public.contact_messages from anon, authenticated;
grant insert on table public.contact_messages to anon, authenticated;
grant select, update on table public.contact_messages to authenticated;

drop policy if exists "Public can submit contact messages" on public.contact_messages;
create policy "Public can submit contact messages"
  on public.contact_messages for insert to anon, authenticated
  with check (is_read = false);

drop policy if exists "Booking admins can read contact messages" on public.contact_messages;
create policy "Booking admins can read contact messages"
  on public.contact_messages for select to authenticated
  using ((select public.is_booking_admin()));

drop policy if exists "Booking admins can update contact messages" on public.contact_messages;
create policy "Booking admins can update contact messages"
  on public.contact_messages for update to authenticated
  using ((select public.is_booking_admin()))
  with check ((select public.is_booking_admin()));
