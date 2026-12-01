create or replace function public.dc_activate_code(p_code text)
returns jsonb
language plpgsql
security definer
set search_path = public, private, extensions
as $$
declare
  v_user_id uuid := auth.uid();
  v_code_hash text;
  v_code public.access_codes%rowtype;
  v_purchase public.purchases%rowtype;
  v_package public.packages%rowtype;
  v_grant_id uuid;
  v_expires_at timestamptz;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  v_code_hash := encode(
    digest(upper(trim(p_code)), 'sha256'),
    'hex'
  );

  select * into v_code
  from public.access_codes
  where code_hash = v_code_hash
  for update;

  if not found then
    raise exception 'Invalid access code';
  end if;

  if v_code.redeemed_at is not null then
    raise exception 'Access code already used';
  end if;

  select * into v_purchase
  from public.purchases
  where id = v_code.purchase_id
    and payment_status = 'verified';

  if not found then
    raise exception 'Purchase is not verified';
  end if;

  if v_purchase.user_id <> v_user_id then
    raise exception 'This code belongs to another account';
  end if;

  select * into v_package
  from public.packages
  where id = v_purchase.package_id
    and is_active = true;

  if not found then
    raise exception 'Package is unavailable';
  end if;

  v_expires_at := now() + make_interval(secs => v_package.duration_seconds);

  insert into public.access_grants (
    user_id,
    purchase_id,
    package_id,
    starts_at,
    expires_at,
    status
  )
  values (
    v_user_id,
    v_purchase.id,
    v_package.id,
    now(),
    v_expires_at,
    'active'
  )
  returning id into v_grant_id;

  update public.access_codes
  set redeemed_at = now(),
      redeemed_by = v_user_id
  where id = v_code.id;

  insert into public.audit_logs (
    actor_user_id,
    action,
    entity_type,
    entity_id,
    details
  )
  values (
    v_user_id,
    'access_code_activated',
    'access_grant',
    v_grant_id,
    jsonb_build_object('package_id', v_package.id)
  );

  return jsonb_build_object(
    'success', true,
    'grant_id', v_grant_id,
    'expires_at', v_expires_at
  );
end;
$$;

create or replace function public.dc_admin_set_access_status(
  p_grant_id uuid,
  p_status text
)
returns jsonb
language plpgsql
security definer
set search_path = public, private
as $$
begin
  if not private.is_admin() then
    raise exception 'Administrator access required';
  end if;

  if p_status not in ('active', 'frozen', 'banned', 'terminated') then
    raise exception 'Invalid access status';
  end if;

  update public.access_grants
  set status = p_status,
      updated_at = now()
  where id = p_grant_id;

  if not found then
    raise exception 'Access grant not found';
  end if;

  insert into public.audit_logs (
    actor_user_id,
    action,
    entity_type,
    entity_id,
    details
  )
  values (
    auth.uid(),
    'access_status_changed',
    'access_grant',
    p_grant_id,
    jsonb_build_object('status', p_status)
  );

  return jsonb_build_object('success', true);
end;
$$;

create or replace function public.dc_admin_extend_access(
  p_grant_id uuid,
  p_extra_seconds integer
)
returns jsonb
language plpgsql
security definer
set search_path = public, private
as $$
begin
  if not private.is_admin() then
    raise exception 'Administrator access required';
  end if;

  if p_extra_seconds < 1 or p_extra_seconds > 31536000 then
    raise exception 'Extension must be between 1 second and 1 year';
  end if;

  update public.access_grants
  set expires_at = greatest(expires_at, now())
                  + make_interval(secs => p_extra_seconds),
      status = 'active',
      updated_at = now()
  where id = p_grant_id;

  if not found then
    raise exception 'Access grant not found';
  end if;

  insert into public.audit_logs (
    actor_user_id,
    action,
    entity_type,
    entity_id,
    details
  )
  values (
    auth.uid(),
    'access_extended',
    'access_grant',
    p_grant_id,
    jsonb_build_object('extra_seconds', p_extra_seconds)
  );

  return jsonb_build_object('success', true);
end;
$$;
