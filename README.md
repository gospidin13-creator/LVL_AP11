# FitBot — Level Up 11

Separate migration workspace for preparing FitBot for Telegram Serverless. This does not replace the live Render bot yet.

## First migration slice
- SDK-only Telegram Serverless project structure.
- Telegram user registration and basic `/start`, `/help`, `/support`, `/terms`, `/privacy`, and `/app` handlers.
- Callback-query starter menu.
- Authenticated `getBootstrap` endpoint using Telegram-verified `ctx.initData.user`.
- Minimal initial SQLite schema and local validation.

## Not yet feature-complete
Workout planning/logging, food diary/scanner, AI, water, analytics, profiles, social features, Battle Pass/seasons, FitCoins/shop, reminders, admin tools, Stars payments, full Mini App API, and production data migration remain to be ported and tested.

## Runtime rules
Serverless runtime modules live only inside `tgcloud/`. They may import only `sdk` or relative project modules ending in `.js`; no npm packages, Node built-ins, filesystem, or `process.env` are available in the runtime. Never hardcode provider credentials.

The legacy Mini App must not be deployed until its existing `fetch('/api/...')` transport is migrated to `Telegram.WebApp.Serverless.call`. The current Supabase PostgreSQL database must not be reset or replaced until an export/import and reconciliation plan is tested.

## Local checks
```bash
npm install
npm run check
npm test
```

See `docs/migration-status.md` and `docs/migration-architecture.md` for the migration plan and release gates.
