import { FixDiffHunk, FixDiffLine } from '../types.js';

interface RawEdit {
  type: 'context' | 'add' | 'remove';
  oldLineNumber: number | null;
  newLineNumber: number | null;
  content: string;
}

function normalizeLines(text: string): string[] {
  const normalized = text.replace(/\r\n/g, '\n');
  if (normalized.length === 0) return [];
  const lines = normalized.split('\n');
  if (lines.length > 0 && lines[lines.length - 1] === '') {
    lines.pop();
  }
  return lines;
}

/**
 * Computes a deterministic line-based diff using an LCS DP table for modest diffs
 * and prefix/suffix trimming so large files stay fast and exact.
 */
function diffLineArrays(oldLines: string[], newLines: string[]): RawEdit[] {
  let prefix = 0;
  const maxPrefix = Math.min(oldLines.length, newLines.length);
  while (prefix < maxPrefix && oldLines[prefix] === newLines[prefix]) {
    prefix += 1;
  }

  let oldEnd = oldLines.length;
  let newEnd = newLines.length;
  while (oldEnd > prefix && newEnd > prefix && oldLines[oldEnd - 1] === newLines[newEnd - 1]) {
    oldEnd -= 1;
    newEnd -= 1;
  }

  const edits: RawEdit[] = [];

  for (let i = 0; i < prefix; i++) {
    edits.push({
      type: 'context',
      oldLineNumber: i + 1,
      newLineNumber: i + 1,
      content: oldLines[i],
    });
  }

  const midOld = oldLines.slice(prefix, oldEnd);
  const midNew = newLines.slice(prefix, newEnd);

  // Use LCS when the middle block is reasonably sized; otherwise emit clean remove+add block
  const MAX_LCS_CELLS = 250_000;
  if (midOld.length * midNew.length <= MAX_LCS_CELLS && (midOld.length > 0 || midNew.length > 0)) {
    const m = midOld.length;
    const n = midNew.length;
    const dp: Uint32Array[] = Array.from({ length: m + 1 }, () => new Uint32Array(n + 1));

    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        if (midOld[i] === midNew[j]) {
          dp[i][j] = dp[i + 1][j + 1] + 1;
        } else {
          dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
        }
      }
    }

    let i = 0;
    let j = 0;
    while (i < m && j < n) {
      if (midOld[i] === midNew[j]) {
        edits.push({
          type: 'context',
          oldLineNumber: prefix + i + 1,
          newLineNumber: prefix + j + 1,
          content: midOld[i],
        });
        i += 1;
        j += 1;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        edits.push({
          type: 'remove',
          oldLineNumber: prefix + i + 1,
          newLineNumber: null,
          content: midOld[i],
        });
        i += 1;
      } else {
        edits.push({
          type: 'add',
          oldLineNumber: null,
          newLineNumber: prefix + j + 1,
          content: midNew[j],
        });
        j += 1;
      }
    }
    while (i < m) {
      edits.push({
        type: 'remove',
        oldLineNumber: prefix + i + 1,
        newLineNumber: null,
        content: midOld[i],
      });
      i += 1;
    }
    while (j < n) {
      edits.push({
        type: 'add',
        oldLineNumber: null,
        newLineNumber: prefix + j + 1,
        content: midNew[j],
      });
      j += 1;
    }
  } else {
    for (let i = 0; i < midOld.length; i++) {
      edits.push({
        type: 'remove',
        oldLineNumber: prefix + i + 1,
        newLineNumber: null,
        content: midOld[i],
      });
    }
    for (let j = 0; j < midNew.length; j++) {
      edits.push({
        type: 'add',
        oldLineNumber: null,
        newLineNumber: prefix + j + 1,
        content: midNew[j],
      });
    }
  }

  for (let i = 0; i < oldLines.length - oldEnd; i++) {
    edits.push({
      type: 'context',
      oldLineNumber: oldEnd + i + 1,
      newLineNumber: newEnd + i + 1,
      content: oldLines[oldEnd + i],
    });
  }

  return edits;
}

export function computeLineDiff(
  filePath: string,
  originalContent: string,
  proposedContent: string,
  contextLines = 3,
): {
  hunks: FixDiffHunk[];
  unifiedDiff: string;
  additions: number;
  deletions: number;
  startLine: number;
  endLine: number;
} {
  const oldLines = normalizeLines(originalContent);
  const newLines = normalizeLines(proposedContent);
  const edits = diffLineArrays(oldLines, newLines);

  const changeIndices: number[] = [];
  let additions = 0;
  let deletions = 0;
  edits.forEach((e, idx) => {
    if (e.type !== 'context') {
      changeIndices.push(idx);
      if (e.type === 'add') additions += 1;
      if (e.type === 'remove') deletions += 1;
    }
  });

  if (changeIndices.length === 0) {
    return {
      hunks: [],
      unifiedDiff: '',
      additions: 0,
      deletions: 0,
      startLine: 1,
      endLine: 1,
    };
  }

  // Group nearby changes into hunks
  const ranges: Array<[number, number]> = [];
  for (const idx of changeIndices) {
    const start = Math.max(0, idx - contextLines);
    const end = Math.min(edits.length - 1, idx + contextLines);
    const last = ranges[ranges.length - 1];
    if (last && start <= last[1] + 1) {
      last[1] = Math.max(last[1], end);
    } else {
      ranges.push([start, end]);
    }
  }

  const hunks: FixDiffHunk[] = ranges.map(([start, end]) => {
    const slice: FixDiffLine[] = edits.slice(start, end + 1);
    const firstOld = slice.find((l) => l.oldLineNumber !== null)?.oldLineNumber ?? 1;
    const firstNew = slice.find((l) => l.newLineNumber !== null)?.newLineNumber ?? 1;
    const oldCount = slice.filter((l) => l.type !== 'add').length;
    const newCount = slice.filter((l) => l.type !== 'remove').length;
    return {
      oldStart: firstOld,
      oldLines: oldCount,
      newStart: firstNew,
      newLines: newCount,
      lines: slice,
    };
  });

  const unifiedLines: string[] = [`--- a/${filePath}`, `+++ b/${filePath}`];
  for (const hunk of hunks) {
    unifiedLines.push(`@@ -${hunk.oldStart},${hunk.oldLines} +${hunk.newStart},${hunk.newLines} @@`);
    for (const line of hunk.lines) {
      const prefix = line.type === 'add' ? '+' : line.type === 'remove' ? '-' : ' ';
      unifiedLines.push(`${prefix}${line.content}`);
    }
  }

  const firstHunk = hunks[0];
  const lastHunk = hunks[hunks.length - 1];

  return {
    hunks,
    unifiedDiff: unifiedLines.join('\n'),
    additions,
    deletions,
    startLine: firstHunk.oldStart,
    endLine: Math.max(firstHunk.oldStart, lastHunk.oldStart + lastHunk.oldLines - 1),
  };
}
