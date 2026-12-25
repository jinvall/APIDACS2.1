import fs from 'node:fs';
import path from 'node:path';
import { parse } from '@babel/parser';
import {
  hashNormalizedContent,
  resolveContainedPath,
  safeSpawn,
  stableId,
  toCanonicalRelativePath,
} from './platform.js';
import { DEFAULT_SCAN_CONFIG, mergeScanConfig, ScanConfig } from './scan-config.js';
import {
  DependencyEdge,
  FeatureRecord,
  FeatureStatus,
  FunctionRecord,
  ProcessingLogInput,
  RawDiagnostic,
  RelationshipConfidence,
  Severity,
  SourceFileRecord,
  TypeRecord,
  VariableLifecycleStage,
  VariableRecord,
} from './types.js';

const CODE_EXTENSIONS = new Set([
  '.ts',
  '.tsx',
  '.js',
  '.jsx',
  '.mjs',
  '.cjs',
  '.py',
  '.json',
  '.html',
  '.css',
]);

export interface TestRecord {
  id: string;
  name: string;
  filePath: string;
  line: number;
  category: string;
  isSkipped: boolean;
  isEmpty: boolean;
  usesMocks: boolean;
  assertionCount: number;
  coveredSymbols: string[];
  lastVerifiedAt: string;
}

export interface AnalysisOutput {
  files: SourceFileRecord[];
  variables: VariableRecord[];
  functions: FunctionRecord[];
  types: TypeRecord[];
  features: FeatureRecord[];
  edges: DependencyEdge[];
  tests: TestRecord[];
  diagnostics: RawDiagnostic[];
  cycles: string[][];
}

interface AstNode {
  type: string;
  loc?: { start: { line: number; column: number }; end: { line: number; column: number } };
  [key: string]: unknown;
}

function walkAst(node: unknown, visitor: (n: AstNode, parent: AstNode | null) => void, parent: AstNode | null = null): void {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const item of node) {
      walkAst(item, visitor, parent);
    }
    return;
  }
  const astNode = node as AstNode;
  if (typeof astNode.type === 'string') {
    visitor(astNode, parent);
    for (const key of Object.keys(astNode)) {
      if (key === 'loc' || key === 'start' || key === 'end' || key === 'extra' || key === 'leadingComments' || key === 'trailingComments') {
        continue;
      }
      walkAst(astNode[key], visitor, astNode);
    }
  }
}

function getCalleeName(callee: AstNode | null | undefined): string | null {
  if (!callee) return null;
  if (callee.type === 'Identifier' && typeof callee.name === 'string') {
    return callee.name;
  }
  if (callee.type === 'MemberExpression') {
    const obj = getCalleeName(callee.object as AstNode);
    const prop =
      callee.property && (callee.property as AstNode).type === 'Identifier'
        ? ((callee.property as AstNode).name as string)
        : null;
    if (obj && prop) return `${obj}.${prop}`;
    return prop || obj;
  }
  return null;
}

function isLoggingCall(name: string | null): boolean {
  if (!name) return false;
  return /^(console\.(log|info|warn|debug|error|trace)|logger\.(log|info|warn|debug|error)|log\.(info|debug|warn|error))$/i.test(
    name,
  );
}

function detectLanguage(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  switch (ext) {
    case '.ts':
    case '.tsx':
      return 'typescript';
    case '.js':
    case '.jsx':
    case '.mjs':
    case '.cjs':
      return 'javascript';
    case '.py':
      return 'python';
    case '.json':
      return 'json';
    case '.html':
      return 'html';
    case '.css':
      return 'css';
    default:
      return 'text';
  }
}

function loadGitIgnorePatterns(projectRoot: string): string[] {
  const giPath = path.join(projectRoot, '.gitignore');
  if (!fs.existsSync(giPath)) return [];
  try {
    return fs
      .readFileSync(giPath, 'utf8')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('#'));
  } catch {
    return [];
  }
}

function isIgnoredByPattern(relPath: string, patterns: string[], excludeSet: Set<string>): boolean {
  const parts = relPath.split('/');
  for (const part of parts) {
    if (excludeSet.has(part)) return true;
  }
  for (const pat of patterns) {
    const clean = pat.replace(/\/$/, '').replace(/^\.\//, '');
    if (!clean) continue;
    if (relPath === clean || relPath.startsWith(`${clean}/`) || parts.includes(clean)) {
      return true;
    }
    if (clean.startsWith('*.') && relPath.endsWith(clean.slice(1))) {
      return true;
    }
  }
  return false;
}

export function discoverSourceFiles(
  projectRoot: string,
  scanConfig?: Partial<ScanConfig>,
  onLog?: (entry: ProcessingLogInput) => void,
): string[] {
  const absRoot = path.resolve(projectRoot);
  const cfg = scanConfig ? mergeScanConfig(DEFAULT_SCAN_CONFIG, scanConfig) : DEFAULT_SCAN_CONFIG;
  const gitIgnore = cfg.respectGitignore ? loadGitIgnorePatterns(absRoot) : [];
  const excludeSet = new Set(cfg.excludedPatterns.filter((p) => !p.includes('/') && !p.startsWith('*.')));
  const allowedExts = new Set(cfg.extensions.length > 0 ? cfg.extensions : Array.from(CODE_EXTENSIONS));
  const maxBytes = cfg.maxFileSizeKb * 1024;
  const collected: string[] = [];
  const seen = new Set<string>();

  let skippedByPattern = 0;
  let skippedByExtension = 0;
  let skippedBySize = 0;

  function maybeCollectFile(fullPath: string): void {
    if (seen.has(fullPath)) return;
    const ext = path.extname(fullPath).toLowerCase();
    if (!allowedExts.has(ext)) {
      skippedByExtension += 1;
      return;
    }
    try {
      const st = fs.statSync(fullPath);
      if (st.size > maxBytes) {
        skippedBySize += 1;
        onLog?.({
          phase: 'FILTERING',
          level: 'WARN',
          filePath: toCanonicalRelativePath(absRoot, fullPath),
          message: `Skipped oversized file (${(st.size / 1024).toFixed(1)} KB > ${cfg.maxFileSizeKb} KB limit)`,
        });
        return;
      }
    } catch {
      return;
    }
    seen.add(fullPath);
    collected.push(fullPath);
  }

  function recurse(dir: string): void {
    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      if (entry.isSymbolicLink() && !cfg.followSymlinks) {
        continue;
      }
      const fullPath = path.join(dir, entry.name);
      const rel = toCanonicalRelativePath(absRoot, fullPath);
      if (isIgnoredByPattern(rel, [...gitIgnore, ...cfg.excludedPatterns], excludeSet)) {
        skippedByPattern += 1;
        continue;
      }
      if (entry.isDirectory()) {
        recurse(fullPath);
      } else if (entry.isFile()) {
        maybeCollectFile(fullPath);
      }
    }
  }

  if (cfg.scopeMode === 'selected-paths' && cfg.includedPaths.length > 0) {
    onLog?.({
      phase: 'DISCOVERY',
      level: 'INFO',
      message: `Scoped traversal targeting ${cfg.includedPaths.length} selected path(s)`,
      details: { includedPaths: cfg.includedPaths },
    });
    for (const relTarget of cfg.includedPaths) {
      try {
        const resolved = resolveContainedPath(absRoot, relTarget);
        if (!fs.existsSync(resolved)) {
          onLog?.({
            phase: 'DISCOVERY',
            level: 'WARN',
            filePath: relTarget,
            message: `Configured target path does not exist: ${relTarget}`,
          });
          continue;
        }
        const st = fs.statSync(resolved);
        if (st.isDirectory()) {
          recurse(resolved);
        } else if (st.isFile()) {
          maybeCollectFile(resolved);
        }
      } catch (err) {
        onLog?.({
          phase: 'DISCOVERY',
          level: 'WARN',
          filePath: relTarget,
          message: `Skipped invalid target path "${relTarget}": ${(err as Error).message}`,
        });
      }
    }
  } else {
    onLog?.({
      phase: 'DISCOVERY',
      level: 'INFO',
      message: `Full workspace traversal started at ${absRoot}`,
      details: { extensions: Array.from(allowedExts), respectGitignore: cfg.respectGitignore },
    });
    recurse(absRoot);
  }

  onLog?.({
    phase: 'FILTERING',
    level: 'INFO',
    message: `Discovery complete: ${collected.length} file(s) queued (${skippedByPattern} excluded, ${skippedByExtension} extension-filtered, ${skippedBySize} oversized)`,
    details: { queued: collected.length, skippedByPattern, skippedByExtension, skippedBySize },
  });

  return collected;
}

function resolveImportTarget(
  projectRoot: string,
  fromRelPath: string,
  specifier: string,
  allRelPaths: Set<string>,
): string | null {
  if (!specifier.startsWith('.')) return null;
  const fromDir = path.posix.dirname(fromRelPath);
  const joined = path.posix.normalize(path.posix.join(fromDir, specifier));
  const candidates = [
    joined,
    `${joined}.ts`,
    `${joined}.tsx`,
    `${joined}.js`,
    `${joined}.jsx`,
    `${joined}.mjs`,
    `${joined}.cjs`,
    joined.replace(/\.js$/, '.ts'),
    joined.replace(/\.js$/, '.tsx'),
    `${joined}/index.ts`,
    `${joined}/index.tsx`,
    `${joined}/index.js`,
  ];
  for (const cand of candidates) {
    if (allRelPaths.has(cand)) return cand;
  }
  return null;
}

function findCycles(adjacency: Map<string, Set<string>>): string[][] {
  const visited = new Set<string>();
  const stack = new Set<string>();
  const pathList: string[] = [];
  const cycles: string[][] = [];
  const seenSignatures = new Set<string>();

  function dfs(node: string): void {
    visited.add(node);
    stack.add(node);
    pathList.push(node);

    const neighbors = adjacency.get(node);
    if (neighbors) {
      for (const next of neighbors) {
        if (!visited.has(next)) {
          dfs(next);
        } else if (stack.has(next)) {
          const idx = pathList.indexOf(next);
          if (idx !== -1) {
            const cycle = [...pathList.slice(idx), next];
            const sig = [...cycle.slice(0, -1)].sort().join('->');
            if (!seenSignatures.has(sig)) {
              seenSignatures.add(sig);
              cycles.push(cycle);
            }
          }
        }
      }
    }

    pathList.pop();
    stack.delete(node);
  }

  for (const node of adjacency.keys()) {
    if (!visited.has(node)) dfs(node);
  }
  return cycles;
}

