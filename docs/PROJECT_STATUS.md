# PROJECT STATUS

Last updated: 2026-12-13 by Codex

## Resume here

- Current state: phases 0–4 have local artifacts; phase 5 onward is not functionally complete. A dedicated Supabase development project and Vercel staging deployment exist. This is a preview scaffold, not a launchable roadside service.
- Exact next action: deploy and verify the PKCE callback fix, then apply and validate Supabase migrations/RLS and continue unfinished product phases. Google reaches its callback, but the first live test exposed a code-exchange bug now fixed locally.
- Local verification command: `pnpm install --frozen-lockfile`; `pnpm lint`; `pnpm --filter @atowin/shared test`; `pnpm --filter @atowin/web-app build`; web and mobile TypeScript checks; `pnpm --filter @atowin/mobile-app build`.

## Phase checklist

| Phase                            | Status             | Evidence / remaining DoD                                                                                                                                                                                                                                                                                                                                       |
| -------------------------------- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0 Scaffolding                    | built-not-verified | Monorepo, lockfile, manifests, env example and ignore rules exist. Source is in private GitHub `main` (77 files). Frozen install/formatting passed; Gitleaks remains.                                                                                                                                                                                          |
| 1 Supabase foundation            | in progress        | Dedicated `AtowIN-dev` project exists in Mumbai (`ap-south-1`, ref `qvayqsbnqifwjwsurgge`). Google provider, site URL and web callback allowlist configured; migrations, RLS tests and seed validation remain.                                                                                                                                                 |
| 2 Design system + inventories    | built-not-verified | Tokens, design notes, API inventory and 46-screen inventory exist. Functional components and full design system remain.                                                                                                                                                                                                                                        |
| 3 Auth + roles                   | in progress        | Web Google OAuth/PKCE and Android native ID-token sign-in code exist. Google Web client/provider configured and the signed-in account is a Testing-audience test user. Callback now extracts the authorization code before exchange; deploy and successful session verification remain. Role onboarding, provider OTP and Android client/signing SHA-1 remain. |
| 4 Landing page                   | built-not-verified | Responsive landing built; web build/typecheck passed. Deployed performance and screen-reader verification remain.                                                                                                                                                                                                                                              |
| 5 Fuel flow                      | in progress        | Server price RPC and estimate Edge Function scaffold exist; customer/provider/realtime/payment flow not implemented or tested.                                                                                                                                                                                                                                 |
| 6 Tow flow                       | not started        | No functional pickup/dropoff, distance pricing or request flow.                                                                                                                                                                                                                                                                                                |
| 7 Provider side                  | not started        | No functional KYC, online state, offers, location, earnings or payouts.                                                                                                                                                                                                                                                                                        |
| 8 Admin panel                    | not started        | Route placeholders only.                                                                                                                                                                                                                                                                                                                                       |
| 9 Swiggy                         | built-not-verified | Flag, mock interface, attribution notes and route placeholders exist; mock ordering flow absent. Real access is approval-gated.                                                                                                                                                                                                                                |
| 10 Remaining screens             | built-not-verified | Routes and Android shared mapping exist; most are placeholders.                                                                                                                                                                                                                                                                                                |
| 11 Unit/validation tests         | in progress        | Shared tests pass (2/2). Coverage target and backend/flow tests remain unmet. Mobile Jest reports no tests.                                                                                                                                                                                                                                                    |
| 12 Selenium/Appium/load/security | built-not-verified | Selenium/Appium/k6 scripts exist. Selenium requires deployed HTTPS `BASE_URL`; emulator is absent. No full security/load run.                                                                                                                                                                                                                                  |
| 13 Reporting/CI/CD/deploy        | in progress        | Private GitHub repo contains source; Vercel staging deployment `https://atowin-nll22381u-resolve18.vercel.app` is READY. Preview Supabase variables were added; Git connection, CI/CD and Selenium remain unverified.                                                                                                                                          |
| 14 Docs/handoff                  | in progress        | Setup and status docs exist; clean-machine onboarding remains unverified.                                                                                                                                                                                                                                                                                      |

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
- Staging deployment `https://atowin-kucsrahg6-resolve18.vercel.app` returned HTTP 200 with security headers; `/app/tow` loads but remains a placeholder. New READY staging deployment: `https://atowin-nll22381u-resolve18.vercel.app` (commit `8094747bace9fc1d00232abc36c7d3cd56ac9bab`).

## External access checked

