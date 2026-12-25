import { EntitlementStatusPayload } from './entitlements.js';
import {
  ComplianceEvaluation,
  Disposition,
  FindingSummary,
  FixExecutionRecord,
  FixProposal,
  PrimaryClassification,
} from './types.js';

export type RecommendationPriority = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type RecommendationCategory =
  | 'SECURITY'
  | 'REMEDIATION'
  | 'VERIFICATION'
  | 'LIFECYCLE'
  | 'ARCHITECTURE'
  | 'TESTING'
  | 'GOVERNANCE'
  | 'HYGIENE';

export type ProjectRecommendationActionType =
  | 'UNLOCK_LEVEL3'
  | 'OPEN_FINDINGS'
  | 'OPEN_FINDING'
  | 'AUTO_REMEDIATE_BATCH'
  | 'RUN_SCAN'
  | 'OPEN_ARCHITECTURE'
  | 'OPEN_DOCS'
  | 'OPEN_ACCEPTANCE'
  | 'OPEN_CONFIG'
  | 'OPEN_EXECUTABLES'
  | 'SET_MODE'
  | 'ASK_ASSISTANT'
  | 'OPEN_BILLING';

export interface SuggestedNextMove {
  id: string;
  priority: RecommendationPriority;
  category: RecommendationCategory;
  title: string;
  description: string;
  rationale: string;
  actionLabel: string;
  actionType: ProjectRecommendationActionType;
  targetFindingId?: string;
  targetMode?: 'AUDIT' | 'MONITOR' | 'ENFORCEMENT';
  targetTier?: 'FREE' | 'PAID_TIER_1' | 'PAID_TIER_2';
  automated?: boolean;
  requiresLevel3?: boolean;
  requiresTier2?: boolean;
  affectedCount?: number;
}

export interface ProjectRecommendationsPayload {
  generatedAt: string;
  primaryNextMove: SuggestedNextMove;
  suggestions: SuggestedNextMove[];
  summary: {
    totalOpen: number;
    blockingOrHighCount: number;
    resolvedReadyToCloseCount: number;
    staleCount: number;
    reopenedCount: number;
    exportedUnreferencedCount: number;
    autoRemediableRulesCount: number;
  };
}

export type FindingRecommendationActionType =
  | 'AUTO_REMEDIATE_CLOSE'
  | 'AUTO_CLOSE_RESOLVED'
  | 'VERIFY_AND_CLOSE'
  | 'ROLLBACK_EXECUTION'
  | 'REINVESTIGATE'
  | 'GENERATE_FIXES'
  | 'CLOSE_RETAIN_EXTERNAL'
  | 'CLOSE_RETAIN_INTENTIONAL'
  | 'CLOSE_FALSE_POSITIVE'
  | 'CREATE_PLAN'
  | 'UNLOCK_LEVEL3'
  | 'REOPEN';

export interface FindingNextMove {
  id: string;
  priority: RecommendationPriority;
  title: string;
  description: string;
  actionLabel: string;
  actionType: FindingRecommendationActionType;
  automated: boolean;
  requiresLevel3: boolean;
  requiresTier2: boolean;
  proposalId?: string;
  executionId?: string;
  classification?: PrimaryClassification;
  disposition?: Disposition;
  rationale?: string;
}

export interface FindingRecommendationsPayload {
  primaryNextMove: FindingNextMove;
  alternatives: FindingNextMove[];
  canAutoRemediate: boolean;
  canAutoCloseResolved: boolean;
  autoApplyProposalId: string | null;
}

const AUTO_FIX_CANDIDATE_RULES = new Set([
  'DIAGNOSTIC_SUPPRESSION',
  'UNUSED_VARIABLE_DECLARATION',
  'ASSIGNED_NOT_PROPAGATED',
  'LOG_ONLY_CONSUMPTION',
  'SKIPPED_TEST',
  'TEST_WITHOUT_ASSERTIONS',
  'EMPTY_TEST',
  'DEAD_UI_CONTROL',
]);

const PRIORITY_RANK: Record<RecommendationPriority, number> = {
  CRITICAL: 0,
  HIGH: 1,
  MEDIUM: 2,
  LOW: 3,
};

function sortByPriority<T extends { priority: RecommendationPriority }>(items: T[]): T[] {
  return [...items].sort((a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]);
}

