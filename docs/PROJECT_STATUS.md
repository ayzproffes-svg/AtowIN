# PROJECT STATUS

Last updated: 2026-12-13 by Codex

## Resume here

- Current state: phases 0–4 have local artifacts; phase 5 onward is not functionally complete. A dedicated Supabase development project and Vercel staging deployment exist. This is a preview scaffold, not a launchable roadside service.
- Exact next action: configure Google OAuth credentials in Google Cloud and Supabase Auth, then add the public Supabase URL/anon key to Vercel and redeploy. OAuth client creation is awaiting user confirmation because it creates persistent credentials.
- Local verification command: `pnpm install --frozen-lockfile`; `pnpm lint`; `pnpm --filter @atowin/shared test`; `pnpm --filter @atowin/web-app build`; web and mobile TypeScript checks; `pnpm --filter @atowin/mobile-app build`.

## Phase checklist

| Phase                            | Status             | Evidence / remaining DoD                                                                                                                                                                      |
| -------------------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0 Scaffolding                    | built-not-verified | Monorepo, lockfile, manifests, env example and ignore rules exist. Frozen install and formatting passed. Gitleaks and baseline repository source upload remain.                               |
| 1 Supabase foundation            | in progress        | Dedicated `AtowIN-dev` project exists in Mumbai (`ap-south-1`, ref `qvayqsbnqifwjwsurgge`). Migrations, RLS tests, Auth provider configuration and seed validation remain.                    |
| 2 Design system + inventories    | built-not-verified | Tokens, design notes, API inventory and 46-screen inventory exist. Functional components and full design system remain.                                                                       |
| 3 Auth + roles                   | built-not-verified | Web Google OAuth/PKCE and Android native ID-token sign-in code exist. Google OAuth client/provider configuration, role onboarding, provider OTP and end-to-end sign-in remain.                |
| 4 Landing page                   | built-not-verified | Responsive landing built; web build/typecheck passed. Deployed performance and screen-reader verification remain.                                                                             |
| 5 Fuel flow                      | in progress        | Server price RPC and estimate Edge Function scaffold exist; customer/provider/realtime/payment flow not implemented or tested.                                                                |
| 6 Tow flow                       | not started        | No functional pickup/dropoff, distance pricing or request flow.                                                                                                                               |
| 7 Provider side                  | not started        | No functional KYC, online state, offers, location, earnings or payouts.                                                                                                                       |
| 8 Admin panel                    | not started        | Route placeholders only.                                                                                                                                                                      |
| 9 Swiggy                         | built-not-verified | Flag, mock interface, attribution notes and route placeholders exist; mock ordering flow absent. Real access is approval-gated.                                                               |
| 10 Remaining screens             | built-not-verified | Routes and Android shared mapping exist; most are placeholders.                                                                                                                               |
| 11 Unit/validation tests         | in progress        | Shared tests pass (2/2). Coverage target and backend/flow tests remain unmet. Mobile Jest reports no tests.                                                                                   |
| 12 Selenium/Appium/load/security | built-not-verified | Selenium/Appium/k6 scripts exist. Selenium requires deployed HTTPS `BASE_URL`; emulator is absent. No full security/load run.                                                                 |
| 13 Reporting/CI/CD/deploy        | in progress        | Private GitHub repo and Vercel project exist. Vercel staging deployment is READY and serves the SPA. Source has not yet been uploaded/connected to GitHub; CI/CD and Selenium are unverified. |
| 14 Docs/handoff                  | in progress        | Setup and status docs exist; clean-machine onboarding remains unverified.                                                                                                                     |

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
- Staging deployment `https://atowin-kucsrahg6-resolve18.vercel.app` returned HTTP 200 with security headers; `/app/tow` loads but remains a placeholder.

## External access checked

- Supabase dashboard sign-in succeeded. Created dedicated `AtowIN-dev` in `Resolve`, Mumbai (`ap-south-1`, project ref `qvayqsbnqifwjwsurgge`). The unrelated `faultline` project (`ap-northeast-1`) remains untouched. Migrations have not been applied.
- Created private GitHub repository `ayzproffes-svg/AtowIN`; repo-scoped GitHub connector access is enabled. Repository currently has no source files uploaded.
- Created Vercel project `atowin` in `Resolve` and a READY staging deployment at `https://atowin-kucsrahg6-resolve18.vercel.app`. Project is not connected to GitHub and has no Supabase environment variables.
- Created the dedicated Google Cloud project `AtowIN OAuth` (`speedy-cargo-517612-p8`). Consent-screen setup is in progress; support-email selection is waiting on user approval. No OAuth client or client secret exists yet.

## Remaining blockers

- Apply and validate migrations on `AtowIN-dev`; Google OAuth client/provider configuration; Android OAuth client requires signing SHA-1.
- Maps, Razorpay, FCM, MSG91 and email provider test credentials.
- Swiggy approval/API details; keep its integration mock-only and disabled until authorized access is documented.
- Upload source to the private GitHub repository and connect CI/CD; Vercel staging URL exists but Selenium and product-flow verification are outstanding.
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
- 2026-12-13: created Google Cloud project `AtowIN OAuth` after user confirmation, and began OAuth consent-screen configuration. Web production build and web/mobile TypeScript checks completed successfully. OAuth client creation and Supabase provider setup remain.
