import { generateAllMarkdownDocs } from '../docs.js';
import { LifecycleEngine } from '../lifecycle.js';
import { IntegrityRegistry } from '../registry.js';
import {
  ConfidenceLevel,
  Disposition,
  FindingSummary,
  FixExecutionRecord,
  FixHistoryEvent,
  FixProposal,
  FixProposalRevisionRecord,
  FixVerificationReport,
  LifecycleState,
  PrimaryClassification,
} from '../types.js';
import { FixExecutor } from './executor.js';
import { createDefaultFixProviders, FixProvider } from './providers.js';
import { FixValidator } from './validator.js';

export interface FixBundleForFinding {
  proposals: FixProposal[];
  revisions: FixProposalRevisionRecord[];
  executions: FixExecutionRecord[];
  history: FixHistoryEvent[];
}

export interface AutoRemediateStep {
  step: string;
  ok: boolean;
  details: string;
}

export interface AutoRemediateResult {
  findingId: string;
  status:
    | 'REMEDIATED_AND_CLOSED'
    | 'AUTO_CLOSED_RESOLVED'
    | 'AUTO_CLOSED_NO_CHANGE'
    | 'ROLLED_BACK_ON_FAILURE'
    | 'MANUAL_REQUIRED'
    | 'ALREADY_CLOSED';
  summary: string;
  closureId: string | null;
  proposalId: string | null;
  executionId: string | null;
  rolledBack: boolean;
  report: FixVerificationReport | null;
  steps: AutoRemediateStep[];
}

export interface AutoRemediateBatchResult {
  attempted: number;
  closedCount: number;
  rolledBackCount: number;
  manualRequiredCount: number;
  failedCount: number;
  results: Array<AutoRemediateResult | { findingId: string; status: 'FAILED'; summary: string }>;
}

/**
 * Coordinates evidence-based FixProviders, safety validation (FixValidator),
 * authorized atomic execution/rollback (FixExecutor), audit persistence (FixHistory),
 * and real post-remediation scan verification.
 */
export class FixEngine {
  public readonly validator: FixValidator;
  public readonly executor: FixExecutor;
  private readonly providers: FixProvider[];

  constructor(
    private readonly registry: IntegrityRegistry,
    private readonly lifecycle: LifecycleEngine,
    providers?: FixProvider[],
  ) {
    this.validator = new FixValidator();
    this.executor = new FixExecutor(registry, this.validator);
    this.providers = providers ?? createDefaultFixProviders();
  }

  public getBundleForFinding(findingId: string): FixBundleForFinding {
    return {
      proposals: this.registry.listFixProposalsForFinding(findingId),
      revisions: this.registry.listFixProposalRevisionsForFinding(findingId),
      executions: this.registry.listFixExecutionsForFinding(findingId),
      history: this.registry.listFixHistoryForFinding(findingId),
    };
  }

  private getDependentComponents(finding: FindingSummary): string[] {
    const edges = this.registry.db
      .prepare('SELECT source_label, target_label, file_path FROM dependency_edges WHERE project_id = ?')
      .all(finding.projectId) as Array<{ source_label: string; target_label: string; file_path: string }>;

    const deps = new Set<string>();
    for (const edge of edges) {
      if (
        (finding.filePath !== '<project>' && (edge.target_label.includes(finding.filePath) || edge.file_path === finding.filePath)) ||
        (finding.symbol && (edge.target_label.includes(finding.symbol) || edge.source_label.includes(finding.symbol)))
      ) {
        deps.add(edge.source_label);
        deps.add(edge.target_label);
      }
      if (deps.size >= 12) break;
    }
    return Array.from(deps).slice(0, 12);
  }

