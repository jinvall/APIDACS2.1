import fs from 'node:fs';
import path from 'node:path';
import { hashNormalizedContent, resolveContainedPath } from './platform.js';
import { IntegrityRegistry } from './registry.js';
import {
  DependencyRelationshipView,
  DetailedInvestigationPayload,
  FindingSummary,
  Severity,
  SourceCodeContext,
} from './types.js';

function assertRealPathContained(baseDir: string, resolvedTarget: string): boolean {
  const realBase = fs.realpathSync(baseDir);
  if (!fs.existsSync(resolvedTarget)) return true;
  const realTarget = fs.realpathSync(resolvedTarget);
  return realTarget === realBase || realTarget.startsWith(realBase + path.sep);
}

export function readSourceContext(
  projectRoot: string,
  relFilePath: string,
  targetLine: number,
  radius = 6,
): { context: SourceCodeContext | null; note: string | null } {
  if (!relFilePath || relFilePath === '<project>') {
    return {
      context: null,
      note: 'Project-level finding does not map to a single source file.',
    };
  }
  try {
    const resolved = resolveContainedPath(projectRoot, relFilePath);
    if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
      return {
        context: null,
        note: `Referenced file "${relFilePath}" is no longer present in the workspace.`,
      };
    }
    if (!assertRealPathContained(projectRoot, resolved)) {
      return {
        context: null,
        note: 'Blocked source preview because the target resolves outside the active workspace.',
      };
    }
    const stat = fs.statSync(resolved);
    if (stat.size > 1024 * 1024) {
      return {
        context: null,
        note: `Source preview omitted because "${relFilePath}" exceeds 1 MB.`,
      };
    }
    const raw = fs.readFileSync(resolved, 'utf8');
    const fileSha256 = hashNormalizedContent(raw);
    const allLines = raw.replace(/\r\n/g, '\n').split('\n');
    const safeLine = Math.max(1, Math.min(allLines.length, targetLine || 1));
    const startLine = Math.max(1, safeLine - radius);
    const endLine = Math.min(allLines.length, safeLine + radius);

    const lines = [];
    for (let i = startLine; i <= endLine; i++) {
      lines.push({
        lineNumber: i,
        content: allLines[i - 1] ?? '',
        isTarget: i === safeLine,
      });
    }

    return {
      context: {
        filePath: relFilePath,
        startLine,
        endLine,
        targetLine: safeLine,
        fileSha256,
        lines,
      },
      note: null,
    };
  } catch (err) {
    return {
      context: null,
      note: `Unable to read source context: ${(err as Error).message}`,
    };
  }
}

