insert into public.platform_settings (
  setting_key,
  setting_value,
  updated_at
)
values (
  'payment',
  jsonb_build_object(
    'network', 'USDT TRC20',
    'receiving_address', 'TKapDkJQy8sKfS3rRYETAkGeg1tgrGq8dK'
  ),
  now()
)
on conflict (setting_key)
do update set
  setting_value = excluded.setting_value,
  updated_at = now();
