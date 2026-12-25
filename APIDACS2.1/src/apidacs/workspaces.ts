import fs from 'node:fs';
import path from 'node:path';
import { ensureDir, resolveContainedPath, safeSpawn, stableId } from './platform.js';
import { saveScanConfig } from './scan-config.js';

export type WorkspaceSourceType = 'builtin' | 'host-path' | 'uploaded-folder' | 'git-repo';

export interface WorkspaceEntry {
  id: string;
  name: string;
  rootPath: string;
  sourceType: WorkspaceSourceType;
  sourceLabel: string;
  isBuiltin: boolean;
  isCopiedManaged: boolean;
  createdAt: string;
}

interface WorkspaceCatalogFile {
  activeWorkspaceId: string;
  workspaces: WorkspaceEntry[];
}

const ALLOWED_GIT_HOSTS = new Set(['github.com', 'gitlab.com', 'bitbucket.org', 'codeberg.org']);

function getCatalogPath(hostRoot: string): string {
  return path.join(path.resolve(hostRoot), '.apidacs', 'workspaces.json');
}

function getManagedWorkspacesDir(hostRoot: string): string {
  return path.join(path.resolve(hostRoot), '.apidacs', 'imported-workspaces');
}

function getDemoWorkspaceRoot(hostRoot: string): string {
  return path.join(path.resolve(hostRoot), '.apidacs', 'demo-workspace');
}

function ensureDemoFixture(demoRoot: string): string {
  if (!fs.existsSync(demoRoot)) {
    ensureDir(path.join(demoRoot, 'src'));
    fs.writeFileSync(
      path.join(demoRoot, 'src', 'audioConfig.ts'),
      `// Controlled Synthetic Project Fixture for APIDACS Lifecycle Exploration
export const defaultSampleRate = 44100;
export let userSelectedSampleRate = 96000;

export function logSampleRate() {
  console.log('Selected sample rate:', userSelectedSampleRate);
}

export function initAudioEngine(requestedConfig: { sampleRate: number }) {
  // Disconnected data flow: ignores requestedConfig and uses hardcoded 44100
  return 44100;
}
`,
      'utf8',
    );
    fs.writeFileSync(
      path.join(demoRoot, 'src', 'SettingsPanel.tsx'),
      `import { logSampleRate } from './audioConfig';

export function SettingsPanel() {
  const unusedPanelFlag = true;
  return (
    <div>
      <button onClick={() => logSampleRate()}>Apply Audio Settings</button>
      <button onClick={() => {}}>Reset Defaults</button>
    </div>
  );
}
`,
      'utf8',
    );
    fs.writeFileSync(
      path.join(demoRoot, 'src', 'moduleA.ts'),
      `import { helperB } from './moduleB';
export function helperA(n: number): number {
  return n > 0 ? helperB(n - 1) : 0;
}
`,
      'utf8',
    );
    fs.writeFileSync(
      path.join(demoRoot, 'src', 'moduleB.ts'),
      `import { helperA } from './moduleA';
export function helperB(n: number): number {
  return n > 0 ? helperA(n - 1) : 1;
}
`,
      'utf8',
    );
    fs.writeFileSync(
      path.join(demoRoot, 'src', 'audio.test.ts'),
      `it.skip('verifies sample rate reaches audio engine', () => {
  // Skipped test fixture
});
`,
      'utf8',
    );
  }
  return demoRoot;
}

function defaultCatalog(hostRoot: string): WorkspaceCatalogFile {
  const absHost = path.resolve(hostRoot);
  const demoRoot = ensureDemoFixture(getDemoWorkspaceRoot(absHost));
  const now = new Date().toISOString();
  return {
    activeWorkspaceId: 'workspace',
    workspaces: [
      {
        id: 'workspace',
        name: path.basename(absHost) || 'APIDACS Host',
        rootPath: absHost,
        sourceType: 'builtin',
        sourceLabel: 'Host Repository',
        isBuiltin: true,
        isCopiedManaged: false,
        createdAt: now,
      },
      {
        id: 'demo',
        name: 'Synthetic Audio Fixture',
        rootPath: demoRoot,
        sourceType: 'builtin',
        sourceLabel: 'Controlled Synthetic Fixture',
        isBuiltin: true,
        isCopiedManaged: false,
        createdAt: now,
      },
    ],
  };
}

