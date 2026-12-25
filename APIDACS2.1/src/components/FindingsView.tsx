import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Code2,
  Compass,
  FileSearch,
  GitBranch,
  History,
  Layers,
  Lock,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Unlock,
  Wrench,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  AutoRemediateResult,
  FindingDetailPayload,
  FindingItem,
  FindingNextMove,
  RecommendationPriority,
} from '../types/apidacs';
import { SuggestedFixesPanel } from './SuggestedFixesPanel';

interface FindingsViewProps {
  findings: FindingItem[];
  initialSelectedFindingId?: string | null;
  onRefresh: () => Promise<void>;
  level3Token: string | null;
  level3Unlocked: boolean;
  onRequestLevel3Unlock: (notice?: string) => void;
  onOpenBilling?: (tier?: 'PAID_TIER_1' | 'PAID_TIER_2') => void;
}

type DetailTab =
  | 'overview'
  | 'evidence'
  | 'impact'
  | 'fix'
  | 'remediation'
  | 'history';

type PendingConfirmation =
  | { type: 'approve'; planId: string; scope: string; proposed: string }
  | { type: 'close'; findingId: string; rationale: string }
  | { type: 'auto-remediate'; findingId: string; proposalId?: string; title: string }
  | {
      type: 'auto-close';
      findingId: string;
      mode: 'resolved-scan' | 'no-change';
      classification?: string;
      disposition?: string;
      title: string;
      rationale: string;
    };

const DETAIL_TABS: Array<{ id: DetailTab; label: string }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'evidence', label: 'Technical Evidence' },
  { id: 'impact', label: 'Impact Analysis' },
  { id: 'fix', label: 'Suggested Fix' },
  { id: 'remediation', label: 'Remediation' },
  { id: 'history', label: 'History' },
];

function recPriorityTone(priority: RecommendationPriority): string {
  switch (priority) {
    case 'CRITICAL':
      return 'text-red-700 dark:text-red-400 border-red-200 dark:border-red-900/70 bg-red-50 dark:bg-red-950/40';
    case 'HIGH':
      return 'text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-900/70 bg-amber-50 dark:bg-amber-950/40';
    case 'MEDIUM':
      return 'text-sky-700 dark:text-sky-400 border-sky-200 dark:border-sky-900/70 bg-sky-50 dark:bg-sky-950/40';
    default:
      return 'text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/70 bg-emerald-50 dark:bg-emerald-950/40';
  }
}

function severityColor(sev: string): string {
  switch (sev) {
    case 'CRITICAL':
    case 'HIGH':
      return 'text-red-700 dark:text-red-400 font-semibold';
    case 'MEDIUM':
      return 'text-amber-700 dark:text-amber-400 font-medium';
    default:
      return 'text-slate-600 dark:text-slate-400';
  }
}

function investigationStatusBadge(status: string): string {
  switch (status) {
    case 'COMPLETED':
      return 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300';
    case 'INCOMPLETE':
      return 'border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300';
    default:
      return 'border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400';
  }
}

