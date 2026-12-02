create or replace function public.dc_admin_verify_purchase(
  p_purchase_id uuid
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_purchase public.purchases%rowtype;
  v_code text;
  v_code_id uuid;
begin
  if not exists (
    select 1 from public.admin_users
    where user_id = auth.uid()
  ) then
    raise exception 'Administrator access required';
  end if;

  select * into v_purchase
  from public.purchases
  where id = p_purchase_id
  for update;

  if not found then
    raise exception 'Purchase not found';
  end if;

  if v_purchase.payment_status <> 'pending'
     or v_purchase.payment_txid is null
     or length(trim(v_purchase.payment_txid)) = 0 then
    raise exception 'Purchase is not awaiting verification';
  end if;

  v_code := upper(encode(extensions.gen_random_bytes(16), 'hex'));

  update public.purchases
  set payment_status = 'verified',
      verified_at = now()
  where id = p_purchase_id;

  insert into public.access_codes (
    purchase_id,
    code_hash,
    code_hint
  )
  values (
    p_purchase_id,
    encode(extensions.digest(v_code, 'sha256'), 'hex'),
    right(v_code, 4)
  )
  returning id into v_code_id;

  insert into public.audit_logs (
    actor_user_id,
    action,
    target_type,
    target_id,
    details
  )
  values (
    auth.uid(),
    'purchase_payment_verified',
    'purchase',
    p_purchase_id::text,
    jsonb_build_object('access_code_id', v_code_id)
  );

  return jsonb_build_object(
    'success', true,
    'access_code', v_code
  );
end;
$$;

revoke all on function public.dc_admin_verify_purchase(uuid) from public;
grant execute on function public.dc_admin_verify_purchase(uuid) to authenticated;