- Supabase dashboard sign-in succeeded. Created dedicated `AtowIN-dev` in `Resolve`, Mumbai (`ap-south-1`, project ref `qvayqsbnqifwjwsurgge`). The unrelated `faultline` project (`ap-northeast-1`) remains untouched. Migrations have not been applied.
- Created private GitHub repository `ayzproffes-svg/AtowIN`; repo-scoped GitHub connector access is enabled. Uploaded 77 source/config/doc files in commit `ab2d4b246312e0def170d50cfd183ffd2020ed1c` on `main`; `.env` values and generated image were excluded.
- Created Vercel project `atowin` in `Resolve` with READY staging deployments. Preview `VITE_SUPABASE_URL` and browser-safe `VITE_SUPABASE_ANON_KEY` variables were added. Project is not Git-connected; no custom `staging` environment is configured.
- Created Google Cloud project `AtowIN OAuth` (`speedy-cargo-517612-p8`), accepted Google's required User Data Policy with approval, created Web OAuth client `AtowIN Web`, configured the Vercel origin and Supabase callback, and added the approved signed-in account as the sole Testing-audience tester. The app is in Testing; public publishing and live sign-in verification remain.
- Supabase Auth Google provider is enabled; Site URL is `https://atowin-nll22381u-resolve18.vercel.app` and `/auth/callback` is allowed on both staging hostnames. Live Google authorization reached the callback but failed code exchange before the local fix.

## Remaining blockers

- Deploy and verify Google login after the PKCE callback code fix; apply and validate migrations on `AtowIN-dev`; create/configure Android OAuth client after generating signing SHA-1.
- Maps, Razorpay, FCM, MSG91 and email provider test credentials.
- Swiggy approval/API details; keep its integration mock-only and disabled until authorized access is documented.
- Connect Vercel to GitHub/CI; staging Selenium and product-flow verification are outstanding.
- Android emulator/ADB and Gitleaks executable.

## Decisions and risks

- Master prompt takes precedence over the older client brief; see `ASSUMPTIONS.md`.
- Fuel remains feature-flagged; client must confirm licensing before launch.
- No service secrets are intentionally committed. Manual secret-pattern scan found no obvious high-risk key formats; Gitleaks remains outstanding.
- SQL, RLS, storage policies, OTP and pricing are unverified. Do not treat this app as production-ready.
- Existing cloud resources are not presumed to belong to AtowIN and were not changed.

## Session log

- 2026-12-13: reconciled the stale tracker, added accessible mobile navigation, honored the fuel feature flag in landing entry points, formatted code, and fixed workflow YAML syntax. Web build, Android JS export, TypeScript checks, shared tests and Prettier passed. `pnpm -r test` stopped because no deployed HTTPS `BASE_URL` exists; mobile Jest has no tests. Audit refresh failed because npm registry DNS was unavailable.
- 2026-12-13: connected to Supabase dashboard after user approval to share basic profile information. Inspected the existing project list read-only; found only unrelated `faultline` (`ap-northeast-1`). GitHub had no accessible repositories; Vercel had no AtowIN project. Supabase plugin remains uninstalled.
- 2026-12-13: created `AtowIN-dev` in Mumbai, private GitHub repo `ayzproffes-svg/AtowIN`, Vercel project `atowin`, and a READY staging preview. Confirmed `/` and `/app/tow` render. Google web/Android sign-in code is present; provider credentials and an end-to-end login are not configured. Updated SQL security changes are local only and have not been applied.
- 2026-12-13: uploaded 77 project files to private GitHub `main` (`ab2d4b2`). Created Google Cloud project `AtowIN OAuth` after user confirmation and began OAuth consent-screen configuration. Waiting for confirmation before accepting Google's required User Data Policy. Web production build and web/mobile TypeScript checks completed successfully. OAuth client creation and Supabase provider setup remain.
- 2026-12-13: completed Google Web OAuth client and consent Testing setup with user approval, enabled the Supabase Auth provider, saved the staging Site URL and `/auth/callback` allowlist, and added the approved signed-in account as the sole tester. Vercel staging deployment from Git commit `8094747` is READY at `https://atowin-nll22381u-resolve18.vercel.app`. End-to-end login remains unverified; unfinished phase work is listed above.
- 2026-12-13: live Google OAuth reached the configured staging callback, exposing that the web callback passed the full URL instead of its `code` parameter to Supabase. Updated `web-app/src/App.tsx` to exchange the parsed code; web production build passed. This fix is local and must be uploaded/deployed before retesting.

