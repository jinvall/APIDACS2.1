import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Compass,
  FolderPlus,
  Play,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { useState } from 'react';
import {
  AutoRemediateBatchResult,
  InteractionMode,
  OverviewPayload,
  ProductTier,
  RecommendationPriority,
  SecurityStatusPayload,
  SuggestedNextMove,
} from '../types/apidacs';

interface OverviewViewProps {
  overview: OverviewPayload;
  interactionMode: InteractionMode;
  securityStatus?: SecurityStatusPayload | null;
  level3Token?: string | null;
  level3Unlocked: boolean;
  onRequestLevel3Unlock?: (notice?: string) => void;
  onOpenBilling?: (tier?: ProductTier) => void;
  onModeChange: (mode: 'AUDIT' | 'MONITOR' | 'ENFORCEMENT') => void;
  onSwitchWorkspace: (workspaceId: string) => void;
  onNavigate: (
    tab:
      | 'workspaces'
      | 'config'
      | 'logs'
      | 'findings'
      | 'architecture'
      | 'docs'
      | 'acceptance'
      | 'executables'
      | 'chat',
  ) => void;
  onOpenFinding?: (findingId: string) => void;
  onRunLiveScan: () => Promise<void>;
  onRefresh?: () => Promise<void>;
}

function priorityStyle(priority: RecommendationPriority): string {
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

function decisionTone(decision: string): { colorClass: string; label: string } {
  switch (decision) {
    case 'PASS':
      return { colorClass: 'text-emerald-700 dark:text-emerald-400', label: 'Pass' };
    case 'PASS_WITH_WARNINGS':
      return { colorClass: 'text-amber-700 dark:text-amber-400', label: 'Pass with Warnings' };
    case 'REVIEW_REQUIRED':
    case 'ANALYSIS_INCOMPLETE':
      return {
        colorClass: 'text-amber-700 dark:text-amber-400',
        label: decision === 'REVIEW_REQUIRED' ? 'Review Required' : 'Analysis Incomplete',
      };
    case 'BLOCKED':
      return { colorClass: 'text-red-700 dark:text-red-400', label: 'Blocked' };
    default:
      return { colorClass: 'text-slate-700 dark:text-slate-300', label: decision };
  }
}

export function OverviewView({
  overview,
  interactionMode,
  securityStatus,
  level3Token,
  level3Unlocked,
  onRequestLevel3Unlock,
  onOpenBilling,
  onModeChange,
  onSwitchWorkspace,
  onNavigate,
  onOpenFinding,
  onRunLiveScan,
  onRefresh,
}: OverviewViewProps) {
  const [batchConfirmMove, setBatchConfirmMove] = useState<SuggestedNextMove | null>(null);
  const [batchConfirmChecked, setBatchConfirmChecked] = useState(false);
  const [batchBusy, setBatchBusy] = useState(false);
  const [batchError, setBatchError] = useState<string | null>(null);
  const [batchResult, setBatchResult] = useState<AutoRemediateBatchResult | null>(null);

  const {
    compliance,
    project,
    git,
    stateCounts,
    classificationCounts,
    recentScans,
    activeWorkspace,
    workspaces,
    scanConfig,
    recommendations,
  } = overview;
  const tone = decisionTone(compliance.decision);

  async function runAutoBatch(closeResolvedOnly: boolean) {
    setBatchError(null);
    setBatchResult(null);
    if (!level3Unlocked || !level3Token) {
      onRequestLevel3Unlock?.('Unlock Level 3 authorization to run automated batch remediation & closure.');
      return;
    }
    setBatchBusy(true);
    try {
      const res = await fetch('/api/remediation/auto-batch', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${level3Token}`,
        },
        body: JSON.stringify({
          confirmed: true,
          closeResolvedOnly,
          includePatches: !closeResolvedOnly,
          limit: 20,
        }),
      });
      const data = await res.json();
      if (res.status === 403 && data?.code === 'LEVEL_3_LOCKED') {
        onRequestLevel3Unlock?.(data.error || 'Level 3 authorization required.');
        return;
      }
      if (!res.ok) {
        setBatchError(data?.error || 'Automated batch remediation failed.');
        return;
      }
      setBatchResult(data as AutoRemediateBatchResult);
      setBatchConfirmMove(null);
      setBatchConfirmChecked(false);
      if (onRefresh) await onRefresh();
    } catch (err) {
      setBatchError((err as Error).message);
    } finally {
      setBatchBusy(false);
    }
  }

  function executeMove(move: SuggestedNextMove) {
    setBatchError(null);
    switch (move.actionType) {
      case 'UNLOCK_LEVEL3':
        onRequestLevel3Unlock?.(move.description);
        break;
      case 'OPEN_FINDING':
        if (move.targetFindingId && onOpenFinding) {
          onOpenFinding(move.targetFindingId);
        } else {
          onNavigate('findings');
        }
        break;
      case 'OPEN_FINDINGS':
        onNavigate('findings');
        break;
      case 'AUTO_REMEDIATE_BATCH':
        if (!level3Unlocked || !level3Token) {
          onRequestLevel3Unlock?.('Unlock Level 3 authorization to run automated remediation & closure.');
          return;
        }
        setBatchConfirmChecked(false);
        setBatchConfirmMove(move);
        break;
      case 'RUN_SCAN':
        void onRunLiveScan();
        break;
      case 'OPEN_ARCHITECTURE':
        onNavigate('architecture');
        break;
      case 'OPEN_DOCS':
        onNavigate('docs');
        break;
      case 'OPEN_ACCEPTANCE':
        onNavigate('acceptance');
        break;
      case 'OPEN_CONFIG':
        onNavigate('config');
        break;
      case 'OPEN_EXECUTABLES':
        onNavigate('executables');
        break;
      case 'SET_MODE':
        if (move.targetMode) onModeChange(move.targetMode);
        break;
      case 'ASK_ASSISTANT':
        onNavigate('chat');
        break;
      case 'OPEN_BILLING':
        onOpenBilling?.(move.targetTier);
        break;
    }
  }

  const metrics = [
    { label: 'Source Files', value: compliance.metrics.totalFiles },
    { label: 'Tracked Variables', value: compliance.metrics.totalVariables },
    { label: 'Functions', value: compliance.metrics.totalFunctions },
    { label: 'UI / Feature Paths', value: compliance.metrics.totalFeatures },
    { label: 'Graph Edges', value: compliance.metrics.totalEdges },
    { label: 'Open Findings', value: compliance.metrics.openFindings },
    { label: 'New Regressions', value: compliance.metrics.newRegressions },
    { label: 'Circular Cycles', value: compliance.metrics.cyclesDetected },
  ];

  const enabledAnalyzersCount = Object.values(scanConfig.analyzers).filter(Boolean).length;

  return (
    <div className="space-y-8">
      {overview.workspaceHints?.vendoredApidacsOnly && (
        <section className="bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800/80 rounded-lg p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="text-sm font-semibold text-amber-900 dark:text-amber-200">
                Only vendored APIDACS/ files detected in &ldquo;{activeWorkspace.name}&rdquo;
              </h2>
              <p className="text-xs text-amber-800 dark:text-amber-300/90 leading-relaxed max-w-2xl">
                This workspace contains no app source files outside <span className="font-mono">APIDACS/</span>. Re-import the full repository to scan your application code, and add <span className="font-mono">APIDACS</span> to Excluded Patterns in Scan Config so APIDACS skips its own vendored toolkit.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('config')}
              className="px-3 py-1.5 text-xs font-medium rounded-md border border-amber-400 dark:border-amber-700 text-amber-900 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/40 whitespace-nowrap"
            >
              Exclude APIDACS/
            </button>
            <button
              type="button"
              onClick={() => onNavigate('workspaces')}
              className="px-3 py-1.5 text-xs font-medium rounded-md bg-amber-700 dark:bg-amber-500 text-white dark:text-slate-950 hover:bg-amber-800 dark:hover:bg-amber-400 whitespace-nowrap"
            >
              Re-import Repo
            </button>
          </div>
        </section>
      )}
      {/* Suggested Next Move & Ranked Action Plan */}
      {recommendations && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            <div className="space-y-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <Compass className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="font-semibold text-slate-900 dark:text-slate-100">Suggested Next Move</span>
                <span className={`px-2 py-0.5 rounded border text-[11px] font-semibold ${priorityStyle(recommendations.primaryNextMove.priority)}`}>
                  {recommendations.primaryNextMove.priority}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {recommendations.primaryNextMove.category}
                </span>
                {recommendations.primaryNextMove.automated && (
                  <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                    <Sparkles className="w-3 h-3" />
                    <span>Automated</span>
                  </span>
                )}
              </div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {recommendations.primaryNextMove.title}
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
                {recommendations.primaryNextMove.description}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Why: {recommendations.primaryNextMove.rationale}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={batchBusy}
                onClick={() => executeMove(recommendations.primaryNextMove)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-emerald-700 text-white rounded-md hover:bg-emerald-800 disabled:opacity-50 whitespace-nowrap"
              >
                <span>{recommendations.primaryNextMove.actionLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              {(() => {
                const canPatch = overview.entitlements?.capabilities.REMEDIATION_EXECUTION ?? false;
                const resolvedCount = recommendations.summary.resolvedReadyToCloseCount;
                const patchCount = recommendations.summary.autoRemediableRulesCount;
                const showBatchBtn =
                  recommendations.primaryNextMove.actionType !== 'AUTO_REMEDIATE_BATCH' &&
                  ((canPatch && patchCount > 0) || resolvedCount > 0);
                if (!showBatchBtn) return null;
                return (
                  <button
                    type="button"
                    disabled={batchBusy}
                    onClick={() =>
                      executeMove({
                        id: 'quick-auto-batch',
                        priority: 'HIGH',
                        category: 'REMEDIATION',
                        title: canPatch && patchCount > 0
                          ? 'Auto-remediate & close eligible findings'
                          : `Auto-close ${resolvedCount} resolved finding(s)`,
                        description:
                          canPatch && patchCount > 0
                            ? 'Runs investigation, safe patch validation/application with backup snapshots, full re-scan verification, auto-rollback on regression, and formal closure across eligible open findings.'
                            : 'Verifies each finding absent in a live re-scan and closes it with an immutable SHA-256 closure record.',
                        rationale: `${recommendations.summary.totalOpen} open finding(s) remain in the registry.`,
                        actionLabel:
                          canPatch && patchCount > 0
                            ? 'Auto-Remediate Eligible'
                            : `Auto-Close Resolved (${resolvedCount})`,
                        actionType: 'AUTO_REMEDIATE_BATCH',
                        automated: true,
                        requiresLevel3: true,
                        requiresTier2: canPatch && patchCount > 0 && resolvedCount === 0,
                        affectedCount: canPatch && patchCount > 0 ? patchCount : resolvedCount,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>
                      {canPatch && patchCount > 0
                        ? 'Auto-Remediate Eligible'
                        : `Auto-Close Resolved (${resolvedCount})`}
                    </span>
                  </button>
                );
              })()}
            </div>
          </div>

          {batchConfirmMove && (() => {
            const canPatch = overview.entitlements?.capabilities.REMEDIATION_EXECUTION ?? false;
            const resolvedCount = recommendations.summary.resolvedReadyToCloseCount;
            return (
              <div className="p-4 border border-amber-300 dark:border-amber-800/80 bg-amber-50 dark:bg-amber-950/40 rounded-md space-y-3 text-xs">
                <div className="flex items-center gap-2 font-semibold text-amber-900 dark:text-amber-200">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>Level 3 Safety Check — Automated Remediation &amp; Closure Batch</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300">
                  {canPatch
                    ? 'For each eligible open finding, APIDACS will investigate, validate and apply safe patches with atomic backup snapshots, run a full re-scan to verify zero regressions, automatically roll back any patch that fails verification, and formally close verified findings with immutable SHA-256 closure records.'
                    : `Code patching requires PAID_TIER_2 (current server tier: ${overview.entitlements?.currentTier || 'FREE'}). You can still automatically verify and formally close findings already resolved in the latest scan.`}
                </p>
                <label className="flex items-center gap-2 text-slate-800 dark:text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={batchConfirmChecked}
                    onChange={(e) => setBatchConfirmChecked(e.target.checked)}
                  />
                  <span>I authorize this automated batch remediation and formal closure pass on the active workspace.</span>
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  {canPatch && (
                    <button
                      type="button"
                      disabled={!batchConfirmChecked || batchBusy}
                      onClick={() => void runAutoBatch(false)}
                      className="px-3 py-1.5 text-xs font-medium bg-emerald-700 text-white rounded hover:bg-emerald-800 disabled:opacity-40 whitespace-nowrap"
                    >
                      {batchBusy ? 'Running Automated Pipeline...' : 'Auto-Remediate & Close (Full)'}
                    </button>
                  )}
                  {resolvedCount > 0 && (
                    <button
                      type="button"
                      disabled={!batchConfirmChecked || batchBusy}
                      onClick={() => void runAutoBatch(true)}
                      className="px-3 py-1.5 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded hover:bg-slate-800 dark:hover:bg-white disabled:opacity-40 whitespace-nowrap"
                    >
                      Auto-Close Resolved Only ({resolvedCount})
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={batchBusy}
                    onClick={() => {
                      setBatchConfirmMove(null);
                      setBatchConfirmChecked(false);
                    }}
                    className="px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            );
          })()}

          {batchError && (
            <div className="p-3 border border-red-200 dark:border-red-900/70 bg-red-50 dark:bg-red-950/50 rounded-md text-xs text-red-800 dark:text-red-300">
              {batchError}
            </div>
          )}

          {batchResult && (
            <div className="p-4 border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/70 dark:bg-emerald-950/40 rounded-md text-xs space-y-2">
              <div className="font-semibold text-emerald-900 dark:text-emerald-200">
                Automated Batch Complete — {batchResult.closedCount} closed · {batchResult.rolledBackCount} auto-rolled back · {batchResult.manualRequiredCount} manual required · {batchResult.failedCount} failed (of {batchResult.attempted} attempted)
              </div>
              {batchResult.results.length > 0 && (
                <div className="max-h-40 overflow-y-auto divide-y divide-emerald-200/70 dark:divide-emerald-900/60 font-mono text-[11px]">
                  {batchResult.results.map((r) => (
                    <div key={r.findingId} className="py-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <span className="text-slate-800 dark:text-slate-200 truncate">{r.findingId} · {r.status}</span>
                      <span className="text-slate-600 dark:text-slate-400 truncate max-w-md">{r.summary}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {recommendations.suggestions.length > 0 && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  More Suggested Moves ({recommendations.suggestions.length})
                </h3>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  {recommendations.summary.totalOpen} open · {recommendations.summary.resolvedReadyToCloseCount} ready to auto-close · {recommendations.summary.autoRemediableRulesCount} patch candidates
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                {recommendations.suggestions.map((move) => (
                  <div
                    key={move.id}
                    className="p-3.5 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                        <span className={`px-1.5 py-0.5 rounded border font-semibold ${priorityStyle(move.priority)}`}>
                          {move.priority}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400 truncate">
                          {move.automated ? 'Automated' : move.category}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                        {move.title}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {move.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={batchBusy}
                      onClick={() => executeMove(move)}
                      className="self-start inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                    >
                      <span>{move.actionLabel}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Clearly Defined & Reachable Security Levels (L1 / L2 / L3) */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Security Levels (L1 · L2 · L3)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Clear separation between read-only analysis and protected remediation actions. Server tier:{' '}
              <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                {overview.entitlements?.currentTier || 'FREE'}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {onOpenBilling && (overview.entitlements?.currentTier || 'FREE') !== 'PAID_TIER_2' && (
              <button
                type="button"
                onClick={() => onOpenBilling('PAID_TIER_2')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-emerald-700 text-white rounded-md hover:bg-emerald-800 whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Upgrade Plans</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onRequestLevel3Unlock?.()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <span>Open Security Gate</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {(securityStatus?.tiers || []).map((tier) => {
            const isTier3 = tier.level === 3;
            const statusText = isTier3
              ? level3Unlocked
                ? 'UNLOCKED'
                : securityStatus?.level3Protection.needsInitialClaim
                  ? 'SETUP REQUIRED'
                  : 'LOCKED'
              : 'NON-INVASIVE';
            return (
              <div
                key={tier.level}
                className={`p-4 rounded-md border text-xs flex flex-col justify-between gap-3 ${
                  isTier3
                    ? level3Unlocked
                      ? 'border-emerald-300 dark:border-emerald-800/80 bg-emerald-50/40 dark:bg-emerald-950/20'
                      : 'border-amber-300 dark:border-amber-800/80 bg-amber-50/40 dark:bg-amber-950/20'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      L{tier.level} · {tier.name.replace(/^Level \d+ — /, '')}
                    </span>
                    <span
                      className={`font-semibold shrink-0 ${
                        isTier3 && !level3Unlocked
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-emerald-700 dark:text-emerald-400'
                      }`}
                    >
                      {statusText}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tier.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {tier.level === 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => onNavigate('config')}
                        className="px-2.5 py-1 text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 rounded text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        Scan Config
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('logs')}
                        className="px-2.5 py-1 text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 rounded text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        Logs
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('docs')}
                        className="px-2.5 py-1 text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 rounded text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        Docs
                      </button>
                    </>
                  )}
                  {tier.level === 2 && (
                    <>
                      <button
                        type="button"
                        onClick={() => onNavigate('findings')}
                        className="px-2.5 py-1 text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 rounded text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        Findings
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('architecture')}
                        className="px-2.5 py-1 text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 rounded text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        Graph
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('chat')}
                        className="px-2.5 py-1 text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 rounded text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        AI Co-Pilot
                      </button>
                    </>
                  )}
                  {tier.level === 3 && (
                    <>
                      <button
                        type="button"
                        onClick={() => onRequestLevel3Unlock?.()}
                        className="px-2.5 py-1 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded hover:bg-slate-800 dark:hover:bg-white"
                      >
                        {level3Unlocked ? 'Manage L3' : 'Unlock L3'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('findings')}
                        className="px-2.5 py-1 text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 rounded text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        Remediation
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Guided Mode Workflow Bar */}
      {interactionMode === 'guided' && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Guided Analysis Workflow
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Switch interaction styles anytime from the left sidebar
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            <button
              type="button"
              onClick={() => onNavigate('workspaces')}
              className="text-left p-3.5 rounded-md border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                <span>01 · TARGET</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                Import or Pick Folder / Drive
              </div>
              <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                Upload local code, browse drives, or clone a Git repository.
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('config')}
              className="text-left p-3.5 rounded-md border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                <span>02 · CONFIGURE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                Set Scan Scope &amp; Rules
              </div>
              <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                {scanConfig.scopeMode === 'selected-paths'
                  ? `${scanConfig.includedPaths.length} specific path(s) targeted`
                  : 'Full workspace scope'} · {enabledAnalyzersCount} analyzers active
              </div>
            </button>

            <button
              type="button"
              onClick={() => void onRunLiveScan()}
              className="text-left p-3.5 rounded-md border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                <span>03 · STREAM</span>
                <Play className="w-3.5 h-3.5" />
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                Run &amp; Watch Processing Logs
              </div>
              <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                Stream live file discovery, AST timing, and graph passes.
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('findings')}
              className="text-left p-3.5 rounded-md border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                <span>04 · REMEDIATE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                Inspect {compliance.metrics.openFindings} Open Finding(s)
              </div>
              <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                Trace evidence, approve remediation, and verify closure.
              </div>
            </button>
          </div>
        </section>
      )}

      {/* Workspace & Mode Controls */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 text-sm font-medium">
              {compliance.decision === 'PASS' ? (
                <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
              ) : compliance.decision === 'BLOCKED' ? (
                <ShieldAlert className="w-4 h-4 text-red-700 dark:text-red-400 shrink-0" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
              )}
              <span className={tone.colorClass}>{tone.label}</span>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">/</span>
              <span className="font-mono text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                Exit Code {compliance.exitCode}
              </span>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {git.branch} @ {git.revision}
              </span>
            </div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight text-balance">
              {compliance.summary}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 font-mono truncate max-w-2xl">
              {activeWorkspace.sourceLabel} · {project.rootPath}
            </p>
          </div>

          <div className="flex flex-wrap items-end gap-4 shrink-0">
            <div className="space-y-1">
              <label htmlFor="overview-workspace-select" className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                Active Workspace
              </label>
              <div className="flex items-center gap-2">
                <select
                  id="overview-workspace-select"
                  value={activeWorkspace.id}
                  onChange={(e) => onSwitchWorkspace(e.target.value)}
                  className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-md max-w-[230px]"
                >
                  {workspaces.map((ws) => (
                    <option key={ws.id} value={ws.id}>
                      {ws.name} ({ws.sourceType})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => onNavigate('workspaces')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  <FolderPlus className="w-3.5 h-3.5" />
                  <span>Import / Browse</span>
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Enforcement Mode ({level3Unlocked ? 'L3 Unlocked' : 'L3 Protected'})
              </div>
              <div className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-md">
                {(['AUDIT', 'MONITOR', 'ENFORCEMENT'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => onModeChange(m)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                      project.enforcementMode === m
                        ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    {m.charAt(0) + m.slice(1).toLowerCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {(compliance.blockingReasons.length > 0 || compliance.reviewRequiredReasons.length > 0) && (
          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6">
            {compliance.blockingReasons.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-red-700 dark:text-red-400 mb-2">Blocking Conditions</h3>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                  {compliance.blockingReasons.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            )}
            {compliance.reviewRequiredReasons.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-amber-700 dark:text-amber-400 mb-2">Review Required</h3>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                  {compliance.reviewRequiredReasons.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Active Scan Configuration Summary */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Sliders className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <span>Active Workspace Scan Configuration</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 font-mono">
            Profile: {scanConfig.presetId} · Scope: {scanConfig.scopeMode}
            {scanConfig.scopeMode === 'selected-paths' ? ` (${scanConfig.includedPaths.join(', ') || 'none'})` : ''} ·
            Extensions: {scanConfig.extensions.length} · Analyzers: {enabledAnalyzersCount}/6 · Max File: {scanConfig.maxFileSizeKb} KB
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('config')}
            className="px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            Edit Scan Config
          </button>
          <button
            type="button"
            onClick={() => onNavigate('logs')}
            className="px-3 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            Processing Logs
          </button>
        </div>
      </section>

      {/* Console Mode Quick CLI Reference */}
      {interactionMode === 'console' && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Terminal className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <span>Console Quick Commands</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 font-mono text-xs">
            <pre className="p-2.5 rounded bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 overflow-x-auto">
              {`apidacs scan --project "${activeWorkspace.rootPath}"`}
            </pre>
            <pre className="p-2.5 rounded bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 overflow-x-auto">
              {`apidacs gate --project "${activeWorkspace.rootPath}"`}
            </pre>
            <pre className="p-2.5 rounded bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 overflow-x-auto">
              {`apidacs status --project "${activeWorkspace.rootPath}"`}
            </pre>
          </div>
        </section>
      )}

      {/* Metrics Strip */}
      <section className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-px bg-slate-200 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
        {metrics.map((m) => (
          <div key={m.label} className="bg-white dark:bg-slate-900 p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{m.label}</div>
            <div className="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100 font-mono tabular-nums">
              {m.value}
            </div>
          </div>
        ))}
      </section>

      {/* Lifecycle & Classification Distributions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">Lifecycle State Register</h3>
            <button
              type="button"
              onClick={() => onNavigate('findings')}
              className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
            >
              Inspect Findings
            </button>
          </div>
          {Object.keys(stateCounts).length === 0 ? (
            <div className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400 py-4">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Zero findings recorded in the current registry.</span>
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-xs font-medium text-slate-500 dark:text-slate-400">
                  <th className="py-2">State</th>
                  <th className="py-2 text-right">Count</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {Object.entries(stateCounts).map(([state, count]) => (
                  <tr key={state} className="h-9">
                    <td className="font-mono text-xs text-slate-800 dark:text-slate-200">{state}</td>
                    <td className="text-right font-mono tabular-nums text-slate-900 dark:text-slate-100 font-medium">{count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">Investigation Classifications</h3>
            <button
              type="button"
              onClick={() => onNavigate('architecture')}
              className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
            >
              Trace Dependencies
            </button>
          </div>
          {Object.keys(classificationCounts).length === 0 ? (
            <div className="text-sm text-slate-500 dark:text-slate-400 py-4">No classifications recorded yet.</div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-xs font-medium text-slate-500 dark:text-slate-400">
                  <th className="py-2">Primary Classification</th>
                  <th className="py-2 text-right">Count</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {Object.entries(classificationCounts).map(([cls, count]) => (
                  <tr key={cls} className="h-9">
                    <td className="font-mono text-xs text-slate-800 dark:text-slate-200">{cls}</td>
                    <td className="text-right font-mono tabular-nums text-slate-900 dark:text-slate-100 font-medium">{count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>

      {/* Recent Scan Log */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">Scan Audit Log</h3>
          <button
            type="button"
            onClick={() => onNavigate('logs')}
            className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
          >
            Inspect Detailed Logs
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-xs font-medium text-slate-500 dark:text-slate-400">
                <th className="py-2 pr-4">Scan ID</th>
                <th className="py-2 pr-4">Mode</th>
                <th className="py-2 pr-4">Revision</th>
                <th className="py-2 pr-4 text-right">Files</th>
                <th className="py-2 pr-4 text-right">Diagnostics</th>
                <th className="py-2">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {recentScans.map((s) => (
                <tr key={s.id} className="h-10 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="pr-4 font-mono text-xs text-slate-800 dark:text-slate-200">{s.id}</td>
                  <td className="pr-4 text-xs text-slate-700 dark:text-slate-300">{s.scan_mode}</td>
                  <td className="pr-4 font-mono text-xs text-slate-600 dark:text-slate-400">{s.git_branch} / {s.git_revision}</td>
                  <td className="pr-4 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">{s.files_scanned}</td>
                  <td className="pr-4 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">{s.findings_count}</td>
                  <td className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">{s.started_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