  /**
   * Read-only w.r.t. project source files! Generates and validates candidate proposals
   * and records them in SQLite. Never touches source files on disk.
   */
  public generateProposalsForFinding(
    projectRoot: string,
    findingId: string,
    actor = 'fix-engine',
  ): FixBundleForFinding {
    const project = this.registry.ensureProject(projectRoot);
    const finding = this.lifecycle.getFindingSummaries(project.id).find((f) => f.id === findingId);
    if (!finding) {
      throw new Error(`Finding not found: ${findingId}`);
    }

    const dependentComponents = this.getDependentComponents(finding);
    const matchingProviders = this.providers.filter((p) => p.supports(finding));
    const generated: FixProposal[] = [];

    for (const provider of matchingProviders) {
      const items = provider.generate({
        projectRoot,
        registry: this.registry,
        finding,
        dependentComponents,
      });
      generated.push(...items);
    }

    // Fallback when no specialized provider matches — always honest manual guidance
    if (generated.length === 0) {
      const now = new Date().toISOString();
      generated.push({
        id: `fixp_manual_${finding.id.slice(-10)}`,
        projectId: finding.projectId,
        findingId: finding.id,
        providerId: 'provider.manual-fallback',
        title: `Manual remediation guidance for ${finding.ruleId}`,
        category: 'PROJECT_STRUCTURE_INTEGRITY',
        affectedFiles: finding.filePath !== '<project>' ? [finding.filePath] : [],
        changes: [],
        originalContext: '',
        proposedReplacement: '',
        unifiedDiff: '',
        explanation:
          'No automatic remediation strategy has sufficient evidence to safely modify code for this finding.',
        expectedOutcome: 'Developer resolves the finding manually and re-runs verification.',
        potentialSideEffects: ['No files will be modified automatically.'],
        dependentComponents,
        riskLevel: 'MEDIUM',
        confidenceScore: 0.35,
        validationStatus: 'MANUAL_REQUIRED',
        validationResult: null,
        manualInterventionRequired: true,
        manualGuidance: `Inspect ${finding.filePath}:${finding.line} (${finding.message}). Apply the minimal root-cause correction manually and re-run the integrity scan.`,
        status: 'PROPOSED',
        approvedBy: null,
        approvedAt: null,
        rejectedBy: null,
        rejectedAt: null,
        rejectionReason: null,
        createdAt: now,
        updatedAt: now,
      });
    }

    for (const proposal of generated) {
      const existing = this.registry.getFixProposal(proposal.id);
      const validation = this.validator.validateProposal(projectRoot, proposal);
      proposal.validationStatus = validation.status;
      proposal.validationResult = validation;

      // Map validation outcome into explicit proposal lifecycle states
      if (
        existing &&
        (existing.status === 'APPLIED' ||
          existing.status === 'APPROVED' ||
          existing.status === 'VERIFICATION_PENDING' ||
          existing.status === 'VERIFIED')
      ) {
        proposal.status = existing.status;
        proposal.approvedBy = existing.approvedBy;
        proposal.approvedAt = existing.approvedAt;
      } else if (proposal.manualInterventionRequired) {
        proposal.status = 'PROPOSED';
      } else if (validation.valid) {
        proposal.status = 'READY_FOR_REVIEW';
      } else {
        proposal.status = 'VALIDATION_FAILED';
      }

      this.registry.upsertFixProposal(proposal);
      this.registry.appendFixProposalRevision(
        proposal,
        actor,
        existing ? `Re-validated (${validation.status})` : `Generated (${validation.status})`,
      );
      this.registry.appendFixHistory({
        projectId: proposal.projectId,
        findingId: proposal.findingId,
        proposalId: proposal.id,
        action: existing ? 'VALIDATED' : 'PROPOSED',
        actor,
        details: `${existing ? 'Re-validated' : 'Generated'} proposal "${proposal.title}" — validation: ${validation.status}, state: ${proposal.status}.`,
        metadata: {
          manualInterventionRequired: proposal.manualInterventionRequired,
          riskLevel: proposal.riskLevel,
          confidenceScore: proposal.confidenceScore,
          blockingErrors: validation.blockingErrors,
        },
      });
    }

    return this.getBundleForFinding(findingId);
  }

  public rejectProposal(proposalId: string, actor: string, reason = 'Rejected by developer review'): FixProposal {
    const proposal = this.registry.getFixProposal(proposalId);
    if (!proposal) throw new Error(`Fix proposal not found: ${proposalId}`);
    if (
      proposal.status === 'APPLIED' ||
      proposal.status === 'VERIFICATION_PENDING' ||
      proposal.status === 'VERIFIED'
    ) {
      throw new Error('Cannot reject an already applied proposal. Use rollback if you want to revert it.');
    }
    const now = new Date().toISOString();
    this.registry.updateFixProposalState(proposalId, {
      status: 'REJECTED',
      rejectedBy: actor,
      rejectedAt: now,
      rejectionReason: reason,
    });
    const rejected = this.registry.getFixProposal(proposalId)!;
    this.registry.appendFixProposalRevision(rejected, actor, `Rejected: ${reason}`);
    this.registry.appendFixHistory({
      projectId: proposal.projectId,
      findingId: proposal.findingId,
      proposalId: proposal.id,
      action: 'REJECTED',
      actor,
      details: `Proposal rejected: ${reason}`,
    });
    return rejected;
  }

  public approveProposal(projectRoot: string, proposalId: string, actor: string): FixProposal {
    const proposal = this.registry.getFixProposal(proposalId);
    if (!proposal) throw new Error(`Fix proposal not found: ${proposalId}`);
    if (proposal.manualInterventionRequired) {
      throw new Error('Manual-only proposals cannot be approved for automated execution.');
    }
    if (
      proposal.status === 'APPLIED' ||
      proposal.status === 'VERIFICATION_PENDING' ||
      proposal.status === 'VERIFIED'
    ) {
      throw new Error('Proposal has already been applied.');
    }

    const validation = this.validator.validateProposal(projectRoot, proposal);
    this.registry.updateFixProposalState(proposalId, {
      validationStatus: validation.status,
      validationResult: validation,
    });
    if (!validation.valid) {
      throw new Error(`Cannot approve proposal because validation failed: ${validation.blockingErrors.join('; ')}`);
    }

    const now = new Date().toISOString();
    this.registry.updateFixProposalState(proposalId, {
      status: 'APPROVED',
      approvedBy: actor,
      approvedAt: now,
      rejectedBy: null,
      rejectedAt: null,
      rejectionReason: null,
    });
    const approved = this.registry.getFixProposal(proposalId)!;
    this.registry.appendFixProposalRevision(approved, actor, 'Explicitly approved for controlled L3 execution.');
    this.registry.appendFixHistory({
      projectId: proposal.projectId,
      findingId: proposal.findingId,
      proposalId: proposal.id,
      action: 'APPROVED',
      actor,
      details: `Explicitly approved proposal "${proposal.title}" for controlled execution.`,
    });
    return approved;
  }

