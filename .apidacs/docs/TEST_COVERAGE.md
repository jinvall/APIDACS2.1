# Test Verification & Integrity Registry

Discovered project test cases: 0
Built-in APIDACS self-test suite cases: 20 (`npm test`)
Total tracked test cases: 20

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
