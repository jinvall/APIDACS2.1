export interface SelfTestCatalogEntry {
  id: string;
  title: string;
  specRef: string;
  category: 'STATIC_ANALYSIS' | 'LIFECYCLE' | 'SECURITY' | 'COMPLIANCE';
}

export const SELF_TEST_CATALOG: SelfTestCatalogEntry[] = [
  { id: 'TC-01', title: 'Unused variable generates finding without automatic deletion', specRef: 'APIDACS §22 / APIDACSI §34', category: 'STATIC_ANALYSIS' },
  { id: 'TC-02', title: 'Variable assigned but not propagated flagged as DISCONNECTED_DATA_FLOW', specRef: 'APIDACS §5.4 / §22', category: 'STATIC_ANALYSIS' },
  { id: 'TC-03', title: 'Variable read only for logging is NOT classified as functionally consumed', specRef: 'APIDACS §5.2 / APIDACSI §7.1', category: 'STATIC_ANALYSIS' },
  { id: 'TC-04', title: 'Function accepting config parameter and ignoring it is detected', specRef: 'APIDACS §6 / §11', category: 'STATIC_ANALYSIS' },
  { id: 'TC-05', title: 'Circular module dependency cycle detected and reported', specRef: 'APIDACS §9.2 / §22', category: 'STATIC_ANALYSIS' },
  { id: 'TC-06', title: 'UI control with empty event handler marked BROKEN', specRef: 'APIDACS §8 / §22', category: 'STATIC_ANALYSIS' },
  { id: 'TC-07', title: 'Skipped and assertion-free tests flagged by test-integrity analyzer', specRef: 'APIDACS §13.5 / §22', category: 'STATIC_ANALYSIS' },
  { id: 'TC-08', title: 'Diagnostic suppression directive flagged', specRef: 'APIDACS §12 / §22', category: 'STATIC_ANALYSIS' },
  { id: 'TC-09', title: 'Dynamic/reflection code preserves UNRESOLVED uncertainty instead of false unused', specRef: 'APIDACS §4.2 / APIDACSI §9.1', category: 'STATIC_ANALYSIS' },
  { id: 'TC-10', title: 'Identity reconciliation preserves finding across line movement and is idempotent', specRef: 'APIDACSI §5.1 / §26.1', category: 'LIFECYCLE' },
  { id: 'TC-11', title: 'Disappearance marks not_observed; closure requires approval & verification; recurrence reopens', specRef: 'APIDACSI §15 / §21 / §23.2', category: 'LIFECYCLE' },
  { id: 'TC-12', title: 'Relevant file edit marks dependent evidence STALE; unrelated file leaves evidence CURRENT', specRef: 'APIDACSI §23.1', category: 'LIFECYCLE' },
  { id: 'TC-13', title: 'Markdown documentation generation is deterministic and drift detection catches manual edits', specRef: 'APIDACS §18 / §22', category: 'COMPLIANCE' },
  { id: 'TC-14', title: 'ENFORCEMENT mode blocks new high-severity regressions while AUDIT mode permits with warnings', specRef: 'APIDACS §14.1 / §14.3', category: 'COMPLIANCE' },
  { id: 'TC-15', title: 'Transactional rollback preserves previous valid registry on failed update', specRef: 'APIDACS §3.1 / §22 / APIDACSI §34', category: 'LIFECYCLE' },
  { id: 'TC-16', title: 'Level 3 claim requires bootstrap token, enforces 12+ char passcode, hides audit log unauthenticated, and persists lockout across restart', specRef: 'Audit C1', category: 'SECURITY' },
  { id: 'TC-17', title: 'DIAGNOSTIC_SUPPRESSION ignores strings and regex literals while flagging real comments', specRef: 'Audit H1', category: 'STATIC_ANALYSIS' },
  { id: 'TC-18', title: 'Reachability & JSX component tracking eliminate false positives for top-level, qualified, JSX handler, constructor, and <Icon /> reads', specRef: 'Audit H1', category: 'STATIC_ANALYSIS' },
  { id: 'TC-19', title: 'Suggested next moves prioritize unclaimed security, resolved auto-closes, auto-fix candidates, and enforcement promotion', specRef: 'Recommendations Engine', category: 'COMPLIANCE' },
  { id: 'TC-20', title: 'Automated remediation applies validated patch, verifies via re-scan, creates immutable closure record, and closes no-change findings', specRef: 'Auto-Remediation Pipeline', category: 'LIFECYCLE' },
];
