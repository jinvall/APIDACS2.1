import { CheckCircle2, FileCode2, FilePlus2, GitCompare, RotateCcw, ShieldAlert, Undo2 } from 'lucide-react';
import { useState } from 'react';

export interface ParsedEditBlock {
  filePath: string;
  action: 'edit' | 'create';
  summary: string;
  content: string;
}

interface PreviewState {
  action: 'edit' | 'create';
  exists: boolean;
  originalSha256: string | null;
  syntaxOk: boolean;
  syntaxError: string | null;
  additions: number;
  deletions: number;
  unifiedDiff: string;
}

interface AppliedState {
  editId: string;
  additions: number;
  deletions: number;
  verification?: {
    scanned: boolean;
    openFindings?: number;
    decision?: string;
  };
}

interface CopilotEditCardProps {
  edit: ParsedEditBlock;
  level3Token?: string | null;
  level3Unlocked?: boolean;
  onRequestLevel3Unlock?: () => void;
  onWorkspaceChanged?: () => void;
}

export function CopilotEditCard({
  edit,
  level3Token,
  level3Unlocked,
  onRequestLevel3Unlock,
  onWorkspaceChanged,
}: CopilotEditCardProps) {
  const [preview, setPreview] = useState<PreviewState | null>(null);
  const [showDiff, setShowDiff] = useState(false);
  const [applied, setApplied] = useState<AppliedState | null>(null);
  const [reverted, setReverted] = useState(false);
  const [busy, setBusy] = useState<'preview' | 'apply' | 'revert' | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handlePreview(): Promise<PreviewState | null> {
    setBusy('preview');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/chat/remediation/preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filePath: edit.filePath,
          proposedContent: edit.content,
          action: edit.action,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `Preview failed (HTTP ${res.status})`);
      }
      const nextPreview: PreviewState = data;
      setPreview(nextPreview);
      setShowDiff(true);
      return nextPreview;
    } catch (err) {
      setErrorMsg((err as Error).message);
      return null;
    } finally {
      setBusy(null);
    }
  }

  async function handleApply() {
    if (!level3Unlocked || !level3Token) {
      onRequestLevel3Unlock?.();
      setErrorMsg('Unlock Level 3 authorization in the Security Gate to write code changes.');
      return;
    }
    setBusy('apply');
    setErrorMsg(null);
    try {
      let currentPreview = preview;
      if (!currentPreview) {
        const resPrev = await fetch('/api/chat/remediation/preview', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            filePath: edit.filePath,
            proposedContent: edit.content,
            action: edit.action,
          }),
        });
        const prevData = await resPrev.json();
        if (!resPrev.ok) {
          throw new Error(prevData.error || `Preview failed (HTTP ${resPrev.status})`);
        }
        currentPreview = prevData as PreviewState;
        setPreview(currentPreview);
      }

      if (!currentPreview.syntaxOk) {
        throw new Error(currentPreview.syntaxError || 'Syntax validation failed before apply.');
      }

      const res = await fetch('/api/chat/remediation/apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${level3Token}`,
        },
        body: JSON.stringify({
          filePath: edit.filePath,
          proposedContent: edit.content,
          expectedOriginalSha256: currentPreview.originalSha256,
          summary: edit.summary || 'Co-Pilot remediation edit',
          rescan: true,
        }),
      });
      const data = await res.json();
      if (res.status === 403) {
        onRequestLevel3Unlock?.();
        throw new Error(data.error || 'Level 3 authorization required.');
      }
      if (!res.ok) {
        throw new Error(data.error || `Apply failed (HTTP ${res.status})`);
      }

      setApplied({
        editId: data.editId,
        additions: data.additions,
        deletions: data.deletions,
        verification: data.verification,
      });
      setReverted(false);
      onWorkspaceChanged?.();
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setBusy(null);
    }
  }

  async function handleRevert() {
    if (!applied) return;
    if (!level3Unlocked || !level3Token) {
      onRequestLevel3Unlock?.();
      setErrorMsg('Unlock Level 3 authorization in the Security Gate to revert changes.');
      return;
    }
    setBusy('revert');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/chat/remediation/revert', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${level3Token}`,
        },
        body: JSON.stringify({ editId: applied.editId }),
      });
      const data = await res.json();
      if (res.status === 403) {
        onRequestLevel3Unlock?.();
        throw new Error(data.error || 'Level 3 authorization required.');
      }
      if (!res.ok) {
        throw new Error(data.error || `Revert failed (HTTP ${res.status})`);
      }
      setReverted(true);
      onWorkspaceChanged?.();
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setBusy(null);
    }
  }

  const effectiveAction = preview ? preview.action : edit.action;
  const Icon = effectiveAction === 'create' ? FilePlus2 : FileCode2;

  return (
    <div className="my-2 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 overflow-hidden">
      <div className="px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 bg-slate-100/90 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="min-w-0 flex items-center gap-2">
          <Icon className="w-4 h-4 text-slate-700 dark:text-slate-300 shrink-0" />
          <span className="font-mono text-xs font-medium text-slate-900 dark:text-slate-100 truncate">
            {edit.filePath}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300">
            {effectiveAction}
          </span>
          {preview && (
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              +{preview.additions}/-{preview.deletions}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => (preview && showDiff ? setShowDiff(false) : void handlePreview())}
            disabled={busy !== null}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50"
          >
            <GitCompare className="w-3 h-3" />
            <span>{busy === 'preview' ? 'Checking...' : showDiff ? 'Hide Diff' : 'Preview Diff'}</span>
          </button>

          {!applied || reverted ? (
            <button
              type="button"
              onClick={() => void handleApply()}
              disabled={busy !== null}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white disabled:opacity-50"
            >
              <CheckCircle2 className="w-3 h-3" />
              <span>{busy === 'apply' ? 'Applying...' : 'Apply Edit'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void handleRevert()}
              disabled={busy !== null}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium border border-amber-300 dark:border-amber-700 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/60 disabled:opacity-50"
            >
              <Undo2 className="w-3 h-3" />
              <span>{busy === 'revert' ? 'Reverting...' : 'Revert'}</span>
            </button>
          )}
        </div>
      </div>

      {edit.summary && (
        <div className="px-3.5 py-1.5 text-xs text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
          {edit.summary}
        </div>
      )}

      {preview && !preview.syntaxOk && (
        <div className="px-3.5 py-2 flex items-start gap-2 text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border-b border-red-200 dark:border-red-900">
          <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>{preview.syntaxError}</span>
        </div>
      )}

      {applied && !reverted && (
        <div className="px-3.5 py-2 flex flex-wrap items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border-b border-emerald-200 dark:border-emerald-900">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>
            Applied (+{applied.additions}/-{applied.deletions})
            {applied.verification?.scanned
              ? ` · Re-scan: ${applied.verification.decision} (${applied.verification.openFindings} open)`
              : ''}
          </span>
        </div>
      )}

      {reverted && (
        <div className="px-3.5 py-2 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <RotateCcw className="w-3.5 h-3.5 shrink-0" />
          <span>Reverted to original state and re-scanned.</span>
        </div>
      )}

      {errorMsg && (
        <div className="px-3.5 py-2 text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border-b border-red-200 dark:border-red-900">
          {errorMsg}
        </div>
      )}

      {showDiff && preview && (
        <pre className="p-3 overflow-x-auto max-h-72 text-[11px] font-mono leading-relaxed bg-slate-950 text-slate-100">
          {preview.unifiedDiff
            ? preview.unifiedDiff.split('\n').map((line, i) => {
                const cls = line.startsWith('+') && !line.startsWith('+++')
                  ? 'text-emerald-400 bg-emerald-950/40 block'
                  : line.startsWith('-') && !line.startsWith('---')
                    ? 'text-rose-400 bg-rose-950/40 block'
                    : line.startsWith('@@')
                      ? 'text-sky-400 block'
                      : 'text-slate-300 block';
                return (
                  <span key={i} className={cls}>
                    {line}
                  </span>
                );
              })
            : 'No line differences detected.'}
        </pre>
      )}

      {!showDiff && (
        <pre className="p-3 overflow-x-auto max-h-48 text-[11px] font-mono leading-relaxed text-slate-700 dark:text-slate-300">
          {edit.content}
        </pre>
      )}
    </div>
  );
}
