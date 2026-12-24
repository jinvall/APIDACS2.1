import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { safeSpawn, toCanonicalRelativePath } from './platform.js';

export interface DriveInfo {
  id: string;
  label: string;
  path: string;
  kind: 'workspace' | 'home' | 'root' | 'mount' | 'drive' | 'temp';
  filesystem?: string;
  totalBytes?: number;
  freeBytes?: number;
  writable?: boolean;
}

export interface FsEntry {
  name: string;
  path: string;
  kind: 'dir' | 'file';
  sizeBytes: number;
  modifiedAt: string;
  extension: string;
  isHidden: boolean;
  isProjectRoot: boolean;
}

export interface BrowseResult {
  currentPath: string;
  parentPath: string | null;
  entries: FsEntry[];
  isProjectRoot: boolean;
  projectMarkers: string[];
}

export interface WorkspaceTreeNode {
  name: string;
  relativePath: string;
  kind: 'dir' | 'file';
  sizeBytes?: number;
  extension?: string;
  children?: WorkspaceTreeNode[];
}

const RESTRICTED_PREFIXES = ['/proc', '/sys', '/dev'];
const PROJECT_MARKERS = [
  'package.json',
  'tsconfig.json',
  'pyproject.toml',
  'requirements.txt',
  'Cargo.toml',
  'go.mod',
  '.git',
];

function isRestrictedPath(absPath: string): boolean {
  const normalized = path.resolve(absPath);
  for (const prefix of RESTRICTED_PREFIXES) {
    if (normalized === prefix || normalized.startsWith(`${prefix}/`)) {
      return true;
    }
  }
  const base = path.basename(normalized);
  if (base === 'shadow' || base === 'gshadow' || base === '.ssh' || base === '.gnupg') {
    return true;
  }
  return false;
}

function getStatFsCapacity(targetPath: string): { totalBytes?: number; freeBytes?: number } {
  try {
    const stats = fs.statfsSync(targetPath);
    const totalBytes = Number(stats.blocks) * Number(stats.bsize);
    const freeBytes = Number(stats.bavail) * Number(stats.bsize);
    return {
      totalBytes: Number.isFinite(totalBytes) ? totalBytes : undefined,
      freeBytes: Number.isFinite(freeBytes) ? freeBytes : undefined,
    };
  } catch {
    return {};
  }
}

export function listDrivesAndMounts(workspaceRoot: string): DriveInfo[] {
  const drives: DriveInfo[] = [];
  const seenPaths = new Set<string>();

  const pushDrive = (item: DriveInfo) => {
    const resolved = path.resolve(item.path);
    if (seenPaths.has(resolved) || !fs.existsSync(resolved)) return;
    seenPaths.add(resolved);
    const cap = getStatFsCapacity(resolved);
    drives.push({
      ...item,
      path: resolved,
      totalBytes: item.totalBytes ?? cap.totalBytes,
      freeBytes: item.freeBytes ?? cap.freeBytes,
    });
  };

  pushDrive({
    id: 'active-host',
    label: 'Host Workspace Root',
    path: workspaceRoot,
    kind: 'workspace',
  });

  const homeDir = os.homedir();
  if (homeDir) {
    pushDrive({
      id: 'user-home',
      label: 'User Home Directory',
      path: homeDir,
      kind: 'home',
    });
  }

  if (process.platform === 'win32') {
    for (let code = 65; code <= 90; code += 1) {
      const letter = String.fromCharCode(code);
      const drivePath = `${letter}:\\`;
      if (fs.existsSync(drivePath)) {
        pushDrive({
          id: `drive-${letter}`,
          label: `Drive (${letter}:)`,
          path: drivePath,
          kind: 'drive',
        });
      }
    }
  } else {
    pushDrive({
      id: 'fs-root',
      label: 'System Root (/)',
      path: '/',
      kind: 'root',
    });

    // Discover real mounted volumes via `df -kP` (safeSpawn, shell: false)
    const dfRes = safeSpawn('df', ['-kP'], workspaceRoot, 3000);
    if (dfRes.ok && dfRes.stdout) {
      const lines = dfRes.stdout.split(/\r?\n/).slice(1);
      for (const line of lines) {
        const parts = line.trim().split(/\s+/);
        if (parts.length < 6) continue;
        const fsName = parts[0];
        const totalKb = Number(parts[1]);
        const availKb = Number(parts[3]);
        const mountPoint = parts.slice(5).join(' ');
        if (!mountPoint || isRestrictedPath(mountPoint)) continue;
        if (fsName === 'tmpfs' || fsName === 'devtmpfs' || fsName === 'overlay' || fsName === 'shm') {
          if (mountPoint !== '/' && !mountPoint.startsWith('/mnt') && !mountPoint.startsWith('/Volumes')) {
            continue;
          }
        }
        pushDrive({
          id: `mount-${mountPoint}`,
          label: mountPoint === '/' ? 'Root Filesystem (/)' : `Mount ${path.basename(mountPoint) || mountPoint}`,
          path: mountPoint,
          kind: 'mount',
          filesystem: fsName,
          totalBytes: Number.isFinite(totalKb) ? totalKb * 1024 : undefined,
          freeBytes: Number.isFinite(availKb) ? availKb * 1024 : undefined,
        });
      }
    }

    for (const candidate of ['/mnt', '/media', '/Volumes', os.tmpdir()]) {
      if (fs.existsSync(candidate)) {
        pushDrive({
          id: `vol-${candidate}`,
          label: candidate === os.tmpdir() ? 'Temp Directory' : `Volumes (${candidate})`,
          path: candidate,
          kind: candidate === os.tmpdir() ? 'temp' : 'mount',
        });
      }
    }
  }

  return drives;
}

