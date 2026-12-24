import {
  ArrowUp,
  Check,
  FileCode2,
  Folder,
  FolderGit2,
  FolderOpen,
  FolderPlus,
  GitBranch,
  HardDrive,
  Laptop,
  Play,
  Trash2,
  Upload,
} from 'lucide-react';
import { ChangeEvent, DragEvent, InputHTMLAttributes, useCallback, useEffect, useRef, useState } from 'react';
import {
  BrowseResultPayload,
  DriveInfoItem,
  InteractionMode,
  WorkspaceEntry,
} from '../types/apidacs';

interface WorkspacesViewProps {
  activeWorkspace: WorkspaceEntry;
  workspaces: WorkspaceEntry[];
  interactionMode: InteractionMode;
  level3Token: string | null;
  level3Unlocked: boolean;
  onRequestLevel3Unlock: (notice?: string) => void;
  onRefresh: () => Promise<void>;
  onNavigate: (tab: 'overview' | 'config' | 'logs' | 'findings') => void;
}

interface PendingUploadFile {
  relativePath: string;
  content: string;
  sizeBytes: number;
}

const SKIP_UPLOAD_SEGMENTS = new Set(['node_modules', '.git', 'dist', 'build', '.next', '.vite', '__pycache__']);
const ALLOWED_UPLOAD_EXTS = new Set([
  '.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.py', '.json', '.html', '.css', '.md', '.txt', '.yml', '.yaml',
]);

function formatBytes(bytes?: number): string {
  if (bytes === undefined || !Number.isFinite(bytes)) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}

