# Level Up 11 — feature porting plan

This plan ports behaviour in vertical slices rather than creating 94 empty endpoint shells. A route is only considered migrated after its data rules, authorization, error cases and Mini App caller are tested.

## Phase 0 — migration safety and runtime foundation
- [x] Separate repository and legacy reference snapshot in the working archive.
- [x] Serverless-only starter modules, user upsert and basic commands.
- [x] Verified-user bootstrap endpoint.
- [x] Basic runtime import checker and unit tests.
- [ ] Confirm CLI schema validation and Serverless access when waitlist is lifted.
- [ ] Confirm safe provider-secret mechanism before enabling external AI or Supabase access.

## Phase 1 — identity, onboarding and core state
- [ ] Telegram-verified identity and user profile settings.
- [ ] Onboarding state machine with age-aware experience.
- [ ] Home summary and profile state.

## Phase 2 — training core
- [ ] AI training plans and weekly refresh.
- [ ] Exercise library, workout sessions and set logging.
- [ ] Progression, calendar, rest days and reminders.
- [ ] Training history, personal records and analytics.

## Phase 3 — nutrition and wellness
- [ ] Manual food diary, editing, saved meals and recipes.
- [ ] Barcode and photo analysis after secure provider credentials and bounded image transfer are resolved.
- [ ] Water and metrics history.
- [ ] Under-18 experience must not set calorie/macronutrient targets or weight-change goals.

## Phase 4 — progression and social systems
- [ ] XP, levels, achievements and streaks.
- [ ] Seasons and free/premium Battle Pass tracks.
- [ ] FitCoins, shop, cosmetics and inventory.
- [ ] Friends, requests, chats, reports and social features.
- [ ] AI companion and speech, subject to provider credential and safety review.
- [x] Family feature excluded; do not port its API or UI.

## Phase 5 — payments, admin and operations
- [ ] Telegram Stars invoices, pre-checkout, successful-payment handling and idempotency.
- [ ] Premium entitlement, cancellation and renewal reconciliation.
- [ ] Admin tools and upload review.
- [ ] Reminders and scheduled jobs using a supported Serverless trigger design.

## Phase 6 — Mini App parity and release
- [ ] Replace legacy REST fetch calls with named Telegram Serverless endpoints.
- [ ] Port uploads without unbounded payloads.
- [ ] Enable static hosting only after every required client call is mapped.
- [ ] Test all flows against a disposable test bot and non-production database.
- [ ] Reconcile data and payment entitlements; rehearse rollback.
- [ ] Cut over only after explicit approval.

## Non-negotiable safeguards
- Do not change the live bot token or webhook during preparation.
- Do not disable Render or alter production Supabase.
- Never commit API keys, bot tokens, payment credentials or production user data.
- Do not mark a feature complete merely because a placeholder endpoint responds.
