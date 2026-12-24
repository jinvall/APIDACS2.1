import {
  CheckSquare,
  ChevronDown,
  ChevronRight,
  FileCode2,
  Folder,
  Play,
  Plus,
  Save,
  Square,
  Trash2,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import {
  InteractionMode,
  ScanConfigPayload,
  ScanPresetItem,
  WorkspaceEntry,
  WorkspaceTreeNodeItem,
} from '../types/apidacs';

interface ScanConfigViewProps {
  activeWorkspace: WorkspaceEntry;
  interactionMode: InteractionMode;
  onRunConfiguredScan: (overrideConfig?: ScanConfigPayload) => Promise<void>;
  onRefresh: () => Promise<void>;
}

export function ScanConfigView({
  activeWorkspace,
  interactionMode,
  onRunConfiguredScan,
  onRefresh,
}: ScanConfigViewProps) {
  const [config, setConfig] = useState<ScanConfigPayload | null>(null);
  const [presets, setPresets] = useState<ScanPresetItem[]>([]);
  const [supportedExts, setSupportedExts] = useState<string[]>([]);
  const [tree, setTree] = useState<WorkspaceTreeNodeItem[]>([]);
  const [expandedDirs, setExpandedDirs] = useState<Set<string>>(new Set());
  const [newExclusion, setNewExclusion] = useState('');
  const [newPresetName, setNewPresetName] = useState('');
  const [saving, setSaving] = useState(false);
  const [running, setRunning] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    try {
      const [cfgRes, treeRes] = await Promise.all([
        fetch('/api/scan-config'),
        fetch('/api/workspace/tree'),
      ]);
      if (cfgRes.ok) {
        const cfgData = await cfgRes.json();
        setConfig(cfgData.config);
        setPresets(cfgData.presets || []);
        setSupportedExts(cfgData.supportedExtensions || []);
      }
      if (treeRes.ok) {
        const treeData = await treeRes.json();
        setTree(treeData.tree || []);
        const topDirs = new Set<string>(
          (treeData.tree || [])
            .filter((n: WorkspaceTreeNodeItem) => n.kind === 'dir')
            .slice(0, 3)
            .map((n: WorkspaceTreeNodeItem) => n.relativePath),
        );
        setExpandedDirs(topDirs);
      }
    } catch (err) {
      setErrorMsg((err as Error).message);
    }
  }, []);

  useEffect(() => {
    void loadAll();
  }, [activeWorkspace.id, loadAll]);

  async function saveConfig(nextConfig: ScanConfigPayload, quiet = false) {
    setSaving(true);
    setErrorMsg(null);
    if (!quiet) setStatusMsg(null);
    try {
      const res = await fetch('/api/scan-config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextConfig),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save scan configuration');
      setConfig(data.config);
      if (!quiet) setStatusMsg('Saved scan configuration for active workspace.');
      await onRefresh();
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveAndScan() {
    if (!config) return;
    setRunning(true);
    try {
      await saveConfig(config, true);
      await onRunConfiguredScan(config);
    } finally {
      setRunning(false);
    }
  }

  function applyBuiltInPreset(preset: ScanPresetItem) {
    if (!config) return;
    const next: ScanConfigPayload = {
      ...config,
      ...preset.patch,
      presetId: preset.id,
      analyzers: {
        ...config.analyzers,
        ...(preset.patch.analyzers || {}),
      },
    };
    setConfig(next);
    setStatusMsg(`Applied "${preset.name}" profile. Click Save or Run Configured Scan.`);
  }

  function saveCustomPreset() {
    if (!config || !newPresetName.trim()) return;
    const { customPresets, updatedAt: _u, ...snapshot } = config;
    const preset = {
      id: `custom_${Date.now()}`,
      name: newPresetName.trim(),
      description: `${snapshot.scopeMode === 'selected-paths' ? `${snapshot.includedPaths.length} selected path(s)` : 'Entire workspace'} · ${snapshot.extensions.length} ext(s)`,
      config: snapshot,
      createdAt: new Date().toISOString(),
    };
    const next: ScanConfigPayload = {
      ...config,
      presetId: 'custom',
      customPresets: [...customPresets, preset],
    };
    setNewPresetName('');
    void saveConfig(next);
  }

  function togglePathIncluded(relPath: string) {
    if (!config) return;
    const exists = config.includedPaths.includes(relPath);
    const includedPaths = exists
      ? config.includedPaths.filter((p) => p !== relPath)
      : [...config.includedPaths, relPath];
    setConfig({
      ...config,
      presetId: 'custom',
      scopeMode: includedPaths.length > 0 ? 'selected-paths' : config.scopeMode,
      includedPaths,
    });
  }

  function toggleExtension(ext: string) {
    if (!config) return;
    const exists = config.extensions.includes(ext);
    const extensions = exists
      ? config.extensions.filter((e) => e !== ext)
      : [...config.extensions, ext];
    setConfig({ ...config, presetId: 'custom', extensions });
  }

  function addExclusion() {
    if (!config || !newExclusion.trim()) return;
    const clean = newExclusion.trim();
    if (!config.excludedPatterns.includes(clean)) {
      setConfig({
        ...config,
        presetId: 'custom',
        excludedPatterns: [...config.excludedPatterns, clean],
      });
    }
    setNewExclusion('');
  }

  function renderTreeNodes(nodes: WorkspaceTreeNodeItem[], depth = 0) {
    if (!config) return null;
    return nodes.map((node) => {
      const isChecked = config.includedPaths.includes(node.relativePath);
      const isExpanded = expandedDirs.has(node.relativePath);
      return (
        <div key={node.relativePath}>
          <div
            className="flex items-center gap-2 py-1.5 px-2 rounded hover:bg-slate-50 dark:hover:bg-slate-800/50 text-xs"
            style={{ paddingLeft: `${depth * 16 + 8}px` }}
          >
            {node.kind === 'dir' ? (
              <button
                type="button"
                onClick={() => {
                  const next = new Set(expandedDirs);
                  if (isExpanded) next.delete(node.relativePath);
                  else next.add(node.relativePath);
                  setExpandedDirs(next);
                }}
                className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 shrink-0"
              >
                {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              </button>
            ) : (
              <span className="w-3.5 shrink-0" />
            )}

            <button
              type="button"
              onClick={() => togglePathIncluded(node.relativePath)}
              className="flex items-center gap-2 text-left min-w-0 flex-1"
            >
              {isChecked ? (
                <CheckSquare className="w-3.5 h-3.5 text-slate-900 dark:text-slate-100 shrink-0" />
              ) : (
                <Square className="w-3.5 h-3.5 text-slate-400 dark:text-slate-600 shrink-0" />
              )}
              {node.kind === 'dir' ? (
                <Folder className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
              ) : (
                <FileCode2 className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
              )}
              <span className="font-mono text-slate-800 dark:text-slate-200 truncate">{node.name}</span>
            </button>
          </div>

          {node.kind === 'dir' && isExpanded && node.children && node.children.length > 0 && (
            <div>{renderTreeNodes(node.children, depth + 1)}</div>
          )}
        </div>
      );
    });
  }

  if (!config) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-8 text-sm text-slate-500 dark:text-slate-400">
        Loading workspace scan configuration...
      </div>
    );
  }

  const cliPreview = [
    'apidacs scan',
    config.scanMode === 'INCREMENTAL' ? '--changed' : '',
    config.runCompilerCheck ? '--compiler' : '',
    `--project "${activeWorkspace.rootPath}"`,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="space-y-6">
      {/* Header & Save/Run Actions */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Scan Configuration · {activeWorkspace.name}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {interactionMode === 'guided'
                ? 'Choose whether to scan your entire project or target specific folders and files, toggle individual analyzers, and save reusable scan profiles.'
                : 'Workspace-scoped AST discovery filters, analyzer flags, and lifecycle automation settings.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              disabled={saving}
              onClick={() => void saveConfig(config)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? 'Saving...' : 'Save Configuration'}</span>
            </button>
            <button
              type="button"
              disabled={running}
              onClick={() => void handleSaveAndScan()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-md hover:bg-slate-800 dark:hover:bg-white disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{running ? 'Running Live Scan...' : 'Save & Stream Live Scan'}</span>
            </button>
          </div>
        </div>

        {(statusMsg || errorMsg) && (
          <div
            className={`mt-4 p-3 rounded border text-xs ${
              errorMsg
                ? 'border-red-200 dark:border-red-900/70 bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300'
                : 'border-emerald-200 dark:border-emerald-900/70 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300'
            }`}
          >
            {errorMsg || statusMsg}
          </div>
        )}
      </section>

      {/* Preset Profiles */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            01. Scan Profiles &amp; Saved Presets
          </h3>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newPresetName}
              onChange={(e) => setNewPresetName(e.target.value)}
              placeholder="Save current as preset..."
              className="px-2.5 py-1 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded"
            />
            <button
              type="button"
              onClick={saveCustomPreset}
              disabled={!newPresetName.trim()}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap"
            >
              <Plus className="w-3 h-3" />
              <span>Save Preset</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {presets.map((p) => {
            const active = config.presetId === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => applyBuiltInPreset(p)}
                className={`text-left p-4 rounded-md border transition-colors ${
                  active
                    ? 'border-slate-900 dark:border-slate-100 bg-slate-50 dark:bg-slate-800/80'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">{p.name}</div>
                <div className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{p.description}</div>
              </button>
            );
          })}
        </div>

        {config.customPresets.length > 0 && (
          <div className="pt-2 space-y-2">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Custom Workspace Presets</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {config.customPresets.map((cp) => (
                <div
                  key={cp.id}
                  className="p-3 border border-slate-200 dark:border-slate-800 rounded-md flex items-center justify-between gap-2"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setConfig({ ...config, ...cp.config, customPresets: config.customPresets });
                      setStatusMsg(`Loaded custom preset "${cp.name}".`);
                    }}
                    className="text-left min-w-0 flex-1"
                  >
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">{cp.name}</div>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">{cp.description}</div>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      void saveConfig({
                        ...config,
                        customPresets: config.customPresets.filter((item) => item.id !== cp.id),
                      })
                    }
                    className="p-1 text-slate-400 hover:text-red-600 dark:hover:text-red-400"
                    aria-label={`Delete preset ${cp.name}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Target Scope: Entire Workspace vs Selected Folders/Files */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <section className="xl:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              02. Target Scope (Folders &amp; Files)
            </h3>
            <div className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-md">
              <button
                type="button"
                onClick={() => setConfig({ ...config, presetId: 'custom', scopeMode: 'entire-workspace' })}
                className={`px-2.5 py-1 text-xs font-medium rounded whitespace-nowrap ${
                  config.scopeMode === 'entire-workspace'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Entire Workspace
              </button>
              <button
                type="button"
                onClick={() => setConfig({ ...config, presetId: 'custom', scopeMode: 'selected-paths' })}
                className={`px-2.5 py-1 text-xs font-medium rounded whitespace-nowrap ${
                  config.scopeMode === 'selected-paths'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Selected Paths ({config.includedPaths.length})
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            {config.scopeMode === 'entire-workspace'
              ? 'All eligible files in the workspace root will be scanned. Switch to Selected Paths or click checkboxes below to target specific folders or files.'
              : 'Only checked folders and files below will be traversed and analyzed.'}
          </p>

          <div className="max-h-96 overflow-y-auto border border-slate-200 dark:border-slate-800 rounded-md p-2 bg-slate-50 dark:bg-slate-950/50">
            {tree.length === 0 ? (
              <div className="p-4 text-xs text-slate-500 dark:text-slate-400">No files found in workspace tree.</div>
            ) : (
              renderTreeNodes(tree)
            )}
          </div>

          {config.includedPaths.length > 0 && (
            <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 pt-1">
              <span className="font-mono truncate">
                Targeted: {config.includedPaths.join(', ')}
              </span>
              <button
                type="button"
                onClick={() => setConfig({ ...config, includedPaths: [], scopeMode: 'entire-workspace' })}
                className="text-red-700 dark:text-red-400 hover:underline whitespace-nowrap shrink-0 ml-2"
              >
                Reset Scope
              </button>
            </div>
          )}
        </section>

        {/* Extensions, Exclusions, Analyzers & Behavior */}
        <section className="xl:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 space-y-6">
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              03. File Types &amp; Exclusions
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {supportedExts.map((ext) => {
                const active = config.extensions.includes(ext);
                return (
                  <button
                    key={ext}
                    type="button"
                    onClick={() => toggleExtension(ext)}
                    className={`px-2.5 py-1 text-xs font-mono rounded border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100'
                        : 'bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {ext}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-medium text-slate-700 dark:text-slate-300">Excluded Folders &amp; Glob Patterns</div>
              {!config.excludedPatterns.includes('APIDACS') && (
                <button
                  type="button"
                  onClick={() =>
                    setConfig({
                      ...config,
                      presetId: 'custom',
                      excludedPatterns: [...config.excludedPatterns, 'APIDACS'],
                    })
                  }
                  className="text-[11px] font-mono text-sky-700 dark:text-sky-400 hover:underline whitespace-nowrap"
                >
                  + Exclude vendored APIDACS/
                </button>
              )}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newExclusion}
                onChange={(e) => setNewExclusion(e.target.value)}
                placeholder="Add folder or pattern (e.g. *.generated.ts, tmp)..."
                className="flex-1 px-3 py-1.5 text-xs font-mono bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-md"
              />
              <button
                type="button"
                onClick={addExclusion}
                className="px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                Exclude
              </button>
            </div>
            <div className="max-h-28 overflow-y-auto border border-slate-200 dark:border-slate-800 rounded p-2 flex flex-wrap gap-2 bg-slate-50 dark:bg-slate-950/40">
              {config.excludedPatterns.map((pat) => (
                <button
                  key={pat}
                  type="button"
                  onClick={() =>
                    setConfig({
                      ...config,
                      presetId: 'custom',
                      excludedPatterns: config.excludedPatterns.filter((p) => p !== pat),
                    })
                  }
                  title="Click to remove exclusion"
                  className="text-xs font-mono text-slate-700 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400"
                >
                  {pat} ×
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              04. Active Analyzers &amp; Execution Rules
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {(
                [
                  ['astDataFlow', 'AST Variable & Data-Flow Tracer'],
                  ['uiBackendWiring', 'UI Control to Backend Wiring'],
                  ['circularDeps', 'Circular Import Cycle Detector'],
                  ['suppressions', 'Diagnostic Suppression Auditor'],
                  ['testIntegrity', 'Test Quality & Assertion Check'],
                  ['pythonScanner', 'Python Module Scanner'],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.analyzers[key]}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        presetId: 'custom',
                        analyzers: { ...config.analyzers, [key]: e.target.checked },
                      })
                    }
                    className="rounded border-slate-300 dark:border-slate-700"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
              <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.respectGitignore}
                  onChange={(e) => setConfig({ ...config, respectGitignore: e.target.checked })}
                />
                <span>Respect .gitignore rules</span>
              </label>
              <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.autoInvestigate}
                  onChange={(e) => setConfig({ ...config, autoInvestigate: e.target.checked })}
                />
                <span>Auto-run 8-step investigation</span>
              </label>
              <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.generateDocs}
                  onChange={(e) => setConfig({ ...config, generateDocs: e.target.checked })}
                />
                <span>Sync 14 Markdown integrity docs</span>
              </label>
              <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.runCompilerCheck}
                  onChange={(e) => setConfig({ ...config, runCompilerCheck: e.target.checked })}
                />
                <span>Run TypeScript compiler check</span>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="space-y-1">
                <label htmlFor="scan-mode-sel" className="block text-xs text-slate-500 dark:text-slate-400">
                  Scan Mode
                </label>
                <select
                  id="scan-mode-sel"
                  value={config.scanMode}
                  onChange={(e) => setConfig({ ...config, scanMode: e.target.value as 'FULL' | 'INCREMENTAL' })}
                  className="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded"
                >
                  <option value="FULL">FULL</option>
                  <option value="INCREMENTAL">INCREMENTAL</option>
                </select>
              </div>
              <div className="space-y-1">
                <label htmlFor="max-file-kb" className="block text-xs text-slate-500 dark:text-slate-400">
                  Max File Size (KB)
                </label>
                <input
                  id="max-file-kb"
                  type="number"
                  min={16}
                  max={20480}
                  value={config.maxFileSizeKb}
                  onChange={(e) => setConfig({ ...config, maxFileSizeKb: Number(e.target.value) || 1024 })}
                  className="w-full px-2.5 py-1.5 text-xs font-mono tabular-nums bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded"
                />
              </div>
            </div>
          </div>

          {interactionMode === 'console' && (
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Equivalent CLI Command</div>
              <pre className="p-2.5 rounded bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-800 dark:text-slate-200 overflow-x-auto">
                {cliPreview}
              </pre>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
