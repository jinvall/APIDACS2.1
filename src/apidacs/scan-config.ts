import fs from 'node:fs';
import path from 'node:path';
import { ensureDir } from './platform.js';

export type ScanPresetId = 'full-audit' | 'fast-incremental' | 'ui-dataflow' | 'custom';

export interface AnalyzerToggles {
  astDataFlow: boolean;
  uiBackendWiring: boolean;
  circularDeps: boolean;
  suppressions: boolean;
  testIntegrity: boolean;
  pythonScanner: boolean;
}

export interface CustomScanPreset {
  id: string;
  name: string;
  description: string;
  config: Omit<ScanConfig, 'customPresets' | 'updatedAt'>;
  createdAt: string;
}

export interface ScanConfig {
  presetId: ScanPresetId;
  scopeMode: 'entire-workspace' | 'selected-paths';
  includedPaths: string[];
  excludedPatterns: string[];
  extensions: string[];
  scanMode: 'FULL' | 'INCREMENTAL';
  maxFileSizeKb: number;
  respectGitignore: boolean;
  followSymlinks: boolean;
  autoInvestigate: boolean;
  runCompilerCheck: boolean;
  generateDocs: boolean;
  analyzers: AnalyzerToggles;
  customPresets: CustomScanPreset[];
  updatedAt: string;
}

export const ALL_SUPPORTED_EXTENSIONS = [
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
] as const;

export const DEFAULT_EXCLUDED_PATTERNS = [
  'node_modules',
  '.git',
  '.apidacs',
  'dist',
  'dist-cli',
  'dist-executables',
  'dist-installers',
  'dist-release',
  'build',
  'coverage',
  '.next',
  '.vite',
  '__pycache__',
  '.venv',
  'venv',
];

export const DEFAULT_SCAN_CONFIG: ScanConfig = {
  presetId: 'full-audit',
  scopeMode: 'entire-workspace',
  includedPaths: [],
  excludedPatterns: [...DEFAULT_EXCLUDED_PATTERNS],
  extensions: [...ALL_SUPPORTED_EXTENSIONS],
  scanMode: 'FULL',
  maxFileSizeKb: 1024,
  respectGitignore: true,
  followSymlinks: false,
  autoInvestigate: true,
  runCompilerCheck: false,
  generateDocs: true,
  analyzers: {
    astDataFlow: true,
    uiBackendWiring: true,
    circularDeps: true,
    suppressions: true,
    testIntegrity: true,
    pythonScanner: true,
  },
  customPresets: [],
  updatedAt: new Date(0).toISOString(),
};

export interface BuiltInPresetMeta {
  id: Exclude<ScanPresetId, 'custom'>;
  name: string;
  description: string;
  patch: Partial<ScanConfig>;
}

export const BUILT_IN_SCAN_PRESETS: BuiltInPresetMeta[] = [
  {
    id: 'full-audit',
    name: 'Full Integrity Audit',
    description: 'Scans all supported source files with full AST data-flow, UI wiring, cycle detection, test integrity, and doc sync.',
    patch: {
      presetId: 'full-audit',
      scanMode: 'FULL',
      autoInvestigate: true,
      generateDocs: true,
      runCompilerCheck: false,
      extensions: [...ALL_SUPPORTED_EXTENSIONS],
      analyzers: {
        astDataFlow: true,
        uiBackendWiring: true,
        circularDeps: true,
        suppressions: true,
        testIntegrity: true,
        pythonScanner: true,
      },
    },
  },
  {
    id: 'fast-incremental',
    name: 'Fast Incremental Check',
    description: 'Lightweight pass focusing on TypeScript/JavaScript AST & cycles without regenerating Markdown docs.',
    patch: {
      presetId: 'fast-incremental',
      scanMode: 'INCREMENTAL',
      autoInvestigate: true,
      generateDocs: false,
      runCompilerCheck: false,
      extensions: ['.ts', '.tsx', '.js', '.jsx'],
      analyzers: {
        astDataFlow: true,
        uiBackendWiring: false,
        circularDeps: true,
        suppressions: true,
        testIntegrity: false,
        pythonScanner: false,
      },
    },
  },
  {
    id: 'ui-dataflow',
    name: 'UI Controls & Data Flow',
    description: 'Traces JSX controls, backend endpoints, and configuration variable propagation across TSX/TS modules.',
    patch: {
      presetId: 'ui-dataflow',
      scanMode: 'FULL',
      autoInvestigate: true,
      generateDocs: true,
      runCompilerCheck: false,
      extensions: ['.ts', '.tsx', '.js', '.jsx'],
      analyzers: {
        astDataFlow: true,
        uiBackendWiring: true,
        circularDeps: true,
        suppressions: false,
        testIntegrity: false,
        pythonScanner: false,
      },
    },
  },
];

