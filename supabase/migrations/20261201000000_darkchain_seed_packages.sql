insert into public.packages (
  name,
  price_usd,
  duration_seconds,
  access_level,
  features,
  is_active,
  sort_order
)
values
(
  '1 Hour Access',
  100,
  3600,
  'limited',
  '{"level":"limited"}'::jsonb,
  true,
  1
),
(
  '24 Hours Access',
  250,
  86400,
  'limited',
  '{"level":"limited"}'::jsonb,
  true,
  2
),
(
  '1 Month Access',
  500,
  2592000,
  'unlimited',
  '{"level":"unlimited","all_features":true}'::jsonb,
  true,
  3
)
on conflict (name)
do update set
  price_usd = excluded.price_usd,
  duration_seconds = excluded.duration_seconds,
  access_level = excluded.access_level,
  features = excluded.features,
  is_active = excluded.is_active,
  sort_order = excluded.sort_order;