function buildRuleGuidance(finding: FindingSummary): {
  technicalDescription: string;
  rootCause: string;
  whyItMatters: string;
  recommendedSteps: string[];
  summary: string;
} {
  const loc = `${finding.filePath}:${finding.line}`;
  const sym = finding.symbol ? ` "${finding.symbol}"` : '';

  switch (finding.ruleId) {
    case 'DIAGNOSTIC_SUPPRESSION':
      return {
        technicalDescription: `A compiler or linter diagnostic suppression directive was detected at ${loc}. Suppressions hide static-analysis signals without correcting the underlying condition.`,
        rootCause: `An inline suppression directive silences diagnostics on or after line ${finding.line}${sym ? ` near${sym}` : ''}.`,
        whyItMatters: 'Hidden type or lint errors can mask null dereferences, broken contracts, and silent runtime regressions.',
        summary: 'Replace broad suppressions with targeted root-cause fixes, or use a self-verifying @ts-expect-error directive with a clear rationale.',
        recommendedSteps: [
          `Inspect the code immediately below ${loc} to identify the original diagnostic.`,
          'Fix the underlying type, import, or contract mismatch directly.',
          'If suppression is genuinely unavoidable, prefer @ts-expect-error with an explanation so stale suppressions fail when resolved.',
        ],
      };
    case 'SKIPPED_TEST':
      return {
        technicalDescription: `An automated test case at ${loc}${sym} is marked as skipped and does not execute during test runs.`,
        rootCause: 'A skip modifier (.skip or equivalent) bypasses execution of this test.',
        whyItMatters: 'Skipped tests leave behavioral regressions unverified and can silently rot as dependent code changes.',
        summary: 'Re-enable the test and resolve the failure or environment prerequisite preventing it from passing.',
        recommendedSteps: [
          `Review the test implementation at ${loc} and verify why it was skipped.`,
          'Re-enable execution and run the relevant test suite.',
          'Update outdated assertions or remove the test only if the underlying feature was intentionally retired.',
        ],
      };
    case 'EMPTY_TEST':
    case 'TEST_WITHOUT_ASSERTIONS':
      return {
        technicalDescription: `Test integrity issue (${finding.ruleId}) detected at ${loc}${sym}: the test executes without asserting expected behavior.`,
        rootCause: 'The test block either has an empty body or performs operations without any expectation/assertion call.',
        whyItMatters: 'Tests without assertions always pass and create false confidence in code coverage.',
        summary: 'Add real assertions verifying return values, state transitions, or thrown errors matching the intended contract.',
        recommendedSteps: [
          `Identify the exact production behavior exercised by${sym || ` the test at ${loc}`}.`,
          'Add deterministic assertions for both normal output and relevant edge/error cases.',
          'Run the test suite to confirm the new assertions fail when the contract is broken.',
        ],
      };
    case 'CIRCULAR_DEPENDENCY':
      return {
        technicalDescription: `A circular module dependency involving ${loc} was identified in the import dependency graph.`,
        rootCause: `Two or more modules form a directed import cycle${sym ? ` through${sym}` : ''}, coupling initialization order.`,
        whyItMatters: 'Cycles can cause undefined values at module evaluation time, brittle refactoring, and bloated bundle boundaries.',
        summary: 'Extract shared types or pure helpers into an acyclic leaf module and invert runtime dependencies.',
        recommendedSteps: [
          'Trace the full cycle path in the upstream/downstream dependency panels below.',
          'Move shared interfaces/types/constants into a dedicated module that imports neither side of the cycle.',
          'Use dependency injection or event callbacks if both modules must coordinate at runtime.',
        ],
      };
    case 'UNUSED_VARIABLE_DECLARATION':
      return {
        technicalDescription: `Variable${sym} declared at ${loc} has no observed reads across the scanned workspace.`,
        rootCause: `Static AST data-flow analysis found an initializer for${sym || ' this variable'} without downstream read edges.`,
        whyItMatters: 'Unused declarations add maintenance noise and can indicate an incomplete feature where a computed value was never wired in.',
        summary: 'Confirm whether the value was meant to be consumed downstream; otherwise remove it or explicitly mark it as intentionally unused.',
        recommendedSteps: [
          `Check whether${sym || ' this binding'} is intended to feed a return value, UI prop, or API payload.`,
          'If intentionally kept as a placeholder parameter/binding, prefix it with an underscore (_) and document why.',
          'If obsolete, remove the declaration and re-run verification.',
        ],
      };
    case 'ASSIGNED_NOT_PROPAGATED':
    case 'LOG_ONLY_CONSUMPTION':
      return {
        technicalDescription: `Disconnected data flow (${finding.ruleId}) detected for${sym || ' a variable'} at ${loc}. Values are written or logged without propagating into observable application behavior.`,
        rootCause: 'The analyzed value terminates in assignments or logging statements rather than reaching a caller, state store, or response.',
        whyItMatters: 'Disconnected data flows cause features that appear wired while silently dropping user input, configuration, or errors.',
        summary: 'Trace the intended destination and connect the computed value to the real consumer, return path, or output boundary.',
        recommendedSteps: [
          `Inspect the source context at ${loc} and compare with the downstream dependency table.`,
          'Return, persist, or pass the value to the intended component/service.',
          'Add an assertion verifying the end-to-end data flow.',
        ],
      };
    case 'IGNORED_CONFIG_PARAMETER':
      return {
        technicalDescription: `Function parameter${sym} declared at ${loc} is accepted in the signature but never read inside the function body.`,
        rootCause: 'Callers may pass configuration that the implementation silently ignores.',
        whyItMatters: 'Ignored parameters create misleading APIs and cause callers to believe options are active when they have no effect.',
        summary: 'Either wire the parameter into the function behavior or clearly mark/deprecate it in the signature.',
        recommendedSteps: [
          `Inspect callers of the function at ${loc} to see what values are passed.`,
          'Apply the parameter inside the function body if callers rely on it.',
          'Otherwise prefix it with _ or remove it after confirming all call sites.',
        ],
      };
    case 'DEAD_UI_CONTROL':
      return {
        technicalDescription: `A UI control at ${loc}${sym} lacks a verified wired handler connecting it to application state or backend execution.`,
        rootCause: 'Static JSX/handler analysis found no active handler or only a stub/no-op callback attached to the control.',
        whyItMatters: 'Unwired controls frustrate users and mask incomplete feature implementations.',
        summary: 'Connect the control event handler to the real action/controller or disable/remove the placeholder control.',
        recommendedSteps: [
          `Inspect the component rendering at ${loc}.`,
          'Attach the real state update or API invocation with explicit error handling.',
          'Verify end-to-end interaction after wiring.',
        ],
      };
    case 'PARSE_ERROR':
      return {
        technicalDescription: `The parser could not parse ${loc} into a valid syntax tree.`,
        rootCause: 'A syntax error, malformed token, or unsupported language construct prevented full analysis of this file.',
        whyItMatters: 'Unparseable files block compilation and create blind spots in static integrity scanning.',
        summary: 'Resolve the syntax error at the reported line and re-run the integrity scan.',
        recommendedSteps: [
          `Open ${loc} and check brackets, quotes, commas, and TypeScript/JSX syntax around line ${finding.line}.`,
          'Re-run the integrity scan to confirm the parser succeeds and downstream checks run cleanly.',
        ],
      };
    default:
      return {
        technicalDescription: `Rule ${finding.ruleId} (${finding.category}) reported an issue at ${loc}: ${finding.message}`,
        rootCause: `Detected by analyzer "${finding.analyzerId}" during static/compiler evaluation of ${loc}.`,
        whyItMatters: finding.blocking
          ? 'This finding is marked blocking and prevents a clean compliance gate pass until resolved or formally exceptioned.'
          : 'Resolving this issue reduces structural risk and keeps the codebase aligned with integrity rules.',
        summary: 'Review the exact source location, supporting evidence, and dependencies below before planning a targeted correction.',
        recommendedSteps: [
          `Inspect ${loc} and surrounding source context.`,
          'Trace upstream callers and downstream dependencies that could be affected.',
          'Apply the minimal root-cause correction and re-run verification.',
        ],
      };
  }
}

