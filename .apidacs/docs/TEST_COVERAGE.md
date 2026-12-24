# Test Verification & Integrity Registry

Discovered project test cases: 39
Built-in APIDACS self-test suite cases: 20 (`npm test`)
Total tracked test cases: 59

## Discovered Project Tests

| Test Name | File | Category | Assertions | Skipped | Empty | Uses Mocks |
|---|---|---|---:|---|---|---|
| REM-01: Finding-to-investigation link returns real source context & non-executable guidance | `src/apidacs/remediation-selftest.ts:77` | `SELFTEST` | 6 | no | no | no |
| REM-02: Root-cause & upstream/downstream dependency analysis reflects real graph edges | `src/apidacs/remediation-selftest.ts:110` | `SELFTEST` | 3 | no | no | no |
| REM-03: Fix proposal generation is read-only and produces real context without modifying source | `src/apidacs/remediation-selftest.ts:139` | `SELFTEST` | 6 | no | no | no |
| REM-04: Ambiguous/unsupported issues return manual guidance; stale & invalid syntax proposals are rejected | `src/apidacs/remediation-selftest.ts:171` | `SELFTEST` | 3 | no | no | no |
| REM-05: Diff generation produces accurate line numbers, hunks, and unified patch text | `src/apidacs/remediation-selftest.ts:241` | `SELFTEST` | 4 | no | no | no |
| REM-06: Authorization enforcement blocks unapproved apply and invalid Level 3 tokens | `src/apidacs/remediation-selftest.ts:252` | `SELFTEST` | 3 | no | no | no |
| REM-07: Workspace path restrictions block traversal, absolute paths, and protected internal dirs | `src/apidacs/remediation-selftest.ts:296` | `SELFTEST` | 1 | no | no | no |
| REM-08: Authorized fix execution writes exact patch, creates backup, and preserves unrelated files | `src/apidacs/remediation-selftest.ts:362` | `SELFTEST` | 5 | no | no | no |
| REM-09: Rollback restores exact original bytes and refuses to overwrite later unrelated user edits | `src/apidacs/remediation-selftest.ts:401` | `SELFTEST` | 3 | no | no | no |
| REM-10: Post-fix verification re-scans workspace and distinguishes resolved vs still-present issues | `src/apidacs/remediation-selftest.ts:444` | `SELFTEST` | 7 | no | no | no |
| REM-11: Centralized tier entitlements enforce FREE, PAID_TIER_1, and PAID_TIER_2 capabilities accurately | `src/apidacs/remediation-selftest.ts:504` | `SELFTEST` | 12 | no | no | no |
| REM-12: Subscription pricing, Tier 2 inheritance, and exact 20% annual discount calculation | `src/apidacs/remediation-selftest.ts:527` | `SELFTEST` | 10 | no | no | no |
| REM-13: 8-stage AST investigation persists all stages and marks INCOMPLETE when source discovery fails | `src/apidacs/remediation-selftest.ts:544` | `SELFTEST` | 7 | no | no | no |
| REM-14: Proposal lifecycle transitions through READY_FOR_REVIEW -> APPROVED -> VERIFICATION_PENDING -> VERIFIED with immutable revisions | `src/apidacs/remediation-selftest.ts:579` | `SELFTEST` | 6 | no | no | no |
| REM-15: Rollback records SHA-256 restoreVerified=true on clean restoration | `src/apidacs/remediation-selftest.ts:628` | `SELFTEST` | 3 | no | no | no |
| REM-16: Cross-workspace resource ownership lookup isolates findings across projects | `src/apidacs/remediation-selftest.ts:658` | `SELFTEST` | 5 | no | no | no |
| REM-17: Stripe webhook HMAC-SHA256 signature verification accepts valid and rejects tampered/missing/expired payloads | `src/apidacs/remediation-selftest.ts:690` | `SELFTEST` | 4 | no | no | no |
| REM-18: BillingStore enforces subscription lifecycle, idempotency, payment failure pause, and expiration to FREE | `src/apidacs/remediation-selftest.ts:713` | `SELFTEST` | 13 | no | no | no |
| TC-01: Unused variable generates finding without automatic deletion | `src/apidacs/selftest.ts:75` | `APIDACS §22 / APIDACSI §34` | 2 | no | no | no |
| TC-02: Variable assigned but not propagated flagged as DISCONNECTED_DATA_FLOW | `src/apidacs/selftest.ts:97` | `APIDACS §5.4 / §22` | 1 | no | no | no |
| TC-03: Variable read only for logging is NOT classified as functionally consumed | `src/apidacs/selftest.ts:123` | `APIDACS §5.2 / APIDACSI §7.1` | 1 | no | no | no |
| TC-04: Function accepting config parameter and ignoring it is detected | `src/apidacs/selftest.ts:147` | `APIDACS §6 / §11` | 1 | no | no | no |
| TC-05: Circular module dependency cycle detected and reported | `src/apidacs/selftest.ts:171` | `APIDACS §9.2 / §22` | 1 | no | no | no |
| TC-06: UI control with empty event handler marked BROKEN | `src/apidacs/selftest.ts:196` | `APIDACS §8 / §22` | 1 | no | no | no |
| TC-07: Skipped and assertion-free tests flagged by test-integrity analyzer | `src/apidacs/selftest.ts:219` | `APIDACS §13.5 / §22` | 1 | no | no | no |
| TC-08: Diagnostic suppression directive flagged | `src/apidacs/selftest.ts:244` | `APIDACS §12 / §22` | 1 | no | no | no |
| TC-09: Dynamic/reflection code preserves UNRESOLVED uncertainty instead of false unused | `src/apidacs/selftest.ts:269` | `APIDACS §4.2 / APIDACSI §9.1` | 1 | no | no | no |
| TC-10: Identity reconciliation preserves finding across line movement and is idempotent | `src/apidacs/selftest.ts:295` | `APIDACSI §5.1 / §26.1` | 2 | no | no | no |
| TC-11: Disappearance from scan marks not_observed without auto-closing; closure requires approval & verification; recurrence reopens | `src/apidacs/selftest.ts:325` | `APIDACSI §15 / §21 / §23.2` | 3 | no | no | no |
| TC-12: Relevant file edit marks dependent evidence STALE; unrelated file leaves evidence CURRENT | `src/apidacs/selftest.ts:376` | `APIDACSI §23.1` | 2 | no | no | no |
| TC-13: Markdown documentation generation is deterministic and drift detection catches manual edits | `src/apidacs/selftest.ts:414` | `APIDACS §18 / §22` | 2 | no | no | no |
| TC-14: ENFORCEMENT mode blocks new high-severity regressions while AUDIT mode permits with warnings | `src/apidacs/selftest.ts:445` | `APIDACS §14.1 / §14.3` | 1 | no | no | no |
| TC-15: Transactional rollback preserves previous valid registry on failed update | `src/apidacs/selftest.ts:476` | `APIDACS §3.1 / §22 / APIDACSI §34` | 3 | no | no | no |
| TC-16: Level 3 claim requires bootstrap token, enforces 12+ char passcode, hides audit log unauthenticated, and persists lockout across restart | `src/apidacs/selftest.ts:512` | `Audit C1` | 8 | no | no | no |
| TC-17: DIAGNOSTIC_SUPPRESSION ignores strings and regex literals while flagging real comments | `src/apidacs/selftest.ts:597` | `Audit H1` | 2 | no | no | no |
| TC-18: Reachability & JSX component tracking eliminate false positives for top-level, qualified, JSX handler, constructor, and <Icon /> reads | `src/apidacs/selftest.ts:631` | `Audit H1` | 3 | no | no | no |
| TC-19: Suggested next moves prioritize unclaimed security, resolved auto-closes, auto-fix candidates, and enforcement promotion | `src/apidacs/selftest.ts:673` | `Recommendations Engine` | 4 | no | no | no |
| TC-20: Automated remediation applies validated patch, verifies via re-scan, creates immutable closure record, and closes no-change findings | `src/apidacs/selftest.ts:741` | `Auto-Remediation Pipeline` | 6 | no | no | no |
| TC-21: Python & JS/TS false-positive guards exempt unittest hooks, dunders, f-string calls, cross-file imports, _params, and accessors | `src/apidacs/selftest.ts:805` | `False-Positive Regression` | 5 | no | no | no |

