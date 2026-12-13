# PROJECT STATUS

Last updated: 2026-12-13 by Codex (Supabase dev schema applied)

## Resume here

- Current state: phases 0–4 have local artifacts; phase 5 onward is not functionally complete. A dedicated Supabase development project and Vercel staging deployment exist. This is a preview scaffold, not a launchable roadside service.
- Exact next action: implement onboarding and customer tow/fuel flows against the applied schema, then continue unfinished product phases. Google web OAuth/PKCE now succeeds on the stable staging URL and reaches the onboarding route; onboarding itself remains a placeholder.
- Local verification command: `pnpm install --frozen-lockfile`; `pnpm lint`; `pnpm --filter @atowin/shared test`; `pnpm --filter @atowin/web-app build`; web and mobile TypeScript checks; `pnpm --filter @atowin/mobile-app build`.

## Phase checklist

| Phase                            | Status             | Evidence / remaining DoD                                                                                                                                                                                                                                                                                                                                     |
| -------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 0 Scaffolding                    | built-not-verified | Monorepo, lockfile, manifests, env example and ignore rules exist. Source is in private GitHub `main` (77 files). Frozen install/formatting passed; Gitleaks remains.                                                                                                                                                                                        |
| 1 Supabase foundation            | in progress        | Dedicated `AtowIN-dev` project exists in Mumbai (`ap-south-1`, ref `qvayqsbnqifwjwsurgge`). Google provider, site URL and web callback allowlist configured; all 3 migrations applied, 14 public tables have RLS enabled, 3 server functions and 2 private evidence buckets exist, and versions are recorded. RLS behavior tests and seed validation remain. |
| 2 Design system + inventories    | built-not-verified | Tokens, design notes, API inventory and 46-screen inventory exist. Functional components and full design system remain.                                                                                                                                                                                                                                      |
| 3 Auth + roles                   | in progress        | Web Google OAuth/PKCE succeeds on stable staging and created a Google Social user in Supabase; the callback exchanges the authorization code and routes to `/onboarding`. Phone onboarding now validates/saves an Indian mobile number and routes to the customer dashboard. Role provisioning, provider OTP, separate Android client/signing SHA-1 remain.  |
| 4 Landing page                   | built-not-verified | Responsive landing built; web build/typecheck passed. Deployed performance and screen-reader verification remain.                                                                                                                                                                                                                                            |
| 5 Fuel flow                      | in progress        | Server price RPC and estimate Edge Function scaffold exist; customer/provider/realtime/payment flow not implemented or tested.                                                                                                                                                                                                                               |
| 6 Tow flow                       | in progress        | Web customer request form submits to Supabase and starts dispatch through the transition RPC. Server-only price estimate is not yet connected; a development request successfully reached `searching`; an approved online provider account is required for positive acceptance testing. Price preview/map pin are explicitly absent and no payment is taken. |
| 7 Provider side                  | in progress        | Web dispatch list is backed by a server RPC limited to matching approved online providers; acceptance uses the row-locking RPC. KYC, phone verification, provider onboarding/approval UI, online toggle and positive two-account acceptance test remain.                                                                                                     |
| 8 Admin panel                    | in progress        | Role-gated console reads all service requests, counts states and refreshes every 15 seconds. Additional admin workflows (provider review, pricing, disputes) still need implementation.                                                                                                                                                                      |
| 9 Swiggy                         | built-not-verified | Flag, mock interface, attribution notes and route placeholders exist; mock ordering flow absent. Real access is approval-gated.                                                                                                                                                                                                                              |
| 10 Remaining screens             | built-not-verified | Routes and Android shared mapping exist; most are placeholders.                                                                                                                                                                                                                                                                                              |
| 11 Unit/validation tests         | in progress        | Shared tests pass (2/2). Coverage target and backend/flow tests remain unmet. Mobile Jest reports no tests.                                                                                                                                                                                                                                                  |
| 12 Selenium/Appium/load/security | built-not-verified | Selenium/Appium/k6 scripts exist. Selenium requires deployed HTTPS `BASE_URL`; emulator is absent. No full security/load run.                                                                                                                                                                                                                                |
| 13 Reporting/CI/CD/deploy        | in progress        | Private GitHub repo contains source; Vercel staging deployment `https://atowin-resolve18.vercel.app` is READY. Preview Supabase variables were added; Git connection, CI/CD and Selenium remain unverified.                                                                                                                                                  |
| 14 Docs/handoff                  | in progress        | Setup and status docs exist; clean-machine onboarding remains unverified.                                                                                                                                                                                                                                                                                    |

