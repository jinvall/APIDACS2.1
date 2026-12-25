import fs from 'node:fs';
import path from 'node:path';
import { hashNormalizedContent, resolveContainedPath, stableId } from '../platform.js';
import { IntegrityRegistry } from '../registry.js';
import {
  FindingSummary,
  FixCategory,
  FixFileChange,
  FixProposal,
  FixRiskLevel,
} from '../types.js';
import { computeLineDiff } from './diff.js';

export interface FixProviderContext {
  projectRoot: string;
  registry: IntegrityRegistry;
  finding: FindingSummary;
  dependentComponents: string[];
}

export interface FixProvider {
  readonly id: string;
  readonly categories: FixCategory[];
  supports(finding: FindingSummary): boolean;
  generate(ctx: FixProviderContext): FixProposal[];
}

function readContainedFile(projectRoot: string, relPath: string): { content: string; sha256: string } | null {
  if (!relPath || relPath === '<project>') return null;
  try {
    const resolved = resolveContainedPath(projectRoot, relPath);
    if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) return null;
    const content = fs.readFileSync(resolved, 'utf8');
    return { content, sha256: hashNormalizedContent(content) };
  } catch {
    return null;
  }
}

function makeFileChange(filePath: string, originalContent: string, proposedContent: string): FixFileChange {
  const diff = computeLineDiff(filePath, originalContent, proposedContent, 3);
  const origLines = originalContent.replace(/\r\n/g, '\n').split('\n');
  const sliceStart = Math.max(0, diff.startLine - 1);
  const sliceEnd = Math.min(origLines.length, diff.endLine);
  const originalContext = origLines.slice(sliceStart, sliceEnd).join('\n');

  return {
    filePath,
    originalSha256: hashNormalizedContent(originalContent),
    proposedSha256: hashNormalizedContent(proposedContent),
    originalContext,
    proposedContent,
    startLine: diff.startLine,
    endLine: diff.endLine,
    hunks: diff.hunks,
    unifiedDiff: diff.unifiedDiff,
    additions: diff.additions,
    deletions: diff.deletions,
  };
}

function buildProposal(params: {
  ctx: FixProviderContext;
  providerId: string;
  variantKey: string;
  title: string;
  category: FixCategory;
  changes: FixFileChange[];
  originalContext: string;
  proposedReplacement: string;
  explanation: string;
  expectedOutcome: string;
  potentialSideEffects: string[];
  riskLevel: FixRiskLevel;
  confidenceScore: number;
  manualInterventionRequired: boolean;
  manualGuidance: string | null;
}): FixProposal {
  const now = new Date().toISOString();
  const id = stableId('fixp', params.ctx.finding.id, params.providerId, params.variantKey);
  const affectedFiles = Array.from(
    new Set(
      params.changes.length > 0
        ? params.changes.map((c) => c.filePath)
        : params.ctx.finding.filePath !== '<project>'
          ? [params.ctx.finding.filePath]
          : [],
    ),
  );
  const unifiedDiff = params.changes.map((c) => c.unifiedDiff).filter(Boolean).join('\n\n');

  return {
    id,
    projectId: params.ctx.finding.projectId,
    findingId: params.ctx.finding.id,
    providerId: params.providerId,
    title: params.title,
    category: params.category,
    affectedFiles,
    changes: params.changes,
    originalContext: params.originalContext,
    proposedReplacement: params.proposedReplacement,
    unifiedDiff,
    explanation: params.explanation,
    expectedOutcome: params.expectedOutcome,
    potentialSideEffects: params.potentialSideEffects,
    dependentComponents: params.ctx.dependentComponents,
    riskLevel: params.riskLevel,
    confidenceScore: params.confidenceScore,
    validationStatus: params.manualInterventionRequired ? 'MANUAL_REQUIRED' : 'PENDING',
    validationResult: null,
    manualInterventionRequired: params.manualInterventionRequired,
    manualGuidance: params.manualGuidance,
    status: 'PROPOSED',
    approvedBy: null,
    approvedAt: null,
    rejectedBy: null,
    rejectedAt: null,
    rejectionReason: null,
    createdAt: now,
    updatedAt: now,
  };
}