function detectProjectMarkers(dirPath: string): string[] {
  const found: string[] = [];
  for (const marker of PROJECT_MARKERS) {
    try {
      if (fs.existsSync(path.join(dirPath, marker))) {
        found.push(marker);
      }
    } catch {
      // Ignore permission failures
    }
  }
  return found;
}

export function browseDirectory(requestedPath: string): BrowseResult {
  const resolved = path.resolve(requestedPath || '/');
  if (isRestrictedPath(resolved)) {
    throw new Error(`Access to restricted system path is disabled: ${resolved}`);
  }
  if (!fs.existsSync(resolved)) {
    throw new Error(`Path does not exist: ${resolved}`);
  }
  const stat = fs.statSync(resolved);
  const targetDir = stat.isDirectory() ? resolved : path.dirname(resolved);
  const rawEntries = fs.readdirSync(targetDir, { withFileTypes: true });
  const entries: FsEntry[] = [];

  for (const entry of rawEntries) {
    const fullPath = path.join(targetDir, entry.name);
    if (isRestrictedPath(fullPath)) continue;
    try {
      const st = fs.lstatSync(fullPath);
      const isDir = entry.isDirectory();
      const markers = isDir && !entry.name.startsWith('.') && entry.name !== 'node_modules' ? detectProjectMarkers(fullPath) : [];
      entries.push({
        name: entry.name,
        path: fullPath,
        kind: isDir ? 'dir' : 'file',
        sizeBytes: isDir ? 0 : st.size,
        modifiedAt: st.mtime.toISOString(),
        extension: isDir ? '' : path.extname(entry.name).toLowerCase(),
        isHidden: entry.name.startsWith('.'),
        isProjectRoot: markers.length > 0,
      });
    } catch {
      // Skip unreadable entries
    }
  }

  entries.sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === 'dir' ? -1 : 1;
    return a.name.localeCompare(b.name);
  });

  const parent = path.dirname(targetDir);
  const parentPath = parent !== targetDir && !isRestrictedPath(parent) ? parent : null;
  const markers = detectProjectMarkers(targetDir);

  return {
    currentPath: targetDir,
    parentPath,
    entries: entries.slice(0, 500),
    isProjectRoot: markers.length > 0,
    projectMarkers: markers,
  };
}

const TREE_SKIP_DIRS = new Set(['node_modules', '.git', '.apidacs', 'dist', 'dist-cli', 'dist-release', 'dist-installers']);

export function buildWorkspaceTree(
  workspaceRoot: string,
  maxEntries = 1500,
): { tree: WorkspaceTreeNode[]; totalNodes: number; truncated: boolean } {
  const absRoot = path.resolve(workspaceRoot);
  let totalNodes = 0;
  let truncated = false;

  function walk(dir: string, depth: number): WorkspaceTreeNode[] {
    if (depth > 8 || totalNodes >= maxEntries) {
      if (totalNodes >= maxEntries) truncated = true;
      return [];
    }
    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return [];
    }

    entries.sort((a, b) => {
      if (a.isDirectory() !== b.isDirectory()) return a.isDirectory() ? -1 : 1;
      return a.name.localeCompare(b.name);
    });

    const nodes: WorkspaceTreeNode[] = [];
    for (const entry of entries) {
      if (totalNodes >= maxEntries) {
        truncated = true;
        break;
      }
      if (entry.isDirectory() && TREE_SKIP_DIRS.has(entry.name)) {
        continue;
      }
      const fullPath = path.join(dir, entry.name);
      const rel = toCanonicalRelativePath(absRoot, fullPath);
      if (entry.isDirectory()) {
        totalNodes += 1;
        nodes.push({
          name: entry.name,
          relativePath: rel,
          kind: 'dir',
          children: walk(fullPath, depth + 1),
        });
      } else if (entry.isFile()) {
        totalNodes += 1;
        let sizeBytes = 0;
        try {
          sizeBytes = fs.statSync(fullPath).size;
        } catch {
          sizeBytes = 0;
        }
        nodes.push({
          name: entry.name,
          relativePath: rel,
          kind: 'file',
          sizeBytes,
          extension: path.extname(entry.name).toLowerCase(),
        });
      }
    }
    return nodes;
  }

  const tree = walk(absRoot, 0);
  return { tree, totalNodes, truncated };
}