export function buildDetailedInvestigation(
  registry: IntegrityRegistry,
  projectRoot: string,
  finding: FindingSummary,
): DetailedInvestigationPayload {
  const investigations = registry.db
    .prepare('SELECT * FROM investigations WHERE finding_id = ? ORDER BY cycle_number DESC')
    .all(finding.id) as Array<Record<string, unknown>>;

  const evidenceRows = registry.db
    .prepare('SELECT * FROM investigation_evidence WHERE finding_id = ? ORDER BY timestamp DESC')
    .all(finding.id) as Array<Record<string, unknown>>;

  const impactRows = registry.db
    .prepare('SELECT * FROM investigation_impact WHERE finding_id = ? ORDER BY recorded_at DESC')
    .all(finding.id) as Array<Record<string, unknown>>;

  // Real dependency edges touching this file or symbol
  const allEdges = registry.db
    .prepare('SELECT * FROM dependency_edges WHERE project_id = ?')
    .all(finding.projectId) as Array<Record<string, unknown>>;

  const fileNorm = finding.filePath;
  const symNorm = finding.symbol || '';

  const upstreamDependencies: DependencyRelationshipView[] = [];
  const downstreamDependencies: DependencyRelationshipView[] = [];
  const seenEdge = new Set<string>();

  for (const edge of allEdges) {
    const src = String(edge.source_label || '');
    const tgt = String(edge.target_label || '');
    const eFile = String(edge.file_path || '');
    const eType = String(edge.edge_type || '');
    const key = `${src}|${tgt}|${eType}|${eFile}`;
    if (seenEdge.has(key)) continue;

    const matchesTarget =
      (fileNorm !== '<project>' && (tgt === fileNorm || tgt.endsWith(`/${fileNorm}`) || tgt.includes(fileNorm))) ||
      (symNorm.length > 0 && (tgt === symNorm || tgt.endsWith(`.${symNorm}`)));
    const matchesSource =
      (fileNorm !== '<project>' && (eFile === fileNorm || src === fileNorm || src.includes(fileNorm))) ||
      (symNorm.length > 0 && (src === symNorm || src.endsWith(`.${symNorm}`)));

    if (matchesTarget && upstreamDependencies.length < 40) {
      seenEdge.add(key);
      upstreamDependencies.push({
        direction: 'upstream',
        sourceLabel: src,
        targetLabel: tgt,
        edgeType: eType,
        filePath: eFile,
        line: Number(edge.line || 0),
        confidence: String(edge.confidence || 'UNKNOWN'),
        discoveryMethod: String(edge.discovery_method || 'ast'),
      });
    } else if (matchesSource && downstreamDependencies.length < 40) {
      seenEdge.add(key);
      downstreamDependencies.push({
        direction: 'downstream',
        sourceLabel: src,
        targetLabel: tgt,
        edgeType: eType,
        filePath: eFile,
        line: Number(edge.line || 0),
        confidence: String(edge.confidence || 'UNKNOWN'),
        discoveryMethod: String(edge.discovery_method || 'ast'),
      });
    }
  }

  // Real related findings from the registry
  const otherRows = registry.db
    .prepare('SELECT id, rule_id, severity, file_path, line, symbol FROM findings WHERE project_id = ? AND id != ? LIMIT 200')
    .all(finding.projectId, finding.id) as Array<Record<string, unknown>>;

  const upstreamFiles = new Set(upstreamDependencies.map((d) => d.filePath));
  const downstreamFiles = new Set(downstreamDependencies.map((d) => d.targetLabel));

  const relatedFindings: DetailedInvestigationPayload['relatedFindings'] = [];
  for (const row of otherRows) {
    const rFile = String(row.file_path);
    const rSym = row.symbol ? String(row.symbol) : null;
    const rRule = String(row.rule_id);
    let relationship: string | null = null;
    if (rFile === finding.filePath && finding.filePath !== '<project>') {
      relationship = 'Same file';
    } else if (finding.symbol && rSym === finding.symbol) {
      relationship = 'Same symbol';
    } else if (upstreamFiles.has(rFile) || downstreamFiles.has(rFile)) {
      relationship = 'Connected dependency';
    } else if (rRule === finding.ruleId) {
      relationship = 'Same rule pattern';
    }
    if (relationship && relatedFindings.length < 15) {
      relatedFindings.push({
        id: String(row.id),
        ruleId: rRule,
        severity: String(row.severity),
        filePath: rFile,
        line: Number(row.line || 0),
        symbol: rSym,
        relationship,
      });
    }
  }

  const { context: sourceContext, note: sourceContextNote } = readSourceContext(
    projectRoot,
    finding.filePath,
    finding.line,
    6,
  );

  const guidance = buildRuleGuidance(finding);
  const latestInv = investigations[0];
  const rootCause =
    latestInv && typeof latestInv.summary === 'string' && latestInv.summary.trim()
      ? `${guidance.rootCause} Latest investigation recorded: ${latestInv.summary}`
      : guidance.rootCause;

  const possibleCommonCauses: string[] = [];
  const sameRuleCount = relatedFindings.filter((r) => r.relationship === 'Same rule pattern').length;
  const sameFileCount = relatedFindings.filter((r) => r.relationship === 'Same file').length;
  if (sameRuleCount > 0) {
    possibleCommonCauses.push(
      `${sameRuleCount} other finding(s) share rule "${finding.ruleId}", suggesting a recurring pattern or missing lint/type convention.`,
    );
  }
  if (sameFileCount > 0) {
    possibleCommonCauses.push(
      `${sameFileCount} additional finding(s) appear in "${finding.filePath}", indicating this file may need a focused cleanup or refactor.`,
    );
  }
  if (upstreamDependencies.length > 3) {
    possibleCommonCauses.push(
      `High inbound fan-in (${upstreamDependencies.length} upstream edge(s)) increases blast radius if contracts change.`,
    );
  }
  if (possibleCommonCauses.length === 0) {
    possibleCommonCauses.push('No shared systemic cluster detected in the current registry scan.');
  }

  const severityRationale: Record<Severity, string> = {
    [Severity.CRITICAL]: 'Critical risk to build/runtime correctness or security; immediate attention required.',
    [Severity.HIGH]: 'High likelihood of functional defects, broken flows, or masked compilation errors.',
    [Severity.MEDIUM]: 'Moderate maintainability, test-integrity, or architectural coupling risk.',
    [Severity.LOW]: 'Low immediate runtime risk; address during regular hygiene passes.',
    [Severity.INFO]: 'Informational observation recorded for traceability.',
  };

  const confLevel = finding.confidence || (evidenceRows.length >= 2 ? 'HIGH' : evidenceRows.length === 1 ? 'MEDIUM' : 'INSUFFICIENT');
  const confRationale =
    evidenceRows.length > 0
      ? `Backed by ${evidenceRows.length} persisted evidence record(s) from static AST and registry inspection.`
      : 'No automated investigation evidence records exist yet. Run Investigate to collect AST reference traces.';

  const colRow = registry.db
    .prepare('SELECT column_num FROM findings WHERE id = ?')
    .get(finding.id) as { column_num?: number } | undefined;

  const stages = registry.listLatestInvestigationStagesForFinding(finding.id);
  const investigationStatus: DetailedInvestigationPayload['investigationStatus'] =
    !latestInv
      ? 'NOT_RUN'
      : String(latestInv.status) === 'INCOMPLETE' || stages.some((s) => s.status === 'FAILED')
        ? 'INCOMPLETE'
        : 'COMPLETED';
  const affectedModules = Array.from(
    new Set(
      [
        finding.filePath,
        ...upstreamDependencies.map((d) => d.filePath),
        ...downstreamDependencies.map((d) => d.filePath),
      ].filter((p) => p && p !== '<project>'),
    ),
  ).slice(0, 20);

  return {
    findingId: finding.id,
    generatedAt: new Date().toISOString(),
    investigationStatus,
    stages,
    fullTechnicalDescription: guidance.technicalDescription,
    rootCauseInvestigation: rootCause,
    location: {
      filePath: finding.filePath,
      line: finding.line,
      column: Number(colRow?.column_num || 1),
      symbol: finding.symbol,
    },
    sourceContext,
    sourceContextNote,
    upstreamDependencies,
    downstreamDependencies,
    affectedModules,
    relatedFindings,
    possibleCommonCauses,
    severityAssessment: {
      severity: finding.severity,
      blocking: finding.blocking,
      rationale: severityRationale[finding.severity] || 'Severity derived from analyzer rule classification.',
    },
    confidenceAssessment: {
      level: confLevel,
      rationale: confRationale,
    },
    whyItMatters: guidance.whyItMatters,
    supportingEvidence: evidenceRows.map((ev) => ({
      id: String(ev.id),
      evidenceType: String(ev.evidence_type),
      collectionMethod: String(ev.collection_method),
      locationOrSymbol: String(ev.location_or_symbol || ''),
      observation: String(ev.observation),
      stance: String(ev.stance),
      confidence: String(ev.confidence),
      limitations: ev.limitations ? String(ev.limitations) : null,
    })),
    explanatoryRemediation: {
      isExecutableFix: false,
      summary: guidance.summary,
      recommendedSteps: guidance.recommendedSteps,
      caution:
        'Investigation guidance is explanatory only and does not modify project files. Concrete, executable patches require Paid Tier 2 (Suggested Fixes & Remediation) and explicit Level 3 authorization.',
    },
    impactRecords: impactRows,
    investigationRuns: investigations,
  };
}
