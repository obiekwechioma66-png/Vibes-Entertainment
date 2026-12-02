-- Keep the admin allowlist in a private schema, outside the public API.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists private.booking_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
revoke all on table private.booking_admins from public, anon, authenticated;

create or replace function public.is_booking_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select exists (
    select 1
    from private.booking_admins as admins
    where admins.user_id = (select auth.uid())
  );
$function$;

revoke all on function public.is_booking_admin() from public, anon;
grant execute on function public.is_booking_admin() to authenticated;

grant select, update on table public.booking_requests to authenticated;

drop policy if exists "Booking admins can read booking requests" on public.booking_requests;
create policy "Booking admins can read booking requests"
  on public.booking_requests
  for select
  to authenticated
  using ((select public.is_booking_admin()));

drop policy if exists "Booking admins can update booking requests" on public.booking_requests;
create policy "Booking admins can update booking requests"
  on public.booking_requests
  for update
  to authenticated
  using ((select public.is_booking_admin()))
  with check ((select public.is_booking_admin()));