export function computeProjectRecommendations(params: {
  compliance: ComplianceEvaluation;
  findings: FindingSummary[];
  enforcementMode: 'AUDIT' | 'MONITOR' | 'ENFORCEMENT';
  docsValid: boolean;
  driftedDocCount: number;
  level3NeedsClaim: boolean;
  level3Unlocked: boolean;
  entitlements: EntitlementStatusPayload;
}): ProjectRecommendationsPayload {
  const {
    compliance,
    findings,
    enforcementMode,
    docsValid,
    driftedDocCount,
    level3NeedsClaim,
    level3Unlocked,
    entitlements,
  } = params;

  const open = findings.filter((f) => f.lifecycleState !== 'CLOSED');
  const blockingOrHigh = open.filter(
    (f) => f.blocking || f.severity === 'CRITICAL' || f.severity === 'HIGH',
  );
  const resolvedReady = open.filter((f) => f.notObservedInLatestScan);
  const stale = open.filter((f) => f.evidenceFreshness === 'STALE' || f.lifecycleState === 'STALE');
  const reopened = open.filter((f) => f.reopenCount > 0 && f.lifecycleState !== 'CLOSED');
  const exportedUnreferenced = open.filter(
    (f) => f.ruleId === 'UNREACHABLE_OR_INDIRECT_FUNCTION' && f.lifecycleState !== 'CLOSED',
  );
  const autoFixCandidates = open.filter(
    (f) => !f.notObservedInLatestScan && AUTO_FIX_CANDIDATE_RULES.has(f.ruleId),
  );
  const canTier2 = entitlements.capabilities.REMEDIATION_EXECUTION;

  const suggestions: SuggestedNextMove[] = [];

  if (level3NeedsClaim) {
    suggestions.push({
      id: 'next-claim-l3',
      priority: 'CRITICAL',
      category: 'SECURITY',
      title: 'Claim your Level 3 remediation passcode',
      description:
        'First-run setup is required before automated remediation, formal closure, or enforcement mode changes can run.',
      rationale: 'Use the one-time bootstrap token printed on server startup to secure Level 3 operations.',
      actionLabel: 'Set Up Level 3 Passcode',
      actionType: 'UNLOCK_LEVEL3',
      requiresLevel3: false,
    });
  } else if (!level3Unlocked && (open.length > 0 || resolvedReady.length > 0)) {
    suggestions.push({
      id: 'next-unlock-l3',
      priority: 'MEDIUM',
      category: 'SECURITY',
      title: 'Unlock Level 3 to run automated remediation & closure',
      description:
        'Level 3 is currently locked. Unlocking enables one-click automated patching, post-fix verification scans, rollback protection, and immutable closure.',
      rationale: `${open.length} open finding(s) remain under read-only protection until Level 3 is authorized.`,
      actionLabel: 'Unlock Level 3',
      actionType: 'UNLOCK_LEVEL3',
      requiresLevel3: false,
      affectedCount: open.length,
    });
  }

  if (reopened.length > 0) {
    const first = reopened[0];
    suggestions.push({
      id: 'next-reopened',
      priority: 'CRITICAL',
      category: 'LIFECYCLE',
      title: `Investigate ${reopened.length} reopened regression(s)`,
      description: `Previously closed finding "${first.ruleId}" in ${first.filePath}:${first.line} reappeared in the latest scan.`,
      rationale: 'Reopened items indicate a prior fix or disposition did not hold against recent edits.',
      actionLabel: 'Inspect Reopened Finding',
      actionType: 'OPEN_FINDING',
      targetFindingId: first.id,
      affectedCount: reopened.length,
    });
  }

  if (blockingOrHigh.length > 0) {
    const top = blockingOrHigh[0];
    suggestions.push({
      id: 'next-blocking',
      priority: 'HIGH',
      category: 'REMEDIATION',
      title: `Prioritize ${blockingOrHigh.length} critical/high finding(s)`,
      description: `Start with ${top.ruleId}${top.symbol ? ` (${top.symbol})` : ''} at ${top.filePath}:${top.line}.`,
      rationale: 'High-severity and blocking findings directly affect compliance gate decisions.',
      actionLabel: 'Open Top Priority Finding',
      actionType: 'OPEN_FINDING',
      targetFindingId: top.id,
      affectedCount: blockingOrHigh.length,
    });
  }

  if (compliance.metrics.cyclesDetected > 0) {
    suggestions.push({
      id: 'next-cycles',
      priority: 'HIGH',
      category: 'ARCHITECTURE',
      title: `Break ${compliance.metrics.cyclesDetected} circular module dependency cycle(s)`,
      description: 'Inspect import paths in the Architecture graph and extract shared types or helpers to flatten the dependency cycle.',
      rationale: 'Circular dependencies destabilize initialization order and complicate safe refactoring.',
      actionLabel: 'Open Dependency Graph',
      actionType: 'OPEN_ARCHITECTURE',
      affectedCount: compliance.metrics.cyclesDetected,
    });
  }

  if (resolvedReady.length > 0) {
    suggestions.push({
      id: 'next-auto-close-resolved',
      priority: 'HIGH',
      category: 'VERIFICATION',
      title: `Verify & auto-close ${resolvedReady.length} resolved finding(s)`,
      description: `${resolvedReady.length} open finding(s) are no longer observed in the latest scan and can be automatically verified and closed with immutable audit records.`,
      rationale: 'Closing verified-resolved findings keeps the registry accurate and reflects real workspace health.',
      actionLabel: `Auto-Verify & Close (${resolvedReady.length})`,
      actionType: 'AUTO_REMEDIATE_BATCH',
      automated: true,
      requiresLevel3: true,
      requiresTier2: false,
      affectedCount: resolvedReady.length,
    });
  }

  if (autoFixCandidates.length > 0) {
    suggestions.push({
      id: 'next-auto-remediate-batch',
      priority: blockingOrHigh.length > 0 ? 'HIGH' : 'MEDIUM',
      category: 'REMEDIATION',
      title: `Auto-remediate & close ${autoFixCandidates.length} eligible finding(s)`,
      description: canTier2
        ? 'Runs the automated pipeline for each eligible finding: investigate → generate/validate fix → approve → apply with backup → re-scan verify → auto-close (or auto-rollback on regression).'
        : 'Upgrade to Paid Tier 2 to unlock evidence-based fix diffs, one-click automated patching with atomic backups, re-scan verification, and immutable closure.',
      rationale: 'Safe, atomic backups guarantee automatic rollback if any post-fix verification check fails.',
      actionLabel: canTier2
        ? `Run Auto-Remediate & Close (${autoFixCandidates.length})`
        : 'Upgrade to Paid Tier 2',
      actionType: canTier2 ? 'AUTO_REMEDIATE_BATCH' : 'OPEN_BILLING',
      targetTier: canTier2 ? undefined : 'PAID_TIER_2',
      automated: canTier2,
      requiresLevel3: canTier2,
      requiresTier2: true,
      affectedCount: autoFixCandidates.length,
    });
  }

  if (stale.length > 0) {
    suggestions.push({
      id: 'next-stale',
      priority: 'MEDIUM',
      category: 'VERIFICATION',
      title: `Refresh ${stale.length} stale evidence item(s)`,
      description: 'Dependent source files changed since the last investigation. Re-run a live scan so decisions use current AST evidence.',
      rationale: 'Stale evidence should not be used to approve or close lifecycle items.',
      actionLabel: 'Run Live Scan',
      actionType: 'RUN_SCAN',
      automated: true,
      affectedCount: stale.length,
    });
  }

  if (exportedUnreferenced.length > 0) {
    const first = exportedUnreferenced[0];
    suggestions.push({
      id: 'next-exported-helper',
      priority: 'LOW',
      category: 'LIFECYCLE',
      title: `Triage ${exportedUnreferenced.length} unreferenced function(s) (external contract or cleanup)`,
      description: `Review ${first.symbol || first.ruleId} at ${first.filePath}:${first.line}. If it is part of a public API, record RETAIN_EXTERNAL and auto-close it cleanly.`,
      rationale: 'Documenting intentional public exports prevents noisy backlog without risking accidental deletion.',
      actionLabel: 'Triage Finding',
      actionType: 'OPEN_FINDING',
      targetFindingId: first.id,
      affectedCount: exportedUnreferenced.length,
    });
  }

  if (!docsValid && driftedDocCount > 0) {
    suggestions.push({
      id: 'next-docs-drift',
      priority: 'MEDIUM',
      category: 'HYGIENE',
      title: `Regenerate ${driftedDocCount} drifted integrity doc(s)`,
      description: 'One or more generated Markdown files in .apidacs/docs/ no longer match the SQLite registry.',
      rationale: 'Synchronized docs ensure reviewers and CI share the exact same integrity snapshot.',
      actionLabel: 'Sync Generated Docs',
      actionType: 'OPEN_DOCS',
      affectedCount: driftedDocCount,
    });
  }

  if (blockingOrHigh.length === 0 && compliance.metrics.newRegressions === 0 && enforcementMode === 'AUDIT') {
    suggestions.push({
      id: 'next-promote-enforcement',
      priority: 'LOW',
      category: 'GOVERNANCE',
      title: 'Promote gate from Audit to Enforcement mode',
      description: 'With zero blocking findings and zero regressions, Enforcement mode will protect the workspace by blocking new high-severity regressions automatically.',
      rationale: 'Prevents future regressions from slipping past local checks or CI.',
      actionLabel: 'Enable Enforcement Mode',
      actionType: 'SET_MODE',
      targetMode: 'ENFORCEMENT',
      requiresLevel3: true,
    });
  }

  suggestions.push({
    id: 'next-run-acceptance',
    priority: 'LOW',
    category: 'TESTING',
    title: 'Run the 18-case Acceptance & Regression Suite',
    description: 'Verify analyzer accuracy, lifecycle rollback, Level 3 security protections, and doc drift detection end-to-end.',
    rationale: 'Confirms both security controls and false-positive protections stay healthy after edits.',
    actionLabel: 'Open Acceptance Suite',
    actionType: 'OPEN_ACCEPTANCE',
  });

  if (open.length === 0 && compliance.metrics.cyclesDetected === 0) {
    suggestions.push({
      id: 'next-release-packages',
      priority: 'LOW',
      category: 'HYGIENE',
      title: 'Workspace is clean — verify release packages & checksums',
      description: 'Zero open findings and zero dependency cycles remain. Build and verify deterministic CLI and installer bundles.',
      rationale: 'Shipping from a verified clean registry maximizes release confidence.',
      actionLabel: 'Open OS Executables',
      actionType: 'OPEN_EXECUTABLES',
    });
  } else {
    suggestions.push({
      id: 'next-ask-assistant',
      priority: 'LOW',
      category: 'REMEDIATION',
      title: 'Walk through open findings with AI Co-Pilot',
      description: 'Use the workspace-grounded assistant to prioritize multi-file changes or plan test coverage.',
      rationale: 'Helpful for architectural trade-offs where manual judgment is preferred.',
      actionLabel: 'Open AI Co-Pilot',
      actionType: 'ASK_ASSISTANT',
    });
  }

  const sorted = sortByPriority(suggestions);
  return {
    generatedAt: new Date().toISOString(),
    primaryNextMove: sorted[0],
    suggestions: sorted.slice(1, 7),
    summary: {
      totalOpen: open.length,
      blockingOrHighCount: blockingOrHigh.length,
      resolvedReadyToCloseCount: resolvedReady.length,
      staleCount: stale.length,
      reopenedCount: reopened.length,
      exportedUnreferencedCount: exportedUnreferenced.length,
      autoRemediableRulesCount: autoFixCandidates.length,
    },
  };
}