  public applyProposal(
    projectRoot: string,
    proposalId: string,
    actor: string,
    authorizationRef: string,
  ): FixExecutionRecord {
    return this.executor.applyProposal(projectRoot, proposalId, actor, authorizationRef);
  }

  public rollbackExecution(
    projectRoot: string,
    executionId: string,
    actor: string,
    options?: { reason?: string; forceOverwriteUserEdits?: boolean },
  ): FixExecutionRecord {
    return this.executor.rollbackExecution(projectRoot, executionId, actor, options);
  }

  /**
   * Re-runs real project scan & lifecycle verification to prove whether the
   * original finding was actually resolved and whether any new issues appeared.
   * Never marks a finding resolved merely because a patch was applied.
   */
  public verifyExecution(
    projectRoot: string,
    executionId: string,
    actor = 'fix-verifier',
  ): { execution: FixExecutionRecord; report: FixVerificationReport } {
    const exec = this.registry.getFixExecution(executionId);
    if (!exec) throw new Error(`Fix execution not found: ${executionId}`);
    if (exec.status !== 'APPLIED') {
      throw new Error(`Only APPLIED executions can be verified (current status: ${exec.status}).`);
    }

    const project = this.registry.ensureProject(projectRoot);
    const beforeOpenIds = new Set(
      this.lifecycle
        .getFindingSummaries(project.id)
        .filter((f) => f.lifecycleState !== 'CLOSED' && !f.notObservedInLatestScan)
        .map((f) => f.id),
    );

    const scanResult = this.lifecycle.runFullScanAndLifecycle(projectRoot, {
      scanMode: 'FULL',
      autoInvestigate: false,
      actor,
    });

    const afterFindings = this.lifecycle.getFindingSummaries(project.id);
    const original = afterFindings.find((f) => f.id === exec.findingId);
    const originalFindingResolved = Boolean(original && original.notObservedInLatestScan);

    const openAfter = afterFindings.filter((f) => f.lifecycleState !== 'CLOSED' && !f.notObservedInLatestScan);
    const newlyIntroducedIssues = openAfter
      .filter((f) => !beforeOpenIds.has(f.id))
      .map((f) => ({
        id: f.id,
        ruleId: f.ruleId,
        severity: f.severity,
        filePath: f.filePath,
        line: f.line,
        message: f.message,
      }));

    // Also run LifecycleEngine verification check to keep the existing registry records synchronized
    let verificationRunId: string | null = null;
    try {
      const lifecycleVerif = this.lifecycle.verifyFinding(projectRoot, exec.findingId, actor);
      verificationRunId = lifecycleVerif.verificationRunId;
    } catch {
      // Verification record may be skipped if finding is in a non-verifiable transition state; scan results remain authoritative
    }

    const overallStatus: FixVerificationReport['overallStatus'] =
      newlyIntroducedIssues.length > 0
        ? 'REGRESSION_DETECTED'
        : originalFindingResolved
          ? 'VERIFIED_RESOLVED'
          : 'STILL_PRESENT';

    const summary =
      overallStatus === 'VERIFIED_RESOLVED'
        ? `Post-fix re-scan confirmed the original finding is no longer observed and zero new issues were introduced (${openAfter.length} unrelated finding(s) remain).`
        : overallStatus === 'REGRESSION_DETECTED'
          ? `Post-fix re-scan detected ${newlyIntroducedIssues.length} newly introduced issue(s). Review or roll back this change.`
          : `Patch was applied, but the original finding is still observed in the latest scan. Do not close this finding.`;

    const report: FixVerificationReport = {
      verifiedAt: new Date().toISOString(),
      scanId: scanResult.scanId,
      originalFindingId: exec.findingId,
      originalFindingResolved,
      remainingFindingsCount: openAfter.length,
      newlyIntroducedIssues,
      overallStatus,
      summary,
    };

    this.registry.updateFixExecution(executionId, {
      verificationRunId,
      verificationReport: report,
    });

    // Only transition proposal to VERIFIED after passing a real post-fix re-scan
    const nextProposalStatus =
      overallStatus === 'VERIFIED_RESOLVED'
        ? 'VERIFIED'
        : overallStatus === 'REGRESSION_DETECTED'
          ? 'FAILED'
          : 'VERIFICATION_PENDING';
    this.registry.updateFixProposalState(exec.proposalId, {
      status: nextProposalStatus,
    });
    const updatedProp = this.registry.getFixProposal(exec.proposalId);
    if (updatedProp) {
      this.registry.appendFixProposalRevision(
        updatedProp,
        actor,
        `Post-fix verification result: ${overallStatus}.`,
      );
    }

    this.registry.appendFixHistory({
      projectId: exec.projectId,
      findingId: exec.findingId,
      proposalId: exec.proposalId,
      executionId,
      action: 'VERIFIED',
      actor,
      details: summary,
      metadata: {
        overallStatus,
        originalFindingResolved,
        newlyIntroducedCount: newlyIntroducedIssues.length,
        scanId: scanResult.scanId,
      },
    });

    const updated = this.registry.getFixExecution(executionId)!;
    return { execution: updated, report };
  }

  private static readonly NO_CHANGE_DISPOSITIONS = new Set<Disposition>([
    Disposition.FALSE_POSITIVE_ACCEPTED,
    Disposition.RETAIN_INTENTIONAL,
    Disposition.RETAIN_EXTERNAL,
    Disposition.RETAIN_FRAMEWORK,
    Disposition.NO_CHANGE_REQUIRED,
  ]);

