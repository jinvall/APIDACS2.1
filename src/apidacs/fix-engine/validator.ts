import fs from 'node:fs';
import path from 'node:path';
import { parse } from '@babel/parser';
import { hashNormalizedContent, resolveContainedPath } from '../platform.js';
import { FixProposal, FixValidationCheck, FixValidationResult } from '../types.js';

const FORBIDDEN_SEGMENTS = new Set(['.git', '.apidacs', 'node_modules']);

function isInsideRealDir(baseDir: string, targetPath: string): boolean {
  const realBase = fs.realpathSync(baseDir);
  if (fs.existsSync(targetPath)) {
    const realTarget = fs.realpathSync(targetPath);
    return realTarget === realBase || realTarget.startsWith(realBase + path.sep);
  }
  const parentDir = path.dirname(targetPath);
  if (fs.existsSync(parentDir)) {
    const realParent = fs.realpathSync(parentDir);
    return realParent === realBase || realParent.startsWith(realBase + path.sep);
  }
  return true;
}

function validateSyntax(filePath: string, content: string): { ok: boolean; error?: string } {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.json') {
    try {
      JSON.parse(content);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: `JSON syntax error: ${(err as Error).message}` };
    }
  }

  if (['.ts', '.tsx', '.mts', '.cts', '.js', '.jsx', '.mjs', '.cjs'].includes(ext)) {
    try {
      const plugins: Array<'typescript' | 'jsx' | 'decorators-legacy'> = [];
      if (['.ts', '.tsx', '.mts', '.cts'].includes(ext)) plugins.push('typescript');
      if (['.tsx', '.jsx'].includes(ext)) plugins.push('jsx');
      plugins.push('decorators-legacy');
      parse(content, {
        sourceType: 'unambiguous',
        errorRecovery: false,
        plugins,
      });
      return { ok: true };
    } catch (err) {
      return { ok: false, error: `AST syntax parse error: ${(err as Error).message}` };
    }
  }

  return { ok: true };
}

/**
 * Validates whether a FixProposal is safe, confined to the active workspace,
 * non-stale relative to the real file hash on disk, and syntactically valid.
 */
