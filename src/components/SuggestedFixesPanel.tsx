import {
  AlertTriangle,
  CheckCircle2,
  History,
  Lock,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Wrench,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import {
  EntitlementStatusPayload,
  FixBundlePayload,
  FixExecutionItem,
  FixProposalItem,
} from '../types/apidacs';

interface SuggestedFixesPanelProps {
  findingId: string;
  bundle: FixBundlePayload | null;
  entitlements?: EntitlementStatusPayload;
  level3Token: string | null;
  level3Unlocked: boolean;
  onRequestLevel3Unlock: (notice?: string) => void;
  onOpenBilling?: (tier?: 'PAID_TIER_1' | 'PAID_TIER_2') => void;
  onChanged: () => Promise<void>;
}

type PendingFixConfirm =
  | { type: 'approve'; proposal: FixProposalItem }
  | { type: 'apply'; proposal: FixProposalItem }
  | { type: 'auto-remediate'; proposal: FixProposalItem }
  | { type: 'rollback'; execution: FixExecutionItem };

function riskStyle(risk: string): string {
  switch (risk) {
    case 'HIGH':
      return 'text-red-700 dark:text-red-400 border-red-200 dark:border-red-900/70 bg-red-50/70 dark:bg-red-950/30';
    case 'MEDIUM':
      return 'text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-900/70 bg-amber-50/70 dark:bg-amber-950/30';
    default:
      return 'text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/70 dark:bg-emerald-950/30';
  }
}

export function SuggestedFixesPanel({
  findingId,
  bundle,
  entitlements,
  level3Token,
  level3Unlocked,
  onRequestLevel3Unlock,
  onOpenBilling,
  onChanged,
}: SuggestedFixesPanelProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [pendingConfirm, setPendingConfirm] = useState<PendingFixConfirm | null>(null);
  const [confirmChecked, setConfirmChecked] = useState(false);

  const canGenerate = entitlements?.capabilities.SUGGESTED_FIX_GENERATION ?? false;
  const canExecute = entitlements?.capabilities.REMEDIATION_EXECUTION ?? false;
  const canVerify = entitlements?.capabilities.POST_REMEDIATION_VERIFICATION ?? false;

  async function callFixApi(
    url: string,
    body: Record<string, unknown>,
    successMsg: string,
    requiresLevel3: boolean,
  ) {
    setError(null);
    setNotice(null);

    if (requiresLevel3 && (!level3Unlocked || !level3Token)) {
      onRequestLevel3Unlock('Level 3 protection active: unlock Level 3 authorization to approve, apply, verify, or roll back code fixes.');
      return;
    }

    setBusy(true);
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (requiresLevel3 && level3Token) {
        headers.Authorization = `Bearer ${level3Token}`;
      }
      const res = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (res.status === 403 && data?.code === 'LEVEL_3_LOCKED') {
        onRequestLevel3Unlock(data.error || 'Level 3 authorization required.');
        return;
      }
      if (!res.ok) {
        setError(data?.error || 'Remediation action failed.');
        return;
      }
      setNotice(successMsg);
      setPendingConfirm(null);
      setConfirmChecked(false);
      await onChanged();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  if (!canGenerate) {
    return (
      <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 inline-flex items-center gap-1.5">
            <Wrench className="w-4 h-4 text-slate-500" />
            <span>Suggested Fixes &amp; Controlled Remediation</span>
          </h3>
          <span className="text-[11px] font-mono text-amber-700 dark:text-amber-400">
            Requires Paid Tier 2
          </span>
        </div>
        <div className="p-4 border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/40 dark:bg-emerald-950/20 rounded-md space-y-3 text-xs text-slate-700 dark:text-slate-300">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
              <Lock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Unlock Paid Tier 2 — Automated Remediation ({entitlements?.currentTier || 'FREE'})</span>
            </div>
            {onOpenBilling && (
              <button
                type="button"
                onClick={() => onOpenBilling('PAID_TIER_2')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-emerald-700 text-white rounded-md hover:bg-emerald-800 whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>View Plans &amp; Upgrade</span>
              </button>
            )}
          </div>
          <p>
            Concrete fix proposals, unified diffs, one-click automated patching, atomic backups, rollback protection, re-scan verification, and immutable closure require <strong>Paid Tier 2 — Suggested Fixes &amp; Remediation</strong>.
          </p>
        </div>
      </div>
    );
  }

  const proposals = bundle?.proposals ?? [];
  const executions = bundle?.executions ?? [];
  const history = bundle?.history ?? [];
  const revisions = bundle?.revisions ?? [];

  function statusBadgeTone(status: FixProposalItem['status']): string {
    switch (status) {
      case 'VERIFIED':
      case 'APPROVED':
        return 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300';
      case 'VERIFICATION_PENDING':
      case 'APPLIED':
        return 'border-sky-300 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-300';
      case 'VALIDATION_FAILED':
      case 'FAILED':
      case 'REJECTED':
        return 'border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-300';
      case 'ROLLED_BACK':
        return 'border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300';
      default:
        return 'border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
    }
  }

  return (
    <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 inline-flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Suggested Fixes &amp; Controlled Remediation ({proposals.length})</span>
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Generating proposals is strictly read-only. Applying or rolling back requires explicit Level 3 authorization and confirmation.
          </p>
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={() =>
            void callFixApi(
              `/api/findings/${encodeURIComponent(findingId)}/fixes/generate`,
              {},
              'Generated and validated suggested fixes (no source files modified).',
              false,
            )
          }
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-md hover:bg-slate-800 dark:hover:bg-white disabled:opacity-50 whitespace-nowrap shrink-0"
        >
          <Wrench className="w-3.5 h-3.5" />
          <span>{proposals.length > 0 ? 'Regenerate & Validate Fixes' : 'Generate Suggested Fixes'}</span>
        </button>
      </div>

      {error && (
        <div className="p-3 border border-red-200 dark:border-red-900/70 bg-red-50 dark:bg-red-950/50 rounded-md text-xs text-red-800 dark:text-red-300">
          {error}
        </div>
      )}
      {notice && (
        <div className="p-3 border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50 dark:bg-emerald-950/50 rounded-md text-xs text-emerald-800 dark:text-emerald-300">
          {notice}
        </div>
      )}

      {/* Explicit Level 3 Confirmation Box */}
      {pendingConfirm && (
        <div className="p-4 border border-amber-300 dark:border-amber-800/80 bg-amber-50 dark:bg-amber-950/40 rounded-md space-y-3 text-xs">
          <div className="flex items-center gap-2 font-semibold text-amber-900 dark:text-amber-200">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>
              {pendingConfirm.type === 'approve'
                ? 'Level 3 Authorization — Confirm Proposal Approval'
                : pendingConfirm.type === 'apply'
                  ? 'Level 3 Authorization — Confirm Applying Patch to Workspace'
                  : pendingConfirm.type === 'auto-remediate'
                    ? 'Level 3 Authorization — Auto-Apply, Re-Scan Verify & Formal Close'
                    : 'Level 3 Authorization — Confirm Rollback to Pre-Apply Backup'}
            </span>
          </div>
          <div className="text-slate-700 dark:text-slate-300 space-y-1">
            {pendingConfirm.type === 'rollback' ? (
              <>
                <div>Execution: <span className="font-mono">{pendingConfirm.execution.id}</span></div>
                <div>Files to restore: <span className="font-mono">{pendingConfirm.execution.affectedFiles.join(', ')}</span></div>
              </>
            ) : (
              <>
                <div>Proposal: <span className="font-mono">{pendingConfirm.proposal.id}</span></div>
                <div>Title: {pendingConfirm.proposal.title}</div>
                <div>Affected files: <span className="font-mono">{pendingConfirm.proposal.affectedFiles.join(', ')}</span></div>
              </>
            )}
          </div>
          <label className="flex items-center gap-2 text-slate-800 dark:text-slate-200 cursor-pointer">
            <input
              type="checkbox"
              checked={confirmChecked}
              onChange={(e) => setConfirmChecked(e.target.checked)}
            />
            <span>I reviewed the exact diff, side effects, and backup/rollback behavior and explicitly authorize this action.</span>
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!confirmChecked || busy}
              onClick={() => {
                if (pendingConfirm.type === 'approve') {
                  void callFixApi(
                    `/api/fixes/${encodeURIComponent(pendingConfirm.proposal.id)}/approve`,
                    { confirmed: true },
                    `Approved proposal ${pendingConfirm.proposal.id}.`,
                    true,
                  );
                } else if (pendingConfirm.type === 'apply') {
                  void callFixApi(
                    `/api/fixes/${encodeURIComponent(pendingConfirm.proposal.id)}/apply`,
                    { confirmed: true },
                    'Applied patch atomically with backup snapshot. Re-run Verify to confirm the finding is resolved.',
                    true,
                  );
                } else if (pendingConfirm.type === 'auto-remediate') {
                  void callFixApi(
                    `/api/findings/${encodeURIComponent(findingId)}/auto-remediate-close`,
                    { proposalId: pendingConfirm.proposal.id, confirmed: true },
                    'Executed automated remediation pipeline (apply → verify → auto-close or rollback on regression).',
                    true,
                  );
                } else {
                  void callFixApi(
                    `/api/fixes/executions/${encodeURIComponent(pendingConfirm.execution.id)}/rollback`,
                    { confirmed: true, reason: 'Operator-initiated rollback from Findings view' },
                    'Restored original file contents from pre-apply backup snapshot.',
                    true,
                  );
                }
              }}
              className="px-3 py-1.5 text-xs font-medium bg-emerald-700 text-white rounded hover:bg-emerald-800 disabled:opacity-40 whitespace-nowrap"
            >
              Confirm &amp; Execute
            </button>
            <button
              type="button"
              onClick={() => {
                setPendingConfirm(null);
                setConfirmChecked(false);
              }}
              className="px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Proposal Cards */}
      {proposals.length === 0 ? (
        <div className="p-5 border border-dashed border-slate-300 dark:border-slate-700 rounded-md text-xs text-slate-500 dark:text-slate-400 text-center">
          No suggested fixes generated yet for this finding. Click <strong>Generate Suggested Fixes</strong> to inspect evidence-based proposals.
        </div>
      ) : (
        <div className="space-y-4">
          {proposals.map((prop) => (
            <div
              key={prop.id}
              className="border border-slate-200 dark:border-slate-800 rounded-md overflow-hidden text-xs"
            >
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                    {prop.title}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className={`px-2 py-0.5 border rounded ${riskStyle(prop.riskLevel)}`}>
                      Risk: {prop.riskLevel}
                    </span>
                    <span className="text-slate-600 dark:text-slate-300 tabular-nums">
                      Confidence: {Math.round(prop.confidenceScore * 100)}%
                    </span>
                    <span className="text-slate-700 dark:text-slate-200 font-semibold">
                      {prop.validationStatus}
                    </span>
                    <span className={`px-2 py-0.5 border rounded font-semibold ${statusBadgeTone(prop.status)}`}>
                      {prop.status}
                    </span>
                  </div>
                </div>
                <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {prop.id} · Category: {prop.category} · Files: {prop.affectedFiles.join(', ') || 'None'}
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <div className="font-semibold text-slate-700 dark:text-slate-300 mb-0.5">Why this addresses the finding</div>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{prop.explanation}</p>
                  </div>
                  <div>
                    <div className="font-semibold text-slate-700 dark:text-slate-300 mb-0.5">Expected outcome</div>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{prop.expectedOutcome}</p>
                  </div>
                </div>

                {(prop.potentialSideEffects.length > 0 || prop.dependentComponents.length > 0) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    {prop.potentialSideEffects.length > 0 && (
                      <div className="p-2.5 border border-slate-200 dark:border-slate-800 rounded bg-slate-50/50 dark:bg-slate-900/50">
                        <div className="font-semibold text-slate-700 dark:text-slate-300 mb-1">Potential side effects</div>
                        <ul className="list-disc pl-4 space-y-0.5 text-slate-600 dark:text-slate-400">
                          {prop.potentialSideEffects.map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {prop.dependentComponents.length > 0 && (
                      <div className="p-2.5 border border-slate-200 dark:border-slate-800 rounded bg-slate-50/50 dark:bg-slate-900/50">
                        <div className="font-semibold text-slate-700 dark:text-slate-300 mb-1">Dependent components</div>
                        <div className="font-mono text-[11px] text-slate-600 dark:text-slate-400 break-words">
                          {prop.dependentComponents.join(', ')}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Manual-intervention guidance */}
                {prop.manualInterventionRequired && (
                  <div className="p-3 border border-amber-300 dark:border-amber-800/80 bg-amber-50/70 dark:bg-amber-950/30 rounded space-y-1">
                    <div className="flex items-center gap-1.5 font-semibold text-amber-900 dark:text-amber-200">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      <span>Manual Intervention Required (Not Auto-Applicable)</span>
                    </div>
                    <p className="text-amber-900/90 dark:text-amber-200/90 leading-relaxed">
                      {prop.manualGuidance}
                    </p>
                  </div>
                )}

                {/* Before/After Diff Viewer */}
                {prop.changes.map((chg) => (
                  <div key={chg.filePath} className="border border-slate-200 dark:border-slate-800 rounded overflow-hidden">
                    <div className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 flex items-center justify-between font-mono text-[11px] text-slate-700 dark:text-slate-300">
                      <span>{chg.filePath}</span>
                      <span className="tabular-nums">
                        <span className="text-emerald-700 dark:text-emerald-400 mr-2">+{chg.additions}</span>
                        <span className="text-red-700 dark:text-red-400">-{chg.deletions}</span>
                      </span>
                    </div>
                    <div className="overflow-x-auto bg-slate-950 text-slate-100 font-mono text-[11px] leading-5">
                      {chg.hunks.map((hunk, hi) => (
                        <div key={hi}>
                          <div className="px-3 py-0.5 bg-slate-800/80 text-sky-300">
                            @@ -{hunk.oldStart},{hunk.oldLines} +{hunk.newStart},{hunk.newLines} @@
                          </div>
                          {hunk.lines.map((line, li) => (
                            <div
                              key={li}
                              className={`flex whitespace-pre ${
                                line.type === 'add'
                                  ? 'bg-emerald-950/60 text-emerald-200'
                                  : line.type === 'remove'
                                    ? 'bg-red-950/60 text-red-200'
                                    : 'text-slate-300'
                              }`}
                            >
                              <span className="w-10 px-2 text-right select-none text-slate-500 border-r border-slate-800 tabular-nums shrink-0">
                                {line.oldLineNumber ?? ''}
                              </span>
                              <span className="w-10 px-2 text-right select-none text-slate-500 border-r border-slate-800 tabular-nums shrink-0">
                                {line.newLineNumber ?? ''}
                              </span>
                              <span className="w-5 text-center select-none shrink-0">
                                {line.type === 'add' ? '+' : line.type === 'remove' ? '-' : ' '}
                              </span>
                              <span className="pr-4">{line.content || ' '}</span>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Original Context preview for manual-only items */}
                {prop.changes.length === 0 && prop.originalContext && (
                  <div className="border border-slate-200 dark:border-slate-800 rounded overflow-hidden">
                    <div className="px-3 py-1 bg-slate-100 dark:bg-slate-800 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                      Observed source context
                    </div>
                    <pre className="p-3 overflow-x-auto bg-slate-950 text-slate-200 font-mono text-[11px] leading-5">
                      {prop.originalContext}
                    </pre>
                  </div>
                )}

                {/* Validation Checks */}
                {prop.validationResult && prop.validationResult.checks.length > 0 && (
                  <div className="space-y-1">
                    <div className="font-semibold text-slate-700 dark:text-slate-300">Validation checks</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {prop.validationResult.checks.map((chk, idx) => (
                        <div
                          key={idx}
                          className="px-2.5 py-1.5 border border-slate-200 dark:border-slate-800 rounded flex items-start gap-2 text-[11px]"
                        >
                          {chk.passed ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                          )}
                          <div className="min-w-0">
                            <div className="font-mono text-slate-800 dark:text-slate-200 truncate">{chk.name}</div>
                            <div className="text-slate-500 dark:text-slate-400">{chk.details}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Controls */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {prop.status === 'VERIFICATION_PENDING' && (
                    <span className="px-2.5 py-1 rounded border border-sky-300 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-300 text-[11px] font-mono">
                      Applied — run re-scan verification below before closing
                    </span>
                  )}

                  {!prop.manualInterventionRequired &&
                    (prop.status === 'PROPOSED' ||
                      prop.status === 'READY_FOR_REVIEW' ||
                      prop.status === 'ROLLED_BACK' ||
                      prop.status === 'REJECTED') &&
                    canExecute && (
                      <button
                        type="button"
                        disabled={busy || !prop.validationResult?.valid}
                        onClick={() => {
                          if (!level3Unlocked) {
                            onRequestLevel3Unlock('Unlock Level 3 authorization to approve a suggested fix.');
                            return;
                          }
                          setConfirmChecked(false);
                          setPendingConfirm({ type: 'approve', proposal: prop });
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded hover:bg-slate-800 dark:hover:bg-white disabled:opacity-40 whitespace-nowrap"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Approve Proposal (L3)</span>
                      </button>
                    )}

                  {!prop.manualInterventionRequired &&
                    prop.status !== 'APPLIED' &&
                    prop.status !== 'VERIFICATION_PENDING' &&
                    prop.status !== 'VERIFIED' &&
                    prop.status !== 'REJECTED' &&
                    prop.validationResult?.valid === true &&
                    canExecute &&
                    canVerify && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => {
                          if (!level3Unlocked) {
                            onRequestLevel3Unlock('Unlock Level 3 authorization to auto-apply, verify, and close this finding.');
                            return;
                          }
                          setConfirmChecked(false);
                          setPendingConfirm({ type: 'auto-remediate', proposal: prop });
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-emerald-700 text-white rounded hover:bg-emerald-800 disabled:opacity-40 whitespace-nowrap"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Auto-Apply, Verify &amp; Close (L3)</span>
                      </button>
                    )}

                  {!prop.manualInterventionRequired && prop.status === 'APPROVED' && canExecute && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => {
                        if (!level3Unlocked) {
                          onRequestLevel3Unlock('Unlock Level 3 authorization to apply an approved fix.');
                          return;
                        }
                        setConfirmChecked(false);
                        setPendingConfirm({ type: 'apply', proposal: prop });
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-emerald-700 text-white rounded hover:bg-emerald-800 disabled:opacity-40 whitespace-nowrap"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Apply Authorized Patch (L3)</span>
                    </button>
                  )}

                  {prop.status !== 'APPLIED' &&
                    prop.status !== 'VERIFICATION_PENDING' &&
                    prop.status !== 'VERIFIED' &&
                    prop.status !== 'REJECTED' && (
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                        placeholder="Rejection note (optional)"
                        className="px-2 py-1 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded w-44"
                      />
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          void callFixApi(
                            `/api/fixes/${encodeURIComponent(prop.id)}/reject`,
                            { reason: rejectReason || 'Rejected during developer review' },
                            `Rejected proposal ${prop.id}.`,
                            false,
                          )
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Reject</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Executions, Post-Fix Verification & Rollback */}
      {executions.length > 0 && (
        <div className="space-y-2.5 pt-2">
          <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wide">
            Applied Changes, Verification &amp; Rollback
          </h4>
          {executions.map((exec) => (
            <div key={exec.id} className="p-3.5 border border-slate-200 dark:border-slate-800 rounded-md space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 font-mono text-slate-800 dark:text-slate-200">
                  <span>{exec.id}</span>
                  <span>·</span>
                  <span className="font-semibold">{exec.status}</span>
                  {exec.status === 'ROLLED_BACK' && (
                    <span
                      className={`px-1.5 py-0.5 text-[10px] rounded border ${
                        exec.restoreVerified
                          ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                          : 'border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                      }`}
                    >
                      {exec.restoreVerified ? 'SHA-256 RESTORE VERIFIED' : 'RESTORE UNVERIFIED'}
                    </span>
                  )}
                </div>
                <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  Applied {exec.appliedAt} by {exec.actor}
                </div>
              </div>
              <div className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
                Files: {exec.affectedFiles.join(', ')}
              </div>

              {exec.verificationReport && (
                <div
                  className={`p-3 rounded border space-y-1 ${
                    exec.verificationReport.overallStatus === 'VERIFIED_RESOLVED'
                      ? 'border-emerald-200 dark:border-emerald-900/70 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                      : exec.verificationReport.overallStatus === 'REGRESSION_DETECTED'
                        ? 'border-red-200 dark:border-red-900/70 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200'
                        : 'border-amber-200 dark:border-amber-900/70 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'
                  }`}
                >
                  <div className="font-semibold font-mono">
                    Verification: {exec.verificationReport.overallStatus}
                  </div>
                  <p>{exec.verificationReport.summary}</p>
                  <div className="text-[11px] font-mono tabular-nums">
                    Original resolved: {exec.verificationReport.originalFindingResolved ? 'YES' : 'NO'} · Remaining open: {exec.verificationReport.remainingFindingsCount} · New issues: {exec.verificationReport.newlyIntroducedIssues.length}
                  </div>
                  {exec.verificationReport.newlyIntroducedIssues.length > 0 && (
                    <ul className="list-disc pl-4 pt-1 space-y-0.5 text-[11px] font-mono">
                      {exec.verificationReport.newlyIntroducedIssues.map((ni) => (
                        <li key={ni.id}>
                          [{ni.severity}] {ni.ruleId} @ {ni.filePath}:{ni.line} — {ni.message}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {exec.status === 'APPLIED' && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {canVerify && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        void callFixApi(
                          `/api/fixes/executions/${encodeURIComponent(exec.id)}/verify`,
                          {},
                          'Completed post-remediation scan and regression check.',
                          true,
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded hover:bg-slate-800 dark:hover:bg-white disabled:opacity-40 whitespace-nowrap"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Verify Fix with Re-Scan (L3)</span>
                    </button>
                  )}
                  {canExecute && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => {
                        if (!level3Unlocked) {
                          onRequestLevel3Unlock('Unlock Level 3 authorization to roll back an applied fix.');
                          return;
                        }
                        setConfirmChecked(false);
                        setPendingConfirm({ type: 'rollback', execution: exec });
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-red-300 dark:border-red-900/70 text-red-700 dark:text-red-400 rounded hover:bg-red-50 dark:hover:bg-red-950/40 whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Rollback Backup (L3)</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Immutable Proposal Revisions */}
      {revisions.length > 0 && (
        <div className="space-y-2 pt-2">
          <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 inline-flex items-center gap-1.5">
            <History className="w-3.5 h-3.5 text-slate-500" />
            <span>Proposal Revision History ({revisions.length})</span>
          </div>
          <div className="max-h-40 overflow-y-auto border border-slate-200 dark:border-slate-800 rounded divide-y divide-slate-100 dark:divide-slate-800/80">
            {revisions.map((rev) => (
              <div key={rev.id} className="px-3 py-1.5 text-[11px] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <div className="min-w-0">
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                    Rev {rev.revision} · {rev.status}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 ml-2 font-mono">({rev.validationStatus})</span>
                  <span className="text-slate-600 dark:text-slate-400 ml-2">{rev.reason}</span>
                  <span className="text-slate-400 dark:text-slate-500 ml-2">by {rev.actor}</span>
                </div>
                <span className="font-mono text-slate-400 tabular-nums whitespace-nowrap">{rev.createdAt}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Remediation History */}
      {history.length > 0 && (
        <div className="space-y-2 pt-2">
          <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 inline-flex items-center gap-1.5">
            <History className="w-3.5 h-3.5 text-slate-500" />
            <span>Remediation &amp; Verification History</span>
          </div>
          <div className="max-h-40 overflow-y-auto border border-slate-200 dark:border-slate-800 rounded divide-y divide-slate-100 dark:divide-slate-800/80">
            {history.map((h) => (
              <div key={h.id} className="px-3 py-1.5 text-[11px] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <div>
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">{h.action}</span>
                  <span className="text-slate-500 dark:text-slate-400 ml-2">{h.actor}</span>
                  <span className="text-slate-600 dark:text-slate-400 ml-2">— {h.details}</span>
                </div>
                <span className="font-mono text-slate-400 tabular-nums whitespace-nowrap">{h.createdAt}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