  private getFindingOrThrow(projectRoot: string, findingId: string): FindingSummary {
    const project = this.registry.ensureProject(projectRoot);
    const finding = this.lifecycle.getFindingSummaries(project.id).find((f) => f.id === findingId);
    if (!finding) {
      throw new Error(`Finding not found: ${findingId}`);
    }
    return finding;
  }

  private ensureReadyForRemediationOrClose(
    findingId: string,
    actor: string,
    steps: AutoRemediateStep[],
  ): void {
    const row = this.registry.db
      .prepare('SELECT lifecycle_state FROM findings WHERE id = ?')
      .get(findingId) as { lifecycle_state: string } | undefined;
    if (!row) throw new Error(`Finding not found: ${findingId}`);
    const invCount = (
      this.registry.db
        .prepare('SELECT COUNT(*) as c FROM investigations WHERE finding_id = ?')
        .get(findingId) as { c: number }
    ).c;

    const readyStates = new Set([
      'INVESTIGATED',
      'REVIEW_REQUIRED',
      'REMEDIATION_PLANNED',
      'APPROVED',
      'REMEDIATION_IN_PROGRESS',
      'VERIFICATION_PENDING',
      'VERIFYING',
      'RESOLUTION_VALIDATION',
    ]);

    if (invCount === 0 || !readyStates.has(row.lifecycle_state)) {
      this.lifecycle.investigateFinding(findingId, 'HEAD', actor);
      steps.push({
        step: 'Investigation',
        ok: true,
        details: `Completed structured investigation (was ${row.lifecycle_state}).`,
      });
    } else {
      steps.push({
        step: 'Investigation',
        ok: true,
        details: `Existing investigation verified (${row.lifecycle_state}).`,
      });
    }
  }

  private defaultClassificationForDisposition(
    existing: string | null,
    disposition: Disposition,
  ): PrimaryClassification {
    if (existing && existing !== PrimaryClassification.UNRESOLVED) {
      return existing as PrimaryClassification;
    }
    switch (disposition) {
      case Disposition.FALSE_POSITIVE_ACCEPTED:
        return PrimaryClassification.FALSE_POSITIVE;
      case Disposition.RETAIN_EXTERNAL:
        return PrimaryClassification.EXTERNAL_CONTRACT;
      case Disposition.RETAIN_FRAMEWORK:
        return PrimaryClassification.FRAMEWORK_MANAGED;
      case Disposition.RETAIN_INTENTIONAL:
        return PrimaryClassification.INTENTIONALLY_UNUSED;
      case Disposition.NO_CHANGE_REQUIRED:
        return PrimaryClassification.OBSOLETE;
      default:
        return PrimaryClassification.INCOMPLETE_IMPLEMENTATION;
    }
  }

  private transitionBackToReviewIfStuck(findingId: string, actor: string, reason: string): void {
    const row = this.registry.db
      .prepare('SELECT lifecycle_state FROM findings WHERE id = ?')
      .get(findingId) as { lifecycle_state: string } | undefined;
    if (!row) return;
    const state = row.lifecycle_state;
    if (state === 'VERIFYING' || state === 'REMEDIATION_IN_PROGRESS' || state === 'REMEDIATION_PLANNED' || state === 'RESOLUTION_VALIDATION') {
      try {
        this.registry.transitionFindingState(
          findingId,
          LifecycleState.REVIEW_REQUIRED,
          actor,
          'AUTO_ROLLBACK_REVIEW',
          reason,
        );
      } catch {
        // Leave current state intact if a stricter transition is active
      }
    }
  }

  private syncDocsQuietly(projectRoot: string, steps: AutoRemediateStep[]): void {
    try {
      generateAllMarkdownDocs(this.registry, projectRoot);
      steps.push({
        step: 'Documentation sync',
        ok: true,
        details: 'Regenerated .apidacs/docs/* audit records with zero drift.',
      });
    } catch (err) {
      steps.push({
        step: 'Documentation sync',
        ok: false,
        details: `Skipped doc regeneration: ${(err as Error).message}`,
      });
    }
  }

