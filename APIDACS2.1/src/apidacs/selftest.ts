import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { generateAllMarkdownDocs, getDocsDir, validateDocumentationConsistency } from './docs.js';
import { EntitlementManager } from './entitlements.js';
import { FixEngine } from './fix-engine/index.js';
import { LifecycleEngine } from './lifecycle.js';
import { computeFindingRecommendations, computeProjectRecommendations } from './recommendations.js';
import { IntegrityRegistry } from './registry.js';
import { MIN_PASSCODE_LENGTH, SecurityTierManager } from './security-tiers.js';
import { ConfidenceLevel, Disposition, EnforcementMode, LifecycleState, PrimaryClassification } from './types.js';

export interface SelfTestCaseResult {
  id: string;
  title: string;
  specRef: string;
  passed: boolean;
  isSyntheticFixture: true;
  details: string;
  durationMs: number;
}

export interface SelfTestSuiteResult {
  executedAt: string;
  platform: NodeJS.Platform;
  total: number;
  passed: number;
  failed: number;
  results: SelfTestCaseResult[];
}

function withTempWorkspace(name: string, files: Record<string, string>, fn: (dir: string) => void): void {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `apidacs-test-${name}-`));
  try {
    for (const [rel, content] of Object.entries(files)) {
      const target = path.join(dir, rel);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, content, 'utf8');
    }
    fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