export class FixValidator {
  public validateProposal(projectRoot: string, proposal: FixProposal): FixValidationResult {
    const checkedAt = new Date().toISOString();
    const checks: FixValidationCheck[] = [];
    const blockingErrors: string[] = [];
    const warnings: string[] = [];

    if (proposal.manualInterventionRequired) {
      checks.push({
        name: 'automatic_applicability',
        passed: false,
        details: 'Proposal is flagged as requiring manual intervention and cannot be auto-applied.',
      });
      return {
        status: 'MANUAL_REQUIRED',
        valid: false,
        checkedAt,
        checks,
        blockingErrors: ['Manual developer intervention required before changing files.'],
        warnings,
      };
    }

    if (!proposal.changes || proposal.changes.length === 0) {
      checks.push({
        name: 'non_empty_patch',
        passed: false,
        details: 'Proposal contains no concrete file changes.',
      });
      return {
        status: 'INVALID',
        valid: false,
        checkedAt,
        checks,
        blockingErrors: ['No file changes present in proposal.'],
        warnings,
      };
    }

    let staleDetected = false;
    let invalidDetected = false;

    for (const change of proposal.changes) {
      // 1. Path confinement & traversal checks
      if (!change.filePath || path.isAbsolute(change.filePath) || change.filePath.includes('\0')) {
        invalidDetected = true;
        const msg = `Rejected unsafe path "${change.filePath}". Relative workspace paths are required.`;
        blockingErrors.push(msg);
        checks.push({ name: `path_safety:${change.filePath}`, passed: false, details: msg });
        continue;
      }

      const normalizedParts = change.filePath.replace(/\\/g, '/').split('/');
      if (normalizedParts.some((p) => p === '..' || FORBIDDEN_SEGMENTS.has(p))) {
        invalidDetected = true;
        const msg = `Rejected write target "${change.filePath}" (traversal or protected internal directory).`;
        blockingErrors.push(msg);
        checks.push({ name: `path_safety:${change.filePath}`, passed: false, details: msg });
        continue;
      }

      let resolved: string;
      try {
        resolved = resolveContainedPath(projectRoot, change.filePath);
      } catch (err) {
        invalidDetected = true;
        const msg = `Path containment check failed for "${change.filePath}": ${(err as Error).message}`;
        blockingErrors.push(msg);
        checks.push({ name: `path_safety:${change.filePath}`, passed: false, details: msg });
        continue;
      }

      if (!isInsideRealDir(projectRoot, resolved)) {
        invalidDetected = true;
        const msg = `Symlink target for "${change.filePath}" escapes the active workspace.`;
        blockingErrors.push(msg);
        checks.push({ name: `path_safety:${change.filePath}`, passed: false, details: msg });
        continue;
      }

      checks.push({
        name: `path_safety:${change.filePath}`,
        passed: true,
        details: 'Verified contained within active workspace and outside protected directories.',
      });

      // 2. File existence and baseline hash verification (prevents overwriting unrelated user edits)
      if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
        staleDetected = true;
        const msg = `Target file "${change.filePath}" does not exist on disk.`;
        blockingErrors.push(msg);
        checks.push({ name: `baseline_hash:${change.filePath}`, passed: false, details: msg });
        continue;
      }

      const diskContent = fs.readFileSync(resolved, 'utf8');
      const diskHash = hashNormalizedContent(diskContent);
      if (diskHash !== change.originalSha256) {
        staleDetected = true;
        const msg = `File "${change.filePath}" changed since this proposal was generated (baseline hash mismatch). Regenerate proposal to avoid overwriting user edits.`;
        blockingErrors.push(msg);
        checks.push({ name: `baseline_hash:${change.filePath}`, passed: false, details: msg });
        continue;
      }

      checks.push({
        name: `baseline_hash:${change.filePath}`,
        passed: true,
        details: `Matched workspace SHA-256 baseline (${diskHash.slice(0, 12)}…).`,
      });

      // 3. No-op / destructive-empty check
      const proposedHash = hashNormalizedContent(change.proposedContent);
      if (proposedHash === diskHash) {
        invalidDetected = true;
        const msg = `Proposed content for "${change.filePath}" is identical to the current file.`;
        blockingErrors.push(msg);
        checks.push({ name: `effective_change:${change.filePath}`, passed: false, details: msg });
        continue;
      }

      if (diskContent.trim().length > 0 && change.proposedContent.trim().length === 0) {
        invalidDetected = true;
        const msg = `Refusing destructive patch that empties non-empty file "${change.filePath}".`;
        blockingErrors.push(msg);
        checks.push({ name: `effective_change:${change.filePath}`, passed: false, details: msg });
        continue;
      }

      checks.push({
        name: `effective_change:${change.filePath}`,
        passed: true,
        details: `Diff contains +${change.additions} / -${change.deletions} line(s).`,
      });

      // 4. Syntax validation
      const syntax = validateSyntax(change.filePath, change.proposedContent);
      if (!syntax.ok) {
        invalidDetected = true;
        blockingErrors.push(`${change.filePath}: ${syntax.error}`);
        checks.push({
          name: `syntax:${change.filePath}`,
          passed: false,
          details: syntax.error || 'Syntax validation failed.',
        });
      } else {
        checks.push({
          name: `syntax:${change.filePath}`,
          passed: true,
          details: 'Proposed file content passed syntax validation.',
        });
      }

      if (change.deletions > 40) {
        warnings.push(`Large deletion in "${change.filePath}" (${change.deletions} lines removed). Review diff carefully.`);
      }
    }

    const status = invalidDetected
      ? 'INVALID'
      : staleDetected
        ? 'STALE'
        : 'VALID';

    return {
      status,
      valid: status === 'VALID',
      checkedAt,
      checks,
      blockingErrors,
      warnings,
    };
  }
}