## Screen status

See [SCREEN_STATUS.md](SCREEN_STATUS.md) for all 46 rows. All are route scaffolds/placeholders on web and Android. Inventory test IDs are plans, not execution evidence.

## Verified locally

- `pnpm install --frozen-lockfile` succeeded earlier.
- `pnpm lint` passed after formatting and fixing workflow YAML syntax.
- `pnpm --filter @atowin/shared test`: passed, 2 tests.
- Web production build passed; web and mobile TypeScript checks completed successfully.
- Expo Android JavaScript bundle export passed; this is not an APK build.
- Reporting fixture checks, JS syntax checks and inventory uniqueness checks passed earlier.
- Earlier production dependency audit reported zero critical and 6 advisories (1 low, 5 moderate). Refresh failed with npm registry DNS error (ENOTFOUND).
- Full `pnpm -r test` is blocked by Selenium's requirement for a deployed HTTPS `BASE_URL`; mobile Jest reports no tests.
- Staging deployment `https://atowin-resolve18.vercel.app` previously READY from commit `db6618d1d6cd3e5ddf321a6a30ef575c90b12ae7`; `/login` and Google OAuth callback were verified through to `/onboarding`. `/app/tow` remains a placeholder. Supabase dev migrations 001–004 applied and verified through SQL editor on 2026-12-13.

## External access checked

- Supabase dashboard sign-in succeeded. Created dedicated `AtowIN-dev` in `Resolve`, Mumbai (`ap-south-1`, project ref `qvayqsbnqifwjwsurgge`). The unrelated `faultline` project (`ap-northeast-1`) remains untouched. Applied migrations `202612130001`–`003`; verified 14 RLS-enabled public tables, 3 server functions, 2 private storage buckets, and all 3 recorded migration versions; the existing Google test user now has a customer `profiles` row.
- Created private GitHub repository `ayzproffes-svg/AtowIN`; repo-scoped GitHub connector access is enabled. Uploaded 77 source/config/doc files in commit `ab2d4b246312e0def170d50cfd183ffd2020ed1c` on `main`; `.env` values and generated image were excluded.
- Created Vercel project `atowin` in `Resolve`; its stable staging alias is `https://atowin-resolve18.vercel.app`. Preview `VITE_SUPABASE_URL` and browser-safe `VITE_SUPABASE_ANON_KEY` variables were added. Project is now Git-connected to the private AtowIN repository. Production Supabase browser variables were added; latest Git deployment `a85af9f` is READY at `https://atowin-8yhkuzdva-resolve18.vercel.app` and the stable alias now serves the updated app. Google login session and customer request screen were verified.
- Created Google Cloud project `AtowIN OAuth` (`speedy-cargo-517612-p8`), accepted Google's required User Data Policy with approval, created Web OAuth client `AtowIN Web`, configured the Vercel origin and Supabase callback, and added the approved signed-in account as the sole Testing-audience tester. The app is in Testing; public publishing/verification remains.
- Supabase Auth Google provider is enabled; Site URL is `https://atowin-resolve18.vercel.app`, with `/auth/callback` allowed on the stable alias and the prior deployment origins. Google Web OAuth origin includes the stable alias. End-to-end test created a Google Social user and redirected to `/onboarding`.

## Remaining blockers

- Test RLS policies and price/transition RPCs with seeded records; implement actual onboarding and role access; create/configure Android OAuth client after generating signing SHA-1.
- Maps, Razorpay, FCM, MSG91 and email provider test credentials; configure zone pricing through the admin/database before displaying final prices.
- Swiggy approval/API details; keep its integration mock-only and disabled until authorized access is documented.
- Connect Vercel to GitHub/CI; staging Selenium and product-flow verification are outstanding.
- Android emulator/ADB and Gitleaks executable.

## Decisions and risks

