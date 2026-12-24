import { parse } from '@babel/parser';
import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import {
  generateAllMarkdownDocs,
  getDocsDir,
  MANDATORY_DOC_FILES,
  MandatoryDocName,
  validateDocumentationConsistency,
} from './src/apidacs/docs.js';
import {
  formatGeminiError,
  GEMINI_CHAT_MODELS,
  GEMINI_ROLE_PRESETS,
  GeminiAssistantRoleId,
  resolveChatModel,
  streamGeminiChat,
} from './src/apidacs/gemini-chat.js';
import {
  browseDirectory,
  buildWorkspaceTree,
  listDrivesAndMounts,
} from './src/apidacs/fs-explorer.js';
import { getGitStatus } from './src/apidacs/git.js';
import { LifecycleEngine } from './src/apidacs/lifecycle.js';
import {
  buildCliBundleSync,
  buildInstallersSync,
  buildReleasePackagesSync,
  createDistributionZipBuffer,
  getCrossPlatformArtifactsInfo,
} from './src/apidacs/packager.js';
import { computeLineDiff } from './src/apidacs/fix-engine/diff.js';
import { hashNormalizedContent, resolveContainedPath, stableId } from './src/apidacs/platform.js';
import { loadReleaseConfig, saveReleaseConfig } from './src/apidacs/release-config.js';
import { IntegrityRegistry, safeJsonParse } from './src/apidacs/registry.js';
import {
  ALL_SUPPORTED_EXTENSIONS,
  BUILT_IN_SCAN_PRESETS,
  loadScanConfig,
  mergeScanConfig,
  saveScanConfig,
} from './src/apidacs/scan-config.js';
import { runSelfTestSuite } from './src/apidacs/selftest.js';
import {
  ConfidenceLevel,
  Disposition,
  EnforcementMode,
  PrimaryClassification,
  ProcessingLogInput,
} from './src/apidacs/types.js';
import {
  BillingStore,
  PLAN_PRICING_SPECS,
  verifyStripeWebhookSignature,
} from './src/apidacs/billing.js';
import {
  EntitlementCapability,
  EntitlementManager,
} from './src/apidacs/entitlements.js';
import { FixEngine } from './src/apidacs/fix-engine/index.js';
import { buildDetailedInvestigation } from './src/apidacs/investigation-details.js';
import {
  computeFindingRecommendations,
  computeProjectRecommendations,
} from './src/apidacs/recommendations.js';
import { SecurityGateError, SecurityTierManager } from './src/apidacs/security-tiers.js';
import {
  deleteWorkspaceById,
  getActiveWorkspace,
  importGitRepoAsWorkspace,
  importHostPathAsWorkspace,
  importUploadedFilesAsWorkspace,
  loadWorkspaceCatalog,
  switchActiveWorkspace,
  WorkspaceEntry,
} from './src/apidacs/workspaces.js';

const PORT = Number(process.env.PORT || 3000);
function resolveBindHost(): string {
  const raw = (process.env.APIDACS_HOST || process.env.HOST || '').trim();
  if (!raw) return '127.0.0.1';
  if (raw === 'localhost' || net.isIP(raw) !== 0) return raw;
  console.warn('[APIDACS] Ignoring invalid bind HOST (not an IP address or localhost); falling back to 127.0.0.1');
  return '127.0.0.1';
}
const HOST = resolveBindHost();
const WORKSPACE_ROOT = process.cwd();
const securityManager = new SecurityTierManager(WORKSPACE_ROOT);
const billingStore = new BillingStore(WORKSPACE_ROOT);
const entitlementManager = new EntitlementManager({ billingStore });

function activeWorkspaceId(): string {
  return getActiveWorkspaceInfo().id;
}

class ResourceAccessError extends Error {
  constructor(
    message: string,
    public readonly statusCode: number = 404,
  ) {
    super(message);
    this.name = 'ResourceAccessError';
  }
}

function assertFindingInProject(reg: IntegrityRegistry, projectId: string, findingId: string): void {
  const owner = reg.getFindingProjectId(findingId);
  if (!owner || owner !== projectId) {
    throw new ResourceAccessError('Finding not found in the active workspace.', 404);
  }
}

function assertProposalInProject(reg: IntegrityRegistry, projectId: string, proposalId: string): void {
  const prop = reg.getFixProposal(proposalId);
  if (!prop || prop.projectId !== projectId) {
    throw new ResourceAccessError('Fix proposal not found in the active workspace.', 404);
  }
}

function assertExecutionInProject(reg: IntegrityRegistry, projectId: string, executionId: string): void {
  const exec = reg.getFixExecution(executionId);
  if (!exec || exec.projectId !== projectId) {
    throw new ResourceAccessError('Fix execution not found in the active workspace.', 404);
  }
}

function assertPlanInProject(reg: IntegrityRegistry, projectId: string, planId: string): void {
  const owner = reg.getPlanProjectId(planId);
  if (!owner || owner !== projectId) {
    throw new ResourceAccessError('Remediation plan not found in the active workspace.', 404);
  }
}

function requireCapability(capability: EntitlementCapability): express.RequestHandler {
  return (_req, res, next) => {
    const wsId = activeWorkspaceId();
    if (!entitlementManager.hasCapability(capability, wsId)) {
      const status = entitlementManager.getStatus(wsId);
      const requiredTier = entitlementManager.getRequiredTier(capability);
      res.status(403).json({
        error: `This action requires ${requiredTier.replace(/_/g, ' ')}. Current workspace tier: ${status.currentTier}.`,
        code: 'ENTITLEMENT_REQUIRED',
        capability,
        requiredTier,
        currentTier: status.currentTier,
        billingConfigured: status.billingConfigured,
      });
      return;
    }
    next();
  };
}

function requireLevel3(
  actionName: string,
  options: { requireConfirmation?: boolean } = {},
): express.RequestHandler {
  return (req, res, next) => {
    const verified = securityManager.verifyBearerHeader(req.headers.authorization);
    const targetId =
      typeof req.params?.id === 'string'
        ? req.params.id
        : typeof req.params?.planId === 'string'
          ? req.params.planId
          : typeof req.params?.proposalId === 'string'
            ? req.params.proposalId
            : typeof req.params?.executionId === 'string'
              ? req.params.executionId
              : null;

    if (!verified) {
      securityManager.recordAudit(
        3,
        'unauthenticated',
        actionName,
        targetId,
        'BLOCKED',
        'Blocked Level 3 action because Level 3 remediation gate is locked.',
      );
      res.status(403).json({
        error: 'Level 3 remediation authorization is locked. Unlock Level 3 in the Security Gate to continue.',
        code: 'LEVEL_3_LOCKED',
        tier: 3,
        needsInitialClaim: securityManager.getPasscodeSource() === 'unclaimed',
      });
      return;
    }

    if (options.requireConfirmation && req.body?.confirmed !== true) {
      securityManager.recordAudit(
        3,
        verified.sub,
        actionName,
        targetId,
        'BLOCKED',
        'Blocked Level 3 action without explicit remediation safety confirmation.',
      );
      res.status(400).json({
        error: 'Explicit safety confirmation is required for this Level 3 action.',
        code: 'LEVEL_3_CONFIRMATION_REQUIRED',
        tier: 3,
      });
      return;
    }

    (req as express.Request & { level3Actor?: string }).level3Actor = verified.sub;
    securityManager.recordAudit(
      3,
      verified.sub,
      actionName,
      targetId,
      'ALLOWED',
      `Authorized Level 3 operation (${actionName}).`,
    );
    next();
  };
}

function getActiveWorkspaceInfo(): WorkspaceEntry {
  return getActiveWorkspace(WORKSPACE_ROOT);
}

function getActiveRoot(): string {
  return getActiveWorkspaceInfo().rootPath;
}

function withRegistry<T>(fn: (reg: IntegrityRegistry, engine: LifecycleEngine, root: string) => T): T {
  const root = getActiveRoot();
  const reg = new IntegrityRegistry(root);
  const engine = new LifecycleEngine(reg);
  try {
    return fn(reg, engine, root);
  } finally {
    reg.close();
  }
}

