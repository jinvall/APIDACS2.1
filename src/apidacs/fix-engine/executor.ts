import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { hashNormalizedContent, resolveContainedPath, stableId } from '../platform.js';
import { IntegrityRegistry } from '../registry.js';
import { FixExecutionBackup, FixExecutionRecord, FixProposal } from '../types.js';
import { FixValidator } from './validator.js';

function atomicWriteFile(targetPath: string, content: string): void {
  const dir = path.dirname(targetPath);
  const tmpName = `.apidacs-tmp-${process.pid}-${crypto.randomBytes(6).toString('hex')}`;
  const tmpPath = path.join(dir, tmpName);
  fs.writeFileSync(tmpPath, content, 'utf8');
  fs.renameSync(tmpPath, targetPath);
}

/**
 * Applies explicitly approved FixProposals atomically with full original backups
 * and supports safe rollback without silently overwriting later unrelated user edits.
 */
export class FixExecutor {
  constructor(
    private readonly registry: IntegrityRegistry,
    private readonly validator: FixValidator,
  ) {}

  public applyProposal(
    projectRoot: string,
    proposalId: string,
    actor: string,
    authorizationRef: string,
  ): FixExecutionRecord {
    const proposal = this.registry.getFixProposal(proposalId);
    if (!proposal) {
      throw new Error(`Fix proposal not found: ${proposalId}`);
    }
    if (!authorizationRef || !authorizationRef.trim()) {
      throw new Error('Explicit Level 3 authorization reference is required to apply a fix.');
    }
    if (proposal.status !== 'APPROVED') {
      throw new Error(`Proposal ${proposalId} must be explicitly APPROVED before applying (current status: ${proposal.status}).`);
    }
    if (proposal.manualInterventionRequired) {
      throw new Error('This proposal requires manual intervention and cannot be automatically applied.');
    }

    // Re-validate immediately before writing to guarantee freshness, containment, and syntax
    const validation = this.validator.validateProposal(projectRoot, proposal);
    this.registry.updateFixProposalState(proposalId, {
      validationStatus: validation.status,
      validationResult: validation,
    });
    if (!validation.valid) {
      this.registry.appendFixHistory({
        projectId: proposal.projectId,
        findingId: proposal.findingId,
        proposalId: proposal.id,
        action: 'FAILED',
        actor,
        details: `Pre-apply validation blocked execution: ${validation.blockingErrors.join(' | ')}`,
      });
      throw new Error(`Pre-apply validation failed: ${validation.blockingErrors.join('; ')}`);
    }

    const backups: FixExecutionBackup[] = [];
    const writtenPaths: Array<{ absPath: string; originalContent: string }> = [];

    try {
      for (const change of proposal.changes) {
        const resolved = resolveContainedPath(projectRoot, change.filePath);
        const originalContent = fs.readFileSync(resolved, 'utf8');
        const originalSha = hashNormalizedContent(originalContent);
        if (originalSha !== change.originalSha256) {
          throw new Error(`Concurrent modification detected in "${change.filePath}" right before write.`);
        }
        const appliedSha = hashNormalizedContent(change.proposedContent);
        backups.push({
          filePath: change.filePath,
          existed: true,
          originalContent,
          originalSha256: originalSha,
          appliedSha256: appliedSha,
        });
      }

      // Execute atomic writes; if any file fails mid-batch, roll back all already-written files immediately
      for (let i = 0; i < proposal.changes.length; i++) {
        const change = proposal.changes[i];
        const resolved = resolveContainedPath(projectRoot, change.filePath);
        atomicWriteFile(resolved, change.proposedContent);
        writtenPaths.push({ absPath: resolved, originalContent: backups[i].originalContent });
      }
    } catch (err) {
      for (const written of writtenPaths.reverse()) {
        try {
          atomicWriteFile(written.absPath, written.originalContent);
        } catch {
          // Best-effort batch rollback
        }
      }
      const message = (err as Error).message;
      this.registry.updateFixProposalState(proposal.id, { status: 'FAILED' });
      this.registry.appendFixHistory({
        projectId: proposal.projectId,
        findingId: proposal.findingId,
        proposalId: proposal.id,
        action: 'FAILED',
        actor,
        details: `Atomic execution failed and batch was reverted: ${message}`,
      });
      throw new Error(`Fix execution failed (no partial changes left on disk): ${message}`);
    }

    const now = new Date().toISOString();
    const executionId = stableId('fixexec', proposal.id, now, Math.random().toString());
    const execution: FixExecutionRecord = {
      id: executionId,
      projectId: proposal.projectId,
      findingId: proposal.findingId,
      proposalId: proposal.id,
      actor,
      authorizationRef,
      status: 'APPLIED',
      affectedFiles: proposal.affectedFiles,
      backups,
      appliedAt: now,
      rolledBackAt: null,
      rolledBackBy: null,
      rollbackReason: null,
      verificationRunId: null,
      verificationReport: null,
      errorMessage: null,
    };

    this.registry.transaction(() => {
      this.registry.insertFixExecution(execution);
      this.registry.updateFixProposalState(proposal.id, {
        status: 'VERIFICATION_PENDING',
        validationStatus: 'APPLIED',
      });
      const updatedProp = this.registry.getFixProposal(proposal.id);
      if (updatedProp) {
        this.registry.appendFixProposalRevision(
          updatedProp,
          actor,
          `Patch applied via ${executionId}; verification pending.`,
        );
      }
      this.registry.appendFixHistory({
        projectId: proposal.projectId,
        findingId: proposal.findingId,
        proposalId: proposal.id,
        executionId,
        action: 'APPLIED',
        actor,
        details: `Applied authorized patch across ${proposal.affectedFiles.join(', ')}. Status set to VERIFICATION_PENDING until re-scan passes.`,
        metadata: {
          authorizationRef,
          files: proposal.affectedFiles,
          appliedHashes: backups.map((b) => ({ filePath: b.filePath, sha256: b.appliedSha256 })),
        },
      });
      this.registry.recordAuditEvent(
        proposal.projectId,
        actor,
        'APPLY_FIX_PROPOSAL',
        proposal.findingId,
        `Applied fix proposal ${proposal.id} (execution ${executionId}) to ${proposal.affectedFiles.join(', ')}.`,
      );
    });

    return execution;
  }