function getLineSnippet(content: string, lineNum: number, radius = 2): string {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const start = Math.max(0, (lineNum || 1) - 1 - radius);
  const end = Math.min(lines.length, (lineNum || 1) + radius);
  return lines.slice(start, end).join('\n');
}

function preserveLineEnding(original: string, updatedNormalized: string): string {
  return original.includes('\r\n') ? updatedNormalized.replace(/\n/g, '\r\n') : updatedNormalized;
}

/**
 * 1. Diagnostic Suppressions (@ts-ignore -> @ts-expect-error or manual guidance).
 */
export class DiagnosticSuppressionFixProvider implements FixProvider {
  public readonly id = 'provider.diagnostic-suppression';
  public readonly categories: FixCategory[] = ['TYPE_INTERFACE_INCONSISTENCY', 'CONFIGURATION_ERROR'];

  public supports(finding: FindingSummary): boolean {
    return finding.ruleId === 'DIAGNOSTIC_SUPPRESSION';
  }

  public generate(ctx: FixProviderContext): FixProposal[] {
    const file = readContainedFile(ctx.projectRoot, ctx.finding.filePath);
    if (!file) {
      return [
        buildProposal({
          ctx,
          providerId: this.id,
          variantKey: 'missing-file',
          title: 'Manual review required: suppression source unavailable',
          category: 'TYPE_INTERFACE_INCONSISTENCY',
          changes: [],
          originalContext: '',
          proposedReplacement: '',
          explanation: `Source file "${ctx.finding.filePath}" could not be read from the active workspace.`,
          expectedOutcome: 'Developer restores or re-scans the file before attempting remediation.',
          potentialSideEffects: ['No files will be modified automatically.'],
          riskLevel: 'LOW',
          confidenceScore: 0.2,
          manualInterventionRequired: true,
          manualGuidance: `Verify that "${ctx.finding.filePath}" exists in the active workspace and re-run an integrity scan.`,
        }),
      ];
    }

    const lines = file.content.replace(/\r\n/g, '\n').split('\n');
    const idx = Math.max(0, Math.min(lines.length - 1, (ctx.finding.line || 1) - 1));
    const targetLine = lines[idx] ?? '';

    if (targetLine.includes('@ts-ignore')) {
      const updatedLine = targetLine.replace(/@ts-ignore\b/, '@ts-expect-error');
      const nextLines = [...lines];
      nextLines[idx] = updatedLine;
      const proposedContent = preserveLineEnding(file.content, nextLines.join('\n'));
      const change = makeFileChange(ctx.finding.filePath, file.content, proposedContent);
      return [
        buildProposal({
          ctx,
          providerId: this.id,
          variantKey: 'ts-expect-error',
          title: 'Replace @ts-ignore with self-verifying @ts-expect-error',
          category: 'TYPE_INTERFACE_INCONSISTENCY',
          changes: [change],
          originalContext: targetLine,
          proposedReplacement: updatedLine,
          explanation:
            'Replaces an unconditional @ts-ignore suppression with @ts-expect-error so TypeScript automatically alerts you once the underlying type issue is fixed.',
          expectedOutcome: 'Prevents stale permanent suppressions while preserving build behavior until the root type mismatch is resolved.',
          potentialSideEffects: [
            'If the underlying TypeScript error is already resolved, tsc will report an unused @ts-expect-error directive.',
            'Does not eliminate the underlying suppressed type issue itself — manual root-cause fix is still recommended.',
          ],
          riskLevel: 'LOW',
          confidenceScore: 0.88,
          manualInterventionRequired: false,
          manualGuidance: null,
        }),
      ];
    }

    return [
      buildProposal({
        ctx,
        providerId: this.id,
        variantKey: 'manual-suppression',
        title: 'Resolve underlying issue behind diagnostic suppression',
        category: 'CONFIGURATION_ERROR',
        changes: [],
        originalContext: getLineSnippet(file.content, ctx.finding.line, 2),
        proposedReplacement: '',
        explanation:
          'Removing this suppression automatically could break linting or compilation because the suppressed condition is ambiguous without inspecting the specific rule error.',
        expectedOutcome: 'Developer fixes the underlying error and removes the suppression directive cleanly.',
        potentialSideEffects: ['Removing suppressions before fixing root causes can cause CI lint or compiler failures.'],
        riskLevel: 'MEDIUM',
        confidenceScore: 0.45,
        manualInterventionRequired: true,
        manualGuidance: `Inspect ${ctx.finding.filePath}:${ctx.finding.line} ("${targetLine.trim()}"). Remove the suppression temporarily, run the compiler/linter to observe the exact diagnostic, fix that root cause, and leave the suppression removed.`,
      }),
    ];
  }
}

