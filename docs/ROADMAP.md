# Mining Management — Master Roadmap

**Repository:** `timdeen97-pixel/Mine`  
**Branch:** `main`  
**App ID:** `com.deepak.miningmanagement`  
**Platform:** Mobile-first web app / installable PWA / Android APK  
**Backend:** Supabase (Mumbai region)  
**Hosting:** Cloudflare Pages  
**Timezone:** Asia/Kolkata  
**Primary UI language:** Hindi

> This document is the source of truth for implementation order, acceptance criteria, regression checks, and restart/resume work. Do not mark a phase complete from code presence alone; completion requires the listed verification evidence.

## 1. Product scope

Manage the complete quarry-to-crusher workflow across multiple mines and multiple phones:

1. Mine accountant records mine activity, machine hour-meter readings, truck loading and dispatch.
2. Head accountant manages truck master data, trip records and crusher weighbridge slips/tonnage.
3. Manager monitors operational activity and exceptions across assigned mines.
4. Owner sees consolidated business summaries, expenses and daily/monthly reports.

Mine loading/dispatch and crusher weighbridge are separate source records. They must be reconciled by dispatch/trip identity; never silently overwrite one with the other.

## 2. Roles and access boundaries

| Role | Main responsibilities | Access principle |
|---|---|---|
| Mine accountant | Assigned mine, machines, meter readings, loading, dispatch | Only assigned mine data |
| Head accountant | Truck master, trips, weighbridge slips, reconciliation | Cross-mine operational data needed for accounts |
| Manager | Operational oversight, exceptions, mine reports | Assigned management scope |
| Owner | All mines, financial and consolidated reports, user/access administration | Full business scope |

No role selector or client-side PIN check is a security boundary. The server must derive identity and role from a verified authenticated session and enforce permissions with RLS.

## 3. Non-negotiable engineering rules

- Keep feature modules isolated. Each feature owns its own file and registers once in `js/main.js`.
- Only `js/core/store.js` may access Supabase or browser persistence. Feature modules call store methods and receive a consistent `{ok, data, error}` result.
- Never put Supabase service-role credentials, PIN hashes, or privileged secrets in browser code or the APK.
- Use additive, reversible database migrations. Never edit an already-applied migration in place; create a new migration.
- Do not delete, rename, or repurpose stable DOM IDs, event names, storage keys, database columns, or public function contracts without a documented migration and usage search.
- Do not mix loading, dispatch, and weighbridge records. Link them with explicit IDs and retain audit history.
- Validate user input on both client and server. Use database constraints for critical invariants.
- Every write must show Hindi success/failure feedback. Never swallow an error or leave the UI in a misleading state.
- Do not claim sync, security, offline support, or APK success until tested.
- No unrelated refactors in a feature fix.

## 4. Current baseline — verified before roadmap

### Existing repository
The current frontend is a starter/demo:
- `js/core/store.js` persists local demo records in localStorage under `mine_demo_v1`.
- `js/features/auth.js` accepts a demo PIN length check and client-side role selection.
- `js/features/mine.js` supports basic mine/machine, meter and loading demo entries.
- `js/features/weighbridge.js` supports basic local weighbridge entries.
- `js/features/dashboard.js` is a role-aware summary shell.
- `js/config.js` has empty Supabase URL/key and `demoMode: true`.
- `docs/schema.sql` is an older baseline schema and is not the same as the provisioned Supabase project schema. It must not be blindly applied to the live project.

### Backend provisioned
A Supabase project exists and is healthy. A separate live schema with role/profile, mine, machine, truck, dispatch, weighbridge, expense, reporting and audit-related tables plus RLS was provisioned. However, secure PIN-to-session authentication, owner bootstrap, app integration, and end-to-end validation are still outstanding.

### Android packaging
Capacitor configuration and a GitHub Actions debug APK workflow exist. The workflow's Node setup cache setting was removed in a corrective commit because no lockfile was present. The latest fix is committed, but a successful run and APK artifact have not yet been verified.

## 5. Delivery phases and exit gates

### Phase 0 — Project control and baseline freeze
**Goal:** Make work resumable and prevent accidental regressions.

Tasks:
- Keep this roadmap, feature tracker and project status current.
- Record current branch, last known good commit, current phase, blockers and next exact task.
- Inventory DOM IDs, event names, storage keys, public module methods and DB schema before changing contracts.
- Capture a baseline screenshot / smoke-test checklist for access screen, dashboard, mine, weighbridge and navigation.
- Keep a known-good commit before each risky change.

Exit gate:
- Anyone can identify the exact next task and the last known good state without relying on chat history.

### Phase 1 — Build pipeline stabilization
**Goal:** Produce a repeatable debug APK from the current demo shell.

Tasks:
- Verify package manifest and Capacitor versions.
- Ensure npm dependency installation is deterministic; commit a valid lockfile and use `npm ci` once generated and verified.
- Keep Node setup independent of npm cache until a lockfile exists.
- Validate web preparation output contains index, CSS and JS.
- Run Capacitor add/sync and Android Gradle build on GitHub Actions.
- Upload APK artifact only after the APK file exists.
- Record workflow run ID, commit SHA, artifact ID, APK size and SHA-256 where available.