export function computeFindingRecommendations(params: {
  finding: FindingSummary;
  proposals: FixProposal[];
  executions: FixExecutionRecord[];
  level3Unlocked: boolean;
  entitlements: EntitlementStatusPayload;
}): FindingRecommendationsPayload {
  const { finding, proposals, executions, level3Unlocked, entitlements } = params;
  const canTier2 = entitlements.capabilities.REMEDIATION_EXECUTION;

  const validAutoProposal = [...proposals]
    .filter(
      (p) =>
        !p.manualInterventionRequired &&
        p.status !== 'REJECTED' &&
        p.status !== 'APPLIED' &&
        p.validationResult?.valid === true,
    )
    .sort((a, b) => {
      const riskRank: Record<string, number> = { LOW: 0, MEDIUM: 1, HIGH: 2 };
      const diff = (riskRank[a.riskLevel] ?? 1) - (riskRank[b.riskLevel] ?? 1);
      return diff !== 0 ? diff : b.confidenceScore - a.confidenceScore;
    })[0];

  const appliedExec = executions.find((e) => e.status === 'APPLIED');
  const regressedExec = executions.find(
    (e) => e.status === 'APPLIED' && e.verificationReport?.overallStatus === 'REGRESSION_DETECTED',
  );
  const verifiedResolvedExec = executions.find(
    (e) => e.status === 'APPLIED' && e.verificationReport?.overallStatus === 'VERIFIED_RESOLVED',
  );

  const candidates: FindingNextMove[] = [];

  if (finding.lifecycleState === 'CLOSED') {
    candidates.push({
      id: 'fn-closed-reopen',
      priority: 'LOW',
      title: 'Finding is formally closed',
      description: 'An immutable closure record is on file. Reopen only if behavior regresses or requirements change.',
      actionLabel: 'Reopen Finding (L3)',
      actionType: 'REOPEN',
      automated: false,
      requiresLevel3: true,
      requiresTier2: false,
    });
    return {
      primaryNextMove: candidates[0],
      alternatives: [],
      canAutoRemediate: false,
      canAutoCloseResolved: false,
      autoApplyProposalId: null,
    };
  }

  if (regressedExec) {
    candidates.push({
      id: 'fn-rollback-regression',
      priority: 'CRITICAL',
      title: 'Roll back patch that introduced regression(s)',
      description: `Verification execution ${regressedExec.id} detected newly introduced issues. Restore the exact pre-apply backup snapshot immediately.`,
      actionLabel: 'Rollback Backup (L3)',
      actionType: 'ROLLBACK_EXECUTION',
      executionId: regressedExec.id,
      automated: true,
      requiresLevel3: true,
      requiresTier2: true,
    });
  }

  if (finding.notObservedInLatestScan || verifiedResolvedExec) {
    candidates.push({
      id: 'fn-auto-close-resolved',
      priority: 'HIGH',
      title: 'Verify & automatically close resolved finding',
      description: verifiedResolvedExec
        ? 'The applied patch already passed post-fix verification with zero regressions. Run final automated closure to write the immutable closure record.'
        : 'This diagnostic is no longer observed in the latest scan. Run verification, confirm zero regressions, and close it automatically.',
      actionLabel: 'Auto-Verify & Close (L3)',
      actionType: 'AUTO_CLOSE_RESOLVED',
      automated: true,
      requiresLevel3: true,
      requiresTier2: false,
      executionId: verifiedResolvedExec?.id,
    });
  }

  if (appliedExec && !appliedExec.verificationReport) {
    candidates.push({
      id: 'fn-verify-applied',
      priority: 'HIGH',
      title: 'Verify applied patch & auto-close if clean',
      description: `Patch ${appliedExec.id} is applied on disk. Run a full post-fix re-scan; if resolved with zero regressions, close automatically.`,
      actionLabel: 'Verify & Auto-Close (L3)',
      actionType: 'VERIFY_AND_CLOSE',
      executionId: appliedExec.id,
      automated: true,
      requiresLevel3: true,
      requiresTier2: true,
    });
  }

  if (validAutoProposal && canTier2) {
    candidates.push({
      id: 'fn-auto-remediate-close',
      priority: 'HIGH',
      title: 'Auto-remediate, verify & close in one step',
      description: `Proposal "${validAutoProposal.title}" (${Math.round(validAutoProposal.confidenceScore * 100)}% confidence, ${validAutoProposal.riskLevel} risk) passed validation. Approves, applies atomically with backup, re-scans, and closes automatically—rolling back if verification fails.`,
      actionLabel: 'Auto-Remediate & Close (L3)',
      actionType: 'AUTO_REMEDIATE_CLOSE',
      proposalId: validAutoProposal.id,
      automated: true,
      requiresLevel3: true,
      requiresTier2: true,
    });
  } else if (AUTO_FIX_CANDIDATE_RULES.has(finding.ruleId) && !finding.notObservedInLatestScan && canTier2) {
    candidates.push({
      id: 'fn-generate-and-auto',
      priority: 'HIGH',
      title: 'Generate fix proposal & run automated remediation',
      description: 'Automatically generate and validate a fix proposal, apply it with backup snapshot, re-scan to verify, and close the finding on success (auto-rolls back on failure).',
      actionLabel: 'Auto-Remediate & Close (L3)',
      actionType: 'AUTO_REMEDIATE_CLOSE',
      automated: true,
      requiresLevel3: true,
      requiresTier2: true,
    });
  }

  if (finding.evidenceFreshness === 'STALE' || finding.lifecycleState === 'STALE') {
    candidates.push({
      id: 'fn-reinvestigate',
      priority: 'MEDIUM',
      title: 'Refresh stale investigation evidence',
      description: 'Dependent source files changed since the last investigation. Re-run the read-only 8-step AST trace before closing.',
      actionLabel: 'Re-Investigate',
      actionType: 'REINVESTIGATE',
      automated: true,
      requiresLevel3: false,
      requiresTier2: false,
    });
  }

  if (finding.ruleId === 'UNREACHABLE_OR_INDIRECT_FUNCTION') {
    candidates.push({
      id: 'fn-retain-external',
      priority: 'MEDIUM',
      title: 'Keep as external contract & auto-close',
      description: 'If this exported helper is part of a public API or consumed externally, record RETAIN_EXTERNAL and close it with an immutable audit record.',
      actionLabel: 'Retain External & Close (L3)',
      actionType: 'CLOSE_RETAIN_EXTERNAL',
      automated: true,
      requiresLevel3: true,
      requiresTier2: false,
      classification: PrimaryClassification.EXTERNAL_CONTRACT,
      disposition: Disposition.RETAIN_EXTERNAL,
      rationale: `Retained exported helper "${finding.symbol || finding.filePath}" pending or confirming external contract consumption.`,
    });
  }

  if (!canTier2 && !finding.notObservedInLatestScan) {
    candidates.push({
      id: 'fn-enable-tier2-note',
      priority: 'LOW',
      title: 'Generate suggested fixes (requires Paid Tier 2)',
      description: 'Automated patch application runs on Paid Tier 2. No-change closures and manual remediation plans remain available under Level 3.',
      actionLabel: 'Create Remediation Plan (L3)',
      actionType: 'CREATE_PLAN',
      automated: false,
      requiresLevel3: true,
      requiresTier2: false,
    });
  } else if (proposals.length === 0) {
    candidates.push({
      id: 'fn-generate-fixes',
      priority: 'MEDIUM',
      title: 'Generate & inspect suggested fix proposals',
      description: 'Run the read-only fix engine to preview concrete diffs and validation checks without modifying source files.',
      actionLabel: 'Generate Suggested Fixes',
      actionType: 'GENERATE_FIXES',
      automated: true,
      requiresLevel3: false,
      requiresTier2: true,
    });
  }

  candidates.push({
    id: 'fn-retain-intentional',
    priority: 'LOW',
    title: 'Mark intentionally retained & auto-close',
    description: 'Document why this element is intentionally kept as-is and close with an immutable no-change record.',
    actionLabel: 'Retain Intentional & Close (L3)',
    actionType: 'CLOSE_RETAIN_INTENTIONAL',
    automated: true,
    requiresLevel3: true,
    requiresTier2: false,
    classification: PrimaryClassification.INTENTIONALLY_UNUSED,
    disposition: Disposition.RETAIN_INTENTIONAL,
    rationale: `Operator reviewed and intentionally retained ${finding.symbol || finding.ruleId} at ${finding.filePath}:${finding.line}.`,
  });

  candidates.push({
    id: 'fn-false-positive',
    priority: 'LOW',
    title: 'Accept as false positive & auto-close',
    description: 'If the static rule misclassified valid behavior, record FALSE_POSITIVE_ACCEPTED and close cleanly.',
    actionLabel: 'Accept False Positive & Close (L3)',
    actionType: 'CLOSE_FALSE_POSITIVE',
    automated: true,
    requiresLevel3: true,
    requiresTier2: false,
    classification: PrimaryClassification.FALSE_POSITIVE,
    disposition: Disposition.FALSE_POSITIVE_ACCEPTED,
    rationale: `Accepted as false positive after review of ${finding.filePath}:${finding.line}.`,
  });

  if (!level3Unlocked) {
    candidates.push({
      id: 'fn-unlock-l3',
      priority: 'LOW',
      title: 'Unlock Level 3 authorization',
      description: 'Required before applying patches, verifying remediation, or running automated closure.',
      actionLabel: 'Unlock Level 3',
      actionType: 'UNLOCK_LEVEL3',
      automated: false,
      requiresLevel3: false,
      requiresTier2: false,
    });
  }

  const sorted = sortByPriority(candidates);
  return {
    primaryNextMove: sorted[0],
    alternatives: sorted.slice(1, 5),
    canAutoRemediate: Boolean(
      canTier2 &&
        (validAutoProposal ||
          (AUTO_FIX_CANDIDATE_RULES.has(finding.ruleId) && !finding.notObservedInLatestScan)),
    ),
    canAutoCloseResolved: Boolean(finding.notObservedInLatestScan || verifiedResolvedExec),
    autoApplyProposalId: validAutoProposal?.id ?? null,
  };
}
