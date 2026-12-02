# Level Up 11 — coding guide

This is the staged JavaScript migration of FitBot to Telegram Serverless.

## Runtime rules
1. Only JavaScript modules in `tgcloud/schema.js`, `tgcloud/lib/`, `tgcloud/handlers/`, and `tgcloud/endpoints/` are deployed.
2. Runtime imports are restricted to `sdk`, its submodules, and relative project modules ending in `.js`.
3. Do not use Node built-ins, npm packages, filesystem APIs, subprocesses, or `process.env` inside `tgcloud/`.
4. Await every database query.
5. Serverless SQLite has no foreign-key enforcement. Check ownership and relationships in application code.
6. In Mini App endpoints, take the caller only from Telegram-verified `ctx.initData.user`, never from browser-supplied user IDs.
7. Never commit bot tokens, CLI tokens, Gemini keys, Supabase keys, payment credentials, or user data.
8. Do not hardcode secrets. Confirm Telegram's supported provider-secret storage before enabling external AI/database integrations.
9. Keep production Render and Supabase intact until feature parity, data reconciliation, payment tests, and rollback rehearsal pass.
10. Do not use `tgcloud push --force` or destructive migrations without review.

## Workflow
- Port one feature slice at a time and update `docs/migration-status.md`.
- Treat the uploaded Python source snapshot as a read-only reference.
- Keep static Mini App hosting disabled until its API transport is migrated.
- Run `npm run check` and `npm test` before commits.
- Do not deploy to the live bot before explicit cutover approval.
