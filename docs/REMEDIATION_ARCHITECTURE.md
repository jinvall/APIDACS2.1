# APIDACS Investigation, Suggested Fixes & Controlled Remediation

This document records the existing APIDACS data structures, extension points, and the remediation/entitlement architecture added on top of them.

## Existing Structures Reused
- **SQLite Registry (`src/apidacs/registry.ts`)**: `projects`, `scans`, `source_files`, `variables`, `functions`, `types_registry`, `features`, `dependency_edges`, `findings`, `investigations`, `investigation_evidence`, `investigation_impact`, `remediation_plans`, `remediation_approvals`, `verification_runs`, `verification_results`, `regression_reports`, `closure_records`, `finding_history`, `audit_events`.
- **Lifecycle Engine (`src/apidacs/lifecycle.ts`)**: 8-step read-only investigation (`investigateFinding`), full scan reconciliation (`runFullScanAndLifecycle`), and verification (`verifyFinding`).
- **Containment & Hashing (`src/apidacs/platform.ts`)**: `resolveContainedPath`, `hashNormalizedContent`, `stableId`.
- **Level 3 Security Gate (`src/apidacs/security-tiers.ts`)**: scrypt-backed passcode, in-memory HMAC Bearer token, `requireLevel3(action, { requireConfirmation })`, and `security_audit`.

## New Subsystems & Extension Points

### 1. Centralized Entitlements (`src/apidacs/entitlements.ts`)
- Product tiers: `FREE`, `PAID_TIER_1`, `PAID_TIER_2`.
- Capabilities: `FREE_AUDIT`, `DETAILED_INVESTIGATION`, `DEPENDENCY_IMPACT_ANALYSIS`, `SUGGESTED_FIX_GENERATION`, `REMEDIATION_EXECUTION`, `POST_REMEDIATION_VERIFICATION`.
- Configured server-side via `APIDACS_ENTITLEMENT_TIER` (defaults to `FREE`). Client requests cannot self-elevate tiers.
- No fake payment processing or fake active subscriptions are implemented (`billingConfigured: false`).

### 2. Detailed Investigation Builder (`src/apidacs/investigation-details.ts`)
- Strictly read-only builder enriching findings with:
  - Real workspace source context (line numbers + SHA-256 baseline)
  - Upstream and downstream `dependency_edges`
  - Related findings and possible common causes
  - Severity/confidence assessments and supporting evidence
  - Explanatory remediation guidance explicitly flagged `isExecutableFix: false`

### 3. Suggested Fix Engine (`src/apidacs/fix-engine/`)
- `diff.ts`: Deterministic line-by-line diff producing structured hunks and unified patch text.
- `providers.ts`: Evidence-based `FixProvider` strategies covering diagnostic suppressions, test integrity, missing ESM import extensions / circular dependencies, package/config issues, unused/disconnected data flow, and build/parse/type issues. Ambiguous cases return `manualInterventionRequired: true` with real context and guidance.
- `validator.ts` (`FixValidator`): Enforces workspace path confinement, blocks symlink escape and protected directories (`.git`, `.apidacs`, `node_modules`), verifies SHA-256 baseline match (prevents overwriting unrelated edits), rejects empty/no-op patches, and validates syntax via `@babel/parser` / `JSON.parse`.
- `executor.ts` (`FixExecutor`): Applies only explicitly `APPROVED` proposals with a verified Level 3 authorization reference, saves full original backups before atomic write (temp file + rename), rolls back partial batch failures, and blocks rollback overwrites if the user edited the file after apply.
- `engine.ts` (`FixEngine`): Coordinates providers, validation, approval/rejection, execution, rollback, audit persistence (`fix_proposals`, `fix_executions`, `fix_history`), and post-remediation re-scan verification (`verifyExecution`). Applying a patch never auto-closes a finding.

## Running Tests
- Existing APIDACS 15-case suite: `npx tsx src/apidacs/cli-entry.ts selftest`
- Remediation & Entitlement 11-case fixture suite: `npx tsx src/apidacs/remediation-selftest.ts`