## Built-in Verification & Regression Suite (`src/apidacs/selftest.ts`)

| ID | Category | Spec / Audit Ref | Test Case |
|---|---|---|---|
| `TC-01` | `STATIC_ANALYSIS` | APIDACS §22 / APIDACSI §34 | Unused variable generates finding without automatic deletion |
| `TC-02` | `STATIC_ANALYSIS` | APIDACS §5.4 / §22 | Variable assigned but not propagated flagged as DISCONNECTED_DATA_FLOW |
| `TC-03` | `STATIC_ANALYSIS` | APIDACS §5.2 / APIDACSI §7.1 | Variable read only for logging is NOT classified as functionally consumed |
| `TC-04` | `STATIC_ANALYSIS` | APIDACS §6 / §11 | Function accepting config parameter and ignoring it is detected |
| `TC-05` | `STATIC_ANALYSIS` | APIDACS §9.2 / §22 | Circular module dependency cycle detected and reported |
| `TC-06` | `STATIC_ANALYSIS` | APIDACS §8 / §22 | UI control with empty event handler marked BROKEN |
| `TC-07` | `STATIC_ANALYSIS` | APIDACS §13.5 / §22 | Skipped and assertion-free tests flagged by test-integrity analyzer |
| `TC-08` | `STATIC_ANALYSIS` | APIDACS §12 / §22 | Diagnostic suppression directive flagged |
| `TC-09` | `STATIC_ANALYSIS` | APIDACS §4.2 / APIDACSI §9.1 | Dynamic/reflection code preserves UNRESOLVED uncertainty instead of false unused |
| `TC-10` | `LIFECYCLE` | APIDACSI §5.1 / §26.1 | Identity reconciliation preserves finding across line movement and is idempotent |
| `TC-11` | `LIFECYCLE` | APIDACSI §15 / §21 / §23.2 | Disappearance marks not_observed; closure requires approval & verification; recurrence reopens |
| `TC-12` | `LIFECYCLE` | APIDACSI §23.1 | Relevant file edit marks dependent evidence STALE; unrelated file leaves evidence CURRENT |
| `TC-13` | `COMPLIANCE` | APIDACS §18 / §22 | Markdown documentation generation is deterministic and drift detection catches manual edits |
| `TC-14` | `COMPLIANCE` | APIDACS §14.1 / §14.3 | ENFORCEMENT mode blocks new high-severity regressions while AUDIT mode permits with warnings |
| `TC-15` | `LIFECYCLE` | APIDACS §3.1 / §22 / APIDACSI §34 | Transactional rollback preserves previous valid registry on failed update |
| `TC-16` | `SECURITY` | Audit C1 | Level 3 claim requires bootstrap token, enforces 12+ char passcode, hides audit log unauthenticated, and persists lockout across restart |
| `TC-17` | `STATIC_ANALYSIS` | Audit H1 | DIAGNOSTIC_SUPPRESSION ignores strings and regex literals while flagging real comments |
| `TC-18` | `STATIC_ANALYSIS` | Audit H1 | Reachability & JSX component tracking eliminate false positives for top-level, qualified, JSX handler, constructor, and <Icon /> reads |
| `TC-19` | `COMPLIANCE` | Recommendations Engine | Suggested next moves prioritize unclaimed security, resolved auto-closes, auto-fix candidates, and enforcement promotion |
| `TC-20` | `LIFECYCLE` | Auto-Remediation Pipeline | Automated remediation applies validated patch, verifies via re-scan, creates immutable closure record, and closes no-change findings |