Exit gate:
- A clean GitHub Actions run succeeds from a fresh checkout and the APK installs/opens on Android.
- This phase only proves packaging; it does not make demo data safe for production.

### Phase 2 — Data model and migration alignment
**Goal:** Make the repository schema, live Supabase schema and business workflow consistent.

Tasks:
- Introspect the live database and compare every table, column, enum, FK, unique constraint, index, trigger and RLS policy with repository migrations.
- Reconcile naming differences (for example staff vs user_profiles/role_assignments, and legacy meter/loading tables vs live names) in a written mapping.
- Create ordered, versioned SQL migrations for the actual target schema. Do not run the old `docs/schema.sql` as-is.
- Add constraints for non-negative tonnage, valid meter progression, unique slip identifiers where applicable, positive trip counts and valid relationships.
- Add audit columns and created/updated metadata consistently.
- Define deletion policy: operational records should normally be soft-deleted or voided with reason and actor, not physically erased.
- Add indexes for mine/date, truck/date, dispatch/trip and reporting queries.

Exit gate:
- A schema review checklist passes and migrations can be applied to a clean test project and safely compared to the existing live project.

### Phase 3 — Authentication, PIN and role authorization
**Goal:** Replace demo role selection with secure server-verified access.

Tasks:
- Define first-owner bootstrap and recovery procedure.
- Implement server-side PIN verification (Edge Function or equivalent trusted server component) using salted slow password hashing and rate limiting.
- Never store plain PINs; never expose hashes or service-role key to clients.
- Create authenticated Supabase sessions and secure logout/session refresh handling.
- Bind role and mine scope to server-side profile/assignment records, not client-provided role values.
- Implement RLS policies and test both allowed and denied operations for every role.
- Add failed-attempt throttling, lockout/recovery and audit events.

Exit gate:
- Tests prove that changing browser state or API payload cannot elevate role or access another mine.
- PIN setup, sign-in, logout, expired session and recovery all work on Android.

### Phase 4 — Persistence adapter and multi-device sync
**Goal:** Replace local demo storage with reliable shared backend persistence.

Tasks:
- Refactor `js/core/store.js` as the only persistence boundary.
- Define typed/validated store contracts for list, get, create, update, void/delete, summary and sync status.
- Standardize all methods to return `{ok, data, error}`.
- Add loading states, empty states, retry handling, timeout handling and Hindi error messages.
- Add realtime refresh or safe refetch strategy for other devices.
- Define offline policy explicitly: read-only cached mode vs queued writes. Do not claim offline writes until conflict/idempotency handling is implemented.
- Prevent duplicate submissions with idempotency keys and server constraints.

Exit gate:
- Create/update on phone A becomes visible on phone B; permissions are enforced; network loss and recovery do not lose or duplicate records.

### Phase 5 — Mine accountant workflow
**Goal:** Complete mine-side daily operations.

Features:
- Multiple mine setup and assigned mine selection.
- Machine/equipment master with type, code, status and mine association.
- Opening and closing hour-meter readings, computed runtime and history.
- Meter reset/rollover correction workflow with reason and approval/audit.
- Truck master lookup and loading entries with date, mine, machine, truck and trip count.
- Dispatch records with dispatch number, truck, trip, mine, date and linked loading entry.
- Daily register, filters, edit/void controls and audit trail.

Validation:
- Closing meter cannot be lower than opening unless a documented reset/correction flow is used.
- Trip count must be positive.
- A dispatch cannot be silently duplicated.
- Required mine scope is enforced by server.

Exit gate:
- Full mine-day scenario can be entered, edited/voided with audit, and viewed after reload on another authorized device.

### Phase 6 — Head accountant / crusher weighbridge workflow
**Goal:** Complete truck, trip and weight accounting.

Features:
- Truck master management and search.
- Dispatch/trip intake from mine records.
- Weighbridge gross, tare and net weight if operationally available; retain slip number, weigh date/time and source.
- If only net tonnage is supplied, store it with explicit source and do not fabricate gross/tare.
- Multiple slips/corrections with void reason and audit history.
- Reconciliation queue for dispatched-but-not-weighed, weighed-but-not-dispatched, duplicate slip, truck/trip mismatch and tonnage variance.
- Separate mine loading count from crusher weighbridge tonnage.

Validation:
- One dispatch/trip cannot be reconciled to multiple active weigh slips unless the business explicitly permits split weighing.
- Duplicate slip numbers are flagged.
- Reconciliation never silently changes source values.

Exit gate:
- Test cases cover matched, missing, duplicate, mismatched and corrected dispatch/weighbridge records.

### Phase 7 — Manager dashboard and operational controls
**Goal:** Give managers a reliable cross-mine operational view.

