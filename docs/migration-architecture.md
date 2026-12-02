# Architecture: FitBot → Telegram Serverless

## Inspected source baseline
The supplied project is a Python application using aiogram 3 and aiohttp. Production persistence uses Supabase PostgreSQL. The Mini App is static HTML/CSS/JavaScript and currently calls REST-style `/api/...` routes with `X-Init-Data`.

The source has six Telegram handler modules, thirty service modules, a scheduler, a database layer, 94 registered aiohttp routes, Supabase SQL migrations, and a large Mini App.

## Target runtime
- Deployed modules live only in `tgcloud/schema.js`, `tgcloud/lib/`, `tgcloud/handlers/`, and `tgcloud/endpoints/`.
- One handler module maps to each Telegram update type.
- Mini App calls named endpoints via `Telegram.WebApp.Serverless.call`.
- Endpoint caller identity is Telegram-verified and exposed as `ctx.initData.user`.
- Built-in SDK exposes Telegram Bot API, outbound HTTP, and persistent SQLite.
- Runtime modules cannot import npm packages or Node built-ins; there is no filesystem or documented `process.env`.
- SQLite foreign-key enforcement is disabled; validate ownership and relations in application code.
- Code push and DB migration are separate and must be reviewed separately.

## Data migration
Supabase PostgreSQL and Serverless SQLite are different databases. Nothing copies production rows automatically. Keep Supabase and backups unchanged, map all tables/columns, export a consistent snapshot, convert types, import, then reconcile row counts and critical invariants. Test rollback before switching. The initial schema here is partial and must not replace production data.

## External credentials
Serverless supports outbound HTTP, but the public documentation reviewed for this migration does not specify a supported general-purpose secret/environment-variable workflow for arbitrary provider API keys. Do not hardcode Gemini or Supabase keys. Confirm the supported mechanism before moving AI scanning, AI coaching or Supabase REST access.

## Mini App
The existing client uses dozens of REST routes plus FormData uploads. It must be refactored to use named Serverless endpoints; image uploads need a bounded binary transfer design. Static hosting remains disabled until endpoint parity and tests pass.

## Scheduler
The Python app starts a background scheduler. Serverless executes handlers on demand; the reviewed public docs do not document a direct always-on scheduler replacement. Reminders, plan refreshes and recurring jobs need a supported trigger design.

## Payments
Existing Telegram Stars flows require a separate migration and tests for invoices, pre-checkout validation, successful-payment handling, idempotency, renewals, cancellation and support. This starter enables no new payment flow. Commercial operation must be overseen by the project's adult owner/operator and follow Telegram's rules.
