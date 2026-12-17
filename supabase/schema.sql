
-- =========================================================
-- CANVAS & CLOTHES: SECURE CUSTOMER DATABASE
-- =========================================================

-- 1. CUSTOMER PROFILES
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'client'
    check (role in ('client', 'admin')),
  email text not null check (length(trim(email)) > 0),
  full_name text not null check (length(trim(full_name)) > 0),
  phone_number text not null check (length(trim(phone_number)) > 0),
  country text not null check (length(trim(country)) > 0),
  city text not null check (length(trim(city)) > 0),
  area_locality text not null check (length(trim(area_locality)) > 0),
  postal_address text not null check (length(trim(postal_address)) > 0),
  profile_picture_path text not null
    check (length(trim(profile_picture_path)) > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. AUTOMATIC PROFILE CREATION AFTER SIGNUP
-- The signup form must send the metadata fields shown below.
-- The picture is uploaded after signup; its initial path is pending.

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (
    id,
    email,
    full_name,
    phone_number,
    country,
    city,
    area_locality,
    postal_address,
    profile_picture_path
  )
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'phone_number', ''),
    coalesce(new.raw_user_meta_data ->> 'country', ''),
    coalesce(new.raw_user_meta_data ->> 'city', ''),
    coalesce(new.raw_user_meta_data ->> 'area_locality', ''),
    coalesce(new.raw_user_meta_data ->> 'postal_address', ''),
    'pending'
  );

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();


-- 3. SYNC EMAIL CHANGES FROM AUTH

create or replace function public.sync_auth_email_to_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.profiles
  set email = new.email,
      updated_at = now()
  where id = new.id
    and email is distinct from new.email;

  return new;
end;
$$;

drop trigger if exists sync_auth_email_to_profile_trigger
on auth.users;

create trigger sync_auth_email_to_profile_trigger
after update of email on auth.users
for each row
execute function public.sync_auth_email_to_profile();


-- 4. ADMIN VERIFICATION FUNCTION

create or replace function public.is_studio_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke all on function public.is_studio_admin() from public;
grant execute on function public.is_studio_admin() to authenticated;


-- 5. PREVENT UNAUTHORIZED ROLE CHANGES

create or replace function public.protect_profile_role()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.role is distinct from old.role
     and auth.uid() is not null
     and not public.is_studio_admin() then
    raise exception 'Only an authorized studio admin can change account roles';
  end if;

  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists protect_profile_role_trigger
on public.profiles;

create trigger protect_profile_role_trigger
before update on public.profiles
for each row
execute function public.protect_profile_role();


-- 6. PROFILE TABLE SECURITY

alter table public.profiles enable row level security;

grant select, insert, update
on public.profiles to authenticated;

drop policy if exists "Clients read own profile; admins read all"
on public.profiles;

create policy "Clients read own profile; admins read all"
on public.profiles
for select to authenticated
using (
  id = (select auth.uid())
  or public.is_studio_admin()
);

drop policy if exists "Clients create own client profile"
on public.profiles;

create policy "Clients create own client profile"
on public.profiles
for insert to authenticated
with check (
  id = (select auth.uid())
  and role = 'client'
);

drop policy if exists "Clients update own profile; admins update all"
on public.profiles;

create policy "Clients update own profile; admins update all"
on public.profiles
for update to authenticated
using (
  id = (select auth.uid())
  or public.is_studio_admin()
)
with check (
  id = (select auth.uid())
  or public.is_studio_admin()
);


-- 7. CUSTOMER ORDERS

create table if not exists public.customer_orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null
    references auth.users(id) on delete restrict,
  order_number text not null unique,
  order_data jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.customer_orders enable row level security;

grant select, insert, update, delete
on public.customer_orders to authenticated;

drop policy if exists "Clients submit own orders"
on public.customer_orders;

create policy "Clients submit own orders"
on public.customer_orders
for insert to authenticated
with check (customer_id = (select auth.uid()));

drop policy if exists "Only admins read customer orders"
on public.customer_orders;

drop policy if exists "Clients read own orders; admins read all"
on public.customer_orders;

create policy "Clients read own orders; admins read all"
on public.customer_orders
for select to authenticated
using (
  customer_id = (select auth.uid())
  or public.is_studio_admin()
);

drop policy if exists "Only admins update customer orders"
on public.customer_orders;

create policy "Only admins update customer orders"
on public.customer_orders
for update to authenticated
using (public.is_studio_admin())
with check (public.is_studio_admin());

drop policy if exists "Only admins delete customer orders"
on public.customer_orders;

create policy "Only admins delete customer orders"
on public.customer_orders
for delete to authenticated
using (public.is_studio_admin());


-- 8. PRIVATE PROFILE PICTURE STORAGE

insert into storage.buckets (id, name, public)
values (
  'private-client-profiles',
  'private-client-profiles',
  false
)
on conflict (id)
do update set public = false;

drop policy if exists "Clients upload own profile picture"
on storage.objects;

create policy "Clients upload own profile picture"
on storage.objects
for insert to authenticated
with check (
  bucket_id = 'private-client-profiles'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

drop policy if exists "Clients read own picture; admins read all"
on storage.objects;

create policy "Clients read own picture; admins read all"
on storage.objects
for select to authenticated
using (
  bucket_id = 'private-client-profiles'
  and (
    (storage.foldername(name))[1] = (select auth.uid())::text
    or public.is_studio_admin()
  )
);

drop policy if exists "Clients update own profile picture; admins update all"
on storage.objects;

create policy "Clients update own profile picture; admins update all"
on storage.objects
for update to authenticated
using (
  bucket_id = 'private-client-profiles'
  and (
    (storage.foldername(name))[1] = (select auth.uid())::text
    or public.is_studio_admin()
  )
)
with check (
  bucket_id = 'private-client-profiles'
  and (
    (storage.foldername(name))[1] = (select auth.uid())::text
    or public.is_studio_admin()
  )
);

drop policy if exists "Clients delete own profile picture; admins delete all"
on storage.objects;

create policy "Clients delete own profile picture; admins delete all"
on storage.objects
for delete to authenticated
using (
  bucket_id = 'private-client-profiles'
  and (
    (storage.foldername(name))[1] = (select auth.uid())::text
    or public.is_studio_admin()
  )
);


-- =========================================================
-- SET UP THE FIRST ADMIN AFTER SIGNUP
-- =========================================================
-- First create the admin account through Supabase Auth.
-- Then run this separately after obtaining the user's Auth UUID:
--
-- update public.profiles
-- set role = 'admin'
-- where id = 'YOUR_ADMIN_AUTH_USER_UUID';
--
-- NEVER put a service-role key in frontend code or GitHub.
-- =========================================================
