create schema if not exists private;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price_usdt numeric(12,2) not null check (price_usdt > 0),
  duration_seconds integer not null check (duration_seconds > 0),
  access_level text not null check (access_level in ('limited','unlimited')),
  features jsonb not null default '{}'::jsonb,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  package_id uuid not null references public.packages(id),
  amount_usdt numeric(12,2) not null check (amount_usdt > 0),
  payment_network text not null default 'USDT_TRON',
  payment_txid text unique,
  payment_status text not null default 'pending'
    check (payment_status in ('pending','verified','rejected','expired')),
  created_at timestamptz not null default now(),
  verified_at timestamptz
);

create table if not exists public.access_codes (
  id uuid primary key default gen_random_uuid(),
  purchase_id uuid not null unique
    references public.purchases(id) on delete cascade,
  code_hash text not null unique,
  code_hint text not null,
  redeemed_by uuid references auth.users(id),
  redeemed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.access_grants (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  purchase_id uuid not null unique references public.purchases(id),
  package_id uuid not null references public.packages(id),
  starts_at timestamptz not null,
  expires_at timestamptz not null,
  status text not null default 'active'
    check (status in ('active','frozen','banned','terminated','expired')),
  created_at timestamptz not null default now(),
  check (expires_at > starts_at)
);

create table if not exists public.audit_logs (
  id bigint generated always as identity primary key,
  actor_user_id uuid references auth.users(id),
  action text not null,
  target_type text,
  target_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.platform_settings (
  setting_key text primary key,
  setting_value jsonb not null,
  updated_at timestamptz not null default now()
);

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path to ''
as $function$
  select exists (
    select 1
    from public.admin_users a
    where a.user_id = (select auth.uid())
  );
$function$;

alter table public.admin_users enable row level security;
alter table public.profiles enable row level security;
alter table public.packages enable row level security;
alter table public.purchases enable row level security;
alter table public.access_codes enable row level security;
alter table public.access_grants enable row level security;
alter table public.audit_logs enable row level security;
alter table public.platform_settings enable row level security;

create policy "admins manage admin users"
on public.admin_users for all to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

create policy "admins read admin users"
on public.admin_users for select to authenticated
using ((select private.is_admin()));

create policy "users create own profile"
on public.profiles for insert to authenticated
with check (user_id = (select auth.uid()));

create policy "users read own profile"
on public.profiles for select to authenticated
using (user_id = (select auth.uid()) or (select private.is_admin()));

create policy "users update own profile"
on public.profiles for update to authenticated
using (user_id = (select auth.uid()) or (select private.is_admin()))
with check (user_id = (select auth.uid()) or (select private.is_admin()));

create policy "admins manage packages"
on public.packages for all to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

create policy "public read active packages"
on public.packages for select to anon, authenticated
using (is_active or (select private.is_admin()));

create policy "admins manage purchases"
on public.purchases for all to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

create policy "users create own purchases"
on public.purchases for insert to authenticated
with check (user_id = (select auth.uid()));

create policy "users read own purchases"
on public.purchases for select to authenticated
using (user_id = (select auth.uid()) or (select private.is_admin()));

create policy "admins manage codes"
on public.access_codes for all to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

create policy "users read own codes"
on public.access_codes for select to authenticated
using (redeemed_by = (select auth.uid()) or (select private.is_admin()));

create policy "admins manage access"
on public.access_grants for all to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

create policy "users read own access"
on public.access_grants for select to authenticated
using (user_id = (select auth.uid()) or (select private.is_admin()));

create policy "admins read audit logs"
on public.audit_logs for select to authenticated
using ((select private.is_admin()));

create policy "admins add audit logs"
on public.audit_logs for insert to authenticated
with check ((select private.is_admin()));

create policy "admins manage platform settings"
on public.platform_settings for all to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

create policy "public read payment instructions"
on public.platform_settings for select to anon, authenticated
using (setting_key = 'payment' or (select private.is_admin()));
