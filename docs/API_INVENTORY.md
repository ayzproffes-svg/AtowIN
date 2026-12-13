# API inventory

All privileged operations must be Edge Functions or guarded database RPCs. Browser/mobile clients use only Supabase anon/publishable credentials plus user JWTs. This inventory separates implemented endpoints from planned integrations.

| API / function                           | Method | Auth             | Roles                                          | Purpose                                              | State                                           |
| ---------------------------------------- | ------ | ---------------- | ---------------------------------------------- | ---------------------------------------------------- | ----------------------------------------------- |
| `POST /functions/v1/estimate-price`      | POST   | JWT              | customer                                       | Server-only tow/fuel estimate from active zone rules | implemented; not end-to-end verified            |
| `POST /functions/v1/create-request`      | POST   | JWT              | customer                                       | Validate request and create `requested` job          | planned                                         |
| `POST /functions/v1/match-provider`      | POST   | service/internal | server                                         | PostGIS nearest-provider matching and 30s cascade    | planned                                         |
| `POST /functions/v1/transition-request`  | POST   | JWT              | assigned provider/customer/admin by transition | Validated request state transition                   | planned                                         |
| `POST /functions/v1/verify-job-otp`      | POST   | JWT              | assigned provider                              | Start job after hashed OTP verification/limits       | planned                                         |
| `POST /functions/v1/razorpay-webhook`    | POST   | signature        | server                                         | Verify signature and reconcile payment               | planned                                         |
| `POST /functions/v1/provider-phone-otp`  | POST   | JWT              | provider                                       | MSG91 rate-limited verification request              | planned                                         |
| `POST /functions/v1/provider-kyc-upload` | POST   | JWT              | provider                                       | Issue constrained private storage upload             | planned                                         |
| `rpc/apply_for_provider`                 | RPC    | JWT              | customer                                       | Create pending application and provider role         | migration 005 applied to dev; UI pending deploy |
| `rpc/review_provider_application`        | RPC    | JWT              | admin                                          | Review submitted provider application                | migration 005 applied to dev; UI pending deploy |
| `rpc/set_provider_online`                | RPC    | JWT              | approved provider                              | Turn dispatch availability on/off                    | migration 005 applied to dev; UI pending deploy |
| `GET /rest/v1/service_requests`          | GET    | JWT              | customer / assigned provider / admin           | RLS-scoped request reads                             | schema only                                     |
| `GET /rest/v1/provider_locations`        | GET    | JWT              | active-job customer / provider / admin         | Active live location only                            | schema only                                     |
| `GET /rest/v1/pricing_rules`             | GET    | JWT              | authenticated                                  | Active pricing preview                               | schema only                                     |
| `GET /rest/v1/notifications`             | GET    | JWT              | owner / admin                                  | User notifications                                   | schema only                                     |
| `POST /functions/v1/food-commerce`       | POST   | JWT              | customer                                       | Server proxy to mock Swiggy provider behind flag     | planned, mock only                              |

## Integration interfaces and credentials

| Service         | Current configuration                                                      | Credentials / status                                                                                                           |
| --------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Maps            | OpenStreetMap embed with attribution; no API key                           | CSP allowlist added locally; pending deployment/browser verification. Geocoding, autocomplete and routing are not implemented. |
| Supabase        | Auth, Postgres/PostGIS, Storage, RLS and RPCs in the dedicated dev project | Browser-safe URL/anon key configured in Vercel; never expose service role.                                                     |
| Google Identity | Supabase Google OAuth / Web client                                         | Configured for staging and a testing audience.                                                                                 |
| Razorpay        | Local demo checkout                                                        | No sandbox keys or payment adapter configured; no money moves.                                                                 |
| FCM             | Not connected                                                              | No credentials or push adapter configured.                                                                                     |
| MSG91           | Not connected                                                              | No credentials or SMS OTP adapter configured.                                                                                  |
| Resend          | Not connected                                                              | No credentials or email adapter configured.                                                                                    |
| Swiggy          | Disabled mock only                                                         | No official access or API credentials.                                                                                         |

The request for five third-party API keys is **not met**. The configured map integration intentionally requires no key; Supabase and Google OAuth are configured. Payment, push, SMS, email and food-delivery credentials have not been provisioned. Never fabricate keys or place private credentials in client bundles. CI should use mocks or official sandbox modes.

## Implemented locally; deployment status is stated per item

- supabase/functions/estimate-price: authenticates the Supabase JWT and calls the service-role-only estimate_service_price RPC. It validates service kind and pickup coordinate shape; database function selects the active zone rule and computes the estimate server-side. Input/output behavior remains unverified until supabase db reset and function tests run.
- Provider enrollment, private document upload, provider application review and availability RPCs are authored in migration 005, applied to AtowIN-dev and verified present as SECURITY DEFINER. Web UI is pending Vercel deployment and a positive two-account acceptance test.