export function FindingsView({
  findings,
  initialSelectedFindingId,
  onRefresh,
  level3Token,
  level3Unlocked,
  onRequestLevel3Unlock,
  onOpenBilling,
}: FindingsViewProps) {
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState<'ALL' | 'OPEN' | 'CLOSED' | 'STALE'>('ALL');
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');
  const [selectedId, setSelectedId] = useState<string | null>(initialSelectedFindingId || findings[0]?.id || null);
  const [detail, setDetail] = useState<FindingDetailPayload | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionStatus, setActionStatus] = useState<string | null>(null);
  const [autoBusy, setAutoBusy] = useState(false);
  const [autoResult, setAutoResult] = useState<AutoRemediateResult | null>(null);
  const [proposedChanges, setProposedChanges] = useState('');
  const [approverName, setApproverName] = useState('lead-engineer');
  const [dispositionChoice, setDispositionChoice] = useState('FIX_REQUIRED');
  const [classificationChoice, setClassificationChoice] = useState('DISCONNECTED_DATA_FLOW');
  const [rationaleInput, setRationaleInput] = useState('');
  const [pendingConfirmation, setPendingConfirmation] = useState<PendingConfirmation | null>(null);
  const [confirmChecked, setConfirmChecked] = useState(false);

  useEffect(() => {
    if (initialSelectedFindingId) {
      setSelectedId(initialSelectedFindingId);
    }
  }, [initialSelectedFindingId]);

  const filtered = findings.filter((f) => {
    if (stateFilter === 'OPEN' && f.lifecycleState === 'CLOSED') return false;
    if (stateFilter === 'CLOSED' && f.lifecycleState !== 'CLOSED') return false;
    if (stateFilter === 'STALE' && f.evidenceFreshness !== 'STALE' && f.lifecycleState !== 'STALE') return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        f.ruleId.toLowerCase().includes(q) ||
        f.filePath.toLowerCase().includes(q) ||
        (f.symbol || '').toLowerCase().includes(q) ||
        f.message.toLowerCase().includes(q)
      );
    }
    return true;
  });

  useEffect(() => {
    if (!selectedId && filtered.length > 0) {
      setSelectedId(filtered[0].id);
    }
  }, [filtered, selectedId]);

  async function loadDetail(id: string) {
    setLoadingDetail(true);
    setActionError(null);
    setPendingConfirmation(null);
    setConfirmChecked(false);
    try {
      const headers: Record<string, string> = {};
      if (level3Token) headers.Authorization = `Bearer ${level3Token}`;
      const res = await fetch(`/api/findings/${encodeURIComponent(id)}`, { headers });
      if (res.ok) {
        const data = (await res.json()) as FindingDetailPayload;
        setDetail(data);
        if (data.finding.primaryClassification) {
          setClassificationChoice(data.finding.primaryClassification);
        }
        if (data.finding.disposition) {
          setDispositionChoice(data.finding.disposition);
        }
      }
    } finally {
      setLoadingDetail(false);
    }
  }

  useEffect(() => {
    if (selectedId) {
      void loadDetail(selectedId);
    } else {
      setDetail(null);
    }
  }, [selectedId, level3Token]);

  async function runAction(
    url: string,
    body: Record<string, unknown>,
    successMsg: string,
    requiresLevel3 = false,
  ) {
    setActionError(null);
    setActionStatus(null);

    if (requiresLevel3 && (!level3Unlocked || !level3Token)) {
      onRequestLevel3Unlock('Level 3 protection active: unlock Level 3 authorization to perform remediation or gate actions.');
      return;
    }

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
        onRequestLevel3Unlock(data.error || 'Level 3 remediation authorization required.');
        return;
      }
      if (!res.ok) {
        setActionError(data.error || 'Action failed');
        return;
      }
      setActionStatus(successMsg);
      setPendingConfirmation(null);
      setConfirmChecked(false);
      await onRefresh();
      if (selectedId) await loadDetail(selectedId);
    } catch (err) {
      setActionError((err as Error).message);
    }
  }

  async function runAutoEndpoint(url: string, body: Record<string, unknown>) {
    setActionError(null);
    setActionStatus(null);
    setAutoResult(null);
    if (!level3Unlocked || !level3Token) {
      onRequestLevel3Unlock('Unlock Level 3 authorization to run automated remediation & closure.');
      return;
    }
    setAutoBusy(true);
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${level3Token}`,
        },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (res.status === 403 && data?.code === 'LEVEL_3_LOCKED') {
        onRequestLevel3Unlock(data.error || 'Level 3 authorization required.');
        return;
      }
      if (!res.ok) {
        setActionError(data?.error || 'Automated remediation action failed.');
        return;
      }
      const result = data as AutoRemediateResult;
      setAutoResult(result);
      setActionStatus(result.summary);
      setPendingConfirmation(null);
      setConfirmChecked(false);
      await onRefresh();
      if (selectedId) await loadDetail(selectedId);
    } catch (err) {
      setActionError((err as Error).message);
    } finally {
      setAutoBusy(false);
    }
  }

  function triggerFindingMove(move: FindingNextMove) {
    if (!detail) return;
    setActionError(null);
    setAutoResult(null);
    switch (move.actionType) {
      case 'UNLOCK_LEVEL3':
        onRequestLevel3Unlock(move.description);
        break;
      case 'REINVESTIGATE':
        setActiveTab('evidence');
        void runAction(
          `/api/findings/${encodeURIComponent(detail.finding.id)}/investigate`,
          {},
          'Re-investigation completed with fresh 8-stage evidence.',
          false,
        );
        break;
      case 'GENERATE_FIXES':
        setActiveTab('fix');
        void runAction(
          `/api/findings/${encodeURIComponent(detail.finding.id)}/fixes/generate`,
          {},
          'Generated and validated suggested fix proposals (read-only).',
          false,
        );
        break;
      case 'AUTO_REMEDIATE_CLOSE':
        setActiveTab('remediation');
        if (!level3Unlocked) {
          onRequestLevel3Unlock('Unlock Level 3 authorization to auto-remediate and close this finding.');
          return;
        }
        setConfirmChecked(false);
        setPendingConfirmation({
          type: 'auto-remediate',
          findingId: detail.finding.id,
          proposalId: move.proposalId,
          title: move.title,
        });
        break;
      case 'AUTO_CLOSE_RESOLVED':
      case 'VERIFY_AND_CLOSE':
        setActiveTab('remediation');
        if (!level3Unlocked) {
          onRequestLevel3Unlock('Unlock Level 3 authorization to verify and close this finding.');
          return;
        }
        setConfirmChecked(false);
        setPendingConfirmation({
          type: 'auto-close',
          findingId: detail.finding.id,
          mode: 'resolved-scan',
          title: move.title,
          rationale: rationaleInput || 'Automated verification & closure: diagnostic no longer observed in latest scan.',
        });
        break;
      case 'CLOSE_RETAIN_EXTERNAL':
      case 'CLOSE_RETAIN_INTENTIONAL':
      case 'CLOSE_FALSE_POSITIVE':
        setActiveTab('remediation');
        if (!level3Unlocked) {
          onRequestLevel3Unlock('Unlock Level 3 authorization to apply a no-change disposition and close.');
          return;
        }
        setConfirmChecked(false);
        setPendingConfirmation({
          type: 'auto-close',
          findingId: detail.finding.id,
          mode: 'no-change',
          classification: move.classification,
          disposition: move.disposition,
          title: move.title,
          rationale: rationaleInput || move.rationale || move.description,
        });
        break;
      case 'ROLLBACK_EXECUTION':
        if (move.executionId) {
          setActiveTab('fix');
          void runAction(
            `/api/fixes/executions/${encodeURIComponent(move.executionId)}/rollback`,
            { confirmed: true, reason: 'Operator rolled back regressed execution from Suggested Next Move.' },
            'Rolled back execution to pre-apply backup snapshot.',
            true,
          );
        }
        break;
      case 'CREATE_PLAN':
        setActiveTab('remediation');
        void runAction(
          `/api/findings/${encodeURIComponent(detail.finding.id)}/plan`,
          { proposedChanges: proposedChanges || `Resolve ${detail.finding.ruleId} in ${detail.finding.filePath}` },
          'Created remediation plan.',
          true,
        );
        break;
      case 'REOPEN':
        void runAction(
          `/api/findings/${encodeURIComponent(detail.finding.id)}/reopen`,
          { reason: rationaleInput || 'Reopened for reassessment.' },
          'Finding reopened.',
          true,
        );
        break;
    }
  }

  function renderTier1UpgradeCard(featureLabel: string) {
    return (
      <div className="p-5 border border-sky-200 dark:border-sky-900/70 bg-sky-50/40 dark:bg-sky-950/20 rounded-md space-y-3 text-xs text-slate-700 dark:text-slate-300">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
            <Lock className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span>{featureLabel} requires Paid Tier 1 ($23/mo)</span>
          </div>
          {onOpenBilling && (
            <button
              type="button"
              onClick={() => onOpenBilling('PAID_TIER_1')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-md hover:bg-slate-800 dark:hover:bg-white whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>View Plans &amp; Upgrade</span>
            </button>
          )}
        </div>
        <p className="leading-relaxed">
          Your current plan retains full read-only access to the finding register, severities, compliance gate decisions, and remediation eligibility indicators. Upgrade to <strong>Paid Tier 1 — Investigation &amp; Findings</strong> to unlock the 8-stage AST investigation pipeline, exact source context, dependency tracing, blast-radius analysis, and related findings.
        </p>
      </div>
    );
  }

  const canInv = detail?.entitlements?.capabilities.DETAILED_INVESTIGATION ?? false;
  const canFix = detail?.entitlements?.capabilities.SUGGESTED_FIX_GENERATION ?? false;
  const invStatus = detail?.detailedInvestigation?.investigationStatus ?? (detail && detail.investigations.length > 0 ? 'COMPLETED' : 'NOT_RUN');
  const upstreamCount = detail?.detailedInvestigation?.upstreamDependencies.length ?? 0;
  const downstreamCount = detail?.detailedInvestigation?.downstreamDependencies.length ?? 0;
  const affectedModules = detail?.detailedInvestigation?.affectedModules ?? [];
  const totalBlastEdges = upstreamCount + downstreamCount;
  const blastLabel = totalBlastEdges === 0 ? 'ISOLATED' : totalBlastEdges <= 3 ? 'LOCAL' : totalBlastEdges <= 8 ? 'MODERATE' : 'BROAD';
  const blastBarPct = Math.min(100, Math.max(totalBlastEdges === 0 ? 6 : 16, totalBlastEdges * 10));

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* Left: Finding Register Table */}
      <section className="xl:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Finding Register ({filtered.length})
            </h2>
            <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
              L1–L2 Read-Only
            </span>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by file, symbol, or rule..."
              className="w-full pl-9 pr-3 py-1.5 text-sm bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-md focus:outline-none focus:border-slate-400 dark:focus:border-slate-500"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-md">
            {(['ALL', 'OPEN', 'CLOSED', 'STALE'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStateFilter(tab)}
                className={`flex-1 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                  stateFilter === tab
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {tab.charAt(0) + tab.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            No findings match the current filter criteria.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80 max-h-[720px] overflow-y-auto">
            {filtered.map((f) => {
              const isSelected = f.id === selectedId;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSelectedId(f.id)}
                  className={`w-full text-left p-4 transition-colors block ${
                    isSelected
                      ? 'bg-slate-100 dark:bg-slate-800'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={severityColor(f.severity)}>{f.severity}</span>
                    <span className="font-mono text-slate-600 dark:text-slate-400">{f.lifecycleState}</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {f.ruleId} {f.symbol ? `· ${f.symbol}` : ''}
                  </div>
                  <div className="mt-0.5 text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                    {f.filePath}:{f.line}
                  </div>
                  <div className="mt-1.5 flex items-center gap-3 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {f.hasDeepInvestigation !== false && (
                      <span className="text-sky-700 dark:text-sky-400">Investigation available</span>
                    )}
                    {typeof f.suggestedFixCount === 'number' && f.suggestedFixCount > 0 ? (
                      <span className="text-emerald-700 dark:text-emerald-400 tabular-nums">
                        {f.suggestedFixCount} fix{f.suggestedFixCount === 1 ? '' : 'es'}
                      </span>
                    ) : f.hasSuggestedFixes !== false ? (
                      <span>Fixes (Tier 2)</span>
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Right: 6-Tab Finding Inspector */}
      <section className="xl:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 space-y-5">
        {!selectedId || (!detail && !loadingDetail) ? (
          <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
            Select a finding from the register to inspect its investigation evidence, impact analysis, suggested fix, remediation gate, and history.
          </div>
        ) : loadingDetail && !detail ? (
          <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">Loading finding record...</div>
        ) : detail ? (
          <>
            {/* Compact Header */}
            <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
                  <span>{detail.finding.id}</span>
                  <span aria-hidden="true">·</span>
                  <span className={severityColor(detail.finding.severity)}>{detail.finding.severity}</span>
                  <span aria-hidden="true">·</span>
                  <span>{detail.finding.lifecycleState}</span>
                  <span aria-hidden="true">·</span>
                  <span>{detail.finding.evidenceFreshness}</span>
                  {detail.finding.reopenCount > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-red-700 dark:text-red-400 font-semibold">
                        Reopened {detail.finding.reopenCount}x
                      </span>
                    </>
                  )}
                </div>
                {canInv && (
                  <span
                    className={`px-2 py-0.5 text-[10px] font-mono font-semibold rounded border ${investigationStatusBadge(invStatus)}`}
                  >
                    INVESTIGATION: {invStatus}
                  </span>
                )}
              </div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {detail.finding.ruleId}
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300">{detail.finding.message}</p>
              <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {detail.finding.filePath}:{detail.finding.line}
                {detail.finding.symbol ? ` · ${detail.finding.symbol}` : ''}
                {detail.finding.notObservedInLatestScan && ' (Not observed in latest scan — awaiting validation)'}
              </div>

              {/* 6-Tab Navigation Bar */}
              <nav
                aria-label="Finding detail sections"
                className="flex flex-wrap items-center gap-1 pt-3"
              >
                {DETAIL_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  const locked =
                    (tab.id === 'evidence' || tab.id === 'impact')
                      ? !canInv
                      : tab.id === 'fix'
                        ? !canFix
                        : false;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100'
                          : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                      }`}
                    >
                      {locked && <Lock className="w-3 h-3 opacity-70" />}
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {actionError && (
              <div className="p-3 border border-red-200 dark:border-red-900/70 bg-red-50 dark:bg-red-950/50 rounded-md text-xs text-red-800 dark:text-red-300">
                {actionError}
              </div>
            )}
            {actionStatus && (
              <div className="p-3 border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50 dark:bg-emerald-950/50 rounded-md text-xs text-emerald-800 dark:text-emerald-300">
                {actionStatus}
              </div>
            )}

            {autoResult && (
              <div className="p-4 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 rounded-md text-xs space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 font-semibold text-slate-900 dark:text-slate-100">
                  <span>Automated Pipeline Result: {autoResult.status}</span>
                  {autoResult.closureId && (
                    <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                      Closure: {autoResult.closureId}
                    </span>
                  )}
                </div>
                <p className="text-slate-700 dark:text-slate-300">{autoResult.summary}</p>
                {autoResult.steps.length > 0 && (
                  <ol className="space-y-1 pt-1 border-t border-slate-200 dark:border-slate-800 font-mono text-[11px]">
                    {autoResult.steps.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className={s.ok ? 'text-emerald-700 dark:text-emerald-400 font-semibold shrink-0' : 'text-amber-700 dark:text-amber-400 font-semibold shrink-0'}>
                          {s.ok ? '[OK]' : '[WARN]'}
                        </span>
                        <span className="text-slate-800 dark:text-slate-200 font-semibold shrink-0">{s.step}:</span>
                        <span className="text-slate-600 dark:text-slate-400">{s.details}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            )}

            {/* Shared Explicit Safety Confirmation Dialog */}
            {pendingConfirmation && (
              <div className="p-4 border border-amber-300 dark:border-amber-800/80 bg-amber-50 dark:bg-amber-950/40 rounded-md space-y-3 text-xs">
                <div className="font-semibold text-amber-900 dark:text-amber-200">
                  {pendingConfirmation.type === 'approve'
                    ? 'Level 3 Safety Check — Confirm Remediation Authorization'
                    : pendingConfirmation.type === 'auto-remediate'
                      ? 'Level 3 Safety Check — Automated Remediate, Verify & Close'
                      : pendingConfirmation.type === 'auto-close'
                        ? 'Level 3 Safety Check — Automated Verification & Formal Closure'
                        : 'Level 3 Safety Check — Confirm Formal Finding Closure'}
                </div>
                <div className="text-slate-700 dark:text-slate-300 space-y-1">
                  {pendingConfirmation.type === 'approve' ? (
                    <>
                      <div>Plan: <span className="font-mono">{pendingConfirmation.planId}</span></div>
                      <div>Scope: <span className="font-mono">{pendingConfirmation.scope}</span></div>
                      <div>Action: {pendingConfirmation.proposed}</div>
                    </>
                  ) : pendingConfirmation.type === 'auto-remediate' ? (
                    <>
                      <div>Finding: <span className="font-mono">{pendingConfirmation.findingId}</span></div>
                      <div>Pipeline: Investigate → Validate &amp; Approve → Apply patch with backup → Re-Scan Verify → Auto-rollback with SHA-256 verification on failure, OR formally close with immutable SHA-256 record.</div>
                    </>
                  ) : pendingConfirmation.type === 'auto-close' ? (
                    <>
                      <div>Finding: <span className="font-mono">{pendingConfirmation.findingId}</span></div>
                      <div>Mode: <span className="font-mono">{pendingConfirmation.mode}</span>{pendingConfirmation.disposition ? ` (${pendingConfirmation.disposition})` : ''}</div>
                      <div>Rationale: {pendingConfirmation.rationale}</div>
                    </>
                  ) : (
                    <>
                      <div>Finding: <span className="font-mono">{pendingConfirmation.findingId}</span></div>
                      <div>Rationale: {pendingConfirmation.rationale}</div>
                    </>
                  )}
                </div>
                <label className="flex items-center gap-2 text-slate-800 dark:text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={confirmChecked}
                    onChange={(e) => setConfirmChecked(e.target.checked)}
                  />
                  <span>I verified the blast radius, scope limits, and rollback plan for this Level 3 action.</span>
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={!confirmChecked || autoBusy}
                    onClick={() => {
                      if (pendingConfirmation.type === 'approve') {
                        void runAction(
                          `/api/remediation/${encodeURIComponent(pendingConfirmation.planId)}/approve`,
                          { approver: approverName, confirmed: true },
                          `Approved remediation plan ${pendingConfirmation.planId}.`,
                          true,
                        );
                      } else if (pendingConfirmation.type === 'auto-remediate') {
                        void runAutoEndpoint(
                          `/api/findings/${encodeURIComponent(pendingConfirmation.findingId)}/auto-remediate-close`,
                          {
                            proposalId: pendingConfirmation.proposalId,
                            confirmed: true,
                            rationale: rationaleInput || undefined,
                          },
                        );
                      } else if (pendingConfirmation.type === 'auto-close') {
                        void runAutoEndpoint(
                          `/api/findings/${encodeURIComponent(pendingConfirmation.findingId)}/auto-close`,
                          {
                            mode: pendingConfirmation.mode,
                            classification: pendingConfirmation.classification,
                            disposition: pendingConfirmation.disposition,
                            rationale: pendingConfirmation.rationale,
                            confirmed: true,
                          },
                        );
                      } else {
                        void runAction(
                          `/api/findings/${encodeURIComponent(pendingConfirmation.findingId)}/close`,
                          { rationale: pendingConfirmation.rationale, confirmed: true },
                          'Formally closed finding with immutable closure record.',
                          true,
                        );
                      }
                    }}
                    className="px-3 py-1.5 text-xs font-medium bg-emerald-700 text-white rounded hover:bg-emerald-800 disabled:opacity-40 whitespace-nowrap"
                  >
                    {autoBusy ? 'Executing...' : 'Confirm & Execute'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPendingConfirmation(null);
                      setConfirmChecked(false);
                    }}
                    className="px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-5">
                {/* Summary KPI Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="border border-slate-200 dark:border-slate-800 rounded-md p-3 bg-slate-50 dark:bg-slate-800/50">
                    <div className="text-slate-500 dark:text-slate-400">Category</div>
                    <div className="mt-0.5 font-mono font-medium text-slate-900 dark:text-slate-100 truncate">
                      {detail.finding.category}
                    </div>
                  </div>
                  <div className="border border-slate-200 dark:border-slate-800 rounded-md p-3 bg-slate-50 dark:bg-slate-800/50">
                    <div className="text-slate-500 dark:text-slate-400">Compliance Impact</div>
                    <div className={`mt-0.5 font-mono font-semibold ${detail.finding.blocking ? 'text-red-700 dark:text-red-400' : 'text-slate-800 dark:text-slate-200'}`}>
                      {detail.finding.blocking ? 'BLOCKING' : 'ADVISORY'}
                    </div>
                  </div>
                  <div className="border border-slate-200 dark:border-slate-800 rounded-md p-3 bg-slate-50 dark:bg-slate-800/50">
                    <div className="text-slate-500 dark:text-slate-400">Investigation</div>
                    <div className="mt-0.5 font-mono font-medium text-slate-900 dark:text-slate-100">
                      {canInv ? invStatus : 'TIER 1'}
                    </div>
                  </div>
                  <div className="border border-slate-200 dark:border-slate-800 rounded-md p-3 bg-slate-50 dark:bg-slate-800/50">
                    <div className="text-slate-500 dark:text-slate-400">Remediation</div>
                    <div className="mt-0.5 font-mono font-medium text-slate-900 dark:text-slate-100">
                      {detail.recommendations?.canAutoRemediate
                        ? 'AUTO-ELIGIBLE'
                        : detail.recommendations?.canAutoCloseResolved
                          ? 'READY TO CLOSE'
                          : canFix
                            ? 'REVIEW / MANUAL'
                            : 'TIER 2'}
                    </div>
                  </div>
                </div>

                {/* Classification Snapshot */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border border-slate-200 dark:border-slate-800 rounded-md p-4 bg-slate-50/50 dark:bg-slate-950/30 text-xs">
                  <div>
                    <div className="text-slate-500 dark:text-slate-400">Classification</div>
                    <div className="mt-0.5 font-mono font-medium text-slate-900 dark:text-slate-100">
                      {detail.finding.primaryClassification || 'UNCLASSIFIED'}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500 dark:text-slate-400">Confidence</div>
                    <div className="mt-0.5 font-mono font-medium text-slate-900 dark:text-slate-100">
                      {detail.finding.confidence || 'INSUFFICIENT'}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500 dark:text-slate-400">Impact</div>
                    <div className="mt-0.5 font-mono font-medium text-slate-900 dark:text-slate-100">
                      {detail.finding.impactCategory || 'UNKNOWN'}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500 dark:text-slate-400">Disposition</div>
                    <div className="mt-0.5 font-mono font-medium text-slate-900 dark:text-slate-100">
                      {detail.finding.disposition || 'PENDING'}
                    </div>
                  </div>
                </div>

                {/* 7-Stage Lifecycle Progression */}
                {(() => {
                  const proposals = detail.fixes?.proposals ?? [];
                  const executions = detail.fixes?.executions ?? [];
                  const hasInv = canInv && (detail.investigations.length > 0 || Boolean(detail.detailedInvestigation));
                  const hasProposals = canFix && proposals.length > 0;
                  const hasDiff = proposals.some((p) => p.changes.length > 0);
                  const hasApproved = proposals.some(
                    (p) =>
                      p.status === 'APPROVED' ||
                      p.status === 'APPLIED' ||
                      p.status === 'VERIFICATION_PENDING' ||
                      p.status === 'VERIFIED',
                  );
                  const hasApplied = executions.some((e) => e.status === 'APPLIED');
                  const hasVerified = proposals.some((p) => p.status === 'VERIFIED') || executions.some((e) => e.verificationReport?.overallStatus === 'VERIFIED_RESOLVED');

                  const steps = [
                    { label: 'Finding', done: true },
                    { label: 'Investigate', done: hasInv },
                    { label: 'Suggested Fix', done: hasProposals },
                    { label: 'Review Diff', done: hasDiff },
                    { label: 'Approve', done: hasApproved },
                    { label: 'Apply', done: hasApplied },
                    { label: 'Verify', done: hasVerified },
                  ];

                  return (
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-1 text-[11px] font-mono">
                        {steps.map((step, i) => (
                          <div key={step.label} className="inline-flex items-center gap-1">
                            <span
                              className={`px-2 py-0.5 rounded border whitespace-nowrap ${
                                step.done
                                  ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-semibold'
                                  : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              {step.label}
                            </span>
                            {i < steps.length - 1 && (
                              <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
                            )}
                          </div>
                        ))}
                      </div>
                      {detail.entitlements && (
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          Active workspace tier:{' '}
                          <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                            {detail.entitlements.tierName}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* Finding-Level Suggested Next Move */}
                {detail.recommendations && (
                  <div className="p-4 border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 rounded-md space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                          <Compass className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <span className="font-semibold text-slate-900 dark:text-slate-100">Suggested Next Move</span>
                          <span className={`px-1.5 py-0.5 rounded border font-semibold ${recPriorityTone(detail.recommendations.primaryNextMove.priority)}`}>
                            {detail.recommendations.primaryNextMove.priority}
                          </span>
                          {detail.recommendations.primaryNextMove.automated && (
                            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                              <Sparkles className="w-3 h-3" />
                              <span>Automated</span>
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {detail.recommendations.primaryNextMove.title}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {detail.recommendations.primaryNextMove.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={autoBusy}
                        onClick={() => triggerFindingMove(detail.recommendations!.primaryNextMove)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-emerald-700 text-white rounded-md hover:bg-emerald-800 disabled:opacity-50 whitespace-nowrap shrink-0"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{detail.recommendations.primaryNextMove.actionLabel}</span>
                      </button>
                    </div>

                    {detail.recommendations.alternatives.length > 0 && (
                      <div className="pt-2.5 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          More Suggestions
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {detail.recommendations.alternatives.map((alt) => (
                            <button
                              key={alt.id}
                              type="button"
                              disabled={autoBusy}
                              onClick={() => triggerFindingMove(alt)}
                              title={alt.description}
                              className="px-2.5 py-1 text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 rounded text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap"
                            >
                              {alt.actionLabel}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Quick Actions */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={!canInv}
                    onClick={() => {
                      setActiveTab('evidence');
                      void runAction(
                        `/api/findings/${encodeURIComponent(detail.finding.id)}/investigate`,
                        {},
                        'Completed 8-stage read-only investigation.',
                        false,
                      );
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-45 whitespace-nowrap"
                  >
                    <FileSearch className="w-3.5 h-3.5" />
                    <span>Run 8-Stage Investigation (Tier 1 / L2)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('fix')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                  >
                    <Wrench className="w-3.5 h-3.5" />
                    <span>View Suggested Fix (Tier 2)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('remediation')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Open Remediation Gate (L3)</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: TECHNICAL EVIDENCE */}
            {activeTab === 'evidence' && (
              <div className="space-y-4 text-xs">
                {!canInv ? (
                  renderTier1UpgradeCard('Technical evidence & 8-stage AST investigation')
                ) : (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-mono text-slate-600 dark:text-slate-400">
                        Location: {detail.detailedInvestigation?.location.filePath || detail.finding.filePath}:
                        {detail.detailedInvestigation?.location.line || detail.finding.line}:
                        {detail.detailedInvestigation?.location.column ?? 1}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          void runAction(
                            `/api/findings/${encodeURIComponent(detail.finding.id)}/investigate`,
                            {},
                            'Completed 8-stage read-only investigation.',
                            false,
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                      >
                        <FileSearch className="w-3.5 h-3.5" />
                        <span>Re-Run 8-Stage Investigation</span>
                      </button>
                    </div>

                    {detail.detailedInvestigation && (
                      <div className="p-3.5 border border-slate-200 dark:border-slate-800 rounded-md space-y-2.5">
                        <div>
                          <div className="font-semibold text-slate-800 dark:text-slate-200">Technical description</div>
                          <p className="mt-0.5 text-slate-600 dark:text-slate-400 leading-relaxed">
                            {detail.detailedInvestigation.fullTechnicalDescription}
                          </p>
                        </div>
                        <div>
                          <div className="font-semibold text-slate-800 dark:text-slate-200">Root-cause investigation</div>
                          <p className="mt-0.5 text-slate-600 dark:text-slate-400 leading-relaxed">
                            {detail.detailedInvestigation.rootCauseInvestigation}
                          </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                          <div>
                            <div className="font-semibold text-slate-800 dark:text-slate-200">Why this matters</div>
                            <p className="mt-0.5 text-slate-600 dark:text-slate-400">{detail.detailedInvestigation.whyItMatters}</p>
                          </div>
                          <div>
                            <div className="font-semibold text-slate-800 dark:text-slate-200">Severity &amp; confidence</div>
                            <p className="mt-0.5 text-slate-600 dark:text-slate-400">
                              {detail.detailedInvestigation.severityAssessment.rationale} {detail.detailedInvestigation.confidenceAssessment.rationale}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Real Source Code Context */}
                    {detail.detailedInvestigation?.sourceContext ? (
                      <div className="border border-slate-200 dark:border-slate-800 rounded-md overflow-hidden">
                        <div className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 flex items-center justify-between font-mono text-[11px] text-slate-700 dark:text-slate-300">
                          <span className="inline-flex items-center gap-1.5">
                            <Code2 className="w-3.5 h-3.5" />
                            <span>
                              {detail.detailedInvestigation.sourceContext.filePath} (lines{' '}
                              {detail.detailedInvestigation.sourceContext.startLine}–{detail.detailedInvestigation.sourceContext.endLine})
                            </span>
                          </span>
                          <span className="text-slate-500">
                            SHA-256: {detail.detailedInvestigation.sourceContext.fileSha256.slice(0, 12)}…
                          </span>
                        </div>
                        <div className="overflow-x-auto bg-slate-950 font-mono text-[11px] leading-5">
                          {detail.detailedInvestigation.sourceContext.lines.map((line) => (
                            <div
                              key={line.lineNumber}
                              className={`flex whitespace-pre ${
                                line.isTarget ? 'bg-amber-950/60 text-amber-100' : 'text-slate-300'
                              }`}
                            >
                              <span className="w-10 px-2 text-right select-none text-slate-500 border-r border-slate-800 tabular-nums shrink-0">
                                {line.lineNumber}
                              </span>
                              <span className="px-3">{line.content || ' '}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : detail.detailedInvestigation?.sourceContextNote ? (
                      <div className="p-3 border border-amber-200 dark:border-amber-900/70 bg-amber-50/40 dark:bg-amber-950/20 rounded text-amber-800 dark:text-amber-300">
                        {detail.detailedInvestigation.sourceContextNote}
                      </div>
                    ) : null}

                    {/* 8-Stage Investigation Pipeline Table */}
                    {detail.detailedInvestigation?.stages && detail.detailedInvestigation.stages.length > 0 && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                            Eight-Stage AST Investigation Pipeline ({detail.detailedInvestigation.stages.length}/8)
                          </h3>
                          <span className={`px-2 py-0.5 text-[10px] font-mono rounded border ${investigationStatusBadge(invStatus)}`}>
                            {invStatus}
                          </span>
                        </div>
                        <div className="border border-slate-200 dark:border-slate-800 rounded-md divide-y divide-slate-100 dark:divide-slate-800/80">
                          {detail.detailedInvestigation.stages.map((st) => (
                            <div key={st.id} className="p-3 space-y-1.5">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  {st.status === 'COMPLETED' ? (
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                  ) : st.status === 'FAILED' ? (
                                    <XCircle className="w-3.5 h-3.5 text-red-600 shrink-0" />
                                  ) : (
                                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                                  )}
                                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                                    {st.stageOrder}. {st.stageName}
                                  </span>
                                  <span className="text-[10px] font-mono text-slate-500">{st.status}</span>
                                </div>
                                <span className="font-mono text-[10px] text-slate-400 tabular-nums">
                                  {st.completedAt}
                                </span>
                              </div>
                              {st.findings.length > 0 && (
                                <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400 space-y-0.5">
                                  {st.findings.map((f, i) => (
                                    <li key={i}>{f}</li>
                                  ))}
                                </ul>
                              )}
                              {st.sourceRefs.length > 0 && (
                                <div className="pl-6 font-mono text-[10px] text-slate-500 truncate">
                                  Refs: {st.sourceRefs.join(', ')}
                                </div>
                              )}
                              {st.errors.length > 0 && (
                                <div className="pl-6 text-red-700 dark:text-red-400 font-mono text-[11px]">
                                  Error: {st.errors.join(' | ')}
                                </div>
                              )}
                              {st.limitations.length > 0 && (
                                <div className="pl-6 text-amber-700 dark:text-amber-400 text-[11px]">
                                  Limitation: {st.limitations.join(' | ')}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Evidence Records */}
                    {detail.evidence.length > 0 && (
                      <div className="space-y-1.5">
                        <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                          Persisted Evidence Records ({detail.evidence.length})
                        </h3>
                        <div className="border border-slate-200 dark:border-slate-800 rounded-md divide-y divide-slate-100 dark:divide-slate-800/80">
                          {detail.evidence.map((ev, idx) => (
                            <div key={idx} className="p-3 space-y-1">
                              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                                <span>{String(ev.evidence_type)} · {String(ev.collection_method)}</span>
                                <span>{String(ev.stance)} ({String(ev.confidence)})</span>
                              </div>
                              <div className="text-slate-800 dark:text-slate-200">{String(ev.observation)}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Disposition Update Form */}
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
                      <div className="font-semibold text-slate-800 dark:text-slate-200">Update Classification &amp; Disposition</div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <select
                          value={classificationChoice}
                          onChange={(e) => setClassificationChoice(e.target.value)}
                          className="px-2.5 py-1.5 text-xs border border-slate-200 dark:border-slate-700 rounded-md bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                        >
                          {[
                            'CONFIRMED_UNUSED',
                            'DISCONNECTED_DATA_FLOW',
                            'INCOMPLETE_IMPLEMENTATION',
                            'INDIRECTLY_CONSUMED',
                            'FRAMEWORK_MANAGED',
                            'EXTERNAL_CONTRACT',
                            'INTENTIONALLY_UNUSED',
                            'OBSOLETE',
                            'FALSE_POSITIVE',
                            'UNRESOLVED',
                          ].map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                        <select
                          value={dispositionChoice}
                          onChange={(e) => setDispositionChoice(e.target.value)}
                          className="px-2.5 py-1.5 text-xs border border-slate-200 dark:border-slate-700 rounded-md bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                        >
                          {[
                            'FIX_REQUIRED',
                            'REMOVE_APPROVED',
                            'RETAIN_INTENTIONAL',
                            'RETAIN_EXTERNAL',
                            'RETAIN_FRAMEWORK',
                            'FALSE_POSITIVE_ACCEPTED',
                            'NO_CHANGE_REQUIRED',
                            'FURTHER_INVESTIGATION',
                            'DEFERRED',
                          ].map((d) => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() =>
                            void runAction(
                              `/api/findings/${encodeURIComponent(detail.finding.id)}/disposition`,
                              {
                                classification: classificationChoice,
                                disposition: dispositionChoice,
                                confidence: 'HIGH',
                                rationale: rationaleInput || 'Reviewed in APIDACS lifecycle console',
                              },
                              'Updated finding classification and disposition.',
                              false,
                            )
                          }
                          className="px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                        >
                          Save Disposition
                        </button>
                      </div>
                      <input
                        type="text"
                        value={rationaleInput}
                        onChange={(e) => setRationaleInput(e.target.value)}
                        placeholder="Documented rationale for disposition or closure..."
                        className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 placeholder:text-slate-400 rounded-md"
                      />
                    </div>
                  </>
                )}
              </div>
            )}

            {/* TAB 3: IMPACT ANALYSIS */}
            {activeTab === 'impact' && (
              <div className="space-y-4 text-xs">
                {!canInv ? (
                  renderTier1UpgradeCard('Dependency tracing & blast-radius impact analysis')
                ) : (
                  <>
                    {/* Blast-Radius Summary */}
                    <div className="p-4 border border-slate-200 dark:border-slate-800 rounded-md space-y-2.5 bg-slate-50/50 dark:bg-slate-950/30">
                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-1.5 font-semibold text-slate-900 dark:text-slate-100">
                          <Layers className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                          <span>Blast-Radius Scope: {blastLabel}</span>
                        </div>
                        <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                          {upstreamCount} upstream · {downstreamCount} downstream · {affectedModules.length} module(s)
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            blastLabel === 'BROAD'
                              ? 'bg-red-500'
                              : blastLabel === 'MODERATE'
                                ? 'bg-amber-500'
                                : 'bg-emerald-500'
                          }`}
                          style={{ width: `${blastBarPct}%` }}
                        />
                      </div>
                      {affectedModules.length > 0 && (
                        <div className="pt-1 flex flex-wrap gap-1.5 font-mono text-[11px]">
                          {affectedModules.map((mod) => (
                            <span
                              key={mod}
                              className="px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
                            >
                              {mod}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Upstream & Downstream Graphs */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="border border-slate-200 dark:border-slate-800 rounded-md overflow-hidden">
                        <div className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800/60 font-semibold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5 w-full">
                          <GitBranch className="w-3.5 h-3.5" />
                          <span>Upstream dependents ({upstreamCount})</span>
                        </div>
                        {upstreamCount === 0 ? (
                          <div className="p-3 text-slate-500 dark:text-slate-400">No inbound dependency edges recorded.</div>
                        ) : (
                          <div className="max-h-56 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80 font-mono text-[11px]">
                            {detail.detailedInvestigation!.upstreamDependencies.map((d, idx) => (
                              <div key={idx} className="px-3 py-2">
                                <div className="text-slate-800 dark:text-slate-200 truncate">
                                  {d.sourceLabel} → {d.targetLabel}
                                </div>
                                <div className="text-slate-500">
                                  {d.edgeType} · {d.filePath}:{d.line} ({d.confidence})
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="border border-slate-200 dark:border-slate-800 rounded-md overflow-hidden">
                        <div className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800/60 font-semibold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5 w-full">
                          <GitBranch className="w-3.5 h-3.5" />
                          <span>Downstream dependencies ({downstreamCount})</span>
                        </div>
                        {downstreamCount === 0 ? (
                          <div className="p-3 text-slate-500 dark:text-slate-400">No outbound dependency edges recorded.</div>
                        ) : (
                          <div className="max-h-56 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80 font-mono text-[11px]">
                            {detail.detailedInvestigation!.downstreamDependencies.map((d, idx) => (
                              <div key={idx} className="px-3 py-2">
                                <div className="text-slate-800 dark:text-slate-200 truncate">
                                  {d.sourceLabel} → {d.targetLabel}
                                </div>
                                <div className="text-slate-500">
                                  {d.edgeType} · {d.filePath}:{d.line} ({d.confidence})
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Related Findings & Common Causes */}
                    {detail.detailedInvestigation &&
                      (detail.detailedInvestigation.relatedFindings.length > 0 ||
                        detail.detailedInvestigation.possibleCommonCauses.length > 0) && (
                        <div className="p-3.5 border border-slate-200 dark:border-slate-800 rounded-md space-y-2">
                          <div className="font-semibold text-slate-800 dark:text-slate-200">
                            Related findings &amp; possible common causes
                          </div>
                          {detail.detailedInvestigation.possibleCommonCauses.length > 0 && (
                            <ul className="list-disc pl-4 text-slate-600 dark:text-slate-400 space-y-0.5">
                              {detail.detailedInvestigation.possibleCommonCauses.map((c, i) => (
                                <li key={i}>{c}</li>
                              ))}
                            </ul>
                          )}
                          {detail.detailedInvestigation.relatedFindings.length > 0 && (
                            <div className="pt-1 flex flex-wrap gap-1.5 font-mono text-[11px]">
                              {detail.detailedInvestigation.relatedFindings.map((rf) => (
                                <button
                                  key={rf.id}
                                  type="button"
                                  onClick={() => {
                                    setSelectedId(rf.id);
                                    setActiveTab('overview');
                                  }}
                                  className="px-2 py-0.5 border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                                >
                                  {rf.ruleId} · {rf.relationship} ({rf.filePath}:{rf.line})
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                    {/* Explanatory Remediation Guidance */}
                    {detail.detailedInvestigation && (
                      <div className="p-3.5 border border-sky-200 dark:border-sky-900/70 bg-sky-50/60 dark:bg-sky-950/30 rounded-md space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-sky-900 dark:text-sky-200">
                            Recommended triage approach
                          </span>
                          <span className="font-mono text-[10px] text-sky-800 dark:text-sky-300">
                            Explanatory only · Not an executable fix
                          </span>
                        </div>
                        <p className="text-sky-900/90 dark:text-sky-200/90">
                          {detail.detailedInvestigation.explanatoryRemediation.summary}
                        </p>
                        <ol className="list-decimal pl-4 space-y-0.5 text-sky-900/85 dark:text-sky-200/85">
                          {detail.detailedInvestigation.explanatoryRemediation.recommendedSteps.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ol>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 pt-1">
                          {detail.detailedInvestigation.explanatoryRemediation.caution}
                        </p>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {/* TAB 4: SUGGESTED FIX */}
            {activeTab === 'fix' && (
              <SuggestedFixesPanel
                findingId={detail.finding.id}
                bundle={detail.fixes ?? null}
                entitlements={detail.entitlements}
                level3Token={level3Token}
                level3Unlocked={level3Unlocked}
                onRequestLevel3Unlock={onRequestLevel3Unlock}
                onOpenBilling={onOpenBilling}
                onChanged={async () => {
                  await onRefresh();
                  if (selectedId) await loadDetail(selectedId);
                }}
              />
            )}

            {/* TAB 5: REMEDIATION (L3 GATE & PLANS) */}
            {activeTab === 'remediation' && (
              <div className="space-y-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Level 3 Remediation &amp; Gate Controls
                  </h3>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-mono ${
                      level3Unlocked
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-amber-700 dark:text-amber-400'
                    }`}
                  >
                    {level3Unlocked ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                    <span>{level3Unlocked ? 'Level 3 · Unlocked' : 'Level 3 · Protected'}</span>
                  </span>
                </div>

                {!level3Unlocked && (
                  <div className="p-3.5 border border-amber-300 dark:border-amber-800/80 bg-amber-50/70 dark:bg-amber-950/30 rounded-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-start gap-2 text-amber-900 dark:text-amber-200">
                      <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-700 dark:text-amber-400" />
                      <span>
                        Creating, authorizing, verifying, applying, rolling back, or closing remediations requires Level 3 authorization.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRequestLevel3Unlock()}
                      className="px-3 py-1.5 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded hover:bg-slate-800 dark:hover:bg-white whitespace-nowrap shrink-0"
                    >
                      Unlock Level 3
                    </button>
                  </div>
                )}

                {!canFix && (
                  <div className="p-4 border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/40 dark:bg-emerald-950/20 rounded-md flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">
                        Automated code remediation requires Paid Tier 2 ($63/mo)
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                        Upgrade to unlock patch proposals, atomic backups, automatic rollback with SHA-256 verification, and post-fix re-scans.
                      </p>
                    </div>
                    {onOpenBilling && (
                      <button
                        type="button"
                        onClick={() => onOpenBilling('PAID_TIER_2')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-emerald-700 text-white rounded-md hover:bg-emerald-800 whitespace-nowrap"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Upgrade to Tier 2</span>
                      </button>
                    )}
                  </div>
                )}

                {/* Gate Action Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={!canFix}
                    onClick={() =>
                      void runAction(
                        `/api/findings/${encodeURIComponent(detail.finding.id)}/verify`,
                        {},
                        'Executed verification and baseline regression check.',
                        true,
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-45 whitespace-nowrap"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verify &amp; Check Regressions (L3)</span>
                  </button>

                  {detail.finding.lifecycleState !== 'CLOSED' ? (
                    <button
                      type="button"
                      disabled={!canFix}
                      onClick={() => {
                        if (!level3Unlocked) {
                          onRequestLevel3Unlock('Unlock Level 3 authorization before closing findings.');
                          return;
                        }
                        setConfirmChecked(false);
                        setPendingConfirmation({
                          type: 'close',
                          findingId: detail.finding.id,
                          rationale: rationaleInput || 'Closure criteria satisfied',
                        });
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-md hover:bg-slate-800 dark:hover:bg-white disabled:opacity-45 whitespace-nowrap"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Formal Closure (L3)</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!canFix}
                      onClick={() =>
                        void runAction(
                          `/api/findings/${encodeURIComponent(detail.finding.id)}/reopen`,
                          { reason: rationaleInput || 'Reopened via operator review' },
                          'Reopened finding into new investigation cycle.',
                          true,
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-red-300 dark:border-red-900/70 text-red-700 dark:text-red-400 rounded-md hover:bg-red-50 dark:hover:bg-red-950/40 disabled:opacity-45 whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reopen Finding (L3)</span>
                    </button>
                  )}
                </div>

                {/* Remediation Plan Form */}
                {canFix && (
                  <>
                    <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <input
                        type="text"
                        value={proposedChanges}
                        onChange={(e) => setProposedChanges(e.target.value)}
                        placeholder="Proposed root-cause repair description..."
                        className="flex-1 px-3 py-1.5 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 placeholder:text-slate-400 rounded-md"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          void runAction(
                            `/api/findings/${encodeURIComponent(detail.finding.id)}/plan`,
                            { proposedChanges },
                            'Created remediation plan.',
                            true,
                          )
                        }
                        className="px-3 py-1.5 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-md hover:bg-slate-800 dark:hover:bg-white whitespace-nowrap shrink-0"
                      >
                        Create Remediation Plan (L3)
                      </button>
                    </div>

                    {detail.plans.map((plan) => (
                      <div key={String(plan.id)} className="border border-slate-200 dark:border-slate-800 rounded-md p-4 space-y-2">
                        <div className="flex items-center justify-between font-mono text-slate-600 dark:text-slate-400">
                          <span>{String(plan.id)} (Rev {String(plan.revision)})</span>
                          <span className="font-semibold text-slate-900 dark:text-slate-100">{String(plan.status)}</span>
                        </div>
                        <div className="text-slate-800 dark:text-slate-200">{String(plan.proposed_changes)}</div>
                        <div className="text-slate-500 dark:text-slate-400">Scope: {String(plan.approval_scope)}</div>
                        {String(plan.status) === 'DRAFT' && (
                          <div className="pt-2 flex items-center gap-2">
                            <input
                              type="text"
                              value={approverName}
                              onChange={(e) => setApproverName(e.target.value)}
                              placeholder="Approver identity"
                              className="px-2.5 py-1 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                if (!level3Unlocked) {
                                  onRequestLevel3Unlock('Unlock Level 3 authorization to approve remediation plans.');
                                  return;
                                }
                                setConfirmChecked(false);
                                setPendingConfirmation({
                                  type: 'approve',
                                  planId: String(plan.id),
                                  scope: String(plan.approval_scope),
                                  proposed: String(plan.proposed_changes),
                                });
                              }}
                              className="px-3 py-1 text-xs font-medium bg-emerald-700 text-white rounded hover:bg-emerald-800 whitespace-nowrap"
                            >
                              Authorize Plan (L3)
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </>
                )}

                {detail.verificationResults.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                    <h4 className="font-semibold text-slate-900 dark:text-slate-100">Verification Results</h4>
                    {detail.verificationResults.map((vr) => (
                      <div key={String(vr.id)} className="p-3 border border-slate-200 dark:border-slate-800 rounded-md flex items-center justify-between gap-4">
                        <div>
                          <div className="font-mono font-medium text-slate-900 dark:text-slate-100">
                            {String(vr.category)} · {String(vr.command)}
                          </div>
                          <div className="text-slate-600 dark:text-slate-400 mt-0.5">{String(vr.details)}</div>
                        </div>
                        <span className={Number(vr.passed) ? 'text-emerald-700 dark:text-emerald-400 font-semibold' : 'text-red-700 dark:text-red-400 font-semibold'}>
                          {Number(vr.passed) ? 'PASS' : 'FAIL'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 6: HISTORY (IMMUTABLE AUDIT TRAIL) */}
            {activeTab === 'history' && (
              <div className="space-y-4 text-xs">
                {/* Immutable Closures */}
                {detail.closures.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100">Immutable Closure Records</h3>
                    {detail.closures.map((cl) => (
                      <div key={String(cl.id)} className="p-3 border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50 dark:bg-emerald-950/50 rounded-md space-y-1">
                        <div className="flex items-center gap-1.5 font-semibold text-emerald-800 dark:text-emerald-300">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Closure Record {String(cl.id)}</span>
                        </div>
                        <div className="text-emerald-900 dark:text-emerald-200">
                          {String(cl.final_classification)} / {String(cl.final_disposition)} — {String(cl.rationale)}
                        </div>
                        <div className="font-mono text-emerald-700 dark:text-emerald-400 truncate">
                          SHA-256: {String(cl.immutable_hash)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Backup & Rollback Snapshots */}
                {(detail.fixes?.executions ?? []).length > 0 && (
                  <div className="space-y-2">
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                      Executions, Backups &amp; Rollbacks ({detail.fixes!.executions.length})
                    </h3>
                    <div className="border border-slate-200 dark:border-slate-800 rounded-md divide-y divide-slate-100 dark:divide-slate-800/80">
                      {detail.fixes!.executions.map((exec) => (
                        <div key={exec.id} className="p-3 space-y-1">
                          <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
                            <span className="font-semibold text-slate-900 dark:text-slate-100">
                              {exec.id} · {exec.status}
                            </span>
                            <span className="text-slate-400 tabular-nums">{exec.appliedAt}</span>
                          </div>
                          <div className="text-slate-600 dark:text-slate-400 font-mono text-[11px]">
                            Actor: {exec.actor} · Files: {exec.affectedFiles.join(', ')}
                          </div>
                          {exec.backups && exec.backups.length > 0 && (
                            <div className="text-[10px] font-mono text-slate-500 space-y-0.5 pt-1">
                              {exec.backups.map((b) => (
                                <div key={b.filePath}>
                                  {b.filePath}: orig={b.originalSha256.slice(0, 10)}… applied={b.appliedSha256.slice(0, 10)}…
                                  {b.restoreVerified ? ' · RESTORE VERIFIED' : ''}
                                </div>
                              ))}
                            </div>
                          )}
                          {exec.rolledBackAt && (
                            <div className="text-amber-700 dark:text-amber-400 font-mono text-[11px]">
                              Rolled back {exec.rolledBackAt} by {exec.rolledBackBy} — {exec.rollbackReason}
                              {exec.restoreVerified ? ' (SHA-256 verified)' : ''}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Proposal Revisions */}
                {(detail.fixes?.revisions ?? []).length > 0 && (
                  <div className="space-y-2">
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100 inline-flex items-center gap-1.5">
                      <History className="w-3.5 h-3.5 text-slate-500" />
                      <span>Proposal Revision Snapshots ({detail.fixes!.revisions!.length})</span>
                    </h3>
                    <div className="max-h-48 overflow-y-auto border border-slate-200 dark:border-slate-800 rounded-md divide-y divide-slate-100 dark:divide-slate-800/80">
                      {detail.fixes!.revisions!.map((rev) => (
                        <div key={rev.id} className="px-3 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                          <div>
                            <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                              Rev {rev.revision} · {rev.status}
                            </span>
                            <span className="text-slate-500 ml-2">{rev.reason}</span>
                          </div>
                          <span className="font-mono text-slate-400 tabular-nums whitespace-nowrap">{rev.createdAt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Append-Only Lifecycle History */}
                <div className="space-y-2">
                  <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                    Append-Only Lifecycle Audit History ({detail.history.length})
                  </h3>
                  <div className="max-h-60 overflow-y-auto border border-slate-200 dark:border-slate-800 rounded-md divide-y divide-slate-100 dark:divide-slate-800/80">
                    {detail.history.length === 0 ? (
                      <div className="p-4 text-slate-500 text-center">No lifecycle history recorded yet.</div>
                    ) : (
                      detail.history.map((h) => (
                        <div key={String(h.id)} className="px-3 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                          <div>
                            <span className="font-mono text-slate-900 dark:text-slate-100 font-medium">
                              {String(h.previous_state || 'INIT')} -&gt; {String(h.new_state)}
                            </span>
                            <span className="text-slate-500 dark:text-slate-400 ml-2">{String(h.action)}</span>
                            <span className="text-slate-600 dark:text-slate-400 ml-2">({String(h.reason)})</span>
                          </div>
                          <div className="font-mono text-slate-400 dark:text-slate-500 tabular-nums whitespace-nowrap">
                            {String(h.created_at)}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}
          </>
        ) : null}
      </section>
    </div>
  );
}