export function loadWorkspaceCatalog(hostRoot: string): WorkspaceCatalogFile {
  const absHost = path.resolve(hostRoot);
  const catalogPath = getCatalogPath(absHost);
  if (!fs.existsSync(catalogPath)) {
    const initial = defaultCatalog(absHost);
    saveWorkspaceCatalog(absHost, initial);
    return initial;
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(catalogPath, 'utf8')) as WorkspaceCatalogFile;
    const base = defaultCatalog(absHost);
    const parsedList = Array.isArray(parsed.workspaces) ? parsed.workspaces : [];
    const custom = parsedList.filter(
      (w) => w.id !== 'workspace' && w.id !== 'demo' && fs.existsSync(w.rootPath),
    );
    const workspaces = [...base.workspaces, ...custom];
    const activeValid = workspaces.some((w) => w.id === parsed.activeWorkspaceId);
    const nextCatalog: WorkspaceCatalogFile = {
      activeWorkspaceId: activeValid ? parsed.activeWorkspaceId : 'workspace',
      workspaces,
    };
    const prevWs = parsedList.find((w) => w.id === 'workspace');
    const prevDemo = parsedList.find((w) => w.id === 'demo');
    const needsPersist =
      !activeValid ||
      !prevWs ||
      prevWs.rootPath !== base.workspaces[0].rootPath ||
      !prevDemo ||
      prevDemo.rootPath !== base.workspaces[1].rootPath ||
      parsedList.length !== workspaces.length;
    if (needsPersist) {
      saveWorkspaceCatalog(absHost, nextCatalog);
    }
    return nextCatalog;
  } catch {
    const fallback = defaultCatalog(absHost);
    saveWorkspaceCatalog(absHost, fallback);
    return fallback;
  }
}

export function saveWorkspaceCatalog(hostRoot: string, catalog: WorkspaceCatalogFile): void {
  const catalogPath = getCatalogPath(hostRoot);
  ensureDir(path.dirname(catalogPath));
  fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2), 'utf8');
}

export function getActiveWorkspace(hostRoot: string): WorkspaceEntry {
  const cat = loadWorkspaceCatalog(hostRoot);
  return cat.workspaces.find((w) => w.id === cat.activeWorkspaceId) || cat.workspaces[0];
}

export function switchActiveWorkspace(hostRoot: string, workspaceId: string): WorkspaceEntry {
  const cat = loadWorkspaceCatalog(hostRoot);
  const target = cat.workspaces.find((w) => w.id === workspaceId);
  if (!target) {
    throw new Error(`Workspace not found: ${workspaceId}`);
  }
  cat.activeWorkspaceId = target.id;
  saveWorkspaceCatalog(hostRoot, cat);
  return target;
}

const SKIP_COPY_DIRS = new Set(['node_modules', '.git', '.apidacs', 'dist', 'build', '.next']);

function copyProjectTree(srcDir: string, destDir: string, maxFiles = 2500): number {
  let count = 0;
  function walk(curSrc: string, curDest: string) {
    if (count >= maxFiles) return;
    ensureDir(curDest);
    const entries = fs.readdirSync(curSrc, { withFileTypes: true });
    for (const entry of entries) {
      if (count >= maxFiles) break;
      if (entry.isDirectory() && SKIP_COPY_DIRS.has(entry.name)) continue;
      const srcPath = path.join(curSrc, entry.name);
      const destPath = path.join(curDest, entry.name);
      if (entry.isDirectory()) {
        walk(srcPath, destPath);
      } else if (entry.isFile()) {
        const st = fs.statSync(srcPath);
        if (st.size <= 5 * 1024 * 1024) {
          fs.copyFileSync(srcPath, destPath);
          count += 1;
        }
      }
    }
  }
  walk(srcDir, destDir);
  return count;
}