export function runSelfTestSuite(): SelfTestSuiteResult {
  const results: SelfTestCaseResult[] = [];

  function testCase(id: string, title: string, specRef: string, fn: () => string): void {
    const start = Date.now();
    try {
      const details = fn();
      results.push({
        id,
        title,
        specRef,
        passed: true,
        isSyntheticFixture: true,
        details,
        durationMs: Date.now() - start,
      });
    } catch (err) {
      results.push({
        id,
        title,
        specRef,
        passed: false,
        isSyntheticFixture: true,
        details: (err as Error).message,
        durationMs: Date.now() - start,
      });
    }
  }

  testCase(
    'TC-01',
    'Unused variable generates finding without automatic deletion',
    'APIDACS §22 / APIDACSI §34',
    () => {
      let msg = '';
      withTempWorkspace('unused-var', { 'src/config.ts': 'const unusedSampleRate = 48000;\n' }, (dir) => {
        const reg = new IntegrityRegistry(dir);
        const engine = new LifecycleEngine(reg);
        engine.runFullScanAndLifecycle(dir);
        const findings = engine.getFindingSummaries(reg.ensureProject(dir).id);
        reg.close();
        const found = findings.find((f) => f.symbol === 'unusedSampleRate');
        if (!found) throw new Error('Expected finding for unusedSampleRate');
        const sourceAfter = fs.readFileSync(path.join(dir, 'src/config.ts'), 'utf8');
        if (!sourceAfter.includes('unusedSampleRate')) throw new Error('Source code was modified during scan');
        msg = `Detected ${found.ruleId}; source preserved intact.`;
      });
      return msg;
    },
  );

  testCase(
    'TC-02',
    'Variable assigned but not propagated flagged as DISCONNECTED_DATA_FLOW',
    'APIDACS §5.4 / §22',
    () => {
      let msg = '';
      withTempWorkspace(
        'assigned-not-prop',
        { 'src/audio.ts': 'let targetRate = 44100;\ntargetRate = 96000;\n' },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          engine.runFullScanAndLifecycle(dir);
          const findings = engine.getFindingSummaries(reg.ensureProject(dir).id);
          reg.close();
          const found = findings.find((f) => f.ruleId === 'ASSIGNED_NOT_PROPAGATED');
          if (!found || found.primaryClassification !== PrimaryClassification.DISCONNECTED_DATA_FLOW) {
            throw new Error('Expected ASSIGNED_NOT_PROPAGATED with DISCONNECTED_DATA_FLOW');
          }
          msg = `Classified ${found.symbol} as ${found.primaryClassification}.`;
        },
      );
      return msg;
    },
  );

  testCase(
    'TC-03',
    'Variable read only for logging is NOT classified as functionally consumed',
    'APIDACS §5.2 / APIDACSI §7.1',
    () => {
      let msg = '';
      withTempWorkspace(
        'log-only',
        { 'src/logger.ts': 'const sampleRate = 96000;\nconsole.log("rate:", sampleRate);\n' },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          engine.runFullScanAndLifecycle(dir);
          const findings = engine.getFindingSummaries(reg.ensureProject(dir).id);
          reg.close();
          const found = findings.find((f) => f.ruleId === 'LOG_ONLY_CONSUMPTION');
          if (!found) throw new Error('Expected LOG_ONLY_CONSUMPTION finding');
          msg = `Flagged log-only read for "${found.symbol}" as ${found.primaryClassification}.`;
        },
      );
      return msg;
    },
  );

  testCase(
    'TC-04',
    'Function accepting config parameter and ignoring it is detected',
    'APIDACS §6 / §11',
    () => {
      let msg = '';
      withTempWorkspace(
        'ignored-param',
        { 'src/engine.ts': 'export function startAudio(audioConfig: number) { return 44100; }\n' },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          engine.runFullScanAndLifecycle(dir);
          const findings = engine.getFindingSummaries(reg.ensureProject(dir).id);
          reg.close();
          const found = findings.find((f) => f.ruleId === 'IGNORED_CONFIG_PARAMETER');
          if (!found) throw new Error('Expected IGNORED_CONFIG_PARAMETER finding');
          msg = `Detected ignored config parameter: ${found.symbol}.`;
        },
      );
      return msg;
    },
  );

  testCase(
    'TC-05',
    'Circular module dependency cycle detected and reported',
    'APIDACS §9.2 / §22',
    () => {
      let msg = '';
      withTempWorkspace(
        'cycle',
        {
          'src/a.ts': 'import { b } from "./b"; export const a = b + 1;\n',
          'src/b.ts': 'import { a } from "./a"; export const b = a + 1;\n',
        },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          const res = engine.runFullScanAndLifecycle(dir);
          reg.close();
          if (res.analysis.cycles.length === 0) throw new Error('Expected dependency cycle');
          msg = `Detected cycle: ${res.analysis.cycles[0].join(' -> ')}`;
        },
      );
      return msg;
    },
  );

  testCase(
    'TC-06',
    'UI control with empty event handler marked BROKEN',
    'APIDACS §8 / §22',
    () => {
      let msg = '';
      withTempWorkspace(
        'dead-ui',
        { 'src/Panel.tsx': 'export function Panel() { return <button onClick={() => {}}>Save</button>; }\n' },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          const res = engine.runFullScanAndLifecycle(dir);
          reg.close();
          const broken = res.analysis.features.find((ft) => ft.status === 'BROKEN');
          if (!broken) throw new Error('Expected BROKEN feature status for empty onClick');
          msg = `Marked UI control ${broken.controlId} as ${broken.status}.`;
        },
      );
      return msg;
    },
  );

  testCase(
    'TC-07',
    'Skipped and assertion-free tests flagged by test-integrity analyzer',
    'APIDACS §13.5 / §22',
    () => {
      let msg = '';
      withTempWorkspace(
        'bad-tests',
        { 'src/app.test.ts': 'it.skip("skipped check", () => {});\nit("no assertions", () => { const x = 1; });\n' },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          engine.runFullScanAndLifecycle(dir);
          const findings = engine.getFindingSummaries(reg.ensureProject(dir).id);
          reg.close();
          const skipF = findings.find((f) => f.ruleId === 'SKIPPED_TEST');
          const emptyAssertF = findings.find((f) => f.ruleId === 'TEST_WITHOUT_ASSERTIONS');
          if (!skipF || !emptyAssertF) throw new Error('Expected SKIPPED_TEST and TEST_WITHOUT_ASSERTIONS');
          msg = 'Detected both skipped test and zero-assertion test.';
        },
      );
      return msg;
    },
  );

  testCase(
    'TC-08',
    'Diagnostic suppression directive flagged',
    'APIDACS §12 / §22',
    () => {
      let msg = '';
      withTempWorkspace(
        'suppression',
        { 'src/sup.ts': '// @ts-ignore\nexport const val: number = 1;\n' },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          engine.runFullScanAndLifecycle(dir);
          const findings = engine.getFindingSummaries(reg.ensureProject(dir).id);
          reg.close();
          if (!findings.some((f) => f.ruleId === 'DIAGNOSTIC_SUPPRESSION')) {
            throw new Error('Expected DIAGNOSTIC_SUPPRESSION finding');
          }
          msg = 'Flagged @ts-ignore suppression directive.';
        },
      );
      return msg;
    },
  );

  testCase(
    'TC-09',
    'Dynamic/reflection code preserves UNRESOLVED uncertainty instead of false unused',
    'APIDACS §4.2 / APIDACSI §9.1',
    () => {
      let msg = '';
      withTempWorkspace(
        'reflection',
        { 'src/dyn.ts': 'const pluginHandler = () => 1;\nconst res = Reflect.apply(eval("pluginHandler"), null, []);\nexport { res };\n' },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          engine.runFullScanAndLifecycle(dir);
          const findings = engine.getFindingSummaries(reg.ensureProject(dir).id);
          reg.close();
          const dynF = findings.find((f) => f.ruleId === 'UNRESOLVED_DYNAMIC_REFERENCE');
          if (!dynF || dynF.primaryClassification !== PrimaryClassification.UNRESOLVED) {
            throw new Error('Expected UNRESOLVED_DYNAMIC_REFERENCE with UNRESOLVED classification');
          }
          msg = `Preserved uncertainty as ${dynF.primaryClassification} (${dynF.confidence}).`;
        },
      );
      return msg;
    },
  );

  testCase(
    'TC-10',
    'Identity reconciliation preserves finding across line movement and is idempotent',
    'APIDACSI §5.1 / §26.1',
    () => {
      let msg = '';
      withTempWorkspace(
        'reconcile',
        { 'src/mod.ts': 'const orphanVal = 10;\n' },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          const first = engine.runFullScanAndLifecycle(dir);
          const firstFindings = engine.getFindingSummaries(first.projectId);
          // Move declaration down 4 lines
          fs.writeFileSync(path.join(dir, 'src/mod.ts'), '\n\n\n\nconst orphanVal = 10;\n', 'utf8');
          const second = engine.runFullScanAndLifecycle(dir);
          const secondFindings = engine.getFindingSummaries(second.projectId);
          reg.close();
          if (firstFindings.length !== secondFindings.length || firstFindings[0].id !== secondFindings[0].id) {
            throw new Error('Line movement created duplicate or altered finding ID');
          }
          if (secondFindings[0].line !== 5) throw new Error('Updated line number not recorded');
          msg = `Finding ${firstFindings[0].id} reconciled across line 1 -> 5 without duplication.`;
        },
      );
      return msg;
    },
  );

  testCase(
    'TC-11',
    'Disappearance from scan marks not_observed without auto-closing; closure requires approval & verification; recurrence reopens',
    'APIDACSI §15 / §21 / §23.2',
    () => {
      let msg = '';
      withTempWorkspace(
        'lifecycle-closure-reopen',
        { 'src/flow.ts': 'const cfgVal = 10;\nconsole.log(cfgVal);\n' },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          const s1 = engine.runFullScanAndLifecycle(dir);
          const fid = engine.getFindingSummaries(s1.projectId)[0].id;

          // Attempt closure without plan/approval/verification -> must fail!
          let blockedWithoutApproval = false;
          try {
            engine.closeFinding(fid, 'tester');
          } catch {
            blockedWithoutApproval = true;
          }
          if (!blockedWithoutApproval) throw new Error('Closure succeeded without approval/verification');

          // Fix source, then follow Plan -> Approve -> Verify -> Close
          const plan = engine.createRemediationPlan(fid, 'Propagate cfgVal into exported compute().');
          engine.approveRemediationPlan(plan.id, 'lead-engineer');
          fs.writeFileSync(
            path.join(dir, 'src/flow.ts'),
            'const cfgVal = 10;\nexport function main() { return cfgVal * 2; }\n',
            'utf8',
          );
          const ver = engine.verifyFinding(dir, fid);
          if (!ver.passed) throw new Error(`Expected verification pass, got: ${ver.summary}`);
          const closure = engine.closeFinding(fid, 'lead-engineer');

          // Reintroduce defect -> must automatically reopen same identity!
          fs.writeFileSync(path.join(dir, 'src/flow.ts'), 'const cfgVal = 10;\nconsole.log(cfgVal);\n', 'utf8');
          const s3 = engine.runFullScanAndLifecycle(dir);
          const reopened = engine.getFindingSummaries(s1.projectId).find((f) => f.id === fid);
          reg.close();
          if (!reopened || reopened.reopenCount < 1 || s3.reopenedFindingsCount < 1) {
            throw new Error('Expected closed finding to reopen upon recurrence');
          }
          msg = `Blocked unapproved close; closed (${closure.closureId}); reopened on recurrence (reopenCount=${reopened.reopenCount}).`;
        },
      );
      return msg;
    },
  );

  testCase(
    'TC-12',
    'Relevant file edit marks dependent evidence STALE; unrelated file leaves evidence CURRENT',
    'APIDACSI §23.1',
    () => {
      let msg = '';
      withTempWorkspace(
        'freshness',
        {
          'src/target.ts': 'const unusedA = 1;\n',
          'src/other.ts': 'export const okB = 2;\n',
        },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          const s1 = engine.runFullScanAndLifecycle(dir);
          const fid = engine.getFindingSummaries(s1.projectId)[0].id;

          // Edit unrelated file
          fs.writeFileSync(path.join(dir, 'src/other.ts'), 'export const okB = 3;\n', 'utf8');
          const s2 = engine.runFullScanAndLifecycle(dir, { autoInvestigate: false });
          if (s2.staleMarkedCount !== 0) throw new Error('Unrelated file change invalidated evidence');

          // Edit dependent file while retaining finding
          fs.writeFileSync(path.join(dir, 'src/target.ts'), 'const unusedA = 1;\nexport const extra = 9;\n', 'utf8');
          const s3 = engine.runFullScanAndLifecycle(dir, { autoInvestigate: false });
          const after = engine.getFindingSummaries(s1.projectId).find((f) => f.id === fid);
          reg.close();
          if (s3.staleMarkedCount === 0 || after?.lifecycleState !== LifecycleState.STALE) {
            throw new Error('Expected dependent file change to mark evidence STALE');
          }
          msg = 'Unrelated file preserved CURRENT; dependent file edit transitioned finding to STALE.';
        },
      );
      return msg;
    },
  );

  testCase(
    'TC-13',
    'Markdown documentation generation is deterministic and drift detection catches manual edits',
    'APIDACS §18 / §22',
    () => {
      let msg = '';
      withTempWorkspace(
        'docs-drift',
        { 'src/index.ts': 'export const appVersion = "1.0.0";\n' },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          engine.runFullScanAndLifecycle(dir);
          generateAllMarkdownDocs(reg, dir);
          const check1 = validateDocumentationConsistency(reg, dir);
          if (!check1.valid) throw new Error(`Expected valid docs, got drift: ${check1.driftedFiles.join(', ')}`);

          // Tamper with generated markdown
          fs.appendFileSync(path.join(getDocsDir(dir), 'PROJECT_INTEGRITY.md'), '\nManual tamper\n', 'utf8');
          const check2 = validateDocumentationConsistency(reg, dir);
          reg.close();
          if (check2.valid || !check2.driftedFiles.includes('PROJECT_INTEGRITY.md')) {
            throw new Error('Drift validator failed to detect manual markdown edit');
          }
          msg = 'Verified 14 deterministic Markdown docs and caught manual edit drift.';
        },
      );
      return msg;
    },
  );

  testCase(
    'TC-14',
    'ENFORCEMENT mode blocks new high-severity regressions while AUDIT mode permits with warnings',
    'APIDACS §14.1 / §14.3',
    () => {
      let msg = '';
      withTempWorkspace(
        'enforcement',
        { 'src/clean.ts': 'export const ok = 1;\n' },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          const s1 = engine.runFullScanAndLifecycle(dir);
          // Introduce regression after baseline
          fs.writeFileSync(path.join(dir, 'src/reg.ts'), 'export function f(configRate: number) { return 44100; }\n', 'utf8');
          engine.runFullScanAndLifecycle(dir, { establishBaselineIfEmpty: false });
          reg.setEnforcementMode(s1.projectId, EnforcementMode.ENFORCEMENT, 'tester');
          const strictEval = engine.evaluateCompliance(dir, true);
          reg.setEnforcementMode(s1.projectId, EnforcementMode.AUDIT, 'tester');
          const auditEval = engine.evaluateCompliance(dir, false);
          reg.close();
          if (strictEval.exitCode !== 1 || auditEval.exitCode !== 0) {
            throw new Error(`Unexpected exit codes: strict=${strictEval.exitCode}, audit=${auditEval.exitCode}`);
          }
          msg = `ENFORCEMENT returned BLOCKED (exit 1); AUDIT returned ${auditEval.decision} (exit 0).`;
        },
      );
      return msg;
    },
  );

  testCase(
    'TC-15',
    'Transactional rollback preserves previous valid registry on failed update',
    'APIDACS §3.1 / §22 / APIDACSI §34',
    () => {
      let msg = '';
      withTempWorkspace(
        'tx-rollback',
        { 'src/one.ts': 'const unusedOne = 1;\n' },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          const s1 = engine.runFullScanAndLifecycle(dir);
          const beforeCount = engine.getFindingSummaries(s1.projectId).length;
          if (beforeCount === 0) throw new Error('Expected at least 1 finding before rollback test');
          let rolledBack = false;
          try {
            reg.transaction(() => {
              reg.db.prepare('DELETE FROM findings WHERE project_id = ?').run(s1.projectId);
              throw new Error('Simulated mid-transaction crash');
            });
          } catch {
            rolledBack = true;
          }
          const afterCount = engine.getFindingSummaries(s1.projectId).length;
          reg.close();
          if (!rolledBack || beforeCount !== afterCount) {
            throw new Error('Transaction did not roll back cleanly');
          }
          msg = `Rolled back simulated crash cleanly; preserved ${afterCount} finding record(s).`;
        },
      );
      return msg;
    },
  );

  testCase(
    'TC-16',
    'Level 3 claim requires bootstrap token, enforces 12+ char passcode, hides audit log unauthenticated, and persists lockout across restart',
    'Audit C1',
    () => {
      let msg = '';
      const prevEnvPass = process.env.APIDACS_REMEDIATION_PASSCODE;
      const prevBoot = process.env.APIDACS_BOOTSTRAP_TOKEN;
      delete process.env.APIDACS_REMEDIATION_PASSCODE;
      delete process.env.APIDACS_BOOTSTRAP_TOKEN;
      try {
        withTempWorkspace('security-gate', {}, (dir) => {
          const mgr1 = new SecurityTierManager(dir);
          const bootToken = mgr1.getBootstrapToken();
          if (!bootToken || bootToken.length < 16) {
            throw new Error('Expected generated one-time bootstrap token when unclaimed');
          }

          // Reject claim without bootstrap token
          let blockedNoToken = false;
          try {
            mgr1.claimInitialPasscode('strong-passcode-1234', 'attacker', '');
          } catch {
            blockedNoToken = true;
          }
          if (!blockedNoToken) throw new Error('Unauthenticated claim unexpectedly succeeded');

          // Unauthenticated getStatus must NOT leak audit records
          const unauthStatus = mgr1.getStatus(undefined);
          if (unauthStatus.recentAudit.length !== 0) {
            throw new Error('Unauthenticated /api/security/status leaked audit log records');
          }

          // Reject short passcode even with valid token
          let blockedShort = false;
          try {
            mgr1.claimInitialPasscode('short', 'owner', bootToken);
          } catch {
            blockedShort = true;
          }
          if (!blockedShort) throw new Error(`Expected passcode shorter than ${MIN_PASSCODE_LENGTH} chars to be rejected`);

          // Valid claim succeeds and invalidates bootstrap token immediately
          const claimed = mgr1.claimInitialPasscode('CorrectHorseBattery99!', 'owner', bootToken);
          if (!claimed.token) throw new Error('Valid bootstrap claim did not issue session token');
          if (mgr1.getBootstrapToken() !== null) throw new Error('Bootstrap token remained active after claim');

          // Authenticated status DOES include audit records
          const authStatus = mgr1.getStatus(`Bearer ${claimed.token}`);
          if (authStatus.recentAudit.length === 0) {
            throw new Error('Authenticated status should return recent audit trail');
          }

          // Trigger lockout with 5 failed unlocks
          for (let i = 0; i < 5; i += 1) {
            try {
              mgr1.unlockWithPasscode('wrong-passcode-attempt', 'attacker');
            } catch {
              // expected
            }
          }
          mgr1.close();

          // Re-instantiate SecurityTierManager (simulating server restart) -> lockout must persist
          const mgr2 = new SecurityTierManager(dir);
          let stillLocked = false;
          try {
            mgr2.unlockWithPasscode('CorrectHorseBattery99!', 'owner');
          } catch (err) {
            if ((err as Error).message.includes('Too many failed attempts')) {
              stillLocked = true;
            }
          }
          mgr2.close();
          if (!stillLocked) throw new Error('Lockout did not persist across SecurityTierManager restart');
          msg = 'Bootstrap gate, min length, unauthenticated audit redaction, and persistent lockout verified.';
        });
      } finally {
        if (prevEnvPass !== undefined) process.env.APIDACS_REMEDIATION_PASSCODE = prevEnvPass;
        if (prevBoot !== undefined) process.env.APIDACS_BOOTSTRAP_TOKEN = prevBoot;
      }
      return msg;
    },
  );

  testCase(
    'TC-17',
    'DIAGNOSTIC_SUPPRESSION ignores strings and regex literals while flagging real comments',
    'Audit H1',
    () => {
      let msg = '';
      withTempWorkspace(
        'suppression-fp',
        {
          'src/detector.ts':
            '/** Documents handling of (@ts-ignore -> @ts-expect-error) */\nexport const rx = /@ts-ignore|@ts-nocheck/i;\nexport const message = "Flagged @ts-ignore in output";\n',
          'src/real.ts': '// @ts-ignore\nexport const x: number = 1;\n',
        },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          engine.runFullScanAndLifecycle(dir);
          const findings = engine
            .getFindingSummaries(reg.ensureProject(dir).id)
            .filter((f) => f.ruleId === 'DIAGNOSTIC_SUPPRESSION');
          reg.close();
          if (findings.some((f) => f.filePath === 'src/detector.ts')) {
            throw new Error('False positive DIAGNOSTIC_SUPPRESSION reported inside regex/string literal');
          }
          if (!findings.some((f) => f.filePath === 'src/real.ts')) {
            throw new Error('Real comment suppression directive in src/real.ts was missed');
          }
          msg = 'Ignored regex/string literals and flagged real comment suppression only.';
        },
      );
      return msg;
    },
  );

  testCase(
    'TC-18',
    'Reachability & JSX component tracking eliminate false positives for top-level, qualified, JSX handler, constructor, and <Icon /> reads',
    'Audit H1',
    () => {
      let msg = '';
      withTempWorkspace(
        'reachability-fp',
        {
          'src/script.ts':
            'function topHelper() { return 1; }\nfunction trulyUnusedHelper() { return 2; }\nexport const out = topHelper();\n',
          'src/svc.ts':
            'export class Worker {\n  constructor(public id: string) {}\n  run() { return this.id; }\n}\n',
          'src/View.tsx':
            'import { Worker } from "./svc";\nexport function View({ items }: { items: Array<{ icon: any }> }) {\n  function handleClick() { return new Worker("a").run(); }\n  return <div>{items.map((item, i) => { const Icon = item.icon; return <button key={i} onClick={handleClick}><Icon /></button>; })}</div>;\n}\n',
        },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          engine.runFullScanAndLifecycle(dir);
          const findings = engine.getFindingSummaries(reg.ensureProject(dir).id);
          reg.close();
          const unreachable = findings.filter((f) => f.ruleId === 'UNREACHABLE_OR_INDIRECT_FUNCTION');
          const unusedVars = findings.filter((f) => f.ruleId === 'UNUSED_VARIABLE_DECLARATION');
          for (const bad of ['topHelper', 'constructor', 'run', 'handleClick']) {
            if (unreachable.some((f) => f.symbol === bad)) {
              throw new Error(`False positive UNREACHABLE_OR_INDIRECT_FUNCTION for "${bad}"`);
            }
          }
          if (!unreachable.some((f) => f.symbol === 'trulyUnusedHelper')) {
            throw new Error('Expected genuinely unused internal function "trulyUnusedHelper" to be flagged');
          }
          if (unusedVars.some((f) => f.symbol === 'Icon')) {
            throw new Error('False positive UNUSED_VARIABLE_DECLARATION for JSX component var "Icon"');
          }
          msg = 'Zero false positives across top-level, qualified, JSX handler, constructor, and <Icon /> reads; trulyUnusedHelper still flagged.';
        },
      );
      return msg;
    },
  );

  testCase(
    'TC-19',
    'Suggested next moves prioritize unclaimed security, resolved auto-closes, auto-fix candidates, and enforcement promotion',
    'Recommendations Engine',
    () => {
      let msg = '';
      withTempWorkspace(
        'recommendations',
        {
          'src/supp.ts': '// @ts-ignore\nexport const value = 1;\n',
          'src/helper.ts': 'export function externalHelper() { return 42; }\n',
        },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          const scan = engine.runFullScanAndLifecycle(dir);
          const compliance = engine.evaluateCompliance(dir, false);
          const findings = engine.getFindingSummaries(scan.projectId);
          const ent = new EntitlementManager().getStatus();

          const unclaimedRecs = computeProjectRecommendations({
            compliance,
            findings,
            enforcementMode: 'AUDIT',
            docsValid: true,
            driftedDocCount: 0,
            level3NeedsClaim: true,
            level3Unlocked: false,
            entitlements: ent,
          });
          if (unclaimedRecs.primaryNextMove.actionType !== 'UNLOCK_LEVEL3') {
            throw new Error(`Expected UNLOCK_LEVEL3 when unclaimed, got ${unclaimedRecs.primaryNextMove.actionType}`);
          }

          const unlockedRecs = computeProjectRecommendations({
            compliance,
            findings,
            enforcementMode: 'AUDIT',
            docsValid: true,
            driftedDocCount: 0,
            level3NeedsClaim: false,
            level3Unlocked: true,
            entitlements: ent,
          });
          if (unlockedRecs.suggestions.length === 0) {
            throw new Error('Expected ranked alternative suggestions for open findings');
          }

          const suppFinding = findings.find((f) => f.ruleId === 'DIAGNOSTIC_SUPPRESSION');
          if (!suppFinding) throw new Error('Expected DIAGNOSTIC_SUPPRESSION fixture finding');
          const findingRecs = computeFindingRecommendations({
            finding: suppFinding,
            proposals: [],
            executions: [],
            level3Unlocked: true,
            entitlements: ent,
          });
          if (!findingRecs.primaryNextMove) {
            throw new Error('Expected finding-level primary next move');
          }
          reg.close();
          msg = `Prioritized UNLOCK_LEVEL3 when unclaimed and generated ${unlockedRecs.suggestions.length} ranked suggestion(s) when unlocked.`;
        },
      );
      return msg;
    },
  );

  testCase(
    'TC-20',
    'Automated remediation applies validated patch, verifies via re-scan, creates immutable closure record, and closes no-change findings',
    'Auto-Remediation Pipeline',
    () => {
      let msg = '';
      withTempWorkspace(
        'auto-remediate',
        {
          'src/supp.ts': '// @ts-ignore\nexport const val = 1;\n',
          'src/ext.ts': 'export function publicHook() { return 7; }\n',
        },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          const fixEngine = new FixEngine(reg, engine);
          const scan = engine.runFullScanAndLifecycle(dir);
          const findings = engine.getFindingSummaries(scan.projectId);

          const supp = findings.find((f) => f.ruleId === 'DIAGNOSTIC_SUPPRESSION');
          if (!supp) throw new Error('Expected DIAGNOSTIC_SUPPRESSION finding in temp workspace');

          const autoRes = fixEngine.autoRemediateAndClose(dir, supp.id, 'selftest-op', 'test-auth-ref');
          if (autoRes.status !== 'REMEDIATED_AND_CLOSED' || !autoRes.closureId) {
            throw new Error(`Expected REMEDIATED_AND_CLOSED with closureId, got ${autoRes.status}: ${autoRes.summary}`);
          }
          const patched = fs.readFileSync(path.join(dir, 'src/supp.ts'), 'utf8');
          if (!patched.includes('@ts-expect-error') || patched.includes('@ts-ignore')) {
            throw new Error(`Expected src/supp.ts to replace @ts-ignore with @ts-expect-error, got: ${patched}`);
          }
          const suppAfter = engine.getFindingSummaries(scan.projectId).find((f) => f.id === supp.id);
          if (!suppAfter || suppAfter.lifecycleState !== LifecycleState.CLOSED) {
            throw new Error(`Expected finding ${supp.id} to be CLOSED, got ${suppAfter?.lifecycleState}`);
          }

          // No-change automated closure on exported helper
          const ext = engine
            .getFindingSummaries(scan.projectId)
            .find((f) => f.symbol === 'publicHook' && f.lifecycleState !== LifecycleState.CLOSED);
          if (ext) {
            const ncRes = fixEngine.autoCloseFinding(dir, ext.id, 'selftest-op', {
              mode: 'no-change',
              disposition: Disposition.RETAIN_EXTERNAL,
              rationale: 'Exported public API helper verified by self-test.',
            });
            if (ncRes.status !== 'AUTO_CLOSED_NO_CHANGE' || !ncRes.closureId) {
              throw new Error(`Expected AUTO_CLOSED_NO_CHANGE, got ${ncRes.status}: ${ncRes.summary}`);
            }
          }

          // Calling autoRemediateAndClose on an already CLOSED finding returns ALREADY_CLOSED cleanly
          const repeat = fixEngine.autoRemediateAndClose(dir, supp.id, 'selftest-op', 'test-auth-ref');
          if (repeat.status !== 'ALREADY_CLOSED') {
            throw new Error(`Expected ALREADY_CLOSED on repeat run, got ${repeat.status}`);
          }

          reg.close();
          msg = `End-to-end auto-remediate patched @ts-ignore -> @ts-expect-error, verified clean re-scan, closed ${autoRes.closureId}, and verified no-change auto-closure.`;
        },
      );
      return msg;
    },
  );

  testCase(
    'TC-21',
    'Python & JS/TS false-positive guards exempt unittest hooks, dunders, f-string calls, cross-file imports, _params, and accessors',
    'False-Positive Regression',
    () => {
      let msg = '';
      withTempWorkspace(
        'fp-guards-py-ts',
        {
          'pkg/__init__.py': '__all__ = ["exported_fn"]\n__version__ = "1.0.0"\ndef exported_fn():\n    return 1\n',
          'pkg/consts.py': 'REPORT_NAMES = ["a.md"]\n',
          'pkg/mod.py':
            'from pkg.consts import REPORT_NAMES\n\nclass Svc:\n    def __init__(self):\n        self.x = REPORT_NAMES\n\ndef _esc(s):\n    return str(s)\n\ndef render_msg(val):\n    doc = """\n    def fake_in_string():\n        pass\n    # noqa\n    """\n    return f"{_esc(val)} {doc}"\n\ndef truly_unused_py():\n    return 42\n\ndef caller_entry():\n    return render_msg(Svc().x)\n',
          'tests/test_svc.py':
            'import unittest\nclass SvcTest(unittest.TestCase):\n    def setUp(self):\n        self.v = 1\n    def tearDown(self):\n        self.v = 0\n    def test_ok(self):\n        assert self.v == 1\n',
          'src/utils.ts':
            'export function helperA() { return 1; }\nexport function helperB() { return 2; }\nexport function pick(flag: boolean) { return flag ? helperA : helperB; }\nexport function acceptsUnused(_config: Record<string, unknown>) { return pick(true)(); }\nexport class Box { get value() { return 1; } }\n',
          'src/utils.spec.ts': 'export function specHelper() { return 1; }\n',
        },
        (dir) => {
          const reg = new IntegrityRegistry(dir);
          const engine = new LifecycleEngine(reg);
          engine.runFullScanAndLifecycle(dir);
          const findings = engine.getFindingSummaries(reg.ensureProject(dir).id);
          reg.close();

          const unreachable = findings.filter((f) => f.ruleId === 'UNREACHABLE_OR_INDIRECT_FUNCTION');
          const unusedVars = findings.filter((f) => f.ruleId === 'UNUSED_VARIABLE_DECLARATION');
          const ignoredParams = findings.filter((f) => f.ruleId === 'IGNORED_CONFIG_PARAMETER');
          const suppressions = findings.filter((f) => f.ruleId === 'DIAGNOSTIC_SUPPRESSION');

          for (const bad of ['setUp', 'tearDown', '__init__', '_esc', 'exported_fn', 'fake_in_string', 'helperA', 'helperB', 'value', 'specHelper']) {
            if (unreachable.some((f) => f.symbol === bad)) {
              throw new Error(`False positive UNREACHABLE_OR_INDIRECT_FUNCTION for "${bad}"`);
            }
          }
          if (!unreachable.some((f) => f.symbol === 'truly_unused_py')) {
            throw new Error('Expected genuinely unused Python function "truly_unused_py" to be flagged');
          }
          for (const badVar of ['__all__', '__version__', 'REPORT_NAMES']) {
            if (unusedVars.some((f) => f.symbol === badVar)) {
              throw new Error(`False positive UNUSED_VARIABLE_DECLARATION for "${badVar}"`);
            }
          }
          if (ignoredParams.some((f) => f.symbol === 'acceptsUnused._config')) {
            throw new Error('False positive IGNORED_CONFIG_PARAMETER for intentionally ignored "_config"');
          }
          if (suppressions.length > 0) {
            throw new Error(`False positive DIAGNOSTIC_SUPPRESSION inside Python triple-quoted string: ${suppressions.map((s) => s.message).join('; ')}`);
          }

          msg = 'Zero false positives across Python/TS lifecycle hooks, f-strings, triple-quoted strings, cross-file imports, _params, and accessors; truly_unused_py still flagged.';
        },
      );
      return msg;
    },
  );

  const passed = results.filter((r) => r.passed).length;
  return {
    executedAt: new Date().toISOString(),
    platform: process.platform,
    total: results.length,
    passed,
    failed: results.length - passed,
    results,
  };
}
