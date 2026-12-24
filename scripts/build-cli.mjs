import crypto from 'node:crypto';
import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'dist-cli');
const outfile = path.join(outDir, 'apidacs.cjs');
const checksumFile = path.join(outDir, 'SHA256SUMS.txt');

function sha256File(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function verifyChecksums() {
  if (!fs.existsSync(checksumFile)) {
    console.error(`Missing checksum manifest: ${checksumFile}`);
    process.exit(1);
  }
  const lines = fs
    .readFileSync(checksumFile, 'utf8')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length === 0) {
    console.error(`Empty checksum manifest: ${checksumFile}`);
    process.exit(1);
  }
  for (const line of lines) {
    const match = line.match(/^([0-9a-f]{64})\s{2}(.+)$/i);
    if (!match) {
      console.error(`Invalid checksum line: ${line}`);
      process.exit(1);
    }
    const [, expected, fname] = match;
    const target = path.join(outDir, fname);
    if (!fs.existsSync(target)) {
      console.error(`Missing artifact listed in SHA256SUMS.txt: ${fname}`);
      process.exit(1);
    }
    const actual = sha256File(target);
    if (actual !== expected.toLowerCase()) {
      console.error(`SHA-256 mismatch for ${fname}: expected ${expected}, got ${actual}`);
      process.exit(1);
    }
  }
  console.log(`Verified ${lines.length} CLI artifact checksum(s) in ${outDir}`);
}

if (process.argv.includes('--verify')) {
  verifyChecksums();
  process.exit(0);
}

fs.mkdirSync(outDir, { recursive: true });

const serverOutfile = path.join(outDir, 'server.cjs');

await esbuild.build({
  entryPoints: [path.join(rootDir, 'src', 'apidacs', 'cli-entry.ts')],
  bundle: true,
  platform: 'node',
  target: 'node22',
  format: 'cjs',
  outfile,
  external: ['node:sqlite'],
  minify: false,
  sourcemap: false,
  logLevel: 'info',
});

await esbuild.build({
  entryPoints: [path.join(rootDir, 'server.ts')],
  bundle: true,
  platform: 'node',
  target: 'node22',
  format: 'cjs',
  outfile: serverOutfile,
  external: ['node:sqlite', 'vite'],
  banner: {
    js: '#!/usr/bin/env -S node --no-warnings',
  },
  minify: false,
  sourcemap: false,
  logLevel: 'info',
});

if (process.platform !== 'win32') {
  fs.chmodSync(outfile, 0o755);
  fs.chmodSync(serverOutfile, 0o755);
}

const digest = sha256File(outfile);
const serverDigest = sha256File(serverOutfile);
fs.writeFileSync(
  checksumFile,
  `${digest}  apidacs.cjs\n${serverDigest}  server.cjs\n`,
  'utf8',
);

console.log(`Built cross-platform CLI bundle: ${outfile} (sha256:${digest.slice(0, 16)}...)`);
console.log(`Built standalone GUI server bundle: ${serverOutfile} (sha256:${serverDigest.slice(0, 16)}...)`);
