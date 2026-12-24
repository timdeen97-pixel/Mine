# Mining Management

Mobile-first mining, dispatch and weighbridge accounting application. Hindi UI; Hajiri 3D Light visual theme.

## Modules
- `js/features/auth.js`: role selection shell (PIN server authentication is not yet connected).
- `js/features/mine.js`: mine, machine, hour-meter and loading entries.
- `js/features/weighbridge.js`: truck trip and net-tonne weighbridge entries.
- `js/features/dashboard.js`: role-aware operational summary.
- `js/core/store.js`: only persistence boundary; currently local demo storage.
- `js/core/events.js`: module event bus.

## Run
Open `index.html` through a static web host. The current first phase is a local demo: data stays in the browser/device and does not synchronize between phones. Do not enter confidential or production records.

## Production prerequisites
1. Create/select the Supabase project and configure URL + publishable key in `js/config.js`.
2. Implement server-side PIN verification using Supabase Edge Functions and hashed PINs; never store plain PINs or expose service-role keys in the browser.
3. Add authenticated role claims and role-aware RLS policies to the tables in `docs/schema.sql`.
4. Replace the demo persistence adapter in `js/core/store.js` with Supabase queries.
5. Deploy static frontend to Cloudflare Pages; then test multiple devices and offline behavior.

## Stable DOM IDs
| ID | Owner | Purpose |
|---|---|---|
| `access-form`, `role-select`, `access-pin`, `access-message` | auth | role access form |
| `screen-access`, `screen-home`, `screen-mine`, `screen-weighbridge` | router | screen containers |
| `feature-dashboard` | dashboard | dashboard root |
| `feature-mine` | mine | mine operations root |
| `feature-weighbridge` | weighbridge | weighbridge root |
| `logout`, `back-role` | auth | exit and role switch |
| `mine-back`, `weight-back` | navigation | return to dashboard |
| `pager-dots` | router | screen navigation |

## Events
- `auth:role` — role selected and demo session opened.

## Storage keys
- `mine_demo_v1` — local demo records (only accessed by store.js).
- `mine_role` — temporary demo role session (sessionStorage; production auth must replace).

## Data integrity notes
Machine meter duration is calculated as closing minus opening reading. If a meter resets or rolls over, record correction workflow is required before production use. Weighbridge records are separate from mine loading records and should be reconciled by dispatch/trip ID.