export function WorkspacesView({
  activeWorkspace,
  workspaces,
  interactionMode,
  level3Token,
  level3Unlocked,
  onRequestLevel3Unlock,
  onRefresh,
  onNavigate,
}: WorkspacesViewProps) {
  const [importTab, setImportTab] = useState<'local' | 'drives' | 'git'>('local');
  const [drives, setDrives] = useState<DriveInfoItem[]>([]);
  const [browse, setBrowse] = useState<BrowseResultPayload | null>(null);
  const [manualPath, setManualPath] = useState('');
  const [browseError, setBrowseError] = useState<string | null>(null);

  const [pendingFiles, setPendingFiles] = useState<PendingUploadFile[]>([]);
  const [uploadName, setUploadName] = useState('');
  const [gitUrl, setGitUrl] = useState('');
  const [gitName, setGitName] = useState('');
  const [autoScanOnImport, setAutoScanOnImport] = useState(true);
  const [busyMsg, setBusyMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const folderInputRef = useRef<HTMLInputElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const loadDrives = useCallback(async () => {
    try {
      const res = await fetch('/api/fs/drives');
      if (res.ok) {
        const data = (await res.json()) as { drives: DriveInfoItem[] };
        setDrives(data.drives || []);
        if (!browse && data.drives?.length > 0) {
          void loadDirectory(data.drives[0].path);
        }
      }
    } catch {
      // Handled on browse
    }
  }, [browse]);

  async function loadDirectory(targetPath: string) {
    setBrowseError(null);
    try {
      const res = await fetch(`/api/fs/browse?path=${encodeURIComponent(targetPath)}`);
      const data = await res.json();
      if (!res.ok) {
        setBrowseError(data.error || 'Failed to read directory');
        return;
      }
      setBrowse(data as BrowseResultPayload);
      setManualPath((data as BrowseResultPayload).currentPath);
    } catch (err) {
      setBrowseError((err as Error).message);
    }
  }

  useEffect(() => {
    void loadDrives();
  }, [loadDrives]);

  async function processBrowserFileList(fileList: FileList | File[]) {
    const arr = Array.from(fileList);
    const collected: PendingUploadFile[] = [];
    let inferredRootName = '';

    for (const file of arr) {
      const rel = (file as File & { webkitRelativePath?: string }).webkitRelativePath || file.name;
      const parts = rel.split('/').filter(Boolean);
      if (!inferredRootName && parts.length > 1) {
        inferredRootName = parts[0];
      }
      if (parts.some((p) => SKIP_UPLOAD_SEGMENTS.has(p))) continue;
      const dotIdx = file.name.lastIndexOf('.');
      const ext = dotIdx >= 0 ? file.name.slice(dotIdx).toLowerCase() : '';
      if (!ALLOWED_UPLOAD_EXTS.has(ext) && file.name !== 'package.json' && file.name !== 'tsconfig.json') {
        continue;
      }
      if (file.size > 1024 * 1024) continue;
      try {
        const content = await file.text();
        const normalizedRel = parts.length > 1 ? parts.slice(1).join('/') : rel;
        collected.push({
          relativePath: normalizedRel || file.name,
          content,
          sizeBytes: file.size,
        });
      } catch {
        // Skip unreadable file
      }
      if (collected.length >= 600) break;
    }

    setPendingFiles(collected);
    if (inferredRootName && !uploadName.trim()) {
      setUploadName(inferredRootName);
    } else if (!uploadName.trim() && collected.length > 0) {
      setUploadName('Local Selection');
    }
    setErrorMsg(collected.length === 0 ? 'No supported source files found in selection (.ts, .tsx, .js, .py, .json, .html, .css).' : null);
  }

  function handleFolderInputChange(e: ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) {
      void processBrowserFileList(e.target.files);
    }
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      void processBrowserFileList(e.dataTransfer.files);
    }
  }

  async function handleImportUploadedFiles() {
    if (pendingFiles.length === 0) return;
    setErrorMsg(null);
    setStatusMsg(null);
    setBusyMsg('Importing files into managed GUI workspace and scanning...');
    try {
      const res = await fetch('/api/workspaces/import-files', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: uploadName.trim() || 'Imported Project',
          files: pendingFiles.map((f) => ({ relativePath: f.relativePath, content: f.content })),
          autoScan: autoScanOnImport,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Import failed');
      setPendingFiles([]);
      setUploadName('');
      setStatusMsg(
        `Imported workspace "${data.workspace.name}"${data.scanSummary ? ` and scanned ${data.scanSummary.filesScanned} file(s)` : ''}.`,
      );
      await onRefresh();
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setBusyMsg(null);
    }
  }

  async function handleImportHostPath(targetPath: string, mode: 'link' | 'copy', customName?: string) {
    if (!level3Token || !level3Unlocked) {
      onRequestLevel3Unlock('Unlock Level 3 authorization to import a host directory.');
      return;
    }
    setErrorMsg(null);
    setStatusMsg(null);
    setBusyMsg(mode === 'copy' ? 'Copying project into workspace and running initial scan...' : 'Linking target path and scanning...');
    try {
      const res = await fetch('/api/workspaces/import-path', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${level3Token}`,
        },
        body: JSON.stringify({
          targetPath,
          name: customName,
          mode,
          autoScan: autoScanOnImport,
        }),
      });
      const data = await res.json();
      if (res.status === 403) {
        onRequestLevel3Unlock(data.error || 'Unlock Level 3 authorization to import a host directory.');
        return;
      }
      if (!res.ok) throw new Error(data.error || 'Failed to import path');
      setStatusMsg(
        `Workspace "${data.workspace.name}" activated${data.scanSummary ? ` (${data.scanSummary.filesScanned} files scanned, ${data.scanSummary.observationsCount} diagnostics)` : ''}.`,
      );
      await onRefresh();
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setBusyMsg(null);
    }
  }

  async function handleImportGitRepo() {
    if (!gitUrl.trim()) return;
    if (!level3Token || !level3Unlocked) {
      onRequestLevel3Unlock('Unlock Level 3 authorization to clone an external Git repository.');
      return;
    }
    setErrorMsg(null);
    setStatusMsg(null);
    setBusyMsg('Cloning HTTPS repository and running initial scan...');
    try {
      const res = await fetch('/api/workspaces/import-git', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${level3Token}`,
        },
        body: JSON.stringify({
          repoUrl: gitUrl.trim(),
          name: gitName.trim() || undefined,
          autoScan: autoScanOnImport,
        }),
      });
      const data = await res.json();
      if (res.status === 403) {
        onRequestLevel3Unlock(data.error || 'Unlock Level 3 authorization to clone an external Git repository.');
        return;
      }
      if (!res.ok) throw new Error(data.error || 'Repository import failed');
      setGitUrl('');
      setGitName('');
      setStatusMsg(
        `Cloned "${data.workspace.name}" into GUI workspace${data.scanSummary ? ` (${data.scanSummary.filesScanned} files scanned)` : ''}.`,
      );
      await onRefresh();
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setBusyMsg(null);
    }
  }

  async function handleSwitchWorkspace(id: string) {
    setErrorMsg(null);
    setBusyMsg('Switching active workspace...');
    try {
      const res = await fetch('/api/workspace/switch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ workspaceId: id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Switch failed');
      await onRefresh();
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setBusyMsg(null);
    }
  }

  async function handleDeleteWorkspace(id: string) {
    if (!level3Unlocked || !level3Token) {
      onRequestLevel3Unlock('Unlock Level 3 authorization to remove a workspace.');
      return;
    }
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/workspaces/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${level3Token}`,
        },
        body: JSON.stringify({ confirmed: true }),
      });
      const data = await res.json();
      if (res.status === 403 && data?.code === 'LEVEL_3_LOCKED') {
        onRequestLevel3Unlock(data.error || 'Level 3 authorization required.');
        return;
      }
      if (!res.ok) throw new Error(data.error || 'Delete failed');
      setPendingDeleteId(null);
      setStatusMsg('Removed workspace from GUI catalog.');
      await onRefresh();
    } catch (err) {
      setErrorMsg((err as Error).message);
    }
  }

  return (
    <div className="space-y-8">
      {interactionMode === 'guided' && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Import a Project or Scan Any Drive, Folder, or File
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            Choose how you want to bring code into APIDACS: upload a folder or individual files directly from your computer, browse host drives and directories, or clone an HTTPS Git repository. Once imported as a workspace, you can customize which paths and analyzers run and inspect live processing logs.
          </p>
        </section>
      )}

      {(statusMsg || errorMsg || busyMsg) && (
        <div
          className={`p-4 rounded-lg border text-sm ${
            errorMsg
              ? 'bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-900/70 text-red-800 dark:text-red-300'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200'
          }`}
        >
          {busyMsg || errorMsg || statusMsg}
        </div>
      )}

      {/* Registered Workspaces List */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              GUI Workspaces ({workspaces.length})
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Active workspace: <span className="font-mono text-slate-800 dark:text-slate-200">{activeWorkspace.name}</span>
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('config')}
              className="px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              Manage Scan Config
            </button>
            <button
              type="button"
              onClick={() => onNavigate('logs')}
              className="px-3 py-1.5 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-md hover:bg-slate-800 dark:hover:bg-white whitespace-nowrap shrink-0"
            >
              View Processing Logs
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-xs font-medium text-slate-500 dark:text-slate-400">
                <th className="py-2 pr-4">Workspace</th>
                <th className="py-2 pr-4">Source</th>
                <th className="py-2 pr-4">Path / Origin</th>
                <th className="py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {workspaces.map((ws) => {
                const isActive = ws.id === activeWorkspace.id;
                return (
                  <tr key={ws.id} className="h-12 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="pr-4 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                      <span className="inline-flex items-center gap-2">
                        <FolderGit2 className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
                        <span>{ws.name}</span>
                        {isActive && (
                          <span className="text-xs font-mono text-emerald-700 dark:text-emerald-400">
                            · Active
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="pr-4 font-mono text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                      {ws.sourceType}
                    </td>
                    <td className="pr-4 font-mono text-xs text-slate-500 dark:text-slate-400 max-w-md truncate">
                      {ws.sourceLabel} · {ws.rootPath}
                    </td>
                    <td className="text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        {isActive ? (
                          <button
                            type="button"
                            onClick={() => onNavigate('overview')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800 rounded hover:bg-emerald-50 dark:hover:bg-emerald-950/40 whitespace-nowrap"
                          >
                            <Check className="w-3 h-3" />
                            <span>Inspect</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => void handleSwitchWorkspace(ws.id)}
                            className="px-2.5 py-1 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                          >
                            Open Workspace
                          </button>
                        )}
                        {!ws.isBuiltin &&
                          (pendingDeleteId === ws.id ? (
                            <span className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => void handleDeleteWorkspace(ws.id)}
                                className="px-2 py-1 text-[11px] font-medium bg-red-700 text-white rounded hover:bg-red-800 whitespace-nowrap"
                              >
                                Confirm Remove (L3)
                              </button>
                              <button
                                type="button"
                                onClick={() => setPendingDeleteId(null)}
                                className="px-2 py-1 text-[11px] border border-slate-300 dark:border-slate-700 rounded text-slate-600 dark:text-slate-300"
                              >
                                Cancel
                              </button>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                if (!level3Unlocked) {
                                  onRequestLevel3Unlock('Unlock Level 3 authorization to remove a workspace.');
                                  return;
                                }
                                setPendingDeleteId(ws.id);
                              }}
                              aria-label={`Remove ${ws.name}`}
                              className="p-1.5 text-slate-500 hover:text-red-700 dark:text-slate-400 dark:hover:text-red-400 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Project Import & Drive/Folder/File Scanner */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-md">
            <button
              type="button"
              onClick={() => setImportTab('local')}
              className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                importTab === 'local'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <Laptop className="w-3.5 h-3.5" />
              <span>Your Computer (Folder / Files)</span>
            </button>
            <button
              type="button"
              onClick={() => setImportTab('drives')}
              className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                importTab === 'drives'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <HardDrive className="w-3.5 h-3.5" />
              <span>Host Drives &amp; Directories</span>
            </button>
            <button
              type="button"
              onClick={() => setImportTab('git')}
              className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                importTab === 'git'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>Git HTTPS Repository</span>
            </button>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={autoScanOnImport}
              onChange={(e) => setAutoScanOnImport(e.target.checked)}
              className="rounded border-slate-300 dark:border-slate-700"
            />
            <span>Run initial scan immediately on import</span>
          </label>
        </div>

        {/* Tab 1: Local Folder / Files Picker & Drag-Drop */}
        {importTab === 'local' && (
          <div className="space-y-5">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`border border-dashed rounded-lg p-8 text-center transition-colors ${
                isDragging
                  ? 'border-slate-900 dark:border-slate-100 bg-slate-100 dark:bg-slate-800/80'
                  : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/50'
              }`}
            >
              <Upload className="w-6 h-6 text-slate-500 dark:text-slate-400 mx-auto mb-3" />
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Select a Project Folder or Individual Files
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
                Drag and drop source files here, or pick a folder or file set from your machine. Heavy build directories like node_modules and .git are automatically excluded.
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <input
                  ref={folderInputRef}
                  type="file"
                  {...({ webkitdirectory: '', directory: '' } as InputHTMLAttributes<HTMLInputElement>)}
                  multiple
                  onChange={handleFolderInputChange}
                  className="hidden"
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  onChange={handleFolderInputChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => folderInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-md hover:bg-slate-800 dark:hover:bg-white whitespace-nowrap"
                >
                  <FolderOpen className="w-3.5 h-3.5" />
                  <span>Choose Folder</span>
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  <FileCode2 className="w-3.5 h-3.5" />
                  <span>Choose Files</span>
                </button>
              </div>
            </div>

            {pendingFiles.length > 0 && (
              <div className="border border-slate-200 dark:border-slate-800 rounded-lg p-4 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-3">
                    <label htmlFor="ws-upload-name" className="text-xs font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap">
                      Workspace Name
                    </label>
                    <input
                      id="ws-upload-name"
                      type="text"
                      value={uploadName}
                      onChange={(e) => setUploadName(e.target.value)}
                      placeholder="e.g. my-service"
                      className="flex-1 max-w-xs px-3 py-1.5 text-sm bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-md"
                    />
                    <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      {pendingFiles.length} file(s) staged
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPendingFiles([])}
                      className="px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                    >
                      Clear
                    </button>
                    <button
                      type="button"
                      disabled={Boolean(busyMsg)}
                      onClick={() => void handleImportUploadedFiles()}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-md hover:bg-slate-800 dark:hover:bg-white disabled:opacity-50 whitespace-nowrap"
                    >
                      <FolderPlus className="w-3.5 h-3.5" />
                      <span>Import as Workspace</span>
                    </button>
                  </div>
                </div>

                <div className="max-h-56 overflow-y-auto border border-slate-200 dark:border-slate-800 rounded divide-y divide-slate-100 dark:divide-slate-800/80">
                  {pendingFiles.slice(0, 100).map((f) => (
                    <div key={f.relativePath} className="px-3 py-1.5 flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-800 dark:text-slate-200 truncate pr-4">{f.relativePath}</span>
                      <span className="text-slate-500 dark:text-slate-400 tabular-nums shrink-0">{formatBytes(f.sizeBytes)}</span>
                    </div>
                  ))}
                  {pendingFiles.length > 100 && (
                    <div className="px-3 py-2 text-xs text-slate-500 dark:text-slate-400">
                      Showing first 100 of {pendingFiles.length} staged files.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Host Drives, Mounts & Directory Navigator */}
        {importTab === 'drives' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 space-y-2">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Detected Drives &amp; Mount Points
              </div>
              <div className="border border-slate-200 dark:border-slate-800 rounded-md divide-y divide-slate-100 dark:divide-slate-800/80">
                {drives.map((d) => (
                  <div key={d.id} className="p-3 flex items-center justify-between gap-2 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <button
                      type="button"
                      onClick={() => void loadDirectory(d.path)}
                      className="text-left min-w-0 flex-1"
                    >
                      <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {d.label}
                      </div>
                      <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {d.path}
                        {d.freeBytes ? ` · ${formatBytes(d.freeBytes)} free` : ''}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleImportHostPath(d.path, 'link', d.label)}
                      className="px-2 py-1 text-[11px] font-medium border border-slate-300 dark:border-slate-700 rounded text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                    >
                      Scan
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={manualPath}
                  onChange={(e) => setManualPath(e.target.value)}
                  placeholder="Enter drive, folder, or file path..."
                  className="flex-1 px-3 py-1.5 text-xs font-mono bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-md"
                />
                <button
                  type="button"
                  onClick={() => void loadDirectory(manualPath)}
                  className="px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  Browse Path
                </button>
                <button
                  type="button"
                  onClick={() => void handleImportHostPath(manualPath, 'link')}
                  className="px-3 py-1.5 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-md hover:bg-slate-800 dark:hover:bg-white whitespace-nowrap shrink-0"
                >
                  Import Path
                </button>
              </div>

              {browseError && (
                <div className="p-3 border border-red-200 dark:border-red-900/70 bg-red-50 dark:bg-red-950/40 rounded text-xs text-red-700 dark:text-red-300">
                  {browseError}
                </div>
              )}

              {browse && (
                <div className="border border-slate-200 dark:border-slate-800 rounded-md overflow-hidden">
                  <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      {browse.parentPath && (
                        <button
                          type="button"
                          onClick={() => void loadDirectory(browse.parentPath!)}
                          className="inline-flex items-center gap-1 px-2 py-1 text-xs border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
                        >
                          <ArrowUp className="w-3 h-3" />
                          <span>Up</span>
                        </button>
                      )}
                      <span className="font-mono text-xs text-slate-800 dark:text-slate-200 truncate">
                        {browse.currentPath}
                      </span>
                      {browse.isProjectRoot && (
                        <span className="text-xs font-mono text-emerald-700 dark:text-emerald-400 shrink-0">
                          · Project ({browse.projectMarkers.join(', ')})
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => void handleImportHostPath(browse.currentPath, 'link')}
                        className="px-2.5 py-1 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                      >
                        Link Folder
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleImportHostPath(browse.currentPath, 'copy')}
                        className="px-2.5 py-1 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded hover:bg-slate-800 dark:hover:bg-white whitespace-nowrap"
                      >
                        Copy as Workspace
                      </button>
                    </div>
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80">
                    {browse.entries.map((entry) => (
                      <div
                        key={entry.path}
                        className="px-4 py-2 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-xs"
                      >
                        {entry.kind === 'dir' ? (
                          <button
                            type="button"
                            onClick={() => void loadDirectory(entry.path)}
                            className="flex items-center gap-2 text-left min-w-0 flex-1 text-slate-900 dark:text-slate-100 font-medium hover:underline"
                          >
                            <Folder className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                            <span className="truncate">{entry.name}</span>
                            {entry.isProjectRoot && (
                              <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400 shrink-0">
                                · project
                              </span>
                            )}
                          </button>
                        ) : (
                          <div className="flex items-center gap-2 min-w-0 flex-1 text-slate-700 dark:text-slate-300">
                            <FileCode2 className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                            <span className="font-mono truncate">{entry.name}</span>
                          </div>
                        )}

                        <div className="flex items-center gap-3 shrink-0">
                          <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                            {entry.kind === 'dir' ? 'dir' : formatBytes(entry.sizeBytes)}
                          </span>
                          <button
                            type="button"
                            onClick={() => void handleImportHostPath(entry.path, 'link')}
                            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium border border-slate-300 dark:border-slate-700 rounded text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                          >
                            <Play className="w-2.5 h-2.5" />
                            <span>{entry.kind === 'dir' ? 'Scan Folder' : 'Scan File'}</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Git Repository Import */}
        {importTab === 'git' && (
          <div className="max-w-2xl space-y-4">
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Clone any public HTTPS repository from GitHub, GitLab, Bitbucket, or Codeberg directly into a managed GUI workspace.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="url"
                value={gitUrl}
                onChange={(e) => setGitUrl(e.target.value)}
                placeholder="https://github.com/owner/repository.git"
                className="sm:col-span-2 px-3 py-2 text-sm bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-md"
              />
              <input
                type="text"
                value={gitName}
                onChange={(e) => setGitName(e.target.value)}
                placeholder="Workspace name (optional)"
                className="px-3 py-2 text-sm bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-md"
              />
            </div>
            <button
              type="button"
              disabled={!gitUrl.trim() || Boolean(busyMsg)}
              onClick={() => void handleImportGitRepo()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-md hover:bg-slate-800 dark:hover:bg-white disabled:opacity-50 whitespace-nowrap"
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>Clone &amp; Import Workspace</span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