function getScanConfigPath(projectRoot: string): string {
  return path.join(path.resolve(projectRoot), '.apidacs', 'scan-config.json');
}

function normalizeStringArray(val: unknown, fallback: string[]): string[] {
  if (!Array.isArray(val)) return fallback;
  const cleaned = val
    .map((item) => (typeof item === 'string' ? item.trim() : ''))
    .filter((item) => item.length > 0 && item.length <= 260);
  return Array.from(new Set(cleaned));
}

export function loadScanConfig(projectRoot: string): ScanConfig {
  const filePath = getScanConfigPath(projectRoot);
  if (!fs.existsSync(filePath)) {
    return { ...DEFAULT_SCAN_CONFIG, analyzers: { ...DEFAULT_SCAN_CONFIG.analyzers } };
  }
  try {
    const raw = JSON.parse(fs.readFileSync(filePath, 'utf8')) as Partial<ScanConfig>;
    return mergeScanConfig(DEFAULT_SCAN_CONFIG, raw);
  } catch {
    return { ...DEFAULT_SCAN_CONFIG, analyzers: { ...DEFAULT_SCAN_CONFIG.analyzers } };
  }
}

export function mergeScanConfig(base: ScanConfig, patch: Partial<ScanConfig>): ScanConfig {
  const scopeMode = patch.scopeMode === 'selected-paths' ? 'selected-paths' : patch.scopeMode === 'entire-workspace' ? 'entire-workspace' : base.scopeMode;
  const scanMode = patch.scanMode === 'INCREMENTAL' ? 'INCREMENTAL' : patch.scanMode === 'FULL' ? 'FULL' : base.scanMode;
  const maxFileSizeKb =
    typeof patch.maxFileSizeKb === 'number' && Number.isFinite(patch.maxFileSizeKb)
      ? Math.max(16, Math.min(20480, Math.round(patch.maxFileSizeKb)))
      : base.maxFileSizeKb;

  const presetId: ScanPresetId =
    patch.presetId === 'full-audit' ||
    patch.presetId === 'fast-incremental' ||
    patch.presetId === 'ui-dataflow' ||
    patch.presetId === 'custom'
      ? patch.presetId
      : base.presetId;

  const analyzers: AnalyzerToggles = {
    astDataFlow: patch.analyzers?.astDataFlow ?? base.analyzers.astDataFlow,
    uiBackendWiring: patch.analyzers?.uiBackendWiring ?? base.analyzers.uiBackendWiring,
    circularDeps: patch.analyzers?.circularDeps ?? base.analyzers.circularDeps,
    suppressions: patch.analyzers?.suppressions ?? base.analyzers.suppressions,
    testIntegrity: patch.analyzers?.testIntegrity ?? base.analyzers.testIntegrity,
    pythonScanner: patch.analyzers?.pythonScanner ?? base.analyzers.pythonScanner,
  };

  return {
    presetId,
    scopeMode,
    includedPaths: normalizeStringArray(patch.includedPaths, base.includedPaths).map((p) => p.replace(/\\/g, '/').replace(/^\/+/, '')),
    excludedPatterns: normalizeStringArray(patch.excludedPatterns, base.excludedPatterns),
    extensions: normalizeStringArray(patch.extensions, base.extensions).map((e) => (e.startsWith('.') ? e.toLowerCase() : `.${e.toLowerCase()}`)),
    scanMode,
    maxFileSizeKb,
    respectGitignore: typeof patch.respectGitignore === 'boolean' ? patch.respectGitignore : base.respectGitignore,
    followSymlinks: typeof patch.followSymlinks === 'boolean' ? patch.followSymlinks : base.followSymlinks,
    autoInvestigate: typeof patch.autoInvestigate === 'boolean' ? patch.autoInvestigate : base.autoInvestigate,
    runCompilerCheck: typeof patch.runCompilerCheck === 'boolean' ? patch.runCompilerCheck : base.runCompilerCheck,
    generateDocs: typeof patch.generateDocs === 'boolean' ? patch.generateDocs : base.generateDocs,
    analyzers,
    customPresets: Array.isArray(patch.customPresets) ? patch.customPresets : base.customPresets,
    updatedAt: new Date().toISOString(),
  };
}

export function saveScanConfig(projectRoot: string, patch: Partial<ScanConfig>): ScanConfig {
  const current = loadScanConfig(projectRoot);
  const next = mergeScanConfig(current, patch);
  const filePath = getScanConfigPath(projectRoot);
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, JSON.stringify(next, null, 2), 'utf8');
  return next;
}
