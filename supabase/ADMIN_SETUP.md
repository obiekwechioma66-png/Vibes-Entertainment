# Admin access setup

The admin pages use Supabase email/password sign-in. Booking requests are protected by row-level security and a private allowlist; only a user on that allowlist can read or update them.

## Create Mr Ofure's admin account

1. In the Supabase Dashboard, open **Authentication → Users** and add Mr Ofure's user with his email and password.
2. In **Authentication → Settings**, turn off public sign-ups. The website only provides an admin sign-in page.
3. Copy the new user's **UUID** from the Users list.
4. Open the Supabase **SQL Editor** and run the following, replacing the placeholder with that UUID:

```sql
insert into private.booking_admins (user_id)
values ('PASTE-MR-OFURE-USER-UUID-HERE')
on conflict (user_id) do nothing;
```

5. Sign in at `/admin/login` with that account. The dashboard is at `/admin`.

The Supabase publishable key is safe for the browser. Never put a service-role key or database password in the website or in chat.
