# API inventory

All privileged operations must be Edge Functions or guarded database RPCs. Browser/mobile clients use only Supabase anon/publishable credentials plus user JWTs. This inventory is a design contract; endpoints are not all implemented.

| API / function                           | Method | Auth             | Roles                                          | Purpose                                              | State              |
| ---------------------------------------- | ------ | ---------------- | ---------------------------------------------- | ---------------------------------------------------- | ------------------ |
| `POST /functions/v1/estimate-price`      | POST   | JWT              | customer                                       | Server-only tow/fuel estimate from active zone rules | planned            |
| `POST /functions/v1/create-request`      | POST   | JWT              | customer                                       | Validate request and create `requested` job          | planned            |
| `POST /functions/v1/match-provider`      | POST   | service/internal | server                                         | PostGIS nearest-provider matching and 30s cascade    | planned            |
| `POST /functions/v1/transition-request`  | POST   | JWT              | assigned provider/customer/admin by transition | Validated request state transition                   | planned            |
| `POST /functions/v1/verify-job-otp`      | POST   | JWT              | assigned provider                              | Start job after hashed OTP verification/limits       | planned            |
| `POST /functions/v1/razorpay-webhook`    | POST   | signature        | server                                         | Verify signature and reconcile payment               | planned            |
| `POST /functions/v1/provider-phone-otp`  | POST   | JWT              | provider                                       | MSG91 rate-limited verification request              | planned            |
| `POST /functions/v1/provider-kyc-upload` | POST   | JWT              | provider                                       | Issue constrained private storage upload             | planned            |
| `POST /functions/v1/provider-presence`   | POST   | JWT              | approved provider                              | Online state and location updates                    | planned            |
| `GET /rest/v1/service_requests`          | GET    | JWT              | customer / assigned provider / admin           | RLS-scoped request reads                             | schema only        |
| `GET /rest/v1/provider_locations`        | GET    | JWT              | active-job customer / provider / admin         | Active live location only                            | schema only        |
| `GET /rest/v1/pricing_rules`             | GET    | JWT              | authenticated                                  | Active pricing preview                               | schema only        |
| `GET /rest/v1/notifications`             | GET    | JWT              | owner / admin                                  | User notifications                                   | schema only        |
| `POST /functions/v1/food-commerce`       | POST   | JWT              | customer                                       | Server proxy to mock Swiggy provider behind flag     | planned, mock only |

## Integration interfaces and credentials

Maps/geocoding (client key with referrer restrictions), Razorpay (server secret + webhook secret), FCM (server credentials), MSG91 (server key), Resend (server key), Google Identity OAuth, and approval-gated Swiggy. CI must use mocks or provider sandbox modes. Credentials are not supplied and no real adapter is implemented.

## Implemented in this workspace (not deployed or database-verified)

- supabase/functions/estimate-price: authenticates the Supabase JWT and calls the service-role-only estimate_service_price RPC. It validates service kind and pickup coordinate shape; database function selects the active zone rule and computes the estimate server-side. Input/output behavior remains unverified until supabase db reset and function tests run.