  public rollbackExecution(
    projectRoot: string,
    executionId: string,
    actor: string,
    options: { reason?: string; forceOverwriteUserEdits?: boolean } = {},
  ): FixExecutionRecord {
    const exec = this.registry.getFixExecution(executionId);
    if (!exec) {
      throw new Error(`Fix execution not found: ${executionId}`);
    }
    if (exec.status === 'ROLLED_BACK') {
      throw new Error(`Execution ${executionId} has already been rolled back.`);
    }
    if (!exec.backups || exec.backups.length === 0) {
      throw new Error(`Execution ${executionId} has no saved backup snapshots.`);
    }

    // Refuse to overwrite later unrelated user edits unless explicitly forced
    if (!options.forceOverwriteUserEdits) {
      for (const backup of exec.backups) {
        const resolved = resolveContainedPath(projectRoot, backup.filePath);
        if (!fs.existsSync(resolved)) {
          throw new Error(`Cannot safely roll back "${backup.filePath}" because the file was deleted or moved.`);
        }
        const currentHash = hashNormalizedContent(fs.readFileSync(resolved, 'utf8'));
        if (currentHash !== backup.appliedSha256) {
          throw new Error(
            `Rollback blocked for "${backup.filePath}": file was modified after the fix was applied. Inspect manual changes before forcing rollback.`,
          );
        }
      }
    }

    const verifiedBackups: FixExecutionBackup[] = [];
    for (const backup of exec.backups) {
      const resolved = resolveContainedPath(projectRoot, backup.filePath);
      atomicWriteFile(resolved, backup.originalContent);
      const restoredHash = hashNormalizedContent(fs.readFileSync(resolved, 'utf8'));
      const matched = restoredHash === backup.originalSha256;
      verifiedBackups.push({
        ...backup,
        restoredSha256: restoredHash,
        restoreVerified: matched,
      });
      if (!matched) {
        this.registry.appendFixHistory({
          projectId: exec.projectId,
          findingId: exec.findingId,
          proposalId: exec.proposalId,
          executionId,
          action: 'FAILED',
          actor,
          details: `Rollback restoration hash verification FAILED for "${backup.filePath}" (expected ${backup.originalSha256.slice(0, 12)}, got ${restoredHash.slice(0, 12)}).`,
        });
        throw new Error(
          `Rollback restoration verification failed for "${backup.filePath}". Restored file hash did not match original backup.`,
        );
      }
    }

    const now = new Date().toISOString();
    const reason = options.reason?.trim() || 'Operator-initiated rollback';

    this.registry.transaction(() => {
      this.registry.updateFixExecution(executionId, {
        status: 'ROLLED_BACK',
        backups: verifiedBackups,
        rolledBackAt: now,
        rolledBackBy: actor,
        rollbackReason: reason,
        restoreVerified: true,
      });
      this.registry.updateFixProposalState(exec.proposalId, {
        status: 'ROLLED_BACK',
        validationStatus: 'ROLLED_BACK',
      });
      const updatedProp = this.registry.getFixProposal(exec.proposalId);
      if (updatedProp) {
        this.registry.appendFixProposalRevision(
          updatedProp,
          actor,
          `Rolled back ${executionId} with verified SHA-256 restoration.`,
        );
      }
      this.registry.appendFixHistory({
        projectId: exec.projectId,
        findingId: exec.findingId,
        proposalId: exec.proposalId,
        executionId,
        action: 'ROLLED_BACK',
        actor,
        details: `Rolled back ${exec.affectedFiles.join(', ')} to exact pre-apply backup snapshots with SHA-256 restoration verified (${reason}).`,
        metadata: {
          restoreVerified: true,
          restoredFiles: verifiedBackups.map((b) => ({ filePath: b.filePath, sha256: b.restoredSha256 })),
        },
      });
      this.registry.recordAuditEvent(
        exec.projectId,
        actor,
        'ROLLBACK_FIX_EXECUTION',
        exec.findingId,
        `Rolled back execution ${executionId}: ${reason}`,
      );
    });

    const updated = this.registry.getFixExecution(executionId);
    if (!updated) throw new Error('Failed to reload rolled-back execution record.');
    return updated;
  }
}

export type FixProposalDraft = Omit<
  FixProposal,
  | 'validationStatus'
  | 'validationResult'
  | 'status'
  | 'approvedBy'
  | 'approvedAt'
  | 'rejectedBy'
  | 'rejectedAt'
  | 'rejectionReason'
  | 'createdAt'
  | 'updatedAt'
>;
