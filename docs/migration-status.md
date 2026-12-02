# Migration status — Level Up 11

Source baseline: uploaded `LVL_AP-main` snapshot dated 2026-11-30.

Legend: [x] included in the starter; [~] inventoried/planned; [ ] not yet ported or verified.

## Included in the starter
- [x] Separate migration workspace; live Render bot left untouched.
- [x] SDK-only Serverless layout.
- [x] Telegram user upsert.
- [x] Basic /start, /help, /support, /terms, /privacy, /app responses.
- [x] Starter callback-query menu.
- [x] Authenticated getBootstrap endpoint using ctx.initData.user.
- [x] Initial SQLite schema and local checks.

## Not yet ported
- [ ] Onboarding and profile setup.
- [ ] AI training plans, workout logging, calendar, exercise library, adaptive progression.
- [ ] Food diary, manual editing, recipes/favourites, barcode lookup, photo scanner, quota accounting.
- [ ] Water and metrics history.
- [ ] XP, levels, achievements, streaks, seasons, Battle Pass, team challenges.
- [ ] Profiles, cosmetics, inventory, shop, FitCoins.
- [ ] Friends, requests, blocks, chats, reports, social sparks.
- [ ] AI companion and speech.
- [ ] Admin tools and profile-upload review.
- [x] Family feature explicitly excluded from the new version; legacy family routes are reference-only.
- [ ] Telegram Stars subscriptions, invoice flow, pre-checkout, successful payments, cancellation, renewals.
- [ ] Reminders, weekly scheduler, referrals and recurring jobs.
- [ ] Full Mini App and all current API routes.
- [ ] Complete schema translation and production data export/import.

## Route inventory
The current aiohttp backend registers **94 routes**. Exact route registration and corresponding handler names are recorded in the source snapshot at `legacy-reference/LVL_AP-main/webapp/server.py`. Use `docs/source-inventory.md` in the complete working archive as the generated list. An endpoint returning a placeholder is not feature parity.

## Blockers to resolve
1. Confirm a supported secure storage mechanism for Gemini and Supabase credentials; never hardcode keys.
2. Choose a supported trigger model to replace the current long-running scheduler.
3. Decide whether Supabase PostgreSQL remains primary or data moves to built-in SQLite.
4. Design bounded binary upload for scanner/profile image features.
5. Map and reconcile every table, subscription, payment record, FitCoins balance, XP, Battle Pass progress and user history before cutover.

## Cutover rule
No live webhook, Render, production Supabase, or payment-setting change until all feature slices, regression tests, data reconciliation and rollback rehearsal pass.