Features:
- Today’s loading, dispatch and weighed tonnage.
- Machine running hours and inactive machines.
- Mine-wise and truck-wise summaries.
- Pending reconciliation and exception alerts.
- Filters by mine/date/truck/machine.
- Drill-down to source records and audit trail.

Exit gate:
- Dashboard totals match independently calculated source-record totals for test datasets.

### Phase 8 — Owner dashboard, expenses and reporting
**Goal:** Deliver consolidated business visibility.

Features:
- Consolidated and mine-wise daily/monthly reports.
- Expense entry, categories, approvals and audit.
- Revenue/profit only if corresponding sale/rate data is formally defined; never infer revenue from tonnage alone.
- CSV/PDF export with date range, generated timestamp and filters.
- User/role/mine assignment administration.
- Report totals traceable to underlying records.

Exit gate:
- Owner reports reconcile with raw records and role access tests; exports match on-screen totals.

### Phase 9 — UX, PWA and Android hardening
**Goal:** Make the app dependable on real Android devices.

Tasks:
- Apply the approved light green Hajiri-inspired theme consistently.
- Verify Hindi typography and form readability.
- Test 360, 390, 768 and desktop widths; no horizontal overflow.
- Ensure touch targets are at least 44px and keyboard/date/number input behavior is usable.
- Add PWA manifest, icons, install flow and service worker only with a deliberate cache/update strategy.
- Handle Android back navigation, keyboard resize, app resume and network state.
- Add version display and safe update notice.
- Test on Samsung Galaxy S24 Ultra and at least one smaller Android viewport.

Exit gate:
- No critical UI defects, navigation traps, lost input or stale-cache update issue in the device test checklist.

### Phase 10 — Quality, security and production readiness
**Goal:** Prove the app is safe for real business records.

Required tests:
- Unit tests: meter calculations, trip validation, tonnage calculations, totals and date/time handling.
- Integration tests: store adapter, auth, RLS and CRUD.
- Role matrix tests: allowed and denied access for all four roles and multiple mines.
- Regression tests: navigation, forms, rendering, persistence, edit/void, sync.
- Failure tests: offline, slow network, expired session, server error, duplicate submit, malformed data.
- Migration tests: fresh database, upgrade path and backup/restore rehearsal.
- Security review: no secrets in repo, client bundle, APK or logs; RLS verified with real user tokens.
- Android tests: install, launch, rotate/resume, update and data persistence.

Exit gate:
- All critical tests pass; no open critical/high security issue; owner signs off on business rules; backup/restore and rollback are documented.

### Phase 11 — Release and operations
**Goal:** Controlled rollout and maintenance.

Tasks:
- Produce signed release APK/AAB using protected signing secrets; keep debug APK for internal testing only.
- Publish versioned release notes and build metadata.
- Roll out first to test users, then each role.
- Monitor errors and audit events.
- Define support, backup, restore, access revocation and incident response.
- Keep a rollback APK and database migration rollback/forward-fix plan.

Exit gate:
- Production release is reproducible, signed, versioned and has an owner-approved recovery plan.

## 6. Definition of Done for every task

A task is not complete until all applicable items are checked:

1. Requirement and acceptance criteria written in the tracker.
2. Existing usage searched: DOM IDs, data attributes, event names, store methods, storage keys, DB objects and imports.
3. Files to change listed before editing (maximum five lines).
4. Small, isolated change committed with a descriptive message.
5. Static/syntax checks run where available.
6. Relevant positive and negative tests run.
7. Existing flows regression-tested.
8. Failure and empty states verified.
9. Documentation and tracker updated.
10. Commit SHA, test evidence, known limitations and exact next task recorded in project status.

## 7. Safe restart / resume protocol

At the start of every work session:
1. Read this roadmap, `MASTER_FEATURE_TRACKER.md` and `docs/PROJECT_STATUS.md`.
2. Check current branch and latest commit; compare with recorded last-known-good commit.
3. Inspect uncommitted or unexpected changes before touching files.
4. Read the exact files involved and search all callers/usages.
5. Resume only the first unchecked task in the active phase.

After every task:
1. Run the narrow test first, then regression tests for affected modules.
2. Update the tracker and status file in the same work batch.
3. Record commit SHA and test evidence.
4. If a check fails, stop progression, diagnose from logs, patch the smallest cause and rerun. Do not pile new features onto a failing baseline.

When returning after an interruption:
- Never assume the last attempted task succeeded.
- Use Git history and test output as evidence.
- Do not repeat completed tasks unless verification is missing or regression is suspected.
- Do not skip a failed gate.
- Do not rewrite unrelated modules to “clean up” while resuming.

## 8. Current active phase and next task

**Active phase:** Phase 1 — Build pipeline stabilization.  
**Next task:** Trigger and inspect the GitHub Actions build after the Node cache configuration fix; verify the run and APK artifact.  
**Known blocker:** The latest corrective commit exists, but no workflow run has yet been verified through the connected GitHub workflow-run lookup.  
**Production status:** Not production-ready. Demo mode remains active; secure authentication and live Supabase adapter are not complete.