  /**
   * Real automated closure for findings that are either:
   * - Already resolved in the latest scan (`mode: 'resolved-scan'`)
   * - Explicitly justified with a no-change disposition (`mode: 'no-change'`)
   */
  public autoCloseFinding(
    projectRoot: string,
    findingId: string,
    actor: string,
    options: {
      mode: 'resolved-scan' | 'no-change';
      classification?: PrimaryClassification;
      disposition?: Disposition;
      rationale?: string;
      skipDocSync?: boolean;
    },
  ): AutoRemediateResult {
    const steps: AutoRemediateStep[] = [];
    const finding = this.getFindingOrThrow(projectRoot, findingId);

    if (finding.lifecycleState === 'CLOSED') {
      return {
        findingId,
        status: 'ALREADY_CLOSED',
        summary: 'Finding is already formally closed.',
        closureId: null,
        proposalId: null,
        executionId: null,
        rolledBack: false,
        report: null,
        steps: [{ step: 'Status check', ok: true, details: 'Finding is already CLOSED.' }],
      };
    }

    this.ensureReadyForRemediationOrClose(findingId, actor, steps);

    if (options.mode === 'no-change') {
      const disposition = options.disposition;
      if (!disposition || !FixEngine.NO_CHANGE_DISPOSITIONS.has(disposition)) {
        throw new Error(
          `No-change auto-closure requires one of: ${Array.from(FixEngine.NO_CHANGE_DISPOSITIONS).join(', ')}.`,
        );
      }
      const classification =
        options.classification || this.defaultClassificationForDisposition(finding.primaryClassification, disposition);
      const rationale =
        options.rationale?.trim() ||
        `Automated no-change closure recorded under ${disposition} (${classification}) by ${actor}.`;

      this.lifecycle.setDisposition(findingId, classification, disposition, ConfidenceLevel.HIGH, rationale, actor);
      steps.push({
        step: 'Disposition',
        ok: true,
        details: `Recorded ${classification} / ${disposition}.`,
      });

      const { closureId } = this.lifecycle.closeFinding(findingId, actor, rationale);
      steps.push({
        step: 'Formal closure',
        ok: true,
        details: `Created immutable closure record ${closureId}.`,
      });

      this.registry.appendFixHistory({
        projectId: finding.projectId,
        findingId,
        action: 'AUTO_CLOSED',
        actor,
        details: `Auto-closed under no-change disposition ${disposition} (${closureId}).`,
      });

      if (!options.skipDocSync) {
        this.syncDocsQuietly(projectRoot, steps);
      }

      return {
        findingId,
        status: 'AUTO_CLOSED_NO_CHANGE',
        summary: `Closed finding under ${disposition} with immutable closure record ${closureId}.`,
        closureId,
        proposalId: null,
        executionId: null,
        rolledBack: false,
        report: null,
        steps,
      };
    }

    // mode === 'resolved-scan': verify condition is truly gone in a real scan before closing
    const currentRow = this.registry.db
      .prepare('SELECT lifecycle_state, primary_classification, disposition FROM findings WHERE id = ?')
      .get(findingId) as {
      lifecycle_state: string;
      primary_classification: string | null;
      disposition: string | null;
    };

    const targetClassification =
      currentRow.primary_classification && currentRow.primary_classification !== PrimaryClassification.UNRESOLVED
        ? (currentRow.primary_classification as PrimaryClassification)
        : PrimaryClassification.OBSOLETE;
    const rationale =
      options.rationale?.trim() ||
      `Automated verification & closure: diagnostic no longer observed in latest full scan.`;

    if (
      !currentRow.primary_classification ||
      currentRow.primary_classification === PrimaryClassification.UNRESOLVED ||
      !currentRow.disposition ||
      currentRow.disposition === Disposition.FURTHER_INVESTIGATION
    ) {
      this.lifecycle.setDisposition(
        findingId,
        targetClassification,
        Disposition.FIX_REQUIRED,
        ConfidenceLevel.HIGH,
        rationale,
        actor,
      );
    }

    const refreshedState = (
      this.registry.db.prepare('SELECT lifecycle_state FROM findings WHERE id = ?').get(findingId) as {
        lifecycle_state: string;
      }
    ).lifecycle_state;

    if (refreshedState === 'INVESTIGATED' || refreshedState === 'REVIEW_REQUIRED') {
      const plan = this.lifecycle.createRemediationPlan(
        findingId,
        'Verify external/prior resolution via full APIDACS re-scan and close if zero regressions.',
        ['Full APIDACS regression scan confirming diagnostic is absent'],
        actor,
      );
      this.lifecycle.approveRemediationPlan(plan.id, actor, 'HEAD');
      steps.push({
        step: 'Approval record',
        ok: true,
        details: `Recorded verification plan ${plan.id} and approval.`,
      });
    } else if (refreshedState === 'REMEDIATION_PLANNED') {
      const latestPlan = this.registry.db
        .prepare('SELECT id FROM remediation_plans WHERE finding_id = ? ORDER BY revision DESC LIMIT 1')
        .get(findingId) as { id: string } | undefined;
      if (latestPlan) {
        this.lifecycle.approveRemediationPlan(latestPlan.id, actor, 'HEAD');
        steps.push({
          step: 'Approval record',
          ok: true,
          details: `Approved existing plan ${latestPlan.id}.`,
        });
      }
    }

    const verify = this.lifecycle.verifyFinding(projectRoot, findingId, actor);
    steps.push({
      step: 'Re-scan verification',
      ok: verify.passed,
      details: verify.summary,
    });

    if (!verify.passed) {
      this.transitionBackToReviewIfStuck(findingId, actor, 'Auto-close blocked because finding is still present or regression detected.');
      return {
        findingId,
        status: 'MANUAL_REQUIRED',
        summary: `Auto-close stopped: ${verify.summary}`,
        closureId: null,
        proposalId: null,
        executionId: null,
        rolledBack: false,
        report: null,
        steps,
      };
    }

    // Ensure an approval record exists even if finding was already in RESOLUTION_VALIDATION
    const hasApproval = (
      this.registry.db
        .prepare('SELECT COUNT(*) as c FROM remediation_approvals WHERE finding_id = ?')
        .get(findingId) as { c: number }
    ).c;
    if (hasApproval === 0) {
      const plan = this.lifecycle.createRemediationPlan(
        findingId,
        'Verified resolution already present in workspace.',
        undefined,
        actor,
      );
      const now = new Date().toISOString();
      this.registry.db
        .prepare(
          `INSERT INTO remediation_approvals (
            id, plan_id, finding_id, approver, authorized_revision, permitted_files, authorized_actions, restrictions, approved_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .run(
          `appr_auto_${Date.now()}_${findingId.slice(-6)}`,
          plan.id,
          findingId,
          actor,
          'HEAD',
          JSON.stringify(plan.affectedFiles),
          plan.proposedChanges,
          'Automated verification closure.',
          now,
        );
    }

    const { closureId } = this.lifecycle.closeFinding(findingId, actor, rationale);
    steps.push({
      step: 'Formal closure',
      ok: true,
      details: `Created immutable closure record ${closureId}.`,
    });

    this.registry.appendFixHistory({
      projectId: finding.projectId,
      findingId,
      action: 'AUTO_CLOSED',
      actor,
      details: `Verified absent in latest scan and formally closed (${closureId}).`,
    });

    if (!options.skipDocSync) {
      this.syncDocsQuietly(projectRoot, steps);
    }

    return {
      findingId,
      status: 'AUTO_CLOSED_RESOLVED',
      summary: `Verified resolved in re-scan and formally closed (${closureId}).`,
      closureId,
      proposalId: null,
      executionId: null,
      rolledBack: false,
      report: null,
      steps,
    };
  }

  /**
   * End-to-end automated remediation & formal closure pipeline:
   * 1. Investigate (if needed)
   * 2. Generate & validate proposals (or use requested proposalId)
   * 3. Record disposition + lifecycle remediation plan + approval
   * 4. Approve & apply fix proposal with atomic backup snapshot
   * 5. Full post-fix re-scan verification
   * 6. If verification fails or introduces regressions -> auto-rollback (unless keepPatchOnFailure)
   * 7. If VERIFIED_RESOLVED -> formally close with immutable SHA-256 closure record & sync docs
   */
  public autoRemediateAndClose(
    projectRoot: string,
    findingId: string,
    actor: string,
    authorizationRef: string,
    options?: {
      proposalId?: string;
      keepPatchOnFailure?: boolean;
      noChangeDisposition?: Disposition;
      noChangeClassification?: PrimaryClassification;
      rationale?: string;
      skipDocSync?: boolean;
    },
  ): AutoRemediateResult {
    const steps: AutoRemediateStep[] = [];
    const finding = this.getFindingOrThrow(projectRoot, findingId);

    if (finding.lifecycleState === 'CLOSED') {
      return {
        findingId,
        status: 'ALREADY_CLOSED',
        summary: 'Finding is already formally closed.',
        closureId: null,
        proposalId: null,
        executionId: null,
        rolledBack: false,
        report: null,
        steps: [{ step: 'Status check', ok: true, details: 'Finding is already CLOSED.' }],
      };
    }

    // Fast path: if already resolved in the latest scan, run real verify & close directly
    if (finding.notObservedInLatestScan && !options?.proposalId) {
      return this.autoCloseFinding(projectRoot, findingId, actor, {
        mode: 'resolved-scan',
        rationale: options?.rationale,
        skipDocSync: options?.skipDocSync,
      });
    }

    // Check if an execution is already applied & verified resolved
    const existingApplied = this.registry
      .listFixExecutionsForFinding(findingId)
      .find((e) => e.status === 'APPLIED');
    if (existingApplied && !options?.proposalId) {
      this.ensureReadyForRemediationOrClose(findingId, actor, steps);
      const { report } =
        existingApplied.verificationReport?.overallStatus === 'VERIFIED_RESOLVED'
          ? { report: existingApplied.verificationReport }
          : this.verifyExecution(projectRoot, existingApplied.id, actor);
      steps.push({
        step: 'Re-scan verification',
        ok: report.overallStatus === 'VERIFIED_RESOLVED',
        details: report.summary,
      });
      if (report.overallStatus === 'VERIFIED_RESOLVED') {
        const res = this.autoCloseFinding(projectRoot, findingId, actor, {
          mode: 'resolved-scan',
          rationale: options?.rationale || report.summary,
          skipDocSync: options?.skipDocSync,
        });
        return {
          ...res,
          status: 'REMEDIATED_AND_CLOSED',
          proposalId: existingApplied.proposalId,
          executionId: existingApplied.id,
          report,
          steps: [...steps, ...res.steps],
        };
      }
    }

    // Step 1: Ensure investigation completed
    this.ensureReadyForRemediationOrClose(findingId, actor, steps);

    // Step 2: Generate & validate proposals
    const bundle = this.generateProposalsForFinding(projectRoot, findingId, actor);
    const candidates = bundle.proposals.filter(
      (p) =>
        !p.manualInterventionRequired &&
        p.status !== 'REJECTED' &&
        p.status !== 'APPLIED' &&
        p.status !== 'VERIFICATION_PENDING' &&
        p.status !== 'VERIFIED' &&
        p.validationResult?.valid === true,
    );

    const chosen = options?.proposalId
      ? candidates.find((p) => p.id === options.proposalId)
      : [...candidates].sort((a, b) => {
          const rank: Record<string, number> = { LOW: 0, MEDIUM: 1, HIGH: 2 };
          const d = (rank[a.riskLevel] ?? 1) - (rank[b.riskLevel] ?? 1);
          return d !== 0 ? d : b.confidenceScore - a.confidenceScore;
        })[0];

    if (!chosen) {
      if (options?.noChangeDisposition && FixEngine.NO_CHANGE_DISPOSITIONS.has(options.noChangeDisposition)) {
        return this.autoCloseFinding(projectRoot, findingId, actor, {
          mode: 'no-change',
          disposition: options.noChangeDisposition,
          classification: options.noChangeClassification,
          rationale: options.rationale,
          skipDocSync: options.skipDocSync,
        });
      }
      steps.push({
        step: 'Proposal selection',
        ok: false,
        details: options?.proposalId
          ? `Requested proposal ${options.proposalId} is not valid or requires manual intervention.`
          : 'No valid automated patch proposal is available for this finding.',
      });
      return {
        findingId,
        status: 'MANUAL_REQUIRED',
        summary:
          bundle.proposals[0]?.manualGuidance ||
          `No safe automated patch available for ${finding.ruleId}. Resolve manually or apply an explicit no-change disposition.`,
        closureId: null,
        proposalId: null,
        executionId: null,
        rolledBack: false,
        report: null,
        steps,
      };
    }

    steps.push({
      step: 'Proposal selection',
      ok: true,
      details: `Selected "${chosen.title}" (${chosen.riskLevel} risk, ${Math.round(chosen.confidenceScore * 100)}% confidence).`,
    });

    // Step 3: Set disposition + create & approve lifecycle remediation plan
    const curRow = this.registry.db
      .prepare('SELECT lifecycle_state, primary_classification, disposition FROM findings WHERE id = ?')
      .get(findingId) as {
      lifecycle_state: string;
      primary_classification: string | null;
      disposition: string | null;
    };

    const classification =
      curRow.primary_classification && curRow.primary_classification !== PrimaryClassification.UNRESOLVED
        ? (curRow.primary_classification as PrimaryClassification)
        : PrimaryClassification.INCOMPLETE_IMPLEMENTATION;

    if (
      !curRow.primary_classification ||
      curRow.primary_classification === PrimaryClassification.UNRESOLVED ||
      !curRow.disposition ||
      curRow.disposition === Disposition.FURTHER_INVESTIGATION
    ) {
      this.lifecycle.setDisposition(
        findingId,
        classification,
        Disposition.FIX_REQUIRED,
        ConfidenceLevel.HIGH,
        `Automated remediation selected proposal "${chosen.title}".`,
        actor,
      );
    }

    const postDispState = (
      this.registry.db.prepare('SELECT lifecycle_state FROM findings WHERE id = ?').get(findingId) as {
        lifecycle_state: string;
      }
    ).lifecycle_state;

    if (postDispState === 'INVESTIGATED' || postDispState === 'REVIEW_REQUIRED') {
      const plan = this.lifecycle.createRemediationPlan(
        findingId,
        chosen.title,
        [`Full APIDACS re-scan verification confirming ${finding.ruleId} is resolved with zero regressions.`],
        actor,
      );
      this.lifecycle.approveRemediationPlan(plan.id, actor, 'HEAD');
      steps.push({
        step: 'Remediation plan',
        ok: true,
        details: `Created & approved plan ${plan.id}.`,
      });
    } else if (postDispState === 'REMEDIATION_PLANNED') {
      const latestPlan = this.registry.db
        .prepare('SELECT id FROM remediation_plans WHERE finding_id = ? ORDER BY revision DESC LIMIT 1')
        .get(findingId) as { id: string } | undefined;
      if (latestPlan) {
        this.lifecycle.approveRemediationPlan(latestPlan.id, actor, 'HEAD');
        steps.push({
          step: 'Remediation plan',
          ok: true,
          details: `Approved existing plan ${latestPlan.id}.`,
        });
      }
    }

    // Step 4: Approve & apply patch with atomic backup snapshot
    const approvedProposal =
      chosen.status === 'APPROVED' ? chosen : this.approveProposal(projectRoot, chosen.id, actor);
    const execution = this.applyProposal(projectRoot, approvedProposal.id, actor, authorizationRef);
    steps.push({
      step: 'Patch application',
      ok: true,
      details: `Applied atomic patch ${execution.id} to ${execution.affectedFiles.join(', ')} with backup snapshot.`,
    });

    // Step 5: Real post-fix full re-scan verification
    const { report } = this.verifyExecution(projectRoot, execution.id, actor);
    const passed = report.overallStatus === 'VERIFIED_RESOLVED';
    steps.push({
      step: 'Re-scan verification',
      ok: passed,
      details: report.summary,
    });

    // Step 6: Automatic rollback if verification failed or introduced regressions
    if (!passed) {
      let rolledBack = false;
      if (!options?.keepPatchOnFailure) {
        try {
          this.rollbackExecution(projectRoot, execution.id, actor, {
            reason: `Auto-rollback: post-fix verification returned ${report.overallStatus}.`,
          });
          rolledBack = true;
          steps.push({
            step: 'Auto-rollback',
            ok: true,
            details: `Restored original file contents from backup snapshot for execution ${execution.id}.`,
          });
        } catch (err) {
          steps.push({
            step: 'Auto-rollback',
            ok: false,
            details: `Rollback failed: ${(err as Error).message}`,
          });
        }
      }
      this.transitionBackToReviewIfStuck(
        findingId,
        actor,
        `Automated remediation did not pass verification (${report.overallStatus}).`,
      );
      return {
        findingId,
        status: 'ROLLED_BACK_ON_FAILURE',
        summary: rolledBack
          ? `Verification returned ${report.overallStatus}; patch was automatically rolled back cleanly.`
          : `Verification returned ${report.overallStatus}; patch kept on disk per request.`,
        closureId: null,
        proposalId: approvedProposal.id,
        executionId: execution.id,
        rolledBack,
        report,
        steps,
      };
    }

    // Step 7: Ensure finding is in RESOLUTION_VALIDATION with approval record, then formally close
    const curAfterVerify = (
      this.registry.db.prepare('SELECT lifecycle_state FROM findings WHERE id = ?').get(findingId) as {
        lifecycle_state: string;
      }
    ).lifecycle_state;
    if (curAfterVerify !== 'RESOLUTION_VALIDATION') {
      const verifyCheck = this.lifecycle.verifyFinding(projectRoot, findingId, actor);
      if (!verifyCheck.passed) {
        this.transitionBackToReviewIfStuck(findingId, actor, 'Post-fix lifecycle verification failed.');
        return {
          findingId,
          status: 'MANUAL_REQUIRED',
          summary: `Patch verified in fix engine, but lifecycle verification reported: ${verifyCheck.summary}`,
          closureId: null,
          proposalId: approvedProposal.id,
          executionId: execution.id,
          rolledBack: false,
          report,
          steps,
        };
      }
    }

    const rationale =
      options?.rationale?.trim() ||
      `Automated remediation applied "${approvedProposal.title}" (${execution.id}), verified absent in re-scan with zero regressions, and formally closed.`;
    const { closureId } = this.lifecycle.closeFinding(findingId, actor, rationale);
    steps.push({
      step: 'Formal closure',
      ok: true,
      details: `Created immutable closure record ${closureId}.`,
    });

    this.registry.appendFixHistory({
      projectId: finding.projectId,
      findingId,
      proposalId: approvedProposal.id,
      executionId: execution.id,
      action: 'AUTO_REMEDIATED_AND_CLOSED',
      actor,
      details: `End-to-end auto-remediation verified & closed (${closureId}).`,
    });

    if (!options?.skipDocSync) {
      this.syncDocsQuietly(projectRoot, steps);
    }

    return {
      findingId,
      status: 'REMEDIATED_AND_CLOSED',
      summary: `Applied "${approvedProposal.title}", verified zero regressions on re-scan, and formally closed (${closureId}).`,
      closureId,
      proposalId: approvedProposal.id,
      executionId: execution.id,
      rolledBack: false,
      report,
      steps,
    };
  }

  /**
   * Safe batch automated remediation & closure across open findings.
   * Respects `includePatches` (so Tier 1 / Level 3 callers can auto-close resolved findings
   * even without code-patching entitlement) and skips manual-only findings cleanly.
   */
  public autoRemediateBatch(
    projectRoot: string,
    actor: string,
    authorizationRef: string,
    options?: {
      limit?: number;
      findingIds?: string[];
      includePatches?: boolean;
      closeResolvedOnly?: boolean;
    },
  ): AutoRemediateBatchResult {
    const project = this.registry.ensureProject(projectRoot);
    const limit = Math.max(1, Math.min(options?.limit ?? 20, 100));
    const includePatches = options?.closeResolvedOnly ? false : (options?.includePatches ?? true);

    let targets = this.lifecycle
      .getFindingSummaries(project.id)
      .filter((f) => f.lifecycleState !== 'CLOSED');

    if (options?.findingIds && options.findingIds.length > 0) {
      const allowed = new Set(options.findingIds);
      targets = targets.filter((f) => allowed.has(f.id));
    }
    if (!includePatches) {
      targets = targets.filter((f) => f.notObservedInLatestScan);
    }

    // Prioritize resolved auto-closes first, then highest severity
    const sevRank: Record<string, number> = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3, INFO: 4 };
    targets = targets
      .sort((a, b) => {
        if (a.notObservedInLatestScan !== b.notObservedInLatestScan) {
          return a.notObservedInLatestScan ? -1 : 1;
        }
        return (sevRank[a.severity] ?? 3) - (sevRank[b.severity] ?? 3);
      })
      .slice(0, limit);

    const results: AutoRemediateBatchResult['results'] = [];
    let closedCount = 0;
    let rolledBackCount = 0;
    let manualRequiredCount = 0;
    let failedCount = 0;

    for (const f of targets) {
      try {
        const res = includePatches
          ? this.autoRemediateAndClose(projectRoot, f.id, actor, authorizationRef, { skipDocSync: true })
          : this.autoCloseFinding(projectRoot, f.id, actor, { mode: 'resolved-scan', skipDocSync: true });
        results.push(res);
        if (
          res.status === 'REMEDIATED_AND_CLOSED' ||
          res.status === 'AUTO_CLOSED_RESOLVED' ||
          res.status === 'AUTO_CLOSED_NO_CHANGE'
        ) {
          closedCount += 1;
        } else if (res.status === 'ROLLED_BACK_ON_FAILURE') {
          rolledBackCount += 1;
        } else if (res.status === 'MANUAL_REQUIRED') {
          manualRequiredCount += 1;
        }
      } catch (err) {
        failedCount += 1;
        results.push({
          findingId: f.id,
          status: 'FAILED',
          summary: (err as Error).message,
        });
      }
    }

    if (closedCount > 0) {
      try {
        generateAllMarkdownDocs(this.registry, projectRoot);
      } catch {
        // Doc sync errors are reported via docs consistency endpoint
      }
    }

    return {
      attempted: targets.length,
      closedCount,
      rolledBackCount,
      manualRequiredCount,
      failedCount,
      results,
    };
  }
}
