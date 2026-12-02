create or replace function public.dc_submit_payment_txid(
  p_purchase_id uuid,
  p_txid text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_purchase public.purchases%rowtype;
  v_txid text;
begin
  if auth.uid() is null then
    raise exception 'Sign in required';
  end if;

  v_txid := lower(trim(coalesce(p_txid, '')));

  if v_txid !~ '^[0-9a-f]{64}$' then
    raise exception 'Enter a valid 64-character transaction hash';
  end if;

  select *
  into v_purchase
  from public.purchases
  where id = p_purchase_id
    and user_id = auth.uid()
  for update;

  if not found then
    raise exception 'Purchase not found';
  end if;

  if v_purchase.payment_status <> 'pending' then
    raise exception 'This purchase is not pending';
  end if;

  if v_purchase.payment_txid is not null
     and length(trim(v_purchase.payment_txid)) > 0 then
    raise exception 'A transaction ID has already been submitted';
  end if;

  if exists (
    select 1
    from public.purchases
    where lower(payment_txid) = v_txid
      and id <> p_purchase_id
  ) then
    raise exception 'This transaction ID has already been submitted';
  end if;

  update public.purchases
  set payment_txid = v_txid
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
    'purchase_transaction_submitted',
    'purchase',
    p_purchase_id::text,
    jsonb_build_object('txid', v_txid)
  );

  return jsonb_build_object(
    'success', true,
    'status', 'pending',
    'message', 'Transaction submitted for administrator verification'
  );
end;
$$;

revoke all on function public.dc_submit_payment_txid(uuid, text) from public;
grant execute on function public.dc_submit_payment_txid(uuid, text) to authenticated;
