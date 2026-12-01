# Supabase Backend

Project ID: xqqqvlohojssfuyjbtip

## Deployed Edge Functions

- `darkchain-site`: Serves the DARKCHAIN website.
- `darkchain-api`: Handles packages, purchases, code activation and access queries.

## Database

The deployed database contains:

- admin_users
- profiles
- packages
- purchases
- access_codes
- access_grants
- audit_logs
- platform_settings

Row Level Security is enabled on these tables.

## Important

The database migrations are already deployed to the Supabase project. Their original SQL files still need to be added to this repository.

Payment verification, automatic code generation and the complete admin dashboard are still under development.

Never commit service-role keys or other private credentials.
