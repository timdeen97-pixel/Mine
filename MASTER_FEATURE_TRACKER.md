# Master Feature Tracker — Mining Management

**Source of truth:** `docs/ROADMAP.md`  
**Rule:** Only mark an item complete when implementation and its acceptance checks are verified. Code existing in the repository is not proof of completion.

## Phase 0 — Project control
- [x] Master roadmap committed.
- [ ] Baseline UI smoke-test evidence captured.
- [ ] DOM/event/store/database contract inventory documented.
- [ ] Last-known-good commit and rollback notes maintained.

## Phase 1 — Build pipeline stabilization
- [x] Capacitor Android configuration added.
- [x] Web preparation script added.
- [x] GitHub Actions debug APK workflow added.
- [x] Removed npm cache configuration that assumed a lockfile.
- [ ] Generate and commit a verified npm lockfile.
- [ ] Change CI dependency install to `npm ci` after lockfile verification.
- [x] Triggered and inspected build run #3; confirmed Android SDK setup failure from obsolete `tools` package.
- [x] Removed obsolete SDK package request and pinned runner to Ubuntu 24.04.
- [ ] Verify a fresh build run after the SDK fix.
- [ ] Fix any remaining build errors from actual logs.
- [ ] Verify successful APK artifact exists and download it.
- [ ] Install and launch APK on Android; record device/test result.

## Phase 2 — Data model and migration alignment
- [ ] Introspect live Supabase schema and policies.
- [ ] Document legacy `docs/schema.sql` vs live-schema mapping.
- [ ] Add versioned migrations for agreed final schema.
- [ ] Validate constraints, indexes, FKs and audit strategy.
- [ ] Test migration on a clean non-production project.

## Phase 3 — Authentication and authorization
- [ ] Define owner bootstrap and recovery process.
- [ ] Implement server-side PIN verification and rate limiting.
- [ ] Create authenticated session lifecycle.
- [ ] Bind role and mine scope to server-side assignments.
- [ ] Implement and test RLS for all four roles.
- [ ] Test denied cross-mine and privilege-escalation attempts.

## Phase 4 — Shared persistence and sync
- [ ] Configure Supabase URL and publishable key safely.
- [ ] Implement Supabase adapter only in `js/core/store.js`.
- [ ] Standardize store return contract `{ok,data,error}`.
- [ ] Implement loading, empty, retry and failure states.
- [ ] Implement multi-device refresh/realtime behavior.
- [ ] Define and test offline behavior and duplicate-submit protection.

## Phase 5 — Mine accountant
- [ ] Multiple mines and assignments.
- [ ] Machine master and mine association.
- [ ] Hour-meter opening/closing entries and history.
- [ ] Meter reset/rollover correction and audit.
- [ ] Truck loading records and validation.
- [ ] Dispatch records linked to loading entries.
- [ ] Daily mine register and edit/void history.

## Phase 6 — Head accountant / weighbridge
- [ ] Truck master management.
- [ ] Dispatch/trip intake.
- [ ] Weighbridge slip capture and validation.
- [ ] Gross/tare/net support where source data exists.
- [ ] Reconciliation queue and exception states.
- [ ] Duplicate/mismatch/correction tests.

## Phase 7 — Manager
- [ ] Mine-wise operational dashboard.
- [ ] Loading, dispatch, tonnage and machine-hour summaries.
- [ ] Pending reconciliation and exception alerts.
- [ ] Filters and drill-down to source records.
- [ ] Independently verify dashboard totals.

## Phase 8 — Owner, expenses and reports
- [ ] Consolidated owner dashboard.
- [ ] Expense management and audit.
- [ ] Daily/monthly reports.
- [ ] CSV/PDF exports.
- [ ] User, role and mine assignment administration.
- [ ] Reconcile report totals to source records.

## Phase 9 — PWA and Android UX
- [ ] Consistent Hindi UI and approved theme.
- [ ] Responsive viewport and overflow checks.
- [ ] Touch target and input usability checks.
- [ ] PWA manifest/icons/install behavior.
- [ ] Safe service-worker cache/update strategy.
- [ ] Android back/resume/keyboard/network handling.
- [ ] Device tests on target Android phone and smaller viewport.

## Phase 10 — Quality and security
- [ ] Unit tests for calculations and validations.
- [ ] Store/auth/RLS integration tests.
- [ ] Four-role authorization matrix tests.
- [ ] Regression and failure-mode tests.
- [ ] Migration and backup/restore rehearsal.
- [ ] Secret scanning and client bundle/APK inspection.
- [ ] No critical/high security issue open.

## Phase 11 — Release and operations
- [ ] Protected Android signing setup.
- [ ] Signed release APK/AAB.
- [ ] Versioned release notes and build metadata.
- [ ] Staged rollout and monitoring.
- [ ] Backup, restore, rollback and incident runbook.

## Change log
- 2026-12-24: Initial master tracker created. Current focus is Phase 1; no successful APK build has been verified yet.