async function startServer(): Promise<void> {
  // Ensure initial scan has run for the workspace so dashboard opens populated
  withRegistry((reg, engine, root) => {
    const project = reg.ensureProject(root);
    const scans = reg.db
      .prepare('SELECT COUNT(*) as c FROM scans WHERE project_id = ?')
      .get(project.id) as { c: number };
    if (scans.c === 0) {
      engine.runFullScanAndLifecycle(root, { scanMode: 'FULL', autoInvestigate: true });
      generateAllMarkdownDocs(reg, root);
    }
  });

  const app = express();
  app.use(
    express.json({
      limit: '25mb',
      verify: (req, _res, buf) => {
        (req as express.Request & { rawBody?: Buffer }).rawBody = buf;
      },
    }),
  );

  app.get('/api/security/status', (req, res) => {
    try {
      res.json(securityManager.getStatus(req.headers.authorization));
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.post('/api/security/claim', (req, res) => {
    try {
      const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
      const headerToken = req.headers['x-apidacs-bootstrap-token'];
      const bootstrapToken =
        typeof req.body?.bootstrapToken === 'string'
          ? req.body.bootstrapToken
          : typeof headerToken === 'string'
            ? headerToken
            : '';
      const actor = typeof req.body?.actor === 'string' && req.body.actor.trim() ? req.body.actor.trim() : 'workspace-admin';
      const issued = securityManager.claimInitialPasscode(passcode, actor, bootstrapToken);
      res.json({
        ok: true,
        ...issued,
        status: securityManager.getStatus(`Bearer ${issued.token}`),
      });
    } catch (err) {
      const code = err instanceof SecurityGateError ? err.statusCode : 400;
      res.status(code).json({ error: (err as Error).message });
    }
  });

  app.post('/api/security/unlock', (req, res) => {
    try {
      const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
      const actor = typeof req.body?.actor === 'string' && req.body.actor.trim() ? req.body.actor.trim() : 'workspace-operator';
      const issued = securityManager.unlockWithPasscode(passcode, actor);
      res.json({
        ok: true,
        ...issued,
        status: securityManager.getStatus(`Bearer ${issued.token}`),
      });
    } catch (err) {
      const code = err instanceof SecurityGateError ? err.statusCode : 401;
      res.status(code).json({ error: (err as Error).message });
    }
  });

  app.post('/api/security/lock', (req, res) => {
    securityManager.revokeBearerHeader(req.headers.authorization);
    res.json({
      ok: true,
      status: securityManager.getStatus(undefined),
    });
  });

  app.get('/api/entitlements', (_req, res) => {
    res.json(entitlementManager.getStatus(activeWorkspaceId()));
  });

  app.get('/api/billing/status', (req, res) => {
    const wsId = activeWorkspaceId();
    const entitlements = entitlementManager.getStatus(wsId);
    const verifiedL3 = securityManager.verifyBearerHeader(req.headers.authorization);
    res.json({
      workspaceId: wsId,
      pricing: PLAN_PRICING_SPECS,
      entitlements,
      subscription: billingStore.getSubscription(wsId),
      webhookPath: '/api/billing/webhook',
      auditEvents: verifiedL3 ? billingStore.listAuditEvents(wsId, 25) : [],
    });
  });

  app.post('/api/billing/webhook', (req, res) => {
    const rawBody = (req as express.Request & { rawBody?: Buffer }).rawBody;
    const sigHeader = req.headers['stripe-signature'];
    const signature = typeof sigHeader === 'string' ? sigHeader : undefined;
    const verify = verifyStripeWebhookSignature(
      rawBody ?? Buffer.from(JSON.stringify(req.body || {})),
      signature,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
    if (!verify.valid) {
      res.status(400).json({ error: verify.error || 'Invalid webhook signature.' });
      return;
    }
    try {
      const outcome = billingStore.applyVerifiedStripeEvent(req.body);
      res.json({ received: true, ...outcome });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });

  app.get('/api/overview', (req, res) => {
    try {
      const secStatus = securityManager.getStatus(req.headers.authorization);
      const entitlements = entitlementManager.getStatus(activeWorkspaceId());
      const payload = withRegistry((reg, engine, root) => {
        const ws = getActiveWorkspaceInfo();
        const catalog = loadWorkspaceCatalog(WORKSPACE_ROOT);
        const project = reg.ensureProject(root, ws.name);
        const compliance = engine.evaluateCompliance(root, false);
        const findings = engine.getFindingSummaries(project.id);
        const scans = reg.db
          .prepare('SELECT * FROM scans WHERE project_id = ? ORDER BY started_at DESC LIMIT 12')
          .all(project.id);
        const git = getGitStatus(root);
        const artifacts = getCrossPlatformArtifactsInfo(WORKSPACE_ROOT);
        const scanConfig = loadScanConfig(root);
        const docsCheck = validateDocumentationConsistency(reg, root);

        const stateCounts: Record<string, number> = {};
        const classificationCounts: Record<string, number> = {};
        for (const f of findings) {
          stateCounts[f.lifecycleState] = (stateCounts[f.lifecycleState] || 0) + 1;
          const cls = f.primaryClassification || 'UNCLASSIFIED';
          classificationCounts[cls] = (classificationCounts[cls] || 0) + 1;
        }

        const recommendations = computeProjectRecommendations({
          compliance,
          findings,
          enforcementMode: project.enforcementMode,
          docsValid: docsCheck.valid,
          driftedDocCount: docsCheck.driftedFiles.length + docsCheck.missingFiles.length,
          level3NeedsClaim: secStatus.level3Protection.needsInitialClaim,
          level3Unlocked: secStatus.level3Protection.unlocked,
          entitlements,
        });

        const hasVendoredApidacsDir =
          ws.id !== 'workspace' && fs.existsSync(path.join(root, 'APIDACS'));
        let vendoredApidacsOnly = false;
        if (hasVendoredApidacsDir) {
          const allTrackedFiles = reg.db
            .prepare('SELECT path FROM source_files WHERE project_id = ?')
            .all(project.id) as Array<{ path: string }>;
          const codeFiles = allTrackedFiles.filter((f) =>
            /\.(ts|tsx|js|jsx|mjs|cjs|py|kt|kts|java|go|rs|rb|php|cs|c|cpp|h|swift)$/i.test(f.path),
          );
          vendoredApidacsOnly =
            codeFiles.length > 0 && codeFiles.every((f) => /^APIDACS\//i.test(f.path));
        }

        return {
          activeTarget: ws.id,
          activeWorkspace: ws,
          workspaces: catalog.workspaces,
          scanConfig,
          project,
          git,
          compliance,
          stateCounts,
          classificationCounts,
          recentScans: scans,
          artifacts,
          recommendations,
          entitlements,
          workspaceHints: {
            hasVendoredApidacsDir,
            vendoredApidacsOnly,
          },
        };
      });
      res.json(payload);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.get('/api/recommendations', (req, res) => {
    try {
      const secStatus = securityManager.getStatus(req.headers.authorization);
      const entitlements = entitlementManager.getStatus(activeWorkspaceId());
      const recommendations = withRegistry((reg, engine, root) => {
        const ws = getActiveWorkspaceInfo();
        const project = reg.ensureProject(root, ws.name);
        const compliance = engine.evaluateCompliance(root, false);
        const findings = engine.getFindingSummaries(project.id);
        const docsCheck = validateDocumentationConsistency(reg, root);
        return computeProjectRecommendations({
          compliance,
          findings,
          enforcementMode: project.enforcementMode,
          docsValid: docsCheck.valid,
          driftedDocCount: docsCheck.driftedFiles.length + docsCheck.missingFiles.length,
          level3NeedsClaim: secStatus.level3Protection.needsInitialClaim,
          level3Unlocked: secStatus.level3Protection.unlocked,
          entitlements,
        });
      });
      res.json(recommendations);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.get('/api/workspaces', (_req, res) => {
    try {
      const catalog = loadWorkspaceCatalog(WORKSPACE_ROOT);
      res.json(catalog);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.post('/api/workspace/switch', (req, res) => {
    const requestedId =
      typeof req.body?.workspaceId === 'string'
        ? req.body.workspaceId
        : req.body?.target === 'demo'
          ? 'demo'
          : 'workspace';
    try {
      const switched = switchActiveWorkspace(WORKSPACE_ROOT, requestedId);
      const scanRes = withRegistry((reg, engine, root) => {
        const project = reg.ensureProject(root, switched.name);
        const scans = reg.db
          .prepare('SELECT COUNT(*) as c FROM scans WHERE project_id = ?')
          .get(project.id) as { c: number };
        if (scans.c === 0) {
          const cfg = loadScanConfig(root);
          const out = engine.runFullScanAndLifecycle(root, {
            scanMode: cfg.scanMode,
            autoInvestigate: cfg.autoInvestigate,
            scanConfig: cfg,
          });
          if (cfg.generateDocs) generateAllMarkdownDocs(reg, root);
          return { scanned: true, scanId: out.scanId };
        }
        return { scanned: false };
      });
      res.json({ activeTarget: switched.id, workspace: switched, ...scanRes });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });

  app.post('/api/workspaces/import-path', requireLevel3('IMPORT_HOST_PATH'), (req, res) => {
    try {
      const targetPath = typeof req.body?.targetPath === 'string' ? req.body.targetPath : '';
      const name = typeof req.body?.name === 'string' ? req.body.name : undefined;
      const mode = req.body?.mode === 'copy' ? 'copy' : 'link';
      const autoScan = req.body?.autoScan !== false;
      const workspace = importHostPathAsWorkspace(WORKSPACE_ROOT, { targetPath, name, mode });

      let scanSummary: Record<string, unknown> | null = null;
      if (autoScan) {
        scanSummary = withRegistry((reg, engine, root) => {
          reg.ensureProject(root, workspace.name);
          const cfg = loadScanConfig(root);
          const out = engine.runFullScanAndLifecycle(root, {
            scanMode: cfg.scanMode,
            autoInvestigate: cfg.autoInvestigate,
            scanConfig: cfg,
          });
          if (cfg.generateDocs) generateAllMarkdownDocs(reg, root);
          return {
            scanId: out.scanId,
            filesScanned: out.filesScanned,
            observationsCount: out.observationsCount,
          };
        });
      }
      res.json({ ok: true, workspace, scanSummary });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });

  app.post('/api/workspaces/import-files', (req, res) => {
    try {
      const name = typeof req.body?.name === 'string' ? req.body.name : 'Imported Project';
      const files = Array.isArray(req.body?.files) ? req.body.files : [];
      const autoScan = req.body?.autoScan !== false;
      const workspace = importUploadedFilesAsWorkspace(WORKSPACE_ROOT, { name, files });

      let scanSummary: Record<string, unknown> | null = null;
      if (autoScan) {
        scanSummary = withRegistry((reg, engine, root) => {
          reg.ensureProject(root, workspace.name);
          const cfg = loadScanConfig(root);
          const out = engine.runFullScanAndLifecycle(root, {
            scanMode: cfg.scanMode,
            autoInvestigate: cfg.autoInvestigate,
            scanConfig: cfg,
          });
          if (cfg.generateDocs) generateAllMarkdownDocs(reg, root);
          return {
            scanId: out.scanId,
            filesScanned: out.filesScanned,
            observationsCount: out.observationsCount,
          };
        });
      }
      res.json({ ok: true, workspace, scanSummary });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });

  app.post('/api/workspaces/import-git', requireLevel3('IMPORT_GIT_REPO'), (req, res) => {
    try {
      const repoUrl = typeof req.body?.repoUrl === 'string' ? req.body.repoUrl : '';
      const name = typeof req.body?.name === 'string' ? req.body.name : undefined;
      const autoScan = req.body?.autoScan !== false;
      const workspace = importGitRepoAsWorkspace(WORKSPACE_ROOT, { repoUrl, name });

      let scanSummary: Record<string, unknown> | null = null;
      if (autoScan) {
        scanSummary = withRegistry((reg, engine, root) => {
          reg.ensureProject(root, workspace.name);
          const cfg = loadScanConfig(root);
          const out = engine.runFullScanAndLifecycle(root, {
            scanMode: cfg.scanMode,
            autoInvestigate: cfg.autoInvestigate,
            scanConfig: cfg,
          });
          if (cfg.generateDocs) generateAllMarkdownDocs(reg, root);
          return {
            scanId: out.scanId,
            filesScanned: out.filesScanned,
            observationsCount: out.observationsCount,
          };
        });
      }
      res.json({ ok: true, workspace, scanSummary });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });

  app.delete('/api/workspaces/:id', requireLevel3('DELETE_WORKSPACE', { requireConfirmation: true }), (req, res) => {
    try {
      deleteWorkspaceById(WORKSPACE_ROOT, req.params.id);
      res.json({ ok: true });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });

  app.get('/api/fs/drives', (_req, res) => {
    try {
      const drives = listDrivesAndMounts(WORKSPACE_ROOT);
      res.json({ drives });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.get('/api/fs/browse', (req, res) => {
    try {
      const targetPath = typeof req.query.path === 'string' && req.query.path ? req.query.path : WORKSPACE_ROOT;
      const result = browseDirectory(targetPath);
      res.json(result);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });

  app.get('/api/workspace/tree', (_req, res) => {
    try {
      const tree = buildWorkspaceTree(getActiveRoot());
      res.json(tree);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.get('/api/scan-config', (_req, res) => {
    try {
      const root = getActiveRoot();
      const config = loadScanConfig(root);
      res.json({
        config,
        presets: BUILT_IN_SCAN_PRESETS,
        supportedExtensions: ALL_SUPPORTED_EXTENSIONS,
      });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.post('/api/scan-config', (req, res) => {
    try {
      const root = getActiveRoot();
      const updated = saveScanConfig(root, req.body || {});
      res.json({ ok: true, config: updated });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });

  app.get('/api/logs', (req, res) => {
    try {
      const scanId = typeof req.query.scanId === 'string' ? req.query.scanId : undefined;
      const level = typeof req.query.level === 'string' ? req.query.level : undefined;
      const phase = typeof req.query.phase === 'string' ? req.query.phase : undefined;
      const search = typeof req.query.search === 'string' ? req.query.search : undefined;
      const limit = typeof req.query.limit === 'string' ? Number(req.query.limit) : 500;

      const data = withRegistry((reg, _engine, root) => {
        const ws = getActiveWorkspaceInfo();
        const proj = reg.ensureProject(root, ws.name);
        const scans = reg.db
          .prepare('SELECT id, scan_mode, git_branch, git_revision, started_at, status, files_scanned, findings_count, summary FROM scans WHERE project_id = ? ORDER BY started_at DESC LIMIT 25')
          .all(proj.id);
        const logs = reg.getScanLogs(proj.id, { scanId, level, phase, search, limit });
        return { scans, logs };
      });
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.post('/api/scan', (req, res) => {
    try {
      const root = getActiveRoot();
      const savedConfig = loadScanConfig(root);
      const effectiveConfig = req.body?.configOverride
        ? mergeScanConfig(savedConfig, req.body.configOverride)
        : savedConfig;
      const scanMode =
        req.body?.scanMode === 'INCREMENTAL'
          ? 'INCREMENTAL'
          : req.body?.scanMode === 'FULL'
            ? 'FULL'
            : effectiveConfig.scanMode;
      const runCompilerCheck =
        typeof req.body?.runCompilerCheck === 'boolean'
          ? req.body.runCompilerCheck
          : effectiveConfig.runCompilerCheck;

      const out = withRegistry((reg, engine, activeRoot) => {
        const result = engine.runFullScanAndLifecycle(activeRoot, {
          scanMode,
          autoInvestigate: effectiveConfig.autoInvestigate,
          runCompilerCheck,
          scanConfig: effectiveConfig,
        });
        if (effectiveConfig.generateDocs) {
          generateAllMarkdownDocs(reg, activeRoot);
        }
        return {
          scanId: result.scanId,
          filesScanned: result.filesScanned,
          observationsCount: result.observationsCount,
          newFindingsCount: result.newFindingsCount,
          reconciledFindingsCount: result.reconciledFindingsCount,
          reopenedFindingsCount: result.reopenedFindingsCount,
          staleMarkedCount: result.staleMarkedCount,
          investigatedCount: result.investigatedCount,
        };
      });
      res.json(out);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.post('/api/scan/stream', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');

    try {
      const root = getActiveRoot();
      const savedConfig = loadScanConfig(root);
      const effectiveConfig = req.body?.configOverride
        ? mergeScanConfig(savedConfig, req.body.configOverride)
        : savedConfig;

      const out = withRegistry((reg, engine, activeRoot) => {
        const result = engine.runFullScanAndLifecycle(activeRoot, {
          scanMode: effectiveConfig.scanMode,
          autoInvestigate: effectiveConfig.autoInvestigate,
          runCompilerCheck: effectiveConfig.runCompilerCheck,
          scanConfig: effectiveConfig,
          onLog: (entry: ProcessingLogInput & { seq: number; scanId: string; timestamp: string }) => {
            res.write(`data: ${JSON.stringify({ type: 'log', entry })}\n\n`);
          },
        });
        if (effectiveConfig.generateDocs) {
          const docStart = Date.now();
          generateAllMarkdownDocs(reg, activeRoot);
          const docEntry = {
            seq: 999999,
            scanId: result.scanId,
            timestamp: new Date().toISOString(),
            phase: 'DOCS',
            level: 'INFO',
            durationMs: Date.now() - docStart,
            message: 'Generated and synchronized all 14 deterministic Markdown integrity documents.',
          };
          res.write(`data: ${JSON.stringify({ type: 'log', entry: docEntry })}\n\n`);
        }
        const compliance = engine.evaluateCompliance(activeRoot, false);
        return {
          scanId: result.scanId,
          filesScanned: result.filesScanned,
          observationsCount: result.observationsCount,
          newFindingsCount: result.newFindingsCount,
          reconciledFindingsCount: result.reconciledFindingsCount,
          reopenedFindingsCount: result.reopenedFindingsCount,
          staleMarkedCount: result.staleMarkedCount,
          investigatedCount: result.investigatedCount,
          compliance,
        };
      });

      res.write(`data: ${JSON.stringify({ type: 'complete', summary: out })}\n\n`);
      res.end();
    } catch (err) {
      res.write(`data: ${JSON.stringify({ type: 'error', error: (err as Error).message })}\n\n`);
      res.end();
    }
  });

  app.post('/api/mode', requireLevel3('SET_ENFORCEMENT_MODE'), (req, res) => {
    const mode = req.body?.mode as EnforcementMode;
    if (!Object.values(EnforcementMode).includes(mode)) {
      res.status(400).json({ error: 'Invalid enforcement mode' });
      return;
    }
    try {
      const cfg = loadReleaseConfig(WORKSPACE_ROOT);
      withRegistry((reg, _engine, root) => {
        const proj = reg.ensureProject(root);
        reg.setEnforcementMode(proj.id, mode, cfg.defaultOperator);
      });
      res.json({ ok: true, mode });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.get('/api/findings', (_req, res) => {
    try {
      const entitlements = entitlementManager.getStatus(activeWorkspaceId());
      const findings = withRegistry((reg, engine, root) => {
        const proj = reg.ensureProject(root);
        return engine.getFindingSummaries(proj.id).map((f) => ({
          ...f,
          hasDeepInvestigation: true,
          hasSuggestedFixes: true,
          suggestedFixCount: reg.countFixProposalsForFinding(f.id),
        }));
      });
      res.json({ findings, entitlements });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.get('/api/findings/:id', (req, res) => {
    try {
      const id = req.params.id;
      const wsId = activeWorkspaceId();
      const canInvestigate = entitlementManager.hasCapability('DETAILED_INVESTIGATION', wsId);
      const canSuggestFixes = entitlementManager.hasCapability('SUGGESTED_FIX_GENERATION', wsId);
      const entitlements = entitlementManager.getStatus(wsId);

      const detail = withRegistry((reg, engine, root) => {
        const proj = reg.ensureProject(root);
        const finding = engine.getFindingSummaries(proj.id).find((f) => f.id === id);
        if (!finding) return null;

        const suggestedFixCount = reg.countFixProposalsForFinding(id);
        const investigations = canInvestigate
          ? reg.db.prepare('SELECT * FROM investigations WHERE finding_id = ? ORDER BY cycle_number DESC').all(id)
          : [];
        const evidence = canInvestigate
          ? reg.db.prepare('SELECT * FROM investigation_evidence WHERE finding_id = ? ORDER BY timestamp DESC').all(id)
          : [];
        const impact = canInvestigate
          ? reg.db.prepare('SELECT * FROM investigation_impact WHERE finding_id = ? ORDER BY recorded_at DESC').all(id)
          : [];
        const detailedInvestigation = canInvestigate
          ? buildDetailedInvestigation(reg, root, finding)
          : null;
        const plans = canSuggestFixes
          ? reg.db.prepare('SELECT * FROM remediation_plans WHERE finding_id = ? ORDER BY revision DESC').all(id)
          : [];
        const approvals = canSuggestFixes
          ? reg.db.prepare('SELECT * FROM remediation_approvals WHERE finding_id = ? ORDER BY approved_at DESC').all(id)
          : [];
        const verifications = canSuggestFixes
          ? reg.db.prepare('SELECT * FROM verification_runs WHERE finding_id = ? ORDER BY started_at DESC').all(id)
          : [];
        const verificationResults = canSuggestFixes
          ? reg.db
              .prepare(
                `SELECT vr.* FROM verification_results vr
                 JOIN verification_runs run ON vr.verification_run_id = run.id
                 WHERE run.finding_id = ? ORDER BY vr.executed_at DESC`,
              )
              .all(id)
          : [];
        const regressions = canSuggestFixes
          ? reg.db.prepare('SELECT * FROM regression_reports WHERE finding_id = ? ORDER BY created_at DESC').all(id)
          : [];
        const closures = canInvestigate
          ? reg.db.prepare('SELECT * FROM closure_records WHERE finding_id = ? ORDER BY closed_at DESC').all(id)
          : [];
        const history = reg.db
          .prepare('SELECT * FROM finding_history WHERE finding_id = ? ORDER BY created_at ASC')
          .all(id);
        const proposalsForRec = reg.listFixProposalsForFinding(id);
        const executionsForRec = reg.listFixExecutionsForFinding(id);
        const fixes = canSuggestFixes
          ? {
              proposals: proposalsForRec,
              revisions: reg.listFixProposalRevisionsForFinding(id),
              executions: executionsForRec,
              history: reg.listFixHistoryForFinding(id),
            }
          : null;

        const secStatus = securityManager.getStatus(req.headers.authorization);
        const recommendations = computeFindingRecommendations({
          finding,
          proposals: proposalsForRec,
          executions: executionsForRec,
          level3Unlocked: secStatus.level3Protection.unlocked,
          entitlements,
        });

        return {
          finding: {
            ...finding,
            hasDeepInvestigation: true,
            hasSuggestedFixes: true,
            suggestedFixCount,
          },
          entitlements,
          investigations,
          evidence,
          impact,
          detailedInvestigation,
          fixes,
          plans,
          approvals,
          verifications,
          verificationResults,
          regressions,
          closures,
          history,
          recommendations,
        };
      });
      if (!detail) {
        res.status(404).json({ error: 'Finding not found' });
        return;
      }
      res.json(detail);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.get('/api/findings/:id/investigation', requireCapability('DETAILED_INVESTIGATION'), (req, res) => {
    try {
      const id = req.params.id;
      const payload = withRegistry((reg, engine, root) => {
        const proj = reg.ensureProject(root);
        const finding = engine.getFindingSummaries(proj.id).find((f) => f.id === id);
        if (!finding) return null;
        return buildDetailedInvestigation(reg, root, finding);
      });
      if (!payload) {
        res.status(404).json({ error: 'Finding not found' });
        return;
      }
      res.json({ investigation: payload });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.post('/api/findings/:id/investigate', requireCapability('DETAILED_INVESTIGATION'), (req, res) => {
    try {
      const out = withRegistry((reg, engine, root) => {
        const proj = reg.ensureProject(root);
        assertFindingInProject(reg, proj.id, req.params.id);
        const run = engine.investigateFinding(req.params.id, 'HEAD', 'web-investigator');
        const finding = engine.getFindingSummaries(proj.id).find((f) => f.id === req.params.id);
        const detailed = finding ? buildDetailedInvestigation(reg, root, finding) : null;
        return { ...run, detailedInvestigation: detailed };
      });
      res.json(out);
    } catch (err) {
      const code = err instanceof ResourceAccessError ? err.statusCode : 400;
      res.status(code).json({ error: (err as Error).message });
    }
  });

  // Suggested Fixes & Controlled Remediation Endpoints (Paid Tier 2 + Level 3 Gate)
  app.get('/api/findings/:id/fixes', requireCapability('SUGGESTED_FIX_GENERATION'), (req, res) => {
    try {
      const bundle = withRegistry((reg, engine, root) => {
        const proj = reg.ensureProject(root);
        assertFindingInProject(reg, proj.id, req.params.id);
        const fixEngine = new FixEngine(reg, engine);
        return fixEngine.getBundleForFinding(req.params.id);
      });
      res.json(bundle);
    } catch (err) {
      const code = err instanceof ResourceAccessError ? err.statusCode : 500;
      res.status(code).json({ error: (err as Error).message });
    }
  });

  app.post('/api/findings/:id/fixes/generate', requireCapability('SUGGESTED_FIX_GENERATION'), (req, res) => {
    try {
      const bundle = withRegistry((reg, engine, root) => {
        const proj = reg.ensureProject(root);
        assertFindingInProject(reg, proj.id, req.params.id);
        const fixEngine = new FixEngine(reg, engine);
        return fixEngine.generateProposalsForFinding(root, req.params.id, 'web-fix-engine');
      });
      res.json(bundle);
    } catch (err) {
      const code = err instanceof ResourceAccessError ? err.statusCode : 400;
      res.status(code).json({ error: (err as Error).message });
    }
  });

  app.post('/api/fixes/:proposalId/reject', requireCapability('SUGGESTED_FIX_GENERATION'), (req, res) => {
    try {
      const reason = typeof req.body?.reason === 'string' && req.body.reason.trim()
        ? req.body.reason.trim()
        : 'Rejected during developer review';
      const proposal = withRegistry((reg, engine, root) => {
        const proj = reg.ensureProject(root);
        assertProposalInProject(reg, proj.id, req.params.proposalId);
        const fixEngine = new FixEngine(reg, engine);
        return fixEngine.rejectProposal(req.params.proposalId, 'web-reviewer', reason);
      });
      res.json({ proposal });
    } catch (err) {
      const code = err instanceof ResourceAccessError ? err.statusCode : 400;
      res.status(code).json({ error: (err as Error).message });
    }
  });

  app.post(
    '/api/fixes/:proposalId/approve',
    requireCapability('REMEDIATION_EXECUTION'),
    requireLevel3('APPROVE_FIX_PROPOSAL', { requireConfirmation: true }),
    (req, res) => {
      try {
        const actor = (req as express.Request & { level3Actor?: string }).level3Actor || 'workspace-operator';
        const proposal = withRegistry((reg, engine, root) => {
          const proj = reg.ensureProject(root);
          assertProposalInProject(reg, proj.id, req.params.proposalId);
          const fixEngine = new FixEngine(reg, engine);
          return fixEngine.approveProposal(root, req.params.proposalId, actor);
        });
        res.json({ proposal });
      } catch (err) {
        const code = err instanceof ResourceAccessError ? err.statusCode : 400;
        res.status(code).json({ error: (err as Error).message });
      }
    },
  );

  app.post(
    '/api/fixes/:proposalId/apply',
    requireCapability('REMEDIATION_EXECUTION'),
    requireLevel3('APPLY_FIX_PROPOSAL', { requireConfirmation: true }),
    (req, res) => {
      try {
        const actor = (req as express.Request & { level3Actor?: string }).level3Actor || 'workspace-operator';
        const authRef = `level3:${actor}:${new Date().toISOString()}`;
        const execution = withRegistry((reg, engine, root) => {
          const proj = reg.ensureProject(root);
          assertProposalInProject(reg, proj.id, req.params.proposalId);
          const fixEngine = new FixEngine(reg, engine);
          return fixEngine.applyProposal(root, req.params.proposalId, actor, authRef);
        });
        res.json({ execution });
      } catch (err) {
        const code = err instanceof ResourceAccessError ? err.statusCode : 400;
        res.status(code).json({ error: (err as Error).message });
      }
    },
  );

  app.post(
    '/api/fixes/executions/:executionId/rollback',
    requireCapability('REMEDIATION_EXECUTION'),
    requireLevel3('ROLLBACK_FIX_EXECUTION', { requireConfirmation: true }),
    (req, res) => {
      try {
        const actor = (req as express.Request & { level3Actor?: string }).level3Actor || 'workspace-operator';
        const reason = typeof req.body?.reason === 'string' ? req.body.reason : undefined;
        const forceOverwriteUserEdits = req.body?.forceOverwriteUserEdits === true;
        const execution = withRegistry((reg, engine, root) => {
          const proj = reg.ensureProject(root);
          assertExecutionInProject(reg, proj.id, req.params.executionId);
          const fixEngine = new FixEngine(reg, engine);
          return fixEngine.rollbackExecution(root, req.params.executionId, actor, {
            reason,
            forceOverwriteUserEdits,
          });
        });
        res.json({ execution });
      } catch (err) {
        const code = err instanceof ResourceAccessError ? err.statusCode : 400;
        res.status(code).json({ error: (err as Error).message });
      }
    },
  );

  app.post(
    '/api/fixes/executions/:executionId/verify',
    requireCapability('POST_REMEDIATION_VERIFICATION'),
    requireLevel3('VERIFY_FIX_EXECUTION'),
    (req, res) => {
      try {
        const actor = (req as express.Request & { level3Actor?: string }).level3Actor || 'workspace-verifier';
        const out = withRegistry((reg, engine, root) => {
          const proj = reg.ensureProject(root);
          assertExecutionInProject(reg, proj.id, req.params.executionId);
          const fixEngine = new FixEngine(reg, engine);
          return fixEngine.verifyExecution(root, req.params.executionId, actor);
        });
        res.json(out);
      } catch (err) {
        const code = err instanceof ResourceAccessError ? err.statusCode : 400;
        res.status(code).json({ error: (err as Error).message });
      }
    },
  );

  app.post('/api/findings/:id/disposition', requireCapability('DETAILED_INVESTIGATION'), (req, res) => {
    try {
      const classification = req.body?.classification as PrimaryClassification;
      const disposition = req.body?.disposition as Disposition;
      const confidence = (req.body?.confidence as ConfidenceLevel) || ConfidenceLevel.MEDIUM;
      const rationale = String(req.body?.rationale || 'Updated via console review');
      if (!Object.values(PrimaryClassification).includes(classification) || !Object.values(Disposition).includes(disposition)) {
        res.status(400).json({ error: 'Invalid classification or disposition' });
        return;
      }
      withRegistry((reg, engine, root) => {
        const proj = reg.ensureProject(root);
        assertFindingInProject(reg, proj.id, req.params.id);
        engine.setDisposition(req.params.id, classification, disposition, confidence, rationale, 'web-reviewer');
      });
      res.json({ ok: true });
    } catch (err) {
      const code = err instanceof ResourceAccessError ? err.statusCode : 400;
      res.status(code).json({ error: (err as Error).message });
    }
  });

  app.post(
    '/api/findings/:id/plan',
    requireCapability('REMEDIATION_EXECUTION'),
    requireLevel3('CREATE_REMEDIATION_PLAN'),
    (req, res) => {
      try {
        const proposedChanges = typeof req.body?.proposedChanges === 'string' ? req.body.proposedChanges : undefined;
        const plan = withRegistry((reg, engine, root) => {
          const proj = reg.ensureProject(root);
          assertFindingInProject(reg, proj.id, req.params.id);
          return engine.createRemediationPlan(req.params.id, proposedChanges, undefined, 'web-planner');
        });
        res.json({ plan });
      } catch (err) {
        const code = err instanceof ResourceAccessError ? err.statusCode : 400;
        res.status(code).json({ error: (err as Error).message });
      }
    },
  );

  app.post(
    '/api/remediation/:planId/approve',
    requireCapability('REMEDIATION_EXECUTION'),
    requireLevel3('APPROVE_REMEDIATION_PLAN', { requireConfirmation: true }),
    (req, res) => {
      try {
        const cfg = loadReleaseConfig(WORKSPACE_ROOT);
        const approver =
          typeof req.body?.approver === 'string' && req.body.approver.trim()
            ? req.body.approver.trim()
            : cfg.defaultApprover;
        const approvalId = withRegistry((reg, engine, root) => {
          const proj = reg.ensureProject(root);
          assertPlanInProject(reg, proj.id, req.params.planId);
          return engine.approveRemediationPlan(req.params.planId, approver, 'HEAD');
        });
        res.json({ approvalId });
      } catch (err) {
        const code = err instanceof ResourceAccessError ? err.statusCode : 400;
        res.status(code).json({ error: (err as Error).message });
      }
    },
  );

  app.post(
    '/api/findings/:id/verify',
    requireCapability('POST_REMEDIATION_VERIFICATION'),
    requireLevel3('VERIFY_REMEDIATION'),
    (req, res) => {
      try {
        const out = withRegistry((reg, engine, root) => {
          const proj = reg.ensureProject(root);
          assertFindingInProject(reg, proj.id, req.params.id);
          return engine.verifyFinding(root, req.params.id, 'web-verifier');
        });
        res.json(out);
      } catch (err) {
        const code = err instanceof ResourceAccessError ? err.statusCode : 400;
        res.status(code).json({ error: (err as Error).message });
      }
    },
  );

  app.post(
    '/api/findings/:id/close',
    requireCapability('REMEDIATION_EXECUTION'),
    requireLevel3('CLOSE_FINDING', { requireConfirmation: true }),
    (req, res) => {
      try {
        const rationale = typeof req.body?.rationale === 'string' ? req.body.rationale : undefined;
        const out = withRegistry((reg, engine, root) => {
          const proj = reg.ensureProject(root);
          assertFindingInProject(reg, proj.id, req.params.id);
          return engine.closeFinding(req.params.id, 'web-gatekeeper', rationale);
        });
        res.json(out);
      } catch (err) {
        const code = err instanceof ResourceAccessError ? err.statusCode : 400;
        res.status(code).json({ error: (err as Error).message });
      }
    },
  );

  app.post(
    '/api/findings/:id/reopen',
    requireCapability('REMEDIATION_EXECUTION'),
    requireLevel3('REOPEN_FINDING'),
    (req, res) => {
      try {
        const reason = typeof req.body?.reason === 'string' && req.body.reason.trim() ? req.body.reason.trim() : 'Reopened for reassessment';
        withRegistry((reg, engine, root) => {
          const proj = reg.ensureProject(root);
          assertFindingInProject(reg, proj.id, req.params.id);
          engine.reopenFinding(req.params.id, reason, 'web-operator');
        });
        res.json({ ok: true });
      } catch (err) {
        const code = err instanceof ResourceAccessError ? err.statusCode : 400;
        res.status(code).json({ error: (err as Error).message });
      }
    },
  );

  // Real Automated Remediation & Formal Closure Endpoints
  app.post(
    '/api/findings/:id/auto-remediate-close',
    requireCapability('REMEDIATION_EXECUTION'),
    requireLevel3('AUTO_REMEDIATE_AND_CLOSE', { requireConfirmation: true }),
    (req, res) => {
      try {
        const actor = (req as express.Request & { level3Actor?: string }).level3Actor || 'workspace-operator';
        const authRef = `level3:${actor}:${new Date().toISOString()}`;
        const proposalId = typeof req.body?.proposalId === 'string' && req.body.proposalId.trim()
          ? req.body.proposalId.trim()
          : undefined;
        const keepPatchOnFailure = req.body?.keepPatchOnFailure === true;
        const rationale = typeof req.body?.rationale === 'string' ? req.body.rationale : undefined;
        const rawDisp = req.body?.noChangeDisposition;
        const noChangeDisposition =
          typeof rawDisp === 'string' && Object.values(Disposition).includes(rawDisp as Disposition)
            ? (rawDisp as Disposition)
            : undefined;
        const rawCls = req.body?.noChangeClassification;
        const noChangeClassification =
          typeof rawCls === 'string' && Object.values(PrimaryClassification).includes(rawCls as PrimaryClassification)
            ? (rawCls as PrimaryClassification)
            : undefined;

        const out = withRegistry((reg, engine, root) => {
          const proj = reg.ensureProject(root);
          assertFindingInProject(reg, proj.id, req.params.id);
          const fixEngine = new FixEngine(reg, engine);
          return fixEngine.autoRemediateAndClose(root, req.params.id, actor, authRef, {
            proposalId,
            keepPatchOnFailure,
            noChangeDisposition,
            noChangeClassification,
            rationale,
          });
        });
        res.json(out);
      } catch (err) {
        const code = err instanceof ResourceAccessError ? err.statusCode : 400;
        res.status(code).json({ error: (err as Error).message });
      }
    },
  );

  app.post(
    '/api/findings/:id/auto-close',
    requireLevel3('AUTO_CLOSE_FINDING', { requireConfirmation: true }),
    (req, res) => {
      try {
        const actor = (req as express.Request & { level3Actor?: string }).level3Actor || 'workspace-gatekeeper';
        const mode = req.body?.mode === 'no-change' ? 'no-change' : 'resolved-scan';
        const rawDisp = req.body?.disposition;
        const disposition =
          typeof rawDisp === 'string' && Object.values(Disposition).includes(rawDisp as Disposition)
            ? (rawDisp as Disposition)
            : undefined;
        const rawCls = req.body?.classification;
        const classification =
          typeof rawCls === 'string' && Object.values(PrimaryClassification).includes(rawCls as PrimaryClassification)
            ? (rawCls as PrimaryClassification)
            : undefined;
        const rationale = typeof req.body?.rationale === 'string' ? req.body.rationale : undefined;

        const out = withRegistry((reg, engine, root) => {
          const proj = reg.ensureProject(root);
          assertFindingInProject(reg, proj.id, req.params.id);
          const fixEngine = new FixEngine(reg, engine);
          return fixEngine.autoCloseFinding(root, req.params.id, actor, {
            mode,
            disposition,
            classification,
            rationale,
          });
        });
        res.json(out);
      } catch (err) {
        const code = err instanceof ResourceAccessError ? err.statusCode : 400;
        res.status(code).json({ error: (err as Error).message });
      }
    },
  );

  app.post(
    '/api/remediation/auto-batch',
    requireLevel3('AUTO_REMEDIATE_BATCH', { requireConfirmation: true }),
    (req, res) => {
      try {
        const closeResolvedOnly = req.body?.closeResolvedOnly === true;
        const includePatches = closeResolvedOnly ? false : req.body?.includePatches !== false;
        if (includePatches && !entitlementManager.hasCapability('REMEDIATION_EXECUTION', activeWorkspaceId())) {
          const status = entitlementManager.getStatus(activeWorkspaceId());
          const requiredTier = entitlementManager.getRequiredTier('REMEDIATION_EXECUTION');
          res.status(403).json({
            error: `Batch code patching requires ${requiredTier.replace(/_/g, ' ')}. Current workspace tier: ${status.currentTier}. Pass closeResolvedOnly: true to auto-close resolved findings.`,
            code: 'ENTITLEMENT_REQUIRED',
            capability: 'REMEDIATION_EXECUTION',
            requiredTier,
            currentTier: status.currentTier,
          });
          return;
        }
        const actor = (req as express.Request & { level3Actor?: string }).level3Actor || 'workspace-operator';
        const authRef = `level3:${actor}:${new Date().toISOString()}`;
        const limit = typeof req.body?.limit === 'number' ? req.body.limit : undefined;
        const findingIds = Array.isArray(req.body?.findingIds)
          ? req.body.findingIds.filter((x: unknown): x is string => typeof x === 'string')
          : undefined;

        const out = withRegistry((reg, engine, root) => {
          const fixEngine = new FixEngine(reg, engine);
          return fixEngine.autoRemediateBatch(root, actor, authRef, {
            limit,
            findingIds,
            includePatches,
            closeResolvedOnly,
          });
        });
        res.json(out);
      } catch (err) {
        res.status(400).json({ error: (err as Error).message });
      }
    },
  );

  app.get('/api/variables', (_req, res) => {
    try {
      const variables = withRegistry((reg, _engine, root) => {
        const proj = reg.ensureProject(root);
        const rows = reg.db
          .prepare('SELECT * FROM variables WHERE project_id = ? ORDER BY file_path ASC, line ASC')
          .all(proj.id) as Array<Record<string, unknown>>;
        return rows.map((r) => ({
          ...r,
          initLocations: safeJsonParse(r.init_locations as string, []),
          assignLocations: safeJsonParse(r.assign_locations as string, []),
          readLocations: safeJsonParse(r.read_locations as string, []),
          logOnlyReads: safeJsonParse(r.log_only_reads as string, []),
          passedToCalls: safeJsonParse(r.passed_to_calls as string, []),
          destinations: safeJsonParse(r.destinations as string, []),
        }));
      });
      res.json({ variables });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.get('/api/functions', (_req, res) => {
    try {
      const functions = withRegistry((reg, _engine, root) => {
        const proj = reg.ensureProject(root);
        const rows = reg.db
          .prepare('SELECT * FROM functions WHERE project_id = ? ORDER BY file_path ASC, line ASC')
          .all(proj.id) as Array<Record<string, unknown>>;
        return rows.map((r) => ({
          ...r,
          parameters: safeJsonParse(r.parameters as string, []),
          callers: safeJsonParse(r.callers as string, []),
          callees: safeJsonParse(r.callees as string, []),
        }));
      });
      res.json({ functions });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.get('/api/features', (_req, res) => {
    try {
      const features = withRegistry((reg, _engine, root) => {
        const proj = reg.ensureProject(root);
        return reg.db.prepare('SELECT * FROM features WHERE project_id = ? ORDER BY file_path ASC, line ASC').all(proj.id);
      });
      res.json({ features });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.get('/api/graph', (_req, res) => {
    try {
      const graph = withRegistry((reg, _engine, root) => {
        const proj = reg.ensureProject(root);
        const edges = reg.db
          .prepare('SELECT * FROM dependency_edges WHERE project_id = ? ORDER BY edge_type ASC, file_path ASC')
          .all(proj.id);
        const files = reg.db
          .prepare('SELECT id, path, language, line_count, is_test FROM source_files WHERE project_id = ? ORDER BY path ASC')
          .all(proj.id);
        return { files, edges };
      });
      res.json(graph);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.post('/api/impact', requireCapability('DEPENDENCY_IMPACT_ANALYSIS'), (req, res) => {
    const target = String(req.body?.target || '').trim();
    if (!target) {
      res.status(400).json({ error: 'Target symbol or file path is required' });
      return;
    }
    try {
      const impact = withRegistry((reg, engine, root) => {
        const proj = reg.ensureProject(root);
        return engine.analyzeChangeImpact(proj.id, target);
      });
      res.json({ impact });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.get('/api/exceptions', (_req, res) => {
    try {
      const exceptions = withRegistry((reg, _engine, root) => {
        const proj = reg.ensureProject(root);
        return reg.db.prepare('SELECT * FROM exceptions WHERE project_id = ? ORDER BY approved_at DESC').all(proj.id);
      });
      res.json({ exceptions });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.post('/api/exceptions', requireLevel3('CREATE_EXCEPTION'), (req, res) => {
    try {
      const { elementRef, exceptionType, reason, scope, risk, evidence, approver, expiresAt, followUp, findingId } =
        req.body || {};
      if (!elementRef || !reason || !approver || !expiresAt) {
        res.status(400).json({ error: 'elementRef, reason, approver, and expiresAt are required' });
        return;
      }
      const id = withRegistry((reg, _engine, root) => {
        const proj = reg.ensureProject(root);
        const now = new Date().toISOString();
        const exId = stableId('exc', proj.id, String(elementRef), now);
        reg.db
          .prepare(
            `INSERT INTO exceptions (
              id, project_id, finding_id, element_ref, exception_type, reason, scope, risk, evidence, approver, approved_at, expires_at, follow_up, status
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'ACTIVE')`,
          )
          .run(
            exId,
            proj.id,
            findingId || null,
            String(elementRef),
            String(exceptionType || 'EXTERNAL_ENTRY_POINT'),
            String(reason),
            String(scope || 'single-element'),
            String(risk || 'LOW'),
            String(evidence || 'Documented via console'),
            String(approver),
            now,
            String(expiresAt),
            String(followUp || 'Review before expiration'),
          );
        return exId;
      });
      res.json({ id });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.get('/api/docs', (_req, res) => {
    try {
      const result = withRegistry((reg, _engine, root) => {
        const docsDir = getDocsDir(root);
        const validation = validateDocumentationConsistency(reg, root);
        const files = MANDATORY_DOC_FILES.map((name) => {
          const p = path.join(docsDir, name);
          const exists = fs.existsSync(p);
          return {
            name,
            exists,
            sizeBytes: exists ? fs.statSync(p).size : 0,
          };
        });
        return { files, validation };
      });
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.get('/api/docs/:name', (req, res) => {
    const name = req.params.name as MandatoryDocName;
    if (!MANDATORY_DOC_FILES.includes(name)) {
      res.status(404).json({ error: 'Unknown mandatory document' });
      return;
    }
    try {
      const content = withRegistry((reg, _engine, root) => {
        const docsDir = getDocsDir(root);
        const target = resolveContainedPath(docsDir, name);
        if (!fs.existsSync(target)) {
          generateAllMarkdownDocs(reg, root);
        }
        return fs.readFileSync(target, 'utf8');
      });
      res.json({ name, content });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.post('/api/docs/generate', (_req, res) => {
    try {
      const out = withRegistry((reg, _engine, root) => {
        const docs = generateAllMarkdownDocs(reg, root);
        const validation = validateDocumentationConsistency(reg, root);
        return { generated: Object.keys(docs), validation };
      });
      res.json(out);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.post('/api/selftest', (_req, res) => {
    try {
      const suite = runSelfTestSuite();
      res.json(suite);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.get('/api/package/info', (_req, res) => {
    res.json(getCrossPlatformArtifactsInfo(WORKSPACE_ROOT));
  });

  app.post('/api/package/build', requireLevel3('BUILD_CLI_PACKAGE'), (_req, res) => {
    const built = buildCliBundleSync(WORKSPACE_ROOT);
    if (!built.ok) {
      res.status(500).json({ error: built.error });
      return;
    }
    res.json({ built, info: getCrossPlatformArtifactsInfo(WORKSPACE_ROOT) });
  });

  app.get('/api/package/download', async (_req, res) => {
    try {
      const buffer = await createDistributionZipBuffer(WORKSPACE_ROOT);
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', 'attachment; filename="apidacs-cross-platform-v1.0.0.zip"');
      res.send(buffer);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.post('/api/installer/build', requireLevel3('BUILD_INSTALLERS'), (_req, res) => {
    const out = buildInstallersSync(WORKSPACE_ROOT);
    if (!out.ok) {
      res.status(500).json({ error: out.error });
      return;
    }
    res.json({ ok: true, info: getCrossPlatformArtifactsInfo(WORKSPACE_ROOT) });
  });

  app.get('/api/installer/download/universal', (_req, res) => {
    const installerDir = path.join(WORKSPACE_ROOT, 'dist-installers');
    const target = resolveContainedPath(installerDir, 'apidacs-installer-1.0.0.zip');
    if (!fs.existsSync(target)) {
      const built = buildInstallersSync(WORKSPACE_ROOT);
      if (!built.ok) {
        res.status(500).json({ error: built.error });
        return;
      }
    }
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename="apidacs-installer-1.0.0.zip"');
    res.sendFile(target);
  });

  app.get('/api/installer/download/deb', (_req, res) => {
    const info = getCrossPlatformArtifactsInfo(WORKSPACE_ROOT);
    if (!info.installers.debPackageName) {
      res.status(404).json({ error: 'Debian .deb package not built on this host.' });
      return;
    }
    const installerDir = path.join(WORKSPACE_ROOT, 'dist-installers');
    const target = resolveContainedPath(installerDir, info.installers.debPackageName);
    res.setHeader('Content-Type', 'application/vnd.debian.binary-package');
    res.setHeader('Content-Disposition', `attachment; filename="${info.installers.debPackageName}"`);
    res.sendFile(target);
  });

  app.post('/api/release/build', requireLevel3('BUILD_RELEASE'), (_req, res) => {
    const out = buildReleasePackagesSync(WORKSPACE_ROOT);
    if (!out.ok) {
      res.status(500).json({ error: out.error });
      return;
    }
    res.json({ ok: true, info: getCrossPlatformArtifactsInfo(WORKSPACE_ROOT) });
  });

  app.get('/api/release/download/:filename', (req, res) => {
    const filename = String(req.params.filename || '');
    if (!filename || filename.includes('/') || filename.includes('\\') || filename.includes('..') || filename.startsWith('.')) {
      res.status(400).json({ error: 'Invalid release filename' });
      return;
    }
    const releaseDir = path.join(WORKSPACE_ROOT, 'dist-release');
    try {
      const target = resolveContainedPath(releaseDir, filename);
      if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
        res.status(404).json({ error: 'Release package not found' });
        return;
      }
      if (filename.endsWith('.deb')) {
        res.setHeader('Content-Type', 'application/vnd.debian.binary-package');
      } else if (filename.endsWith('.zip')) {
        res.setHeader('Content-Type', 'application/zip');
      } else if (filename.endsWith('.tar.gz')) {
        res.setHeader('Content-Type', 'application/gzip');
      } else {
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      }
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.sendFile(target);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });

  app.get('/api/settings/release', (_req, res) => {
    const config = loadReleaseConfig(WORKSPACE_ROOT);
    const keyVal = process.env.GEMINI_API_KEY;
    const geminiApiKeyConfigured = Boolean(keyVal && keyVal !== 'MY_GEMINI_API_KEY');
    const signingHintMap: Record<string, string> = {
      UNSIGNED: 'No CI signing secret required for local verification builds.',
      CI_GPG_SIGNING: 'CI workflow expects GPG_PRIVATE_KEY & GPG_PASSPHRASE in GitHub Actions Secrets.',
      CI_APPLE_NOTARIZATION: 'CI workflow expects APPLE_DEVELOPER_CERT & APPLE_ID in GitHub Actions Secrets.',
      CI_AUTHENTICODE: 'CI workflow expects WINDOWS_CERT_PFX & WINDOWS_CERT_PASSWORD in GitHub Actions Secrets.',
    };
    res.json({
      config,
      integrations: {
        geminiApiKeyConfigured,
        ciSigningSecretHint: signingHintMap[config.signingProfile] || signingHintMap.UNSIGNED,
      },
    });
  });

  app.post('/api/settings/release', requireLevel3('UPDATE_RELEASE_SETTINGS'), (req, res) => {
    try {
      const updated = saveReleaseConfig(WORKSPACE_ROOT, req.body || {});
      res.json({ ok: true, config: updated });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });

  app.get('/api/chat/meta', (_req, res) => {
    const keyVal = process.env.GEMINI_API_KEY;
    res.json({
      geminiConfigured: Boolean(keyVal && keyVal !== 'MY_GEMINI_API_KEY'),
      defaultModel: 'gemini-4-hydrogen',
      models: GEMINI_CHAT_MODELS,
      roles: GEMINI_ROLE_PRESETS.map((r) => ({
        id: r.id,
        label: r.label,
        description: r.description,
        recommendedModel: r.recommendedModel,
      })),
    });
  });

  app.post('/api/chat/stream', async (req, res) => {
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    if (!message) {
      res.status(400).json({ error: 'Message text is required' });
      return;
    }

    const model = resolveChatModel(req.body?.model);
    const roleId = (typeof req.body?.roleId === 'string' ? req.body.roleId : 'integrity-architect') as GeminiAssistantRoleId;
    const history = Array.isArray(req.body?.history) ? req.body.history : [];
    const includeWorkspaceContext = req.body?.includeWorkspaceContext !== false;
    const rawAttachedPaths: unknown[] = Array.isArray(req.body?.attachedFilePaths)
      ? req.body.attachedFilePaths
      : [];

    let workspaceContext = '';
    if (includeWorkspaceContext) {
      try {
        workspaceContext = withRegistry((reg, engine, root) => {
          const project = reg.ensureProject(root);
          const compliance = engine.evaluateCompliance(root, false);
          const findings = engine.getFindingSummaries(project.id);
          const artifacts = getCrossPlatformArtifactsInfo(WORKSPACE_ROOT);
          const scanConfig = loadScanConfig(root);
          const recentLogs = reg.getScanLogs(project.id, { limit: 10 });
          const topFindings = findings
            .slice(0, 8)
            .map(
              (f) =>
                `- [${f.severity}] ${f.ruleId} (${f.lifecycleState}) @ ${f.filePath}:${f.line} — ${f.message}`,
            )
            .join('\n');
          let remediationSummary = '';
          try {
            const propRows = reg.db
              .prepare(
                `SELECT id, finding_id, title, risk_level, confidence_score, validation_status, manual_intervention_required, status
                 FROM fix_proposals WHERE project_id = ? ORDER BY updated_at DESC LIMIT 12`,
              )
              .all(project.id) as Array<{
                id: string;
                finding_id: string;
                title: string;
                risk_level: string;
                confidence_score: number;
                validation_status: string;
                manual_intervention_required: number;
                status: string;
              }>;
            const execCountRow = reg.db
              .prepare('SELECT COUNT(*) as c FROM fix_executions WHERE project_id = ?')
              .get(project.id) as { c: number } | undefined;
            const rolledBackRow = reg.db
              .prepare("SELECT COUNT(*) as c FROM fix_executions WHERE project_id = ? AND rolled_back_at IS NOT NULL")
              .get(project.id) as { c: number } | undefined;
            const statusCounts: Record<string, number> = {};
            let manualCount = 0;
            for (const p of propRows) {
              statusCounts[p.status] = (statusCounts[p.status] || 0) + 1;
              if (p.manual_intervention_required) manualCount += 1;
            }
            const statusLine = Object.entries(statusCounts)
              .map(([k, v]) => `${k}=${v}`)
              .join(', ');
            const recentProposals = propRows
              .slice(0, 6)
              .map(
                (p) =>
                  `- ${p.id} (${p.finding_id}) [${p.risk_level}, conf=${Math.round((p.confidence_score || 0) * 100)}%, ${p.manual_intervention_required ? 'MANUAL_REQUIRED' : 'AUTO_APPLICABLE'}, ${p.validation_status}, ${p.status}] — ${p.title}`,
              )
              .join('\n');
            const secStatus = securityManager.getStatus();
            remediationSummary = [
              `Remediation Gate: Level 3 ${secStatus.level3Protection.unlocked ? 'UNLOCKED' : 'LOCKED'}`,
              `Fix Proposals (recent ${propRows.length}): manualRequired=${manualCount}${statusLine ? ` | ${statusLine}` : ''}`,
              `Fix Executions: total=${Number(execCountRow?.c || 0)}, rolledBack=${Number(rolledBackRow?.c || 0)}`,
              recentProposals ? `Recent Proposals:\n${recentProposals}` : 'No fix proposals generated yet.',
            ].join('\n');
          } catch {
            remediationSummary = '';
          }

          const attachedBlocks: string[] = [];
          for (const entry of rawAttachedPaths.slice(0, 4)) {
            if (typeof entry !== 'string' || !entry.trim()) continue;
            try {
              const { absPath, normalizedRel } = resolveEditableWorkspacePath(root, entry.trim());
              if (!fs.existsSync(absPath) || !fs.statSync(absPath).isFile()) continue;
              const content = fs.readFileSync(absPath, 'utf8');
              const clipped = content.length > 16384 ? `${content.slice(0, 16384)}\n/* ...truncated at 16KB... */` : content;
              attachedBlocks.push(`--- ATTACHED FILE: ${normalizedRel} ---\n${clipped}`);
            } catch {
              // Skip invalid or disallowed paths silently
            }
          }

          return [
            `Project: ${project.name} (${getActiveWorkspaceInfo().id})`,
            `Mode: ${project.enforcementMode} | Compliance: ${compliance.decision} (Exit ${compliance.exitCode})`,
            `Scan Scope: ${scanConfig.scopeMode}${scanConfig.scopeMode === 'selected-paths' ? ` (${scanConfig.includedPaths.join(', ')})` : ''} | Extensions: ${scanConfig.extensions.join(', ')}`,
            `Recent Processing Log Events: ${recentLogs.length} latest loaded`,
            `Summary: ${compliance.summary}`,
            `Metrics: files=${compliance.metrics.totalFiles}, openFindings=${compliance.metrics.openFindings}, cycles=${compliance.metrics.cyclesDetected}, regressions=${compliance.metrics.newRegressions}`,
            `Release v${artifacts.releasePackages.version} artifacts built: ${artifacts.releasePackages.artifacts.length}`,
            topFindings ? `Top Findings:\n${topFindings}` : 'No open findings.',
            remediationSummary,
            attachedBlocks.length > 0 ? `Attached Source Files:\n${attachedBlocks.join('\n\n')}` : '',
          ].filter(Boolean).join('\n');
        });
      } catch {
        workspaceContext = '';
      }
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');

    try {
      for await (const delta of streamGeminiChat({
        model,
        roleId,
        history,
        message,
        workspaceContext,
      })) {
        res.write(`data: ${JSON.stringify({ delta })}\n\n`);
      }
      res.write(`data: ${JSON.stringify({ done: true, model })}\n\n`);
      res.end();
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.write(`data: ${JSON.stringify({ error: formatted.message, status: formatted.status })}\n\n`);
      res.end();
    }
  });

  const FORBIDDEN_EDIT_SEGMENTS = new Set(['.git', '.apidacs', 'node_modules']);
  const MAX_EDIT_BYTES = 512 * 1024;
  interface CopilotEditBackup {
    editId: string;
    workspaceId: string;
    filePath: string;
    existed: boolean;
    originalContent: string;
    originalSha256: string | null;
    appliedSha256: string;
    appliedAt: string;
    summary: string;
  }
  const copilotEditBackups = new Map<string, CopilotEditBackup>();

  function resolveEditableWorkspacePath(root: string, rawPath: string): { absPath: string; normalizedRel: string } {
    if (!rawPath || typeof rawPath !== 'string') {
      throw new Error('File path is required.');
    }
    const cleaned = rawPath.replace(/\\/g, '/').trim();
    if (!cleaned || cleaned.includes('\0') || cleaned.startsWith('/') || /^[a-zA-Z]:/.test(cleaned)) {
      throw new Error('File path must be relative to the active workspace.');
    }
    const segments = cleaned.split('/').filter(Boolean);
    if (segments.length === 0 || segments.some((s) => s === '..' || s === '.')) {
      throw new Error('Relative path traversal segments are not allowed.');
    }
    for (const seg of segments) {
      if (FORBIDDEN_EDIT_SEGMENTS.has(seg.toLowerCase())) {
        throw new Error(`Editing files inside "${seg}/" is forbidden.`);
      }
    }
    const baseName = segments[segments.length - 1].toLowerCase();
    if (baseName.startsWith('.env') && baseName !== '.env.example') {
      throw new Error('Editing secret environment files is forbidden.');
    }
    const normalizedRel = segments.join('/');
    const absPath = resolveContainedPath(root, normalizedRel);
    const realBase = fs.realpathSync(root);
    let checkPath = absPath;
    while (!fs.existsSync(checkPath)) {
      const parent = path.dirname(checkPath);
      if (parent === checkPath) break;
      checkPath = parent;
    }
    if (fs.existsSync(checkPath)) {
      const realCheck = fs.realpathSync(checkPath);
      if (realCheck !== realBase && !realCheck.startsWith(realBase + path.sep)) {
        throw new Error('Target path escapes the active workspace via symlink.');
      }
    }
    return { absPath, normalizedRel };
  }

  function validateEditSyntax(filePath: string, content: string): { ok: boolean; error?: string } {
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
        parse(content, { sourceType: 'unambiguous', errorRecovery: false, plugins });
        return { ok: true };
      } catch (err) {
        return { ok: false, error: `Syntax error: ${(err as Error).message}` };
      }
    }
    return { ok: true };
  }

  function atomicWriteText(targetPath: string, content: string): void {
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    const tmpPath = path.join(
      path.dirname(targetPath),
      `.apidacs-tmp-${process.pid}-${crypto.randomBytes(6).toString('hex')}`,
    );
    fs.writeFileSync(tmpPath, content, 'utf8');
    fs.renameSync(tmpPath, targetPath);
  }

  app.post('/api/chat/remediation/preview', (req, res) => {
    try {
      const filePath = typeof req.body?.filePath === 'string' ? req.body.filePath : '';
      const proposedContent = typeof req.body?.proposedContent === 'string' ? req.body.proposedContent : null;
      const action = req.body?.action === 'create' ? 'create' : 'edit';
      if (proposedContent === null) {
        res.status(400).json({ error: 'proposedContent string is required.' });
        return;
      }
      if (Buffer.byteLength(proposedContent, 'utf8') > MAX_EDIT_BYTES) {
        res.status(413).json({ error: 'Proposed file exceeds the 512 KB edit limit.' });
        return;
      }

      const root = getActiveWorkspaceInfo().rootPath;
      const { absPath, normalizedRel } = resolveEditableWorkspacePath(root, filePath);
      const exists = fs.existsSync(absPath);
      if (exists && !fs.statSync(absPath).isFile()) {
        res.status(400).json({ error: 'Target path is not a regular file.' });
        return;
      }
      const originalContent = exists ? fs.readFileSync(absPath, 'utf8') : '';
      const originalSha256 = exists ? hashNormalizedContent(originalContent) : null;
      const syntax = validateEditSyntax(normalizedRel, proposedContent);
      const diff = computeLineDiff(normalizedRel, originalContent, proposedContent, 3);
      res.json({
        filePath: normalizedRel,
        action: exists ? (action === 'create' ? 'edit' : action) : 'create',
        exists,
        originalSha256,
        syntaxOk: syntax.ok,
        syntaxError: syntax.error || null,
        additions: diff.additions,
        deletions: diff.deletions,
        unifiedDiff: diff.unifiedDiff,
      });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });

  app.post('/api/chat/remediation/apply', requireLevel3('APPLY_COPILOT_EDIT'), (req, res) => {
    try {
      const filePath = typeof req.body?.filePath === 'string' ? req.body.filePath : '';
      const proposedContent = typeof req.body?.proposedContent === 'string' ? req.body.proposedContent : null;
      const expectedOriginalSha256 =
        typeof req.body?.expectedOriginalSha256 === 'string' && req.body.expectedOriginalSha256
          ? req.body.expectedOriginalSha256
          : null;
      const summary = typeof req.body?.summary === 'string' ? req.body.summary.slice(0, 240) : 'Co-Pilot remediation edit';
      const shouldRescan = req.body?.rescan !== false;
      const actor = (req as express.Request & { level3Actor?: string }).level3Actor || 'level3-operator';

      if (proposedContent === null) {
        res.status(400).json({ error: 'proposedContent string is required.' });
        return;
      }
      if (Buffer.byteLength(proposedContent, 'utf8') > MAX_EDIT_BYTES) {
        res.status(413).json({ error: 'Proposed file exceeds the 512 KB edit limit.' });
        return;
      }

      const wsId = activeWorkspaceId();
      const root = getActiveWorkspaceInfo().rootPath;
      const { absPath, normalizedRel } = resolveEditableWorkspacePath(root, filePath);
      const syntax = validateEditSyntax(normalizedRel, proposedContent);
      if (!syntax.ok) {
        res.status(422).json({ error: syntax.error || 'Syntax validation failed.' });
        return;
      }

      const exists = fs.existsSync(absPath);
      if (exists && !fs.statSync(absPath).isFile()) {
        res.status(400).json({ error: 'Target path is not a regular file.' });
        return;
      }
      const originalContent = exists ? fs.readFileSync(absPath, 'utf8') : '';
      const originalSha256 = exists ? hashNormalizedContent(originalContent) : null;
      if (exists && expectedOriginalSha256 && originalSha256 !== expectedOriginalSha256) {
        res.status(409).json({
          error: 'File changed on disk since the diff preview was generated. Refresh preview before applying.',
        });
        return;
      }

      const diff = computeLineDiff(normalizedRel, originalContent, proposedContent, 3);
      atomicWriteText(absPath, proposedContent);
      const appliedSha256 = hashNormalizedContent(proposedContent);
      const editId = stableId('cpedit', wsId, normalizedRel, Date.now().toString(), crypto.randomBytes(4).toString('hex'));

      copilotEditBackups.set(editId, {
        editId,
        workspaceId: wsId,
        filePath: normalizedRel,
        existed: exists,
        originalContent,
        originalSha256,
        appliedSha256,
        appliedAt: new Date().toISOString(),
        summary,
      });
      if (copilotEditBackups.size > 100) {
        const oldestKey = copilotEditBackups.keys().next().value;
        if (oldestKey) copilotEditBackups.delete(oldestKey);
      }

      securityManager.recordAudit(
        3,
        actor,
        'APPLY_COPILOT_EDIT',
        normalizedRel,
        'ALLOWED',
        `${exists ? 'Edited' : 'Created'} ${normalizedRel} (+${diff.additions}/-${diff.deletions}): ${summary}`,
      );

      let verification: { scanned: boolean; openFindings?: number; decision?: string } = { scanned: false };
      if (shouldRescan) {
        try {
          verification = withRegistry((_reg, engine, scanRoot) => {
            engine.runFullScanAndLifecycle(scanRoot, {
              scanMode: 'FULL',
              scanConfig: loadScanConfig(scanRoot),
            });
            const compliance = engine.evaluateCompliance(scanRoot, false);
            return {
              scanned: true,
              openFindings: compliance.metrics.openFindings,
              decision: compliance.decision,
            };
          });
        } catch {
          verification = { scanned: false };
        }
      }

      res.json({
        ok: true,
        editId,
        filePath: normalizedRel,
        existed: exists,
        additions: diff.additions,
        deletions: diff.deletions,
        appliedSha256,
        verification,
      });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });

  app.post('/api/chat/remediation/revert', requireLevel3('REVERT_COPILOT_EDIT'), (req, res) => {
    try {
      const editId = typeof req.body?.editId === 'string' ? req.body.editId : '';
      const backup = copilotEditBackups.get(editId);
      const wsId = activeWorkspaceId();
      if (!backup || backup.workspaceId !== wsId) {
        res.status(404).json({ error: 'Edit backup not found for the active workspace.' });
        return;
      }

      const root = getActiveWorkspaceInfo().rootPath;
      const { absPath, normalizedRel } = resolveEditableWorkspacePath(root, backup.filePath);
      if (!fs.existsSync(absPath)) {
        res.status(409).json({ error: 'Target file no longer exists on disk; revert aborted.' });
        return;
      }
      const currentSha = hashNormalizedContent(fs.readFileSync(absPath, 'utf8'));
      if (currentSha !== backup.appliedSha256) {
        res.status(409).json({
          error: 'File was modified after the Co-Pilot edit; revert aborted to protect newer edits.',
        });
        return;
      }

      if (backup.existed) {
        atomicWriteText(absPath, backup.originalContent);
      } else {
        fs.unlinkSync(absPath);
      }
      copilotEditBackups.delete(editId);

      const actor = (req as express.Request & { level3Actor?: string }).level3Actor || 'level3-operator';
      securityManager.recordAudit(
        3,
        actor,
        'REVERT_COPILOT_EDIT',
        normalizedRel,
        'ALLOWED',
        `Reverted Co-Pilot edit ${editId} (${backup.existed ? 'restored original bytes' : 'removed created file'}).`,
      );

      let verification: { scanned: boolean; openFindings?: number; decision?: string } = { scanned: false };
      try {
        verification = withRegistry((_reg, engine, scanRoot) => {
          engine.runFullScanAndLifecycle(scanRoot, {
            scanMode: 'FULL',
            scanConfig: loadScanConfig(scanRoot),
          });
          const compliance = engine.evaluateCompliance(scanRoot, false);
          return {
            scanned: true,
            openFindings: compliance.metrics.openFindings,
            decision: compliance.decision,
          };
        });
      } catch {
        verification = { scanned: false };
      }

      res.json({ ok: true, filePath: normalizedRel, reverted: true, verification });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, gui: true, version: '1.0.0', workspaceRoot: WORKSPACE_ROOT });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = process.env.APIDACS_STATIC_DIR?.trim() || path.join(WORKSPACE_ROOT, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  if (securityManager.getPasscodeSource() === 'unclaimed') {
    if (securityManager.isBootstrapTokenConfiguredFromEnv()) {
      console.log('[APIDACS Security] Level 3 passcode is unclaimed. Use APIDACS_BOOTSTRAP_TOKEN from your environment to complete initial claim.');
    } else {
      const bootToken = securityManager.getBootstrapToken();
      if (bootToken) {
        console.log(`[APIDACS Security] Level 3 passcode is unclaimed. One-time bootstrap token: ${bootToken}`);
      }
    }
  }

  app.listen(PORT, HOST, () => {
    console.log(`APIDACS Server & Workbench listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start APIDACS server:', err);
  process.exit(1);
});