export function importHostPathAsWorkspace(
  hostRoot: string,
  params: { targetPath: string; name?: string; mode?: 'link' | 'copy' },
): WorkspaceEntry {
  const rawTarget = String(params.targetPath || '').trim();
  if (!rawTarget) {
    throw new Error('Target folder, file, or drive path is required.');
  }
  const absTarget = path.resolve(rawTarget);
  if (absTarget === '/proc' || absTarget.startsWith('/proc/') || absTarget === '/sys' || absTarget.startsWith('/sys/')) {
    throw new Error('Cannot scan kernel pseudo-filesystems (/proc, /sys).');
  }
  if (!fs.existsSync(absTarget)) {
    throw new Error(`Path does not exist: ${absTarget}`);
  }

  const stat = fs.statSync(absTarget);
  const isSingleFile = stat.isFile();
  const mode = isSingleFile ? 'link' : params.mode === 'copy' ? 'copy' : 'link';
  const baseRoot = isSingleFile ? path.dirname(absTarget) : absTarget;
  const singleFileName = isSingleFile ? path.basename(absTarget) : null;

  const cleanName =
    params.name?.trim() ||
    (isSingleFile ? singleFileName || 'single-file' : path.basename(absTarget) || absTarget);

  const id = stableId('ws', absTarget, mode, Date.now().toString());
  let finalRoot = baseRoot;
  let isCopiedManaged = false;

  if (mode === 'copy' && !isSingleFile) {
    const managedDir = path.join(getManagedWorkspacesDir(hostRoot), id);
    copyProjectTree(absTarget, managedDir);
    finalRoot = managedDir;
    isCopiedManaged = true;
  }

  if (isSingleFile && singleFileName) {
    saveScanConfig(finalRoot, {
      scopeMode: 'selected-paths',
      includedPaths: [singleFileName],
    });
  }

  const entry: WorkspaceEntry = {
    id,
    name: cleanName,
    rootPath: finalRoot,
    sourceType: 'host-path',
    sourceLabel: isSingleFile ? `File: ${absTarget}` : mode === 'copy' ? `Copied from ${absTarget}` : `Linked: ${absTarget}`,
    isBuiltin: false,
    isCopiedManaged,
    createdAt: new Date().toISOString(),
  };

  const cat = loadWorkspaceCatalog(hostRoot);
  cat.workspaces.push(entry);
  cat.activeWorkspaceId = entry.id;
  saveWorkspaceCatalog(hostRoot, cat);
  return entry;
}

export function importUploadedFilesAsWorkspace(
  hostRoot: string,
  params: { name: string; files: Array<{ relativePath: string; content: string }> },
): WorkspaceEntry {
  const cleanName = String(params.name || '').trim() || 'Uploaded Project';
  const files = Array.isArray(params.files) ? params.files : [];
  if (files.length === 0) {
    throw new Error('At least one file must be provided to import a workspace.');
  }
  if (files.length > 1500) {
    throw new Error('Upload batch exceeds 1500 files limit per workspace import.');
  }

  const id = stableId('ws_up', cleanName, Date.now().toString(), Math.random().toString());
  const managedDir = path.join(getManagedWorkspacesDir(hostRoot), id);
  ensureDir(managedDir);

  let writtenCount = 0;
  for (const file of files) {
    if (typeof file?.relativePath !== 'string' || typeof file?.content !== 'string') continue;
    const sanitizedRel = file.relativePath.replace(/\\/g, '/').replace(/^\/+/, '');
    if (!sanitizedRel || sanitizedRel.includes('\0')) continue;
    const target = resolveContainedPath(managedDir, sanitizedRel);
    ensureDir(path.dirname(target));
    fs.writeFileSync(target, file.content, 'utf8');
    writtenCount += 1;
  }

  if (writtenCount === 0) {
    fs.rmSync(managedDir, { recursive: true, force: true });
    throw new Error('No valid source files were found in the uploaded selection.');
  }

  const entry: WorkspaceEntry = {
    id,
    name: cleanName,
    rootPath: managedDir,
    sourceType: 'uploaded-folder',
    sourceLabel: `Imported ${writtenCount} file(s) from browser`,
    isBuiltin: false,
    isCopiedManaged: true,
    createdAt: new Date().toISOString(),
  };

  const cat = loadWorkspaceCatalog(hostRoot);
  cat.workspaces.push(entry);
  cat.activeWorkspaceId = entry.id;
  saveWorkspaceCatalog(hostRoot, cat);
  return entry;
}