/**
 * 2. Test Integrity (SKIPPED_TEST, EMPTY_TEST, TEST_WITHOUT_ASSERTIONS).
 */
export class TestIntegrityFixProvider implements FixProvider {
  public readonly id = 'provider.test-integrity';
  public readonly categories: FixCategory[] = ['PROJECT_STRUCTURE_INTEGRITY'];

  public supports(finding: FindingSummary): boolean {
    return (
      finding.ruleId === 'SKIPPED_TEST' ||
      finding.ruleId === 'EMPTY_TEST' ||
      finding.ruleId === 'TEST_WITHOUT_ASSERTIONS'
    );
  }

  public generate(ctx: FixProviderContext): FixProposal[] {
    const file = readContainedFile(ctx.projectRoot, ctx.finding.filePath);
    if (!file) return [];

    const lines = file.content.replace(/\r\n/g, '\n').split('\n');
    const idx = Math.max(0, Math.min(lines.length - 1, (ctx.finding.line || 1) - 1));
    const line = lines[idx] ?? '';

    if (ctx.finding.ruleId === 'SKIPPED_TEST' && /\b(it|test|describe)\.skip\s*\(/.test(line)) {
      const updatedLine = line.replace(/\b(it|test|describe)\.skip\s*\(/, '$1(');
      const nextLines = [...lines];
      nextLines[idx] = updatedLine;
      const proposedContent = preserveLineEnding(file.content, nextLines.join('\n'));
      const change = makeFileChange(ctx.finding.filePath, file.content, proposedContent);

      return [
        buildProposal({
          ctx,
          providerId: this.id,
          variantKey: 'unskip-test',
          title: 'Re-enable skipped test case',
          category: 'PROJECT_STRUCTURE_INTEGRITY',
          changes: [change],
          originalContext: line,
          proposedReplacement: updatedLine,
          explanation: 'Removes the .skip modifier so this test executes again and verifies actual behavior.',
          expectedOutcome: 'The SKIPPED_TEST finding is cleared when re-scanned, and CI/local test runs execute this case.',
          potentialSideEffects: [
            'The test may fail immediately if the reason it was originally skipped is still unresolved.',
          ],
          riskLevel: 'MEDIUM',
          confidenceScore: 0.78,
          manualInterventionRequired: false,
          manualGuidance: null,
        }),
      ];
    }

    return [
      buildProposal({
        ctx,
        providerId: this.id,
        variantKey: 'manual-test-assertion',
        title: `Add real behavioral assertions for ${ctx.finding.symbol || 'test case'}`,
        category: 'PROJECT_STRUCTURE_INTEGRITY',
        changes: [],
        originalContext: getLineSnippet(file.content, ctx.finding.line, 3),
        proposedReplacement: '',
        explanation:
          'APIDACS does not fabricate expected test outcomes or placeholder assertions like expect(true).toBe(true).',
        expectedOutcome: 'Meaningful assertions validate the real contract of the code under test.',
        potentialSideEffects: ['No files are modified automatically; assertions must reflect real expected behavior.'],
        riskLevel: 'LOW',
        confidenceScore: 0.5,
        manualInterventionRequired: true,
        manualGuidance: `Review ${ctx.finding.filePath}:${ctx.finding.line} and add deterministic assertions checking return values, state updates, or error handling for the real behavior being tested.`,
      }),
    ];
  }
}

/**
 * 3. Imports & Dependency References (CIRCULAR_DEPENDENCY, UNRESOLVED_DYNAMIC_REFERENCE, TS2307).
 */
export class ImportAndDependencyFixProvider implements FixProvider {
  public readonly id = 'provider.import-dependency';
  public readonly categories: FixCategory[] = ['MISSING_OR_INCORRECT_IMPORT', 'BROKEN_DEPENDENCY_REFERENCE'];

  public supports(finding: FindingSummary): boolean {
    return (
      finding.ruleId === 'CIRCULAR_DEPENDENCY' ||
      finding.ruleId === 'UNRESOLVED_DYNAMIC_REFERENCE' ||
      finding.ruleId === 'TS2307' ||
      finding.ruleId === 'TS2835' ||
      finding.message.includes('Cannot find module')
    );
  }

  public generate(ctx: FixProviderContext): FixProposal[] {
    const file = readContainedFile(ctx.projectRoot, ctx.finding.filePath);

    // Deterministic case: relative TypeScript ESM import missing `.js` extension (verified against actual file on disk)
    if (file && (ctx.finding.ruleId === 'TS2307' || ctx.finding.ruleId === 'TS2835' || ctx.finding.message.includes('Cannot find module'))) {
      const lines = file.content.replace(/\r\n/g, '\n').split('\n');
      const idx = Math.max(0, Math.min(lines.length - 1, (ctx.finding.line || 1) - 1));
      const line = lines[idx] ?? '';
      const importMatch = line.match(/(from\s+['"])(\.\.?\/[^'"]+)(['"])/);
      if (importMatch) {
        const specifier = importMatch[2];
        const hasExt = /\.(?:[mc]?js|tsx?|json)$/.test(specifier);
        if (!hasExt) {
          const importerDir = path.dirname(path.resolve(ctx.projectRoot, ctx.finding.filePath));
          const tsCandidate = path.resolve(importerDir, `${specifier}.ts`);
          const tsxCandidate = path.resolve(importerDir, `${specifier}.tsx`);
          const jsCandidate = path.resolve(importerDir, `${specifier}.js`);
          if (fs.existsSync(tsCandidate) || fs.existsSync(tsxCandidate) || fs.existsSync(jsCandidate)) {
            const fixedSpec = `${specifier}.js`;
            const updatedLine = line.replace(importMatch[0], `${importMatch[1]}${fixedSpec}${importMatch[3]}`);
            const nextLines = [...lines];
            nextLines[idx] = updatedLine;
            const proposedContent = preserveLineEnding(file.content, nextLines.join('\n'));
            const change = makeFileChange(ctx.finding.filePath, file.content, proposedContent);
            return [
              buildProposal({
                ctx,
                providerId: this.id,
                variantKey: 'add-js-extension',
                title: `Add explicit .js extension to relative import "${specifier}"`,
                category: 'MISSING_OR_INCORRECT_IMPORT',
                changes: [change],
                originalContext: line,
                proposedReplacement: updatedLine,
                explanation: `The target module exists on disk for "${specifier}", and adding the explicit .js extension satisfies Node ESM module resolution.`,
                expectedOutcome: 'Resolves the missing-extension import error under TypeScript NodeNext/Node16 ESM resolution.',
                potentialSideEffects: ['Verify bundler/tsconfig moduleResolution compatibility if shared with non-ESM tooling.'],
                riskLevel: 'LOW',
                confidenceScore: 0.9,
                manualInterventionRequired: false,
                manualGuidance: null,
              }),
            ];
          }
        }
      }
    }

    // Architectural cycle or dynamic import — honest manual guidance with real dependency graph edges
    const contextSnippet = file ? getLineSnippet(file.content, ctx.finding.line, 2) : '';
    const depsText =
      ctx.dependentComponents.length > 0
        ? `Connected components observed in registry: ${ctx.dependentComponents.slice(0, 8).join(', ')}.`
        : 'Inspect the dependency graph panel for connected edges.';

    return [
      buildProposal({
        ctx,
        providerId: this.id,
        variantKey: 'manual-dependency-refactor',
        title:
          ctx.finding.ruleId === 'CIRCULAR_DEPENDENCY'
            ? 'Break import cycle by extracting shared module'
            : 'Manually resolve dynamic or missing dependency reference',
        category: 'BROKEN_DEPENDENCY_REFERENCE',
        changes: [],
        originalContext: contextSnippet,
        proposedReplacement: '',
        explanation:
          ctx.finding.ruleId === 'CIRCULAR_DEPENDENCY'
            ? 'Automatically rewriting module boundaries across a circular dependency risks changing initialization order and runtime behavior.'
            : 'Static analysis cannot safely determine the runtime target of an ambiguous or unresolved dependency reference.',
        expectedOutcome: 'Clean acyclic dependency structure with statically traceable imports.',
        potentialSideEffects: ['Moving shared exports can affect import paths across dependent files.'],
        riskLevel: 'HIGH',
        confidenceScore: 0.5,
        manualInterventionRequired: true,
        manualGuidance: `${depsText} For cycles, extract shared types/constants into a new leaf module that imports neither side. For dynamic imports, validate allowed module keys explicitly and avoid unvalidated string concatenation.`,
      }),
    ];
  }
}

/**
 * 4. Package & Configuration Issues (package.json, tsconfig.json, CONFIGURATION_ERROR).
 */
export class PackageConfigFixProvider implements FixProvider {
  public readonly id = 'provider.package-config';
  public readonly categories: FixCategory[] = ['DEPENDENCY_PACKAGE_CONFIG', 'CONFIGURATION_ERROR'];

  public supports(finding: FindingSummary): boolean {
    const lower = finding.filePath.toLowerCase();
    return (
      lower.endsWith('package.json') ||
      lower.endsWith('tsconfig.json') ||
      finding.category === 'CONFIGURATION' ||
      finding.ruleId === 'CONFIGURATION_ERROR'
    );
  }

  public generate(ctx: FixProviderContext): FixProposal[] {
    const file = readContainedFile(ctx.projectRoot, ctx.finding.filePath);
    if (!file) return [];

    // Safe JSON formatting / validation check when tsconfig/package.json has a valid parse
    const snippet = getLineSnippet(file.content, ctx.finding.line, 3);
    let jsonError: string | null = null;
    try {
      JSON.parse(file.content);
    } catch (err) {
      jsonError = (err as Error).message;
    }

    return [
      buildProposal({
        ctx,
        providerId: this.id,
        variantKey: 'manual-config',
        title: jsonError ? 'Fix invalid JSON configuration syntax' : 'Review package/configuration entry manually',
        category: ctx.finding.filePath.endsWith('package.json') ? 'DEPENDENCY_PACKAGE_CONFIG' : 'CONFIGURATION_ERROR',
        changes: [],
        originalContext: snippet,
        proposedReplacement: '',
        explanation: jsonError
          ? `Configuration file failed JSON parsing: ${jsonError}. Automatic rewriting is disabled to avoid guessing intended keys or dependency versions.`
          : 'Configuration changes affect builds, scripts, and runtime resolution across the entire project and require explicit manual confirmation of the intended value.',
        expectedOutcome: 'Valid, consistent package and compiler configuration.',
        potentialSideEffects: ['Incorrect package or tsconfig edits can break builds or dependency resolution.'],
        riskLevel: 'MEDIUM',
        confidenceScore: 0.45,
        manualInterventionRequired: true,
        manualGuidance: jsonError
          ? `Repair the JSON syntax error near line ${ctx.finding.line} in ${ctx.finding.filePath} (${jsonError}).`
          : `Inspect ${ctx.finding.filePath}:${ctx.finding.line}, confirm the intended dependency version or compiler option, update it explicitly, and re-run the integrity scan.`,
      }),
    ];
  }
}

/**
 * 5. Data-flow, unused bindings, and dead UI controls.
 */
export class DataFlowAndUnusedFixProvider implements FixProvider {
  public readonly id = 'provider.data-flow';
  public readonly categories: FixCategory[] = ['PROJECT_STRUCTURE_INTEGRITY', 'TYPE_INTERFACE_INCONSISTENCY'];

  public supports(finding: FindingSummary): boolean {
    return (
      finding.ruleId === 'UNUSED_VARIABLE_DECLARATION' ||
      finding.ruleId === 'IGNORED_CONFIG_PARAMETER' ||
      finding.ruleId === 'ASSIGNED_NOT_PROPAGATED' ||
      finding.ruleId === 'LOG_ONLY_CONSUMPTION' ||
      finding.ruleId === 'DEAD_UI_CONTROL'
    );
  }

  public generate(ctx: FixProviderContext): FixProposal[] {
    const file = readContainedFile(ctx.projectRoot, ctx.finding.filePath);
    if (!file) return [];

    const lines = file.content.replace(/\r\n/g, '\n').split('\n');
    const idx = Math.max(0, Math.min(lines.length - 1, (ctx.finding.line || 1) - 1));
    const line = lines[idx] ?? '';
    const sym = ctx.finding.symbol?.trim();
    const proposals: FixProposal[] = [];

    // Safe non-destructive proposal for local non-exported unused variable declaration
    if (
      ctx.finding.ruleId === 'UNUSED_VARIABLE_DECLARATION' &&
      sym &&
      !sym.startsWith('_') &&
      /^[A-Za-z$][A-Za-z0-9_$]*$/.test(sym)
    ) {
      const declRegex = new RegExp(`^(\\s*)(const|let|var)\\s+(${sym})(\\b)`);
      const isExported = /^\s*export\s+/.test(line);
      if (!isExported && declRegex.test(line)) {
        const updatedLine = line.replace(declRegex, `$1$2 _$3$4`);
        const nextLines = [...lines];
        nextLines[idx] = updatedLine;
        const proposedContent = preserveLineEnding(file.content, nextLines.join('\n'));
        const change = makeFileChange(ctx.finding.filePath, file.content, proposedContent);

        proposals.push(
          buildProposal({
            ctx,
            providerId: this.id,
            variantKey: `prefix-underscore-${sym}`,
            title: `Prefix intentionally unused local variable "${sym}" with underscore`,
            category: 'PROJECT_STRUCTURE_INTEGRITY',
            changes: [change],
            originalContext: line,
            proposedReplacement: updatedLine,
            explanation: `Renames local binding "${sym}" to "_${sym}" to make its intentionally unused status explicit without deleting code or altering side effects.`,
            expectedOutcome: 'Preserves runtime initializer behavior while marking the declaration clearly as unused.',
            potentialSideEffects: [
              'If this variable was meant to be consumed downstream, prefixing hides the omission instead of wiring the feature.',
              'Only safe if no later line reads the original identifier (verified by AST syntax and post-apply re-scan).',
            ],
            riskLevel: 'LOW',
            confidenceScore: 0.72,
            manualInterventionRequired: false,
            manualGuidance: null,
          }),
        );
      }
    }

    // Always include honest manual guidance for wiring/removing the real behavior
    proposals.push(
      buildProposal({
        ctx,
        providerId: this.id,
        variantKey: 'manual-wire-or-remove',
        title:
          ctx.finding.ruleId === 'DEAD_UI_CONTROL'
            ? 'Wire UI control handler to real application action'
            : ctx.finding.ruleId === 'IGNORED_CONFIG_PARAMETER'
              ? `Wire or deprecate ignored parameter "${sym || 'parameter'}"`
              : `Review and connect data flow for "${sym || ctx.finding.ruleId}"`,
        category: 'PROJECT_STRUCTURE_INTEGRITY',
        changes: [],
        originalContext: getLineSnippet(file.content, ctx.finding.line, 2),
        proposedReplacement: '',
        explanation:
          'Determining whether an unused binding or disconnected flow should be wired into business logic or removed requires developer intent. APIDACS never deletes declarations blindly.',
        expectedOutcome: 'Intended behavior is cleanly wired or obsolete code is intentionally removed.',
        potentialSideEffects: ['Removing symbols referenced dynamically or externally can cause runtime errors.'],
        riskLevel: 'MEDIUM',
        confidenceScore: 0.55,
        manualInterventionRequired: true,
        manualGuidance: `Inspect ${ctx.finding.filePath}:${ctx.finding.line}. Confirm whether "${sym || 'this element'}" is part of an incomplete feature (wire it to its consumer/handler) or obsolete code (delete it and re-run verification).`,
      }),
    );

    return proposals;
  }
}

/**
 * 6. Build, Parse, Type, and Structure fallback provider.
 */
export class BuildAndStructureFixProvider implements FixProvider {
  public readonly id = 'provider.build-structure';
  public readonly categories: FixCategory[] = ['BUILD_COMPILATION', 'TYPE_INTERFACE_INCONSISTENCY', 'PROJECT_STRUCTURE_INTEGRITY'];

  public supports(finding: FindingSummary): boolean {
    return (
      finding.ruleId === 'PARSE_ERROR' ||
      finding.ruleId === 'UNREACHABLE_OR_INDIRECT_FUNCTION' ||
      /^TS\d+$/.test(finding.ruleId)
    );
  }

  public generate(ctx: FixProviderContext): FixProposal[] {
    const file = readContainedFile(ctx.projectRoot, ctx.finding.filePath);
    const category: FixCategory =
      ctx.finding.ruleId === 'PARSE_ERROR'
        ? 'BUILD_COMPILATION'
        : /^TS\d+$/.test(ctx.finding.ruleId)
          ? 'TYPE_INTERFACE_INCONSISTENCY'
          : 'PROJECT_STRUCTURE_INTEGRITY';

    return [
      buildProposal({
        ctx,
        providerId: this.id,
        variantKey: 'manual-build-guidance',
        title: `Manual remediation required for ${ctx.finding.ruleId}`,
        category,
        changes: [],
        originalContext: file ? getLineSnippet(file.content, ctx.finding.line, 3) : '',
        proposedReplacement: '',
        explanation:
          ctx.finding.ruleId === 'PARSE_ERROR'
            ? 'Syntax errors cannot be safely auto-repaired without risking altered semantics.'
            : ctx.finding.ruleId === 'UNREACHABLE_OR_INDIRECT_FUNCTION'
              ? 'This function may be invoked dynamically, via framework hooks, or as a public API contract. Automatic removal is disabled.'
              : `Compiler diagnostic ${ctx.finding.ruleId} requires reviewing exact type contracts before modifying code.`,
        expectedOutcome: 'Developer applies the minimal type or structural fix and verifies with a re-scan.',
        potentialSideEffects: ['No files are modified automatically.'],
        riskLevel: category === 'BUILD_COMPILATION' ? 'HIGH' : 'MEDIUM',
        confidenceScore: 0.45,
        manualInterventionRequired: true,
        manualGuidance: `Inspect ${ctx.finding.filePath}:${ctx.finding.line} — ${ctx.finding.message}. Apply the minimal targeted fix and re-run the integrity check to confirm resolution.`,
      }),
    ];
  }
}

export function createDefaultFixProviders(): FixProvider[] {
  return [
    new DiagnosticSuppressionFixProvider(),
    new TestIntegrityFixProvider(),
    new ImportAndDependencyFixProvider(),
    new PackageConfigFixProvider(),
    new DataFlowAndUnusedFixProvider(),
    new BuildAndStructureFixProvider(),
  ];
}