export function analyzeProject(
  projectRoot: string,
  projectId: string,
  options: {
    runCompilerCheck?: boolean;
    scanConfig?: Partial<ScanConfig>;
    onLog?: (entry: ProcessingLogInput) => void;
  } = {},
): AnalysisOutput {
  const absRoot = path.resolve(projectRoot);
  const cfg = options.scanConfig ? mergeScanConfig(DEFAULT_SCAN_CONFIG, options.scanConfig) : DEFAULT_SCAN_CONFIG;
  const onLog = options.onLog;
  const now = new Date().toISOString();
  const absFiles = discoverSourceFiles(absRoot, cfg, onLog);

  const files: SourceFileRecord[] = [];
  const variables: VariableRecord[] = [];
  const functions: FunctionRecord[] = [];
  const types: TypeRecord[] = [];
  const features: FeatureRecord[] = [];
  const edges: DependencyEdge[] = [];
  const tests: TestRecord[] = [];
  const diagnostics: RawDiagnostic[] = [];

  const fileContentMap = new Map<string, string>();
  const allRelPaths = new Set<string>();

  for (const absFile of absFiles) {
    const relPath = toCanonicalRelativePath(absRoot, absFile);
    allRelPaths.add(relPath);
    const content = fs.readFileSync(absFile, 'utf8');
    fileContentMap.set(relPath, content);
    const sha256 = hashNormalizedContent(content);
    const lines = content.split(/\r?\n/);
    const ext = path.extname(relPath).toLowerCase();
    const baseName = path.posix.basename(relPath);
    const isTest =
      /\.(test|spec)\.(ts|tsx|js|jsx|mjs|cjs|py)$/i.test(relPath) ||
      relPath.includes('__tests__/') ||
      /(^|\/)tests?\//i.test(relPath) ||
      /(^|\/)(?:[\w-]+-)?selftest\.(ts|tsx|js|jsx|py)$/i.test(relPath) ||
      /^test_.*\.py$/i.test(baseName) ||
      /.*_test\.py$/i.test(baseName) ||
      baseName.toLowerCase() === 'conftest.py';
    const isConfig =
      ext === '.json' ||
      relPath.endsWith('vite.config.ts') ||
      relPath.endsWith('tsconfig.json') ||
      relPath.startsWith('.env');
    const isGenerated = content.includes('@generated') || relPath.includes('.gen.');

    files.push({
      id: stableId('file', projectId, relPath),
      projectId,
      path: relPath,
      language: detectLanguage(relPath),
      sha256,
      lineCount: lines.length,
      sizeBytes: Buffer.byteLength(content, 'utf8'),
      isTest,
      isConfig,
      isGenerated,
      lastScannedAt: now,
    });
  }

  // Track global symbol exports, backend routes, and cross-file references
  const exportedSymbolsByFile = new Map<string, Set<string>>();
  const importedSymbolsByTargetFile = new Map<string, Set<string>>();
  const backendEndpoints = new Map<string, { filePath: string; line: number; method: string; handler: string }>();
  const allCallNamesGlobal = new Map<string, string[]>();
  const testCoveredSymbolsGlobal = new Map<string, string[]>();
  const fileAdjacency = new Map<string, Set<string>>();
  const fileIsTestByPath = new Map<string, boolean>(files.map((f) => [f.path, f.isTest]));
  const pythonAllExportsByFile = new Map<string, Set<string>>();
  const pythonDeclaredFnsByFile = new Map<string, Set<string>>();
  const pythonCodeLinesByFile = new Map<string, string[]>();
  const pendingPythonUnusedVars: Array<{
    variable: VariableRecord;
    filePath: string;
    line: number;
  }> = [];

  // Pass 1: Parse every file cleanly
  for (const fileRec of files) {
    const fileStart = Date.now();
    const content = fileContentMap.get(fileRec.path) || '';
    const lang = fileRec.language;

    // Helper to record both qualified (e.g. engine.closeFinding) and unqualified (closeFinding) call/reference sites
    const recordCallSite = (rawName: string | null | undefined, locLine: number): void => {
      if (!rawName) return;
      const loc = `${fileRec.path}:${locLine}`;
      const recordOne = (name: string) => {
        if (!name) return;
        let list = allCallNamesGlobal.get(name);
        if (!list) {
          list = [];
          allCallNamesGlobal.set(name, list);
        }
        list.push(loc);
      };
      recordOne(rawName);
      if (rawName.includes('.')) {
        const tail = rawName.split('.').pop();
        if (tail) recordOne(tail);
      }
    };

    const emitSuppressionDiagnostic = (
      token: string,
      lineNum: number,
      colNum: number,
      snippet: string,
      options?: { ruleCode?: string | null; hasJustification?: boolean },
    ): void => {
      const ruleCode = options?.ruleCode?.trim() || null;
      const displayToken = ruleCode ? `${token} (${ruleCode})` : token;
      const hasJustification = Boolean(options?.hasJustification);
      const isTargetedJustified = Boolean(ruleCode && hasJustification);
      diagnostics.push({
        analyzerId: 'apidacs-ast',
        analyzerVersion: '1.0.0',
        ruleId: 'DIAGNOSTIC_SUPPRESSION',
        category: 'suppression',
        message: isTargetedJustified
          ? `Targeted suppression "${displayToken}" has inline justification; verify it remains necessary.`
          : `Diagnostic suppression directive "${displayToken}" detected; requires documented justification or removal.`,
        filePath: fileRec.path,
        symbol: ruleCode ? `${token.replace(/\s+/g, ' ').trim()}: ${ruleCode}` : token,
        line: lineNum,
        column: colNum,
        severity: isTargetedJustified ? Severity.LOW : Severity.MEDIUM,
        blocking: false,
        fingerprint: stableId('fp', projectId, 'DIAGNOSTIC_SUPPRESSION', fileRec.path, token, ruleCode || '', String(lineNum)),
        structuralKey: `${fileRec.path}::suppression::${token}::${ruleCode || 'blanket'}::${lineNum}`,
        payload: {
          directive: token,
          ruleCode,
          hasJustification,
          lineText: snippet.trim(),
        },
      });
    };

    if (lang === 'python') {
      const stripped = stripPythonStringsAndComments(content);
      pythonCodeLinesByFile.set(fileRec.path, stripped.codeLines);
      if (!fileAdjacency.has(fileRec.path)) fileAdjacency.set(fileRec.path, new Set());
      // Only inspect genuine Python comment segments (never inside triple-quoted strings) for suppression directives
      if (cfg.analyzers.suppressions) {
        for (const comment of stripped.comments) {
          const match = comment.text.match(
            /(#\s*type:\s*ignore)(?:\s*\[([^\]]+)\])?|(#\s*noqa)(?:\s*:\s*([A-Za-z0-9_,\s-]+))?/i,
          );
          if (match) {
            const token = match[1] || match[3];
            const rawCodes = (match[2] || match[4] || '').trim();
            // Stop rule code list before inline justification markers (`--`, `—`, `#`, etc.)
            const ruleCode = rawCodes ? rawCodes.split(/\s+(?:--|—|-|because|reason:)\s*/i)[0].trim() : null;
            const afterMatch = comment.text.slice((match.index ?? 0) + match[0].length);
            const hasJustification =
              /(?:--|—|because|reason:)/i.test(comment.text) || afterMatch.trim().length >= 8;
            emitSuppressionDiagnostic(token, comment.line, comment.column, comment.text, {
              ruleCode: ruleCode || null,
              hasJustification,
            });
          }
        }
      }
      if (cfg.analyzers.pythonScanner) {
        analyzePythonFile(
          projectId,
          fileRec,
          content,
          stripped.codeLines,
          now,
          variables,
          functions,
          types,
          edges,
          diagnostics,
          tests,
          allRelPaths,
          fileAdjacency,
          importedSymbolsByTargetFile,
          recordCallSite,
          testCoveredSymbolsGlobal,
          pythonAllExportsByFile,
          pythonDeclaredFnsByFile,
          pendingPythonUnusedVars,
        );
        onLog?.({
          phase: 'PARSING',
          level: 'DEBUG',
          filePath: fileRec.path,
          durationMs: Date.now() - fileStart,
          message: `Parsed Python module (${fileRec.lineCount} lines)`,
        });
      }
      continue;
    }

    if (lang !== 'typescript' && lang !== 'javascript') {
      onLog?.({
        phase: 'PARSING',
        level: 'DEBUG',
        filePath: fileRec.path,
        durationMs: Date.now() - fileStart,
        message: `Indexed ${lang.toUpperCase()} asset (${fileRec.lineCount} lines)`,
      });
      continue;
    }

    let ast: AstNode;
    try {
      ast = parse(content, {
        sourceType: 'unambiguous',
        errorRecovery: true,
        attachComment: true,
        plugins: ['typescript', 'jsx', 'decorators'],
      }) as unknown as AstNode;
    } catch (err) {
      diagnostics.push({
        analyzerId: 'apidacs-ast',
        analyzerVersion: '1.0.0',
        ruleId: 'PARSE_ERROR',
        category: 'syntax',
        message: `AST parser failed: ${(err as Error).message}`,
        filePath: fileRec.path,
        symbol: null,
        line: 1,
        column: 1,
        severity: Severity.HIGH,
        blocking: true,
        fingerprint: stableId('fp', projectId, 'PARSE_ERROR', fileRec.path),
        structuralKey: `${fileRec.path}::parse_error`,
        payload: { error: (err as Error).message },
      });
      continue;
    }

    // Scan ONLY genuine JS/TS AST comments (never string literals, template literals, or regex literals)
    if (cfg.analyzers.suppressions && Array.isArray(ast.comments)) {
      for (const rawComment of ast.comments as Array<{ value?: string; loc?: { start: { line: number; column: number } } }>) {
        if (typeof rawComment?.value !== 'string') continue;
        const baseLine = rawComment.loc?.start.line ?? 1;
        const baseCol = (rawComment.loc?.start.column ?? 0) + 1;
        const commentLines = rawComment.value.split(/\r?\n/);
        commentLines.forEach((cLine, offset) => {
          const match = cLine.match(/^\s*\*?\s*(@ts-ignore|@ts-nocheck|eslint-disable[^\s*]*)(.*)$/i);
          if (match) {
            const token = match[1];
            const trailing = (match[2] || '').trim();
            const isEslint = /^eslint-disable/i.test(token);
            const rulePart = isEslint ? trailing.split(/\s+(?:--|—)\s*/)[0].trim() : '';
            const hasJustification = /(?:--|—|because|reason:)/i.test(trailing);
            emitSuppressionDiagnostic(token, baseLine + offset, offset === 0 ? baseCol : 1, cLine, {
              ruleCode: rulePart || null,
              hasJustification,
            });
          }
        });
      }
    }

    const fileExports = new Set<string>();
    exportedSymbolsByFile.set(fileRec.path, fileExports);
    if (!fileAdjacency.has(fileRec.path)) fileAdjacency.set(fileRec.path, new Set());

    // Local tracking maps for this file
    const localVars = new Map<string, VariableRecord>();
    const localFunctions = new Map<string, FunctionRecord>();
    const uiBindingsInFile: Array<{
      component: string;
      controlId: string;
      eventHandler: string;
      line: number;
      handlerBodyCalls: string[];
      endpointsReferenced: string[];
      isNoOp: boolean;
    }> = [];
    const fetchEndpointsInFile: string[] = [];
    let hasReflectionOrDynamic = false;

    walkAst(ast, (node, parent) => {
      const line = node.loc?.start.line ?? 1;
      const column = node.loc?.start.column ?? 0;

      // 1. Imports -> File dependency graph
      if (node.type === 'ImportDeclaration') {
        const source = node.source as AstNode | undefined;
        const spec = source && typeof source.value === 'string' ? source.value : null;
        if (spec) {
          const targetFile = resolveImportTarget(absRoot, fileRec.path, spec, allRelPaths);
          const targetId = targetFile ? stableId('file', projectId, targetFile) : stableId('pkg', projectId, spec);
          const targetLabel = targetFile || spec;

          const specifiers = (node.specifiers as AstNode[] | undefined) || [];
          const isTypeOnlyImport =
            node.importKind === 'type' ||
            (specifiers.length > 0 && specifiers.every((sp) => sp.importKind === 'type'));

          if (targetFile) {
            // Only runtime imports participate in circular module dependency detection.
            if (!isTypeOnlyImport) {
              fileAdjacency.get(fileRec.path)?.add(targetFile);
            }
            if (!importedSymbolsByTargetFile.has(targetFile)) {
              importedSymbolsByTargetFile.set(targetFile, new Set());
            }
            for (const sp of specifiers) {
              const imported = sp.imported as AstNode | undefined;
              if (imported && typeof imported.name === 'string') {
                importedSymbolsByTargetFile.get(targetFile)?.add(imported.name);
              } else if (sp.type === 'ImportDefaultSpecifier') {
                importedSymbolsByTargetFile.get(targetFile)?.add('default');
              } else if (sp.type === 'ImportNamespaceSpecifier') {
                importedSymbolsByTargetFile.get(targetFile)?.add('*');
              }
            }
          }

          edges.push({
            id: stableId('edge', projectId, fileRec.path, targetLabel, String(line)),
            projectId,
            sourceId: fileRec.id,
            sourceLabel: fileRec.path,
            targetId,
            targetLabel,
            edgeType: 'FILE_IMPORT',
            filePath: fileRec.path,
            line,
            confidence: RelationshipConfidence.CONFIRMED,
            discoveryMethod: isTypeOnlyImport ? 'babel-ast-type-import' : 'babel-ast-import',
            lastVerifiedAt: now,
          });
        }
      }

      // Dynamic import / Reflection detection
      if (
        node.type === 'Import' ||
        (node.type === 'Identifier' && (node.name === 'eval' || node.name === 'Reflect' || node.name === 'Proxy'))
      ) {
        hasReflectionOrDynamic = true;
      }

      // 2. Exports
      if (node.type === 'ExportNamedDeclaration' || node.type === 'ExportDefaultDeclaration') {
        const decl = node.declaration as AstNode | undefined;
        if (decl) {
          if (decl.type === 'FunctionDeclaration' && (decl.id as AstNode | undefined)?.name) {
            fileExports.add((decl.id as AstNode).name as string);
          } else if (decl.type === 'ClassDeclaration' && (decl.id as AstNode | undefined)?.name) {
            fileExports.add((decl.id as AstNode).name as string);
          } else if (decl.type === 'VariableDeclaration') {
            for (const d of (decl.declarations as AstNode[]) || []) {
              const idNode = d.id as AstNode | undefined;
              if (idNode?.type === 'Identifier' && typeof idNode.name === 'string') {
                fileExports.add(idNode.name);
              }
            }
          } else if (decl.type === 'Identifier' && typeof decl.name === 'string') {
            fileExports.add(decl.name);
          }
        }
        const specifiers = (node.specifiers as AstNode[] | undefined) || [];
        for (const sp of specifiers) {
          const exported = sp.exported as AstNode | undefined;
          if (exported && typeof exported.name === 'string') {
            fileExports.add(exported.name);
          }
        }
        if (node.type === 'ExportDefaultDeclaration') {
          fileExports.add('default');
        }
      }

      // 3. Variable declarations
      if (node.type === 'VariableDeclarator') {
        const idNode = node.id as AstNode | undefined;
        if (idNode?.type === 'Identifier' && typeof idNode.name === 'string') {
          const varName = idNode.name;
          const kind =
            parent && parent.type === 'VariableDeclaration' && typeof parent.kind === 'string'
              ? (parent.kind as 'const' | 'let' | 'var')
              : 'const';
          const initNode = node.init as AstNode | undefined;
          // Skip arrow functions / function expressions here (captured in Functions)
          if (initNode && (initNode.type === 'ArrowFunctionExpression' || initNode.type === 'FunctionExpression')) {
            return;
          }
          const initVal = initNode ? summarizeAstExpr(initNode) : null;
          const typeAnn = extractTypeAnnotation(idNode);
          const isExported = fileExports.has(varName);
          const rec: VariableRecord = {
            id: stableId('var', projectId, fileRec.path, varName, String(line)),
            projectId,
            name: varName,
            filePath: fileRec.path,
            scope: 'module',
            line,
            column,
            typeAnnotation: typeAnn,
            visibility: isExported ? 'exported' : 'local',
            mutability: kind,
            initialValue: initVal,
            initLocations: initNode ? [`${fileRec.path}:${line}`] : [],
            assignLocations: [],
            readLocations: [],
            logOnlyReads: [],
            passedToCalls: [],
            transformations: [],
            destinations: [],
            intendedConsumer: inferIntendedConsumer(varName, fileRec.path),
            actualConsumer: null,
            relatedFunctions: [],
            relatedFeatures: [],
            lifecycleStage: initNode ? VariableLifecycleStage.INITIALIZED : VariableLifecycleStage.DECLARED,
            confidence: RelationshipConfidence.CONFIRMED,
          };
          localVars.set(varName, rec);
        }
      }

      // 4. Functions & Methods
      if (
        node.type === 'FunctionDeclaration' ||
        node.type === 'ClassMethod' ||
        (node.type === 'VariableDeclarator' &&
          node.init &&
          ((node.init as AstNode).type === 'ArrowFunctionExpression' ||
            (node.init as AstNode).type === 'FunctionExpression'))
      ) {
        const fnNode =
          node.type === 'VariableDeclarator' ? (node.init as AstNode) : node;
        const fnName =
          node.type === 'VariableDeclarator'
            ? ((node.id as AstNode)?.name as string | undefined)
            : node.type === 'ClassMethod'
              ? ((node.key as AstNode)?.name as string | undefined)
              : ((node.id as AstNode)?.name as string | undefined);
        if (!fnName) return;

        const paramNodes = (fnNode.params as AstNode[] | undefined) || [];
        const bodyIdentifiers = new Set<string>();
        const callees: string[] = [];
        let hasSideEffects = false;

        walkAst(fnNode.body, (inner) => {
          if (inner.type === 'Identifier' && typeof inner.name === 'string') {
            bodyIdentifiers.add(inner.name);
          }
          if (inner.type === 'AssignmentExpression' || inner.type === 'UpdateExpression') {
            hasSideEffects = true;
          }
          if (inner.type === 'CallExpression') {
            const cName = getCalleeName(inner.callee as AstNode);
            if (cName) {
              callees.push(cName);
              recordCallSite(cName, inner.loc?.start.line ?? line);
            }
          }
        });

        const params = paramNodes
          .map((p) => {
            const pName =
              p.type === 'Identifier'
                ? (p.name as string)
                : p.type === 'AssignmentPattern' && (p.left as AstNode)?.type === 'Identifier'
                  ? ((p.left as AstNode).name as string)
                  : null;
            if (!pName) return null;
            return {
              name: pName,
              type: extractTypeAnnotation(p),
              used: bodyIdentifiers.has(pName),
            };
          })
          .filter((p): p is { name: string; type: string; used: boolean } => p !== null);

        const ignoresConfigParam = params.some(
          (p) => !p.used && !p.name.startsWith('_') && /config|setting|option|rate|mode|theme|policy/i.test(p.name),
        );

        const isAccessor =
          node.type === 'ClassMethod' && (node.kind === 'get' || node.kind === 'set');

        const isFrameworkHook =
          fnName === 'constructor' ||
          isAccessor ||
          /^(use[A-Z]|App|main|render)/.test(fnName) ||
          /^(componentDidMount|componentDidUpdate|componentWillUnmount|shouldComponentUpdate|getDerivedStateFromProps|getSnapshotBeforeUpdate|componentDidCatch|connectedCallback|disconnectedCallback|attributeChangedCallback|adoptedCallback|handleEvent|toJSON|toString|valueOf)$/.test(
            fnName,
          ) ||
          fileRec.path.endsWith('App.tsx') ||
          fileRec.path.endsWith('server.ts');

        const fnRec: FunctionRecord = {
          id: stableId('fn', projectId, fileRec.path, fnName, String(line)),
          projectId,
          name: fnName,
          filePath: fileRec.path,
          declaringScope: 'module',
          line,
          visibility: fileExports.has(fnName) ? 'exported' : 'internal',
          parameters: params,
          returnType: extractReturnType(fnNode),
          callers: [],
          callees: Array.from(new Set(callees)),
          hasSideEffects,
          isExported: fileExports.has(fnName),
          isFrameworkHook,
          ignoresConfigParam,
          returnValueDiscardedCount: 0,
          testReferences: [],
          verificationStatus: 'UNVERIFIED',
        };
        localFunctions.set(fnName, fnRec);
        functions.push(fnRec);

        // Emit FUNCTION_CALL edges
        for (const callee of fnRec.callees) {
          edges.push({
            id: stableId('edge_fn', projectId, fnRec.id, callee),
            projectId,
            sourceId: fnRec.id,
            sourceLabel: `${fnName}()`,
            targetId: stableId('sym', projectId, callee),
            targetLabel: `${callee}()`,
            edgeType: 'FUNCTION_CALL',
            filePath: fileRec.path,
            line,
            confidence: RelationshipConfidence.CONFIRMED,
            discoveryMethod: 'babel-ast-call',
            lastVerifiedAt: now,
          });
        }

        // Flag ignored configuration parameters immediately
        if (ignoresConfigParam) {
          for (const p of params.filter((pr) => !pr.used && !pr.name.startsWith('_') && /config|setting|option|rate|mode|theme|policy/i.test(pr.name))) {
            diagnostics.push({
              analyzerId: 'apidacs-ast',
              analyzerVersion: '1.0.0',
              ruleId: 'IGNORED_CONFIG_PARAMETER',
              category: 'data-flow',
              message: `Function "${fnName}" accepts parameter "${p.name}" but never reads or propagates it.`,
              filePath: fileRec.path,
              symbol: `${fnName}.${p.name}`,
              line,
              column,
              severity: Severity.HIGH,
              blocking: false,
              fingerprint: stableId('fp', projectId, 'IGNORED_CONFIG_PARAMETER', fileRec.path, fnName, p.name),
              structuralKey: `${fileRec.path}::${fnName}::ignored_param::${p.name}`,
              payload: { functionName: fnName, parameter: p.name },
              relatedElementId: fnRec.id,
            });
          }
        }
      }

      // 5. Types, Interfaces, Classes, Enums
      if (
        node.type === 'TSInterfaceDeclaration' ||
        node.type === 'TSTypeAliasDeclaration' ||
        node.type === 'TSEnumDeclaration' ||
        node.type === 'ClassDeclaration'
      ) {
        const typeName = (node.id as AstNode | undefined)?.name as string | undefined;
        if (!typeName) return;
        const kindMap: Record<string, TypeRecord['kind']> = {
          TSInterfaceDeclaration: 'interface',
          TSTypeAliasDeclaration: 'type',
          TSEnumDeclaration: 'enum',
          ClassDeclaration: 'class',
        };
        const members: Array<{ name: string; type: string; optional: boolean }> = [];
        const bodyItems =
          ((node.body as AstNode | undefined)?.body as AstNode[] | undefined) ||
          ((node.typeAnnotation as AstNode | undefined)?.members as AstNode[] | undefined) ||
          [];
        for (const m of bodyItems) {
          const mName = (m.key as AstNode)?.name as string | undefined;
          if (mName) {
            members.push({
              name: mName,
              type: extractTypeAnnotation(m),
              optional: Boolean(m.optional),
            });
          }
        }

        types.push({
          id: stableId('type', projectId, fileRec.path, typeName, String(line)),
          projectId,
          name: typeName,
          kind: kindMap[node.type] || 'type',
          filePath: fileRec.path,
          line,
          isExported: fileExports.has(typeName),
          extendsList: [],
          implementsList: [],
          members,
          consumers: [],
        });
      }

      // 6. Global call expressions (including top-level calls), callback refs, and backend HTTP endpoints
      if (node.type === 'CallExpression') {
        const cName = getCalleeName(node.callee as AstNode);
        const args = (node.arguments as AstNode[] | undefined) || [];
        if (cName) {
          recordCallSite(cName, line);
        }
        // Track identifier callbacks passed as arguments (e.g. items.map(formatItem), addEventListener('x', onEvt))
        for (const arg of args) {
          if (arg?.type === 'Identifier' && typeof arg.name === 'string') {
            recordCallSite(arg.name, line);
          } else if (arg?.type === 'MemberExpression') {
            const refName = getCalleeName(arg);
            if (refName) recordCallSite(refName, line);
          }
        }
        if (cName && /^(app|router)\.(get|post|put|patch|delete)$/i.test(cName) && args.length >= 2) {
          const routeArg = args[0];
          if (routeArg?.type === 'StringLiteral' && typeof routeArg.value === 'string') {
            const method = cName.split('.')[1].toUpperCase();
            backendEndpoints.set(`${method} ${routeArg.value}`, {
              filePath: fileRec.path,
              line,
              method,
              handler: cName,
            });
            backendEndpoints.set(routeArg.value, {
              filePath: fileRec.path,
              line,
              method,
              handler: cName,
            });
          }
        }
        // Track fetch('/api/...') calls
        if (cName === 'fetch' && args[0]?.type === 'StringLiteral' && typeof args[0].value === 'string') {
          fetchEndpointsInFile.push(args[0].value);
        }
        // Track discarded return values on ExpressionStatement calls
        if (parent?.type === 'ExpressionStatement' && cName) {
          if (/^(parse|format|compute|calculate|build|create|transform|validate|resolve)/i.test(cName.split('.').pop() || '')) {
            const fnTarget = localFunctions.get(cName);
            if (fnTarget) fnTarget.returnValueDiscardedCount += 1;
          }
        }
      }

      // Track JSX event handler & expression identifier references (e.g. onClick={runSuite})
      if (node.type === 'JSXExpressionContainer') {
        const expr = node.expression as AstNode | undefined;
        if (expr?.type === 'Identifier' && typeof expr.name === 'string') {
          recordCallSite(expr.name, line);
        } else if (expr?.type === 'MemberExpression') {
          recordCallSite(getCalleeName(expr), line);
        }
      }

      // Track JSX component tag references (e.g. <MyComponent />)
      if (node.type === 'JSXOpeningElement') {
        const jsxName = node.name as AstNode | undefined;
        if (jsxName?.type === 'JSXIdentifier' && typeof jsxName.name === 'string' && /^[A-Z]/.test(jsxName.name)) {
          recordCallSite(jsxName.name, line);
        }
      }

      // Track functions passed as object property values (e.g. { handler: myFn })
      if (node.type === 'ObjectProperty' && node.value) {
        const val = node.value as AstNode;
        if (val.type === 'Identifier' && typeof val.name === 'string') {
          recordCallSite(val.name, line);
        } else if (val.type === 'MemberExpression') {
          recordCallSite(getCalleeName(val), line);
        }
      }

      // Track function references returned, stored in arrays, assigned, or chosen via ternary/logical expressions
      if (node.type === 'ReturnStatement' && node.argument) {
        const arg = node.argument as AstNode;
        if (arg.type === 'Identifier' && typeof arg.name === 'string') {
          recordCallSite(arg.name, line);
        } else if (arg.type === 'MemberExpression') {
          recordCallSite(getCalleeName(arg), line);
        }
      }
      if (node.type === 'ArrayExpression' && Array.isArray(node.elements)) {
        for (const el of node.elements as Array<AstNode | null>) {
          if (el?.type === 'Identifier' && typeof el.name === 'string') {
            recordCallSite(el.name, line);
          } else if (el?.type === 'MemberExpression') {
            recordCallSite(getCalleeName(el), line);
          }
        }
      }
      if (node.type === 'ConditionalExpression') {
        for (const branch of [node.consequent as AstNode | undefined, node.alternate as AstNode | undefined]) {
          if (branch?.type === 'Identifier' && typeof branch.name === 'string') {
            recordCallSite(branch.name, line);
          } else if (branch?.type === 'MemberExpression') {
            recordCallSite(getCalleeName(branch), line);
          }
        }
      }
      if (node.type === 'LogicalExpression') {
        for (const branch of [node.left as AstNode | undefined, node.right as AstNode | undefined]) {
          if (branch?.type === 'Identifier' && typeof branch.name === 'string') {
            recordCallSite(branch.name, line);
          }
        }
      }

      // 7. UI controls (JSX interactive elements)
      if (node.type === 'JSXOpeningElement') {
        const tag = (node.name as AstNode | undefined)?.name as string | undefined;
        if (tag && /^(button|form|input|select|textarea|a|Button)$/i.test(tag)) {
          const attrs = (node.attributes as AstNode[] | undefined) || [];
          for (const attr of attrs) {
            if (attr.type !== 'JSXAttribute') continue;
            const attrName = (attr.name as AstNode | undefined)?.name as string | undefined;
            if (attrName && /^(onClick|onSubmit|onChange)$/i.test(attrName)) {
              const valNode = (attr.value as AstNode | undefined)?.expression as AstNode | undefined;
              let handlerName = attrName;
              let isNoOp = false;
              const calls: string[] = [];
              const endpoints: string[] = [];
              if (valNode?.type === 'Identifier' && typeof valNode.name === 'string') {
                handlerName = valNode.name;
              } else if (valNode?.type === 'ArrowFunctionExpression' || valNode?.type === 'FunctionExpression') {
                const body = valNode.body as AstNode | undefined;
                if (body?.type === 'BlockStatement' && ((body.body as AstNode[]) || []).length === 0) {
                  isNoOp = true;
                }
                walkAst(body, (inner) => {
                  if (inner.type === 'CallExpression') {
                    const cn = getCalleeName(inner.callee as AstNode);
                    if (cn) calls.push(cn);
                    const cArgs = (inner.arguments as AstNode[]) || [];
                    if (cn === 'fetch' && cArgs[0]?.type === 'StringLiteral' && typeof cArgs[0].value === 'string') {
                      endpoints.push(cArgs[0].value);
                    }
                  }
                });
              }
              uiBindingsInFile.push({
                component: path.basename(fileRec.path, path.extname(fileRec.path)),
                controlId: `<${tag} ${attrName}>@${line}`,
                eventHandler: handlerName,
                line,
                handlerBodyCalls: calls,
                endpointsReferenced: endpoints,
                isNoOp,
              });
            }
          }
        }
      }

      // 8. Test records & test integrity checks
      if (cfg.analyzers.testIntegrity && fileRec.isTest && node.type === 'CallExpression') {
        const cName = getCalleeName(node.callee as AstNode);
        const args = (node.arguments as AstNode[] | undefined) || [];
        if (cName && /^(it|test|describe|it\.skip|test\.skip|describe\.skip|xit|xtest)$/i.test(cName)) {
          const testTitle = args[0]?.type === 'StringLiteral' ? (args[0].value as string) : `test@${line}`;
          const isSkipped = /skip|^x/i.test(cName);
          let assertionCount = 0;
          let usesMocks = false;
          let statementCount = 0;
          const covered: string[] = [];
          if (args[1]) {
            const body = (args[1] as AstNode).body as AstNode | undefined;
            if (body?.type === 'BlockStatement') {
              statementCount = ((body.body as AstNode[]) || []).length;
            } else if (body) {
              statementCount = 1;
            }
            walkAst(args[1], (inner) => {
              if (inner.type === 'CallExpression') {
                const cn = getCalleeName(inner.callee as AstNode);
                if (cn && /^(expect|assert|assert\.)/i.test(cn)) assertionCount += 1;
                if (cn && /(mock|stub|spy|vi\.fn|jest\.fn)/i.test(cn)) usesMocks = true;
                if (cn && !/^(expect|assert|describe|it|test)/i.test(cn)) covered.push(cn);
              }
            });
          }
          const isEmpty = !isSkipped && statementCount === 0;
          tests.push({
            id: stableId('tst', projectId, fileRec.path, testTitle, String(line)),
            name: testTitle,
            filePath: fileRec.path,
            line,
            category: usesMocks ? 'UNIT_MOCKED' : fileRec.path.includes('integration') ? 'INTEGRATION' : 'UNIT',
            isSkipped,
            isEmpty,
            usesMocks,
            assertionCount,
            coveredSymbols: Array.from(new Set(covered)),
            lastVerifiedAt: now,
          });
          for (const sym of covered) {
            if (!testCoveredSymbolsGlobal.has(sym)) testCoveredSymbolsGlobal.set(sym, []);
            testCoveredSymbolsGlobal.get(sym)?.push(testTitle);
          }

          if (isSkipped || isEmpty || (assertionCount === 0 && !cName.startsWith('describe'))) {
            diagnostics.push({
              analyzerId: 'apidacs-test-integrity',
              analyzerVersion: '1.0.0',
              ruleId: isSkipped ? 'SKIPPED_TEST' : isEmpty ? 'EMPTY_TEST' : 'TEST_WITHOUT_ASSERTIONS',
              category: 'test-integrity',
              message: isSkipped
                ? `Test "${testTitle}" is skipped/disabled (${cName}).`
                : isEmpty
                  ? `Test "${testTitle}" has an empty body.`
                  : `Test "${testTitle}" contains zero assertions.`,
              filePath: fileRec.path,
              symbol: testTitle,
              line,
              column,
              severity: Severity.MEDIUM,
              blocking: false,
              fingerprint: stableId('fp', projectId, 'TEST_INTEGRITY', fileRec.path, testTitle),
              structuralKey: `${fileRec.path}::test::${testTitle}`,
              payload: { isSkipped, isEmpty, assertionCount, usesMocks },
            });
          }
        }
        // Recognize custom self-test harness entries:
        //   testCase('TC-01', 'title', 'category', () => { ... })
        //   run('REM-01', 'title', () => { ... })
        const isCustomTestCase =
          cName === 'testCase' && args.length >= 4 && args[0]?.type === 'StringLiteral';
        const isCustomRunCase =
          cName === 'run' &&
          args.length >= 3 &&
          args[0]?.type === 'StringLiteral' &&
          /^(?:TC|REM)-\d+/.test(String(args[0].value)) &&
          (args[2]?.type === 'ArrowFunctionExpression' || args[2]?.type === 'FunctionExpression');
        if (isCustomTestCase || isCustomRunCase) {
          const testId = String(args[0].value);
          const testDesc = args[1]?.type === 'StringLiteral' ? String(args[1].value) : testId;
          const testTitle = `${testId}: ${testDesc}`;
          const categoryLabel =
            isCustomTestCase && args[2]?.type === 'StringLiteral' ? String(args[2].value) : 'SELFTEST';
          const fnArg = isCustomTestCase ? args[3] : args[2];
          let assertionCount = 0;
          const covered: string[] = [];
          walkAst(fnArg, (inner) => {
            if (inner.type === 'ThrowStatement') assertionCount += 1;
            if (inner.type === 'CallExpression') {
              const cn = getCalleeName(inner.callee as AstNode);
              if (cn && /^(expect|assert|assert\.)/i.test(cn)) assertionCount += 1;
              if (cn && !/^(expect|assert|testCase|run)/i.test(cn)) covered.push(cn);
            }
          });
          tests.push({
            id: stableId('tst', projectId, fileRec.path, testId, String(line)),
            name: testTitle,
            filePath: fileRec.path,
            line,
            category: categoryLabel,
            isSkipped: false,
            isEmpty: false,
            usesMocks: false,
            assertionCount,
            coveredSymbols: Array.from(new Set(covered)),
            lastVerifiedAt: now,
          });
          for (const sym of covered) {
            if (!testCoveredSymbolsGlobal.has(sym)) testCoveredSymbolsGlobal.set(sym, []);
            testCoveredSymbolsGlobal.get(sym)?.push(testTitle);
          }
        }
      }
    });

    // Pass 1b: Trace variable reads, assignments, logging-only reads, propagation, and hardcoded overrides inside this file
    walkAst(ast, (node, parent) => {
      const line = node.loc?.start.line ?? 1;
      if (node.type === 'AssignmentExpression') {
        const left = node.left as AstNode | undefined;
        if (left?.type === 'Identifier' && typeof left.name === 'string') {
          const v = localVars.get(left.name);
          if (v) {
            v.assignLocations.push(`${fileRec.path}:${line}`);
            if (v.lifecycleStage === VariableLifecycleStage.DECLARED || v.lifecycleStage === VariableLifecycleStage.INITIALIZED) {
              v.lifecycleStage = VariableLifecycleStage.ASSIGNED;
            }
          }
        }
      }

      // Check Identifier reads (excluding declarations & left-hand assignment targets & property keys)
      if (node.type === 'Identifier' && typeof node.name === 'string') {
        const v = localVars.get(node.name);
        if (!v) return;
        if (parent?.type === 'VariableDeclarator' && parent.id === node) return;
        if (parent?.type === 'AssignmentExpression' && parent.left === node) return;
        if (parent?.type === 'MemberExpression' && parent.property === node && !parent.computed) return;
        if (parent?.type === 'ExportSpecifier') return;

        const locStr = `${fileRec.path}:${line}`;
        if (parent?.type === 'CallExpression') {
          const calleeName = getCalleeName(parent.callee as AstNode);
          if (isLoggingCall(calleeName)) {
            v.logOnlyReads.push(locStr);
            return;
          }
          v.passedToCalls.push(calleeName || 'anonymous');
          v.destinations.push(`${calleeName || 'call'}@${locStr}`);
          v.readLocations.push(locStr);
          return;
        }

        if (parent?.type === 'ReturnStatement') {
          v.destinations.push(`return@${locStr}`);
          v.readLocations.push(locStr);
          return;
        }

        if (parent?.type === 'BinaryExpression' || parent?.type === 'ConditionalExpression' || parent?.type === 'LogicalExpression') {
          v.transformations.push(`${parent.type}@${locStr}`);
          v.readLocations.push(locStr);
          return;
        }

        if (parent?.type === 'JSXExpressionContainer') {
          v.destinations.push(`jsx@${locStr}`);
          v.readLocations.push(locStr);
          return;
        }

        v.readLocations.push(locStr);
      }

      // Check JSX component tag reads (e.g. const Icon = item.icon; return <Icon />; )
      if (node.type === 'JSXIdentifier' && typeof node.name === 'string') {
        const isTag =
          (parent?.type === 'JSXOpeningElement' && parent.name === node) ||
          (parent?.type === 'JSXMemberExpression' && parent.object === node);
        if (isTag) {
          const v = localVars.get(node.name);
          if (v) {
            const locStr = `${fileRec.path}:${line}`;
            v.destinations.push(`jsx@${locStr}`);
            v.readLocations.push(locStr);
          }
        }
      }
    });

    // Evaluate variable lifecycle stages & generate findings
    for (const v of localVars.values()) {
      const hasRealReads = v.readLocations.length > 0;
      const hasLogsOnly = !hasRealReads && v.logOnlyReads.length > 0;
      const isPropagated = v.passedToCalls.length > 0 || v.destinations.length > 0 || v.visibility === 'exported';

      if (hasLogsOnly) {
        v.lifecycleStage = VariableLifecycleStage.DISCONNECTED;
        v.actualConsumer = 'logging-only';
        diagnostics.push({
          analyzerId: 'apidacs-dataflow',
          analyzerVersion: '1.0.0',
          ruleId: 'LOG_ONLY_CONSUMPTION',
          category: 'data-flow',
          message: `Variable "${v.name}" is read only for logging (${v.logOnlyReads.join(', ')}) and does not drive functional behavior.`,
          filePath: v.filePath,
          symbol: v.name,
          line: v.line,
          column: v.column,
          severity: Severity.MEDIUM,
          blocking: false,
          fingerprint: stableId('fp', projectId, 'LOG_ONLY_CONSUMPTION', v.filePath, v.name),
          structuralKey: `${v.filePath}::var::${v.name}::log_only`,
          payload: { logOnlyReads: v.logOnlyReads },
          relatedElementId: v.id,
        });
      } else if (!hasRealReads && v.visibility !== 'exported') {
        if (hasReflectionOrDynamic) {
          v.lifecycleStage = VariableLifecycleStage.UNRESOLVED;
          v.confidence = RelationshipConfidence.UNKNOWN;
          diagnostics.push({
            analyzerId: 'apidacs-dataflow',
            analyzerVersion: '1.0.0',
            ruleId: 'UNRESOLVED_DYNAMIC_REFERENCE',
            category: 'unused-or-dynamic',
            message: `Variable "${v.name}" has no direct static reads, but file uses dynamic/reflection constructs; preserving as UNRESOLVED.`,
            filePath: v.filePath,
            symbol: v.name,
            line: v.line,
            column: v.column,
            severity: Severity.LOW,
            blocking: false,
            fingerprint: stableId('fp', projectId, 'UNRESOLVED_DYNAMIC_REFERENCE', v.filePath, v.name),
            structuralKey: `${v.filePath}::var::${v.name}::dynamic`,
            payload: { dynamicFile: true },
            relatedElementId: v.id,
          });
        } else {
          v.lifecycleStage = v.assignLocations.length > 0 ? VariableLifecycleStage.DISCONNECTED : VariableLifecycleStage.UNRESOLVED;
          diagnostics.push({
            analyzerId: 'apidacs-dataflow',
            analyzerVersion: '1.0.0',
            ruleId: v.assignLocations.length > 0 ? 'ASSIGNED_NOT_PROPAGATED' : 'UNUSED_VARIABLE_DECLARATION',
            category: 'data-flow',
            message:
              v.assignLocations.length > 0
                ? `Variable "${v.name}" is assigned (${v.assignLocations.join(', ')}) but never propagated or consumed downstream.`
                : `Variable "${v.name}" is declared in "${v.filePath}" with no observed reads. Investigate intended consumer before any removal.`,
            filePath: v.filePath,
            symbol: v.name,
            line: v.line,
            column: v.column,
            severity: v.assignLocations.length > 0 ? Severity.HIGH : Severity.MEDIUM,
            blocking: false,
            fingerprint: stableId('fp', projectId, 'VAR_UNUSED_OR_DISCONNECTED', v.filePath, v.name),
            structuralKey: `${v.filePath}::var::${v.name}`,
            payload: { mutability: v.mutability, assignCount: v.assignLocations.length },
            relatedElementId: v.id,
          });
        }
      } else if (isPropagated) {
        v.lifecycleStage =
          v.transformations.length > 0
            ? VariableLifecycleStage.TRANSFORMED
            : v.passedToCalls.length > 0
              ? VariableLifecycleStage.CONSUMED
              : VariableLifecycleStage.PROPAGATED;
        v.actualConsumer = v.passedToCalls[0] || v.destinations[0] || 'module-export';
        for (const callTarget of v.passedToCalls) {
          edges.push({
            id: stableId('edge_df', projectId, v.id, callTarget),
            projectId,
            sourceId: v.id,
            sourceLabel: `${v.name} (${v.filePath})`,
            targetId: stableId('sym', projectId, callTarget),
            targetLabel: callTarget,
            edgeType: 'DATA_FLOW',
            filePath: v.filePath,
            line: v.line,
            confidence: RelationshipConfidence.CONFIRMED,
            discoveryMethod: 'babel-ast-dataflow',
            lastVerifiedAt: now,
          });
        }
      } else {
        v.lifecycleStage = VariableLifecycleStage.READ;
      }

      if (cfg.analyzers.astDataFlow) {
        variables.push(v);
      }
    }

    // Register UI bindings / features in this file
    if (cfg.analyzers.uiBackendWiring) {
      for (const ui of uiBindingsInFile) {
        const endpoints = ui.endpointsReferenced.length > 0 ? ui.endpointsReferenced : fetchEndpointsInFile;
        const matchedEndpoint = endpoints.find((ep) => backendEndpoints.has(ep)) || endpoints[0] || null;
        const status = ui.isNoOp
          ? FeatureStatus.BROKEN
          : matchedEndpoint
            ? FeatureStatus.INTEGRATED
            : ui.handlerBodyCalls.length > 0 || ui.eventHandler !== 'onClick'
              ? FeatureStatus.PARTIALLY_IMPLEMENTED
              : FeatureStatus.BROKEN;

        const featId = stableId('feat', projectId, fileRec.path, ui.controlId, String(ui.line));
        features.push({
          id: featId,
          projectId,
          name: `${ui.component}: ${ui.eventHandler}`,
          screenOrComponent: ui.component,
          filePath: fileRec.path,
          line: ui.line,
          controlId: ui.controlId,
          eventHandler: ui.eventHandler,
          controllerOrHook: ui.handlerBodyCalls[0] || ui.eventHandler,
          serviceOrEndpoint: matchedEndpoint,
          backendOperation: matchedEndpoint ? `HTTP ${matchedEndpoint}` : null,
          dataSource: null,
          status,
          errorHandling: content.includes('try') || content.includes('.catch('),
          testCoverage: testCoveredSymbolsGlobal.get(ui.eventHandler) || [],
          notes: ui.isNoOp ? 'Control has an empty no-op event handler' : 'Discovered via JSX AST analysis',
        });

        if (ui.isNoOp) {
          diagnostics.push({
            analyzerId: 'apidacs-ui',
            analyzerVersion: '1.0.0',
            ruleId: 'DEAD_UI_CONTROL',
            category: 'ui-backend',
            message: `UI control ${ui.controlId} in "${fileRec.path}" has an empty event handler with no backend or state operation.`,
            filePath: fileRec.path,
            symbol: ui.controlId,
            line: ui.line,
            column: 1,
            severity: Severity.HIGH,
            blocking: false,
            fingerprint: stableId('fp', projectId, 'DEAD_UI_CONTROL', fileRec.path, ui.controlId),
            structuralKey: `${fileRec.path}::ui::${ui.controlId}`,
            payload: { component: ui.component, controlId: ui.controlId },
            relatedElementId: featId,
          });
        }
      }
    }

    onLog?.({
      phase: 'PARSING',
      level: 'DEBUG',
      filePath: fileRec.path,
      durationMs: Date.now() - fileStart,
      message: `AST parsed ${fileRec.path} (${fileRec.lineCount} lines, ${localVars.size} vars, ${localFunctions.size} funcs, ${uiBindingsInFile.length} UI bindings)`,
      details: {
        language: fileRec.language,
        lines: fileRec.lineCount,
        variables: localVars.size,
        functions: localFunctions.size,
        uiBindings: uiBindingsInFile.length,
      },
    });
  }

  // Pass 1c: Detect Python callback/dispatch references (e.g., {"scan": _handle_scan}, return helper)
  // across stripped code lines without counting a function's own `def` header line.
  const allPythonFnNames = new Set<string>();
  for (const names of pythonDeclaredFnsByFile.values()) {
    for (const n of names) allPythonFnNames.add(n);
  }
  if (allPythonFnNames.size > 0) {
    for (const [pyPath, codeLines] of pythonCodeLinesByFile.entries()) {
      const pyIsTest = Boolean(fileIsTestByPath.get(pyPath));
      codeLines.forEach((codeLine, idx) => {
        const trimmed = codeLine.trim();
        if (!trimmed) return;
        const isDefLine = /^(?:async\s+)?def\s+([A-Za-z_]\w*)\b/.exec(trimmed);
        const ownDefName = isDefLine ? isDefLine[1] : null;
        if (/^(from|import)\s+/.test(trimmed)) return;
        const tokens = codeLine.match(/\b[A-Za-z_]\w*\b/g);
        if (!tokens) return;
        for (const tok of tokens) {
          if (tok === ownDefName) continue;
          if (!allPythonFnNames.has(tok)) continue;
          const loc = `${pyPath}:${idx + 1}`;
          let list = allCallNamesGlobal.get(tok);
          if (!list) {
            list = [];
            allCallNamesGlobal.set(tok, list);
          }
          if (!list.includes(loc)) list.push(loc);
          if (pyIsTest) {
            let tList = testCoveredSymbolsGlobal.get(tok);
            if (!tList) {
              tList = [];
              testCoveredSymbolsGlobal.set(tok, tList);
            }
            if (!tList.includes(loc)) tList.push(loc);
          }
        }
      });
    }
  }

  // Pass 2: Cross-file reconciliation for functions, UI endpoints, and cycles
  onLog?.({
    phase: 'DATA_FLOW',
    level: 'INFO',
    message: `Evaluated ${variables.length} variable data flows, ${functions.length} functions, and ${features.length} UI/feature bindings`,
    details: { variables: variables.length, functions: functions.length, features: features.length },
  });
  for (const fn of functions) {
    const callers = allCallNamesGlobal.get(fn.name) || [];
    fn.callers = Array.from(new Set(callers));
    fn.testReferences = testCoveredSymbolsGlobal.get(fn.name) || [];
    if (fn.testReferences.length > 0) {
      fn.verificationStatus = 'TEST_REFERENCED';
    }

    const fileImports = importedSymbolsByTargetFile.get(fn.filePath);
    const pyAllExports = pythonAllExportsByFile.get(fn.filePath);
    const isImportedElsewhere =
      fn.isExported &&
      ((fileImports &&
        (fileImports.has(fn.name) || fileImports.has('*') || fileImports.has('default'))) ||
        Boolean(pyAllExports?.has(fn.name)));
    const isInTestFile = Boolean(fileIsTestByPath.get(fn.filePath));

    if (!fn.isFrameworkHook && fn.callers.length === 0 && !isImportedElsewhere && !isInTestFile) {
      diagnostics.push({
        analyzerId: 'apidacs-ast',
        analyzerVersion: '1.0.0',
        ruleId: 'UNREACHABLE_OR_INDIRECT_FUNCTION',
        category: 'function-reachability',
        message: `Function "${fn.name}" in "${fn.filePath}" has no detected direct static callers. Verify indirect/framework/external entry points before any change.`,
        filePath: fn.filePath,
        symbol: fn.name,
        line: fn.line,
        column: 1,
        severity: Severity.LOW,
        blocking: false,
        fingerprint: stableId('fp', projectId, 'UNREACHABLE_FUNCTION', fn.filePath, fn.name),
        structuralKey: `${fn.filePath}::fn::${fn.name}`,
        payload: { isExported: fn.isExported, callees: fn.callees },
        relatedElementId: fn.id,
      });
    }
  }

  // Pass 2b: Reconcile Python module-level variables against cross-file imports
  for (const pv of pendingPythonUnusedVars) {
    const fileImports = importedSymbolsByTargetFile.get(pv.filePath);
    const isImported = Boolean(
      fileImports && (fileImports.has(pv.variable.name) || fileImports.has('*')),
    );
    if (isImported) {
      pv.variable.lifecycleStage = VariableLifecycleStage.CONSUMED;
      pv.variable.actualConsumer = 'cross-module-import';
      continue;
    }
    diagnostics.push({
      analyzerId: 'apidacs-python',
      analyzerVersion: '1.0.0',
      ruleId: 'UNUSED_VARIABLE_DECLARATION',
      category: 'data-flow',
      message: `Python variable "${pv.variable.name}" has no observed subsequent references in "${pv.filePath}".`,
      filePath: pv.filePath,
      symbol: pv.variable.name,
      line: pv.line,
      column: 0,
      severity: Severity.LOW,
      blocking: false,
      fingerprint: stableId('fp', projectId, 'PY_UNUSED', pv.filePath, pv.variable.name),
      structuralKey: `${pv.filePath}::py::${pv.variable.name}`,
      payload: {},
      relatedElementId: pv.variable.id,
    });
  }

  // Link UI features to backend endpoints discovered later in the scan
  for (const feat of features) {
    if (feat.serviceOrEndpoint && backendEndpoints.has(feat.serviceOrEndpoint)) {
      const ep = backendEndpoints.get(feat.serviceOrEndpoint)!;
      feat.backendOperation = `${ep.method} ${feat.serviceOrEndpoint} (${ep.filePath}:${ep.line})`;
      feat.status = feat.testCoverage.length > 0 ? FeatureStatus.VERIFIED : FeatureStatus.INTEGRATED;
      edges.push({
        id: stableId('edge_ui', projectId, feat.id, ep.filePath, String(ep.line)),
        projectId,
        sourceId: feat.id,
        sourceLabel: `${feat.screenOrComponent} ${feat.controlId}`,
        targetId: stableId('ep', projectId, ep.filePath, feat.serviceOrEndpoint),
        targetLabel: `${ep.method} ${feat.serviceOrEndpoint}`,
        edgeType: 'UI_TO_BACKEND',
        filePath: feat.filePath,
        line: feat.line,
        confidence: RelationshipConfidence.CONFIRMED,
        discoveryMethod: 'ui-endpoint-match',
        lastVerifiedAt: now,
      });
    }
  }

  // Circular dependency detection
  const cycles = cfg.analyzers.circularDeps ? findCycles(fileAdjacency) : [];
  for (const cycle of cycles) {
    const cycleLabel = cycle.join(' -> ');
    diagnostics.push({
      analyzerId: 'apidacs-graph',
      analyzerVersion: '1.0.0',
      ruleId: 'CIRCULAR_DEPENDENCY',
      category: 'architecture',
      message: `Circular module dependency cycle detected: ${cycleLabel}`,
      filePath: cycle[0] || '<project>',
      symbol: cycle[0] || null,
      line: 1,
      column: 1,
      severity: Severity.HIGH,
      blocking: false,
      fingerprint: stableId('fp', projectId, 'CIRCULAR_DEPENDENCY', [...cycle].sort().join('|')),
      structuralKey: `cycle::${[...cycle].sort().join('|')}`,
      payload: { cycle },
    });
  }

  onLog?.({
    phase: 'DEPENDENCY_GRAPH',
    level: cycles.length > 0 ? 'WARN' : 'INFO',
    message: `Constructed dependency graph (${edges.length} edges, ${cycles.length} circular cycle(s))`,
    details: { edges: edges.length, cycles },
  });

  // Optional TypeScript compiler diagnostics if requested and tsconfig exists
  if ((options.runCompilerCheck || cfg.runCompilerCheck) && fs.existsSync(path.join(absRoot, 'tsconfig.json'))) {
    const tscBin = path.join(absRoot, 'node_modules', '.bin', process.platform === 'win32' ? 'tsc.cmd' : 'tsc');
    const cmd = fs.existsSync(tscBin) ? tscBin : process.platform === 'win32' ? 'npx.cmd' : 'npx';
    const args = fs.existsSync(tscBin) ? ['--noEmit'] : ['tsc', '--noEmit'];
    const res = safeSpawn(cmd, args, absRoot, 20000);
    if (!res.ok && (res.stdout || res.stderr)) {
      const output = `${res.stdout}\n${res.stderr}`.trim();
      const tsLines = output.split(/\r?\n/).filter((l) => /error TS\d+/.test(l)).slice(0, 20);
      for (const lineText of tsLines) {
        const m = lineText.match(/^(.+?)\((\d+),(\d+)\):\s*error\s+(TS\d+):\s*(.+)$/);
        if (m) {
          const rel = toCanonicalRelativePath(absRoot, path.resolve(absRoot, m[1]));
          diagnostics.push({
            analyzerId: 'tsc',
            analyzerVersion: 'compiler',
            ruleId: m[4],
            category: 'compiler',
            message: m[5],
            filePath: rel,
            symbol: m[4],
            line: Number(m[2]),
            column: Number(m[3]),
            severity: Severity.HIGH,
            blocking: true,
            fingerprint: stableId('fp', projectId, 'tsc', m[4], rel, m[5]),
            structuralKey: `${rel}::${m[4]}::${m[5].slice(0, 48)}`,
            payload: { compilerLine: lineText },
          });
        }
      }
    }
  }

  const dedupe = <T extends { id: string }>(items: T[]): T[] =>
    Array.from(new Map(items.map((item) => [item.id, item])).values());

  return {
    files: dedupe(files),
    variables: dedupe(variables),
    functions: dedupe(functions),
    types: dedupe(types),
    features: dedupe(features),
    edges: dedupe(edges),
    tests: dedupe(tests),
    diagnostics,
    cycles,
  };
}

function summarizeAstExpr(node: AstNode): string {
  switch (node.type) {
    case 'StringLiteral':
      return JSON.stringify(node.value);
    case 'NumericLiteral':
    case 'BooleanLiteral':
      return String(node.value);
    case 'NullLiteral':
      return 'null';
    case 'ArrayExpression':
      return `[${((node.elements as AstNode[]) || []).length} items]`;
    case 'ObjectExpression':
      return `{${((node.properties as AstNode[]) || []).length} keys}`;
    case 'Identifier':
      return String(node.name || 'expr');
    case 'CallExpression':
      return `${getCalleeName(node.callee as AstNode) || 'call'}()`;
    default:
      return node.type;
  }
}

function extractTypeAnnotation(node: AstNode): string {
  const ta = node.typeAnnotation as AstNode | undefined;
  if (!ta) return 'inferred';
  const inner = (ta.typeAnnotation as AstNode | undefined) || ta;
  if (inner.type === 'TSStringKeyword') return 'string';
  if (inner.type === 'TSNumberKeyword') return 'number';
  if (inner.type === 'TSBooleanKeyword') return 'boolean';
  if (inner.type === 'TSVoidKeyword') return 'void';
  if (inner.type === 'TSTypeReference') {
    return ((inner.typeName as AstNode | undefined)?.name as string) || 'TypeRef';
  }
  return inner.type.replace(/^TS/, '');
}

function extractReturnType(fnNode: AstNode): string {
  const rt = fnNode.returnType as AstNode | undefined;
  if (!rt) return 'inferred';
  return extractTypeAnnotation({ type: 'Param', typeAnnotation: rt });
}

function inferIntendedConsumer(varName: string, filePath: string): string | null {
  if (/config|setting|option|rate|port|host|mode|theme/i.test(varName)) {
    return `runtime-pipeline (${filePath})`;
  }
  if (/state|data|items|list|result|payload/i.test(varName)) {
    return `ui-or-service-consumer (${filePath})`;
  }
  return null;
}

interface PythonComment {
  line: number;
  column: number;
  text: string;
}

function isPythonFStringPrefix(line: string, quoteIdx: number): boolean {
  let start = quoteIdx - 1;
  let seenF = false;
  while (start >= 0 && /[rRbBuUfF]/.test(line[start])) {
    if (line[start] === 'f' || line[start] === 'F') seenF = true;
    start -= 1;
  }
  if (!seenF) return false;
  // Prefix must not be part of a preceding identifier (e.g. `conf"..."`)
  if (start >= 0 && /[A-Za-z0-9_]/.test(line[start])) return false;
  return true;
}

/**
 * Strips Python string literals (including multi-line triple-quoted strings/docstrings)
 * and comments while preserving 1-based line alignment and `{...}` expression segments
 * inside f-strings.
 */
function stripPythonStringsAndComments(content: string): {
  codeLines: string[];
  comments: PythonComment[];
} {
  const rawLines = content.split(/\r?\n/);
  const codeLines: string[] = [];
  const comments: PythonComment[] = [];
  let tripleQuote: string | null = null;
  let tripleIsFString = false;
  let fExprDepth = 0;

  for (let idx = 0; idx < rawLines.length; idx += 1) {
    const line = rawLines[idx];
    let out = '';
    let i = 0;
    let singleQuote: string | null = null;
    let singleIsFString = false;

    while (i < line.length) {
      if (tripleQuote) {
        if (fExprDepth > 0) {
          const ch = line[i];
          if (ch === '{') fExprDepth += 1;
          else if (ch === '}') fExprDepth -= 1;
          out += ch === '{' || ch === '}' ? ' ' : ch;
          i += 1;
          continue;
        }
        if (line.startsWith(tripleQuote, i)) {
          tripleQuote = null;
          tripleIsFString = false;
          out += '   ';
          i += 3;
        } else if (tripleIsFString && line[i] === '{') {
          if (line[i + 1] === '{') {
            out += '  ';
            i += 2;
          } else {
            fExprDepth = 1;
            out += ' ';
            i += 1;
          }
        } else {
          out += ' ';
          i += 1;
        }
        continue;
      }

      if (singleQuote) {
        const ch = line[i];
        if (fExprDepth > 0) {
          if (ch === '{') {
            fExprDepth += 1;
            out += ' ';
          } else if (ch === '}') {
            fExprDepth -= 1;
            out += ' ';
          } else {
            out += ch;
          }
          i += 1;
          continue;
        }
        if (ch === '\\') {
          out += '  ';
          i += 2;
          continue;
        }
        if (singleIsFString && ch === '{') {
          if (line[i + 1] === '{') {
            out += '  ';
            i += 2;
          } else {
            fExprDepth = 1;
            out += ' ';
            i += 1;
          }
          continue;
        }
        if (ch === singleQuote) {
          singleQuote = null;
          singleIsFString = false;
        }
        out += ' ';
        i += 1;
        continue;
      }

      if (line.startsWith('"""', i) || line.startsWith("'''", i)) {
        tripleQuote = line.slice(i, i + 3);
        tripleIsFString = isPythonFStringPrefix(line, i);
        out += '   ';
        i += 3;
        continue;
      }

      const ch = line[i];
      if (ch === '"' || ch === "'") {
        singleQuote = ch;
        singleIsFString = isPythonFStringPrefix(line, i);
        out += ' ';
        i += 1;
        continue;
      }

      if (ch === '#') {
        comments.push({
          line: idx + 1,
          column: i + 1,
          text: line.slice(i),
        });
        break;
      }

      out += ch;
      i += 1;
    }

    codeLines.push(out);
  }

  return { codeLines, comments };
}

const PYTHON_FRAMEWORK_HOOK_NAMES = new Set([
  'main',
  'setUp',
  'tearDown',
  'setUpClass',
  'tearDownClass',
  'setUpModule',
  'tearDownModule',
  'asyncSetUp',
  'asyncTearDown',
  'doCleanups',
  'addCleanup',
  'runTest',
  'shortDescription',
  'subTest',
  'setup_method',
  'teardown_method',
  'setup_class',
  'teardown_class',
  'setup_module',
  'teardown_module',
  'setup_function',
  'teardown_function',
]);

function isPythonFrameworkDecorator(decoratorLine: string): boolean {
  const m = decoratorLine.trim().match(/^@([A-Za-z_][\w.]*)/);
  if (!m) return false;
  const dec = m[1];
  return (
    dec === 'property' ||
    dec === 'cached_property' ||
    dec === 'abstractmethod' ||
    dec === 'override' ||
    dec === 'task' ||
    dec === 'receiver' ||
    dec === 'signal' ||
    /\.(setter|deleter|getter|fixture|route|get|post|put|patch|delete|websocket|command|group|task|receiver|connect|hookimpl|mark\.|parametrize)$/i.test(
      dec,
    ) ||
    /^(pytest|app|router|bp|blueprint|cli|click|typer|celery|fastapi)\./i.test(dec)
  );
}

function isPythonFrameworkHook(fnName: string, decorators: string[]): boolean {
  if (PYTHON_FRAMEWORK_HOOK_NAMES.has(fnName)) return true;
  if (fnName.startsWith('test_') || fnName.startsWith('pytest_')) return true;
  if (/^__[A-Za-z0-9]+__$/.test(fnName)) return true;
  return decorators.some(isPythonFrameworkDecorator);
}

function resolvePythonImportTarget(
  fromRelPath: string,
  moduleSpec: string,
  allRelPaths: Set<string>,
): string | null {
  const cleanSpec = moduleSpec.trim();
  if (!cleanSpec) return null;

  if (cleanSpec.startsWith('.')) {
    const dotMatch = cleanSpec.match(/^(\.+)(.*)$/);
    if (!dotMatch) return null;
    const upLevels = dotMatch[1].length - 1;
    const rest = dotMatch[2].replace(/\./g, '/');
    let baseDir = path.posix.dirname(fromRelPath);
    for (let i = 0; i < upLevels; i += 1) {
      baseDir = path.posix.dirname(baseDir);
    }
    const joined = rest ? path.posix.normalize(path.posix.join(baseDir, rest)) : baseDir;
    const candidates = [`${joined}.py`, `${joined}/__init__.py`];
    for (const c of candidates) {
      if (allRelPaths.has(c)) return c;
    }
    return null;
  }

  const modPath = cleanSpec.replace(/\./g, '/');
  for (const rel of allRelPaths) {
    if (!rel.endsWith('.py')) continue;
    if (
      rel === `${modPath}.py` ||
      rel.endsWith(`/${modPath}.py`) ||
      rel === `${modPath}/__init__.py` ||
      rel.endsWith(`/${modPath}/__init__.py`)
    ) {
      return rel;
    }
  }
  return null;
}

function extractPythonAllExports(content: string): Set<string> {
  const out = new Set<string>();
  const m = content.match(/\b__all__\s*=\s*[\[(]([\s\S]*?)[\])]/);
  if (!m) return out;
  const itemRegex = /["']([A-Za-z_]\w*)["']/g;
  let item: RegExpExecArray | null;
  while ((item = itemRegex.exec(m[1])) !== null) {
    out.add(item[1]);
  }
  return out;
}

function escapeRegexLiteral(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function analyzePythonFile(
  projectId: string,
  fileRec: SourceFileRecord,
  content: string,
  codeLines: string[],
  now: string,
  variables: VariableRecord[],
  functions: FunctionRecord[],
  types: TypeRecord[],
  edges: DependencyEdge[],
  diagnostics: RawDiagnostic[],
  tests: TestRecord[],
  allRelPaths: Set<string>,
  fileAdjacency: Map<string, Set<string>>,
  importedSymbolsByTargetFile: Map<string, Set<string>>,
  recordCallSite: (rawName: string | null | undefined, locLine: number) => void,
  testCoveredSymbolsGlobal: Map<string, string[]>,
  pythonAllExportsByFile: Map<string, Set<string>>,
  pythonDeclaredFnsByFile: Map<string, Set<string>>,
  pendingPythonUnusedVars: Array<{ variable: VariableRecord; filePath: string; line: number }>,
): void {
  const allExports = extractPythonAllExports(content);
  if (allExports.size > 0) {
    pythonAllExportsByFile.set(fileRec.path, allExports);
  }
  const declaredFns = new Set<string>();
  pythonDeclaredFnsByFile.set(fileRec.path, declaredFns);

  const codeOnlyContent = codeLines.join('\n');
  let pendingDecorators: string[] = [];

  // Track multi-line `from ... import (...)` blocks
  let activeFromModule: string | null = null;
  let activeImportBuffer = '';
  let activeImportLine = 1;

  const recordPythonImportEdge = (targetFile: string | null, rawSpec: string, lineNum: number): void => {
    const targetId = targetFile ? stableId('file', projectId, targetFile) : stableId('pkg', projectId, rawSpec);
    const targetLabel = targetFile || rawSpec;
    if (targetFile && targetFile !== fileRec.path) {
      fileAdjacency.get(fileRec.path)?.add(targetFile);
    }
    edges.push({
      id: stableId('edge_py', projectId, fileRec.path, targetLabel, String(lineNum)),
      projectId,
      sourceId: fileRec.id,
      sourceLabel: fileRec.path,
      targetId,
      targetLabel,
      edgeType: 'FILE_IMPORT',
      filePath: fileRec.path,
      line: lineNum,
      confidence: targetFile ? RelationshipConfidence.CONFIRMED : RelationshipConfidence.INFERRED,
      discoveryMethod: 'python-import',
      lastVerifiedAt: now,
    });
  };

  const recordFromImports = (moduleSpec: string, namesClause: string, lineNum: number): void => {
    const targetFile = resolvePythonImportTarget(fileRec.path, moduleSpec, allRelPaths);
    recordPythonImportEdge(targetFile, moduleSpec, lineNum);
    if (!targetFile) return;
    let symSet = importedSymbolsByTargetFile.get(targetFile);
    if (!symSet) {
      symSet = new Set();
      importedSymbolsByTargetFile.set(targetFile, symSet);
    }
    for (const rawPart of namesClause.split(',')) {
      const cleaned = rawPart.trim();
      if (!cleaned) continue;
      if (cleaned === '*') {
        symSet.add('*');
        continue;
      }
      const importedName = cleaned.split(/\s+as\s+/)[0].trim();
      if (/^[A-Za-z_]\w*$/.test(importedName)) {
        symSet.add(importedName);
      }
    }
  };

  const pendingCallSiteRegex = /\b([A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*)\s*\(/g;

  codeLines.forEach((lineText, idx) => {
    const line = idx + 1;
    const trimmed = lineText.trim();

    if (activeFromModule !== null) {
      activeImportBuffer += ` ${trimmed}`;
      if (trimmed.includes(')')) {
        const closingIdx = activeImportBuffer.indexOf(')');
        recordFromImports(activeFromModule, activeImportBuffer.slice(0, closingIdx), activeImportLine);
        activeFromModule = null;
        activeImportBuffer = '';
      }
      return;
    }

    if (!trimmed) {
      return;
    }

    if (trimmed.startsWith('@')) {
      pendingDecorators.push(trimmed);
      const decName = trimmed.match(/^@([A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*)/)?.[1];
      if (decName) recordCallSite(decName, line);
      return;
    }

    // Track `from x import y, z` (single-line or start of multi-line)
    const fromImportMatch = trimmed.match(/^from\s+(\.+[A-Za-z0-9_.]*|[A-Za-z_][A-Za-z0-9_.]*)\s+import\s+(.+)$/);
    if (fromImportMatch) {
      pendingDecorators = [];
      const modSpec = fromImportMatch[1];
      const rest = fromImportMatch[2].trim();
      if (rest.startsWith('(') && !rest.includes(')')) {
        activeFromModule = modSpec;
        activeImportBuffer = rest.slice(1);
        activeImportLine = line;
      } else {
        const cleaned = rest.replace(/^\(/, '').replace(/\)$/, '');
        recordFromImports(modSpec, cleaned, line);
      }
      return;
    }

    const importMatch = trimmed.match(/^import\s+(.+)$/);
    if (importMatch) {
      pendingDecorators = [];
      for (const rawPart of importMatch[1].split(',')) {
        const modSpec = rawPart.trim().split(/\s+as\s+/)[0].trim();
        if (modSpec) {
          const targetFile = resolvePythonImportTarget(fileRec.path, modSpec, allRelPaths);
          if (targetFile) {
            recordPythonImportEdge(targetFile, modSpec, line);
          }
        }
      }
      return;
    }

    const defMatch = lineText.match(/^\s*(?:async\s+)?def\s+([A-Za-z_]\w*)\s*\(([^)]*)?\)?/);
    if (defMatch) {
      const fnName = defMatch[1];
      const rawParamStr = defMatch[2] || '';
      const rawParams = rawParamStr
        .split(',')
        .map((p) => p.trim().split(':')[0].split('=')[0].trim())
        .filter((p) => p && p !== 'self' && p !== 'cls' && !p.startsWith('*'));
      const decorators = pendingDecorators;
      pendingDecorators = [];
      declaredFns.add(fnName);

      functions.push({
        id: stableId('fn', projectId, fileRec.path, fnName, String(line)),
        projectId,
        name: fnName,
        filePath: fileRec.path,
        declaringScope: /^\s+/.test(lineText) ? 'class-or-nested' : 'module',
        line,
        visibility: fnName.startsWith('_') ? 'internal' : 'exported',
        parameters: rawParams.map((p) => ({ name: p, type: 'dynamic', used: true })),
        returnType: 'dynamic',
        callers: [],
        callees: [],
        hasSideEffects: false,
        isExported: !fnName.startsWith('_') || allExports.has(fnName),
        isFrameworkHook: isPythonFrameworkHook(fnName, decorators),
        ignoresConfigParam: false,
        returnValueDiscardedCount: 0,
        testReferences: [],
        verificationStatus: 'UNVERIFIED',
      });
      if (fileRec.isTest && fnName.startsWith('test_')) {
        tests.push({
          id: stableId('tst', projectId, fileRec.path, fnName, String(line)),
          name: fnName,
          filePath: fileRec.path,
          line,
          category: 'UNIT',
          isSkipped: codeOnlyContent.includes('@pytest.mark.skip') || codeOnlyContent.includes('@unittest.skip'),
          isEmpty: false,
          usesMocks: codeOnlyContent.includes('unittest.mock') || codeOnlyContent.includes('pytest.monkeypatch'),
          assertionCount: (codeOnlyContent.match(/\b(assert|self\.assert\w+)\b/g) || []).length,
          coveredSymbols: [],
          lastVerifiedAt: now,
        });
      }
      return;
    }

    const clsMatch = lineText.match(/^\s*class\s+([A-Za-z_]\w*)/);
    if (clsMatch) {
      pendingDecorators = [];
      types.push({
        id: stableId('type', projectId, fileRec.path, clsMatch[1], String(line)),
        projectId,
        name: clsMatch[1],
        kind: 'class',
        filePath: fileRec.path,
        line,
        isExported: !clsMatch[1].startsWith('_') || allExports.has(clsMatch[1]),
        extendsList: [],
        implementsList: [],
        members: [],
        consumers: [],
      });
      return;
    }

    pendingDecorators = [];

    // Record call expressions on non-def/non-class lines
    pendingCallSiteRegex.lastIndex = 0;
    let callMatch: RegExpExecArray | null;
    while ((callMatch = pendingCallSiteRegex.exec(lineText)) !== null) {
      const callee = callMatch[1];
      recordCallSite(callee, line);
      if (fileRec.isTest) {
        const tail = callee.includes('.') ? callee.split('.').pop()! : callee;
        let tList = testCoveredSymbolsGlobal.get(tail);
        if (!tList) {
          tList = [];
          testCoveredSymbolsGlobal.set(tail, tList);
        }
        tList.push(`${fileRec.path}:${line}`);
      }
    }

    const assignMatch = lineText.match(/^([A-Za-z_]\w*)\s*(?::[^=]+)?=\s*(.+)$/);
    if (assignMatch) {
      const varName = assignMatch[1];
      // Skip Python special module dunder attributes (__all__, __version__, etc.),
      // discard variable _, TYPE_CHECKING guards, and exported __all__ entries.
      if (
        varName === '_' ||
        varName === 'TYPE_CHECKING' ||
        /^__[A-Za-z0-9]+__$/.test(varName) ||
        allExports.has(varName)
      ) {
        return;
      }

      const wordRegex = new RegExp(`\\b${escapeRegexLiteral(varName)}\\b`, 'g');
      const totalRefs = (codeOnlyContent.match(wordRegex) || []).length;
      const isRead = totalRefs > 1;
      const stage = isRead ? VariableLifecycleStage.READ : VariableLifecycleStage.UNRESOLVED;
      const v: VariableRecord = {
        id: stableId('var', projectId, fileRec.path, varName, String(line)),
        projectId,
        name: varName,
        filePath: fileRec.path,
        scope: 'module',
        line,
        column: 0,
        typeAnnotation: 'dynamic',
        visibility: varName.startsWith('_') ? 'local' : 'exported',
        mutability: 'let',
        initialValue: assignMatch[2].trim().slice(0, 48),
        initLocations: [`${fileRec.path}:${line}`],
        assignLocations: [],
        readLocations: isRead ? [`${fileRec.path}:${line}`] : [],
        logOnlyReads: [],
        passedToCalls: [],
        transformations: [],
        destinations: [],
        intendedConsumer: null,
        actualConsumer: null,
        relatedFunctions: [],
        relatedFeatures: [],
        lifecycleStage: stage,
        confidence: RelationshipConfidence.INFERRED,
      };
      variables.push(v);
      if (stage === VariableLifecycleStage.UNRESOLVED) {
        pendingPythonUnusedVars.push({
          variable: v,
          filePath: fileRec.path,
          line,
        });
      }
    }
  });
}