export function validateSafeGitHttpsUrl(rawUrl: string): URL {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    throw new Error('Invalid repository URL.');
  }
  if (parsed.protocol !== 'https:') {
    throw new Error('Only HTTPS Git repository URLs are permitted.');
  }
  if (parsed.username || parsed.password) {
    throw new Error('Embedded credentials in repository URLs are not allowed.');
  }
  const host = parsed.hostname.toLowerCase();
  if (!ALLOWED_GIT_HOSTS.has(host)) {
    throw new Error(`Unsupported Git host "${host}". Allowed hosts: github.com, gitlab.com, bitbucket.org, codeberg.org.`);
  }
  if (!parsed.pathname || parsed.pathname === '/' || parsed.pathname.split('/').filter(Boolean).length < 2) {
    throw new Error('Repository URL must include owner and repository name (e.g., https://github.com/owner/repo).');
  }
  return parsed;
}

export function importGitRepoAsWorkspace(
  hostRoot: string,
  params: { repoUrl: string; name?: string },
): WorkspaceEntry {
  const safeUrl = validateSafeGitHttpsUrl(params.repoUrl);
  const pathParts = safeUrl.pathname.split('/').filter(Boolean);
  const repoSlug = (pathParts[pathParts.length - 1] || 'repo').replace(/\.git$/i, '');
  const cleanName = params.name?.trim() || repoSlug;

  const id = stableId('ws_git', safeUrl.toString(), Date.now().toString());
  const managedDir = path.join(getManagedWorkspacesDir(hostRoot), id);
  ensureDir(path.dirname(managedDir));

  const res = safeSpawn('git', ['clone', '--depth', '1', '--', safeUrl.toString(), managedDir], hostRoot, 60000);
  if (!res.ok) {
    if (fs.existsSync(managedDir)) {
      fs.rmSync(managedDir, { recursive: true, force: true });
    }
    throw new Error(`Git clone failed: ${res.stderr || res.error || 'Unknown git error'}`);
  }

  const entry: WorkspaceEntry = {
    id,
    name: cleanName,
    rootPath: managedDir,
    sourceType: 'git-repo',
    sourceLabel: safeUrl.toString(),
    isBuiltin: false,
    isCopiedManaged: true,
    createdAt: new Date().toISOString(),
  };

  const cat = loadWorkspaceCatalog(hostRoot);
  cat.workspaces.push(entry);
  cat.activeWorkspaceId = entry.id;
  saveWorkspaceCatalog(hostRoot, cat);
  return entry;
}

export function deleteWorkspaceById(hostRoot: string, workspaceId: string): void {
  const cat = loadWorkspaceCatalog(hostRoot);
  const target = cat.workspaces.find((w) => w.id === workspaceId);
  if (!target) {
    throw new Error(`Workspace not found: ${workspaceId}`);
  }
  if (target.isBuiltin) {
    throw new Error('Built-in workspaces cannot be deleted.');
  }
  if (target.isCopiedManaged) {
    const managedBase = path.resolve(getManagedWorkspacesDir(hostRoot));
    const resolvedTarget = path.resolve(target.rootPath);
    if (resolvedTarget.startsWith(managedBase + path.sep) && fs.existsSync(resolvedTarget)) {
      fs.rmSync(resolvedTarget, { recursive: true, force: true });
    }
  }
  cat.workspaces = cat.workspaces.filter((w) => w.id !== workspaceId);
  if (cat.activeWorkspaceId === workspaceId) {
    cat.activeWorkspaceId = 'workspace';
  }
  saveWorkspaceCatalog(hostRoot, cat);
}
