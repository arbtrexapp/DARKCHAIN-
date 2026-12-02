create or replace function public.dc_admin_reject_purchase(
  p_purchase_id uuid,
  p_reason text default 'Payment could not be verified'
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_purchase public.purchases%rowtype;
begin
  if not exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  ) then
    raise exception 'Administrator access required';
  end if;

  select *
  into v_purchase
  from public.purchases
  where id = p_purchase_id
  for update;

  if not found then
    raise exception 'Purchase not found';
  end if;

  if v_purchase.payment_status <> 'pending' then
    raise exception 'Purchase is not awaiting verification';
  end if;

  update public.purchases
  set payment_status = 'rejected'
  where id = p_purchase_id;

  insert into public.audit_logs (
    actor_user_id,
    action,
    target_type,
    target_id,
    details
  )
  values (
    auth.uid(),
    'purchase_payment_rejected',
    'purchase',
    p_purchase_id::text,
    jsonb_build_object(
      'reason',
      coalesce(nullif(trim(p_reason), ''), 'Payment could not be verified')
    )
  );

  return jsonb_build_object(
    'success', true,
    'purchase_id', p_purchase_id,
    'status', 'rejected'
  );
end;
$$;

revoke all on function public.dc_admin_reject_purchase(uuid, text) from public;
grant execute on function public.dc_admin_reject_purchase(uuid, text) to authenticated;
