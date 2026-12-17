# Supabase setup — Canvas & Clothes

This project is being migrated from email-only/browser-local sessions to Supabase Auth and a private database.

## Required project details
1. Create a Supabase project.
2. In Project Settings → API, copy the **Project URL** and the **publishable/anon key**.
3. Keep the **service_role/secret key private**. Never put it in website JavaScript, GitHub, or Vercel client-side environment variables.
4. Run `supabase/schema.sql` in the Supabase SQL Editor.
5. Create the authorized studio admin account using Supabase Auth, then use its Auth user UUID in the admin bootstrap SQL comment at the bottom of `schema.sql`. Do this only from the Supabase SQL Editor as the project owner.

## Privacy model
- A profile row is keyed by the authenticated user's UUID.
- Required profile fields: profile picture, full name, email (managed by Supabase Auth), phone number, country, city, area/locality, and complete postal address.
- Profiles have row-level security: clients can access only their own row; the admin can access all rows.
- Profile images are stored in a private bucket with per-user folder policies.
- Clients can submit their own orders; only an admin can read, update, or delete order records.
- Do not store customer profiles, private images, or customer orders in localStorage.

## Important
The SQL schema establishes database-side protections, but the website's old login and localStorage order/cart code still needs to be migrated to Supabase before the privacy requirements are live. Do not treat the current production site as secure until that integration and its end-to-end tests are complete.