- Master prompt takes precedence over the older client brief; see `ASSUMPTIONS.md`.
- Fuel remains feature-flagged; client must confirm licensing before launch.
- No service secrets are intentionally committed. Manual secret-pattern scan found no obvious high-risk key formats; Gitleaks remains outstanding.
- Schema, configured RLS policies, private storage buckets, lifecycle RPC, provider request feed and pricing RPC are applied on dev. Their access behavior, OTP lifecycle, pricing against seeded zones/rules, and Edge Function integration are not tested. Do not treat this app as production-ready.
- Existing cloud resources are not presumed to belong to AtowIN and were not changed.

## Session log

- 2026-12-13: reconciled the stale tracker, added accessible mobile navigation, honored the fuel feature flag in landing entry points, formatted code, and fixed workflow YAML syntax. Web build, Android JS export, TypeScript checks, shared tests and Prettier passed. `pnpm -r test` stopped because no deployed HTTPS `BASE_URL` exists; mobile Jest has no tests. Audit refresh failed because npm registry DNS was unavailable.
- 2026-12-13: connected to Supabase dashboard after user approval to share basic profile information. Inspected the existing project list read-only; found only unrelated `faultline` (`ap-northeast-1`). GitHub had no accessible repositories; Vercel had no AtowIN project. Supabase plugin remains uninstalled.
- 2026-12-13: created `AtowIN-dev` in Mumbai, private GitHub repo `ayzproffes-svg/AtowIN`, Vercel project `atowin`, and a READY staging preview. Confirmed `/` and `/app/tow` render. Google web/Android sign-in code is present; provider credentials and an end-to-end login are not configured. Updated SQL security changes are local only and have not been applied.
- 2026-12-13: uploaded 77 project files to private GitHub `main` (`ab2d4b2`). Created Google Cloud project `AtowIN OAuth` after user confirmation and began OAuth consent-screen configuration. Waiting for confirmation before accepting Google's required User Data Policy. Web production build and web/mobile TypeScript checks completed successfully. OAuth client creation and Supabase provider setup remain.
- 2026-12-13: completed Google Web OAuth client and consent Testing setup with user approval, enabled the Supabase Auth provider, saved the staging Site URL and `/auth/callback` allowlist, and added the approved signed-in account as the sole tester. Vercel staging deployment from Git commit `8094747` is READY at `https://atowin-resolve18.vercel.app`. End-to-end login remains unverified; unfinished phase work is listed above.
- 2026-12-13: fixed the PKCE callback to exchange the parsed authorization code, corrected Vercel Vite output directory, deployed commit `db6618d` to READY staging, and moved Supabase Site URL/callback plus Google JavaScript origin to the stable staging alias. Completed a live Google sign-in; Supabase lists the authenticated Google Social user and staging routes to `/onboarding`.

- 2026-12-13: applied the three Supabase migrations to dedicated AtowIN-dev through its SQL editor, registered versions, and verified 14 RLS-enabled public tables, 3 server functions, and 2 private evidence buckets. Placeholder onboarding/service screens remain; no live service transactions are possible yet.

- 2026-12-13: checked the pre-existing Google auth user after migration, found no profile row because it predated the new-auth trigger, and backfilled only that user as a default customer using Supabase auth metadata. Verified one row was inserted; admin role was not set.

- 2026-12-13: added web request submission and approved-provider dispatch/acceptance screens, applied migration 004 to dev, and connected Vercel to the private GitHub repo. Web production build, TypeScript check, lint and shared tests (2/2) passed. Login check found missing Production Supabase variables; copied existing browser-safe Preview values into Production and triggered a new deploy by updating status. Customer request creation was exercised on AtowIN-dev (test request `dabd605a-c72d-4fd1-ad7e-aa2f51550751`) and returned searching; provider endpoint correctly rejected the customer account with `approved online provider required`. Positive provider acceptance remains unverified because no approved provider account exists. Login direct route resolves the existing session to onboarding; login previously showed missing config until Production env vars were added and latest deployment completed.

- 2026-12-13: added working phone onboarding, customer dashboard, provider home, demo payment states, role-gated admin request monitor, OpenStreetMap embed with visible attribution, and installable web app metadata (manifest, icons, service worker). Added automated screenshot/site-map generator for all 46 routes. Local web build, tsc, lint and shared tests passed. Android SDK/ADB are not installed, so no native APK can be built on this workstation; Android installs through the browser as a PWA when supported.
