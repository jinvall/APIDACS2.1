import { ChevronDown, ChevronRight, Download, Play, RefreshCw, Search } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import {
  InteractionMode,
  ProcessingLogEntryItem,
  ScanRunItem,
  WorkspaceEntry,
} from '../types/apidacs';

interface ProcessingLogsViewProps {
  activeWorkspace: WorkspaceEntry;
  interactionMode: InteractionMode;
  liveLogs: ProcessingLogEntryItem[];
  isStreaming: boolean;
  onRunLiveScan: () => Promise<void>;
}

const PHASES = [
  'ALL',
  'DISCOVERY',
  'FILTERING',
  'PARSING',
  'DATA_FLOW',
  'DEPENDENCY_GRAPH',
  'LIFECYCLE',
  'INVESTIGATION',
  'DOCS',
  'SYSTEM',
] as const;

const LEVELS = ['ALL', 'INFO', 'DEBUG', 'WARN', 'ERROR', 'SUCCESS'] as const;

function levelClass(level: ProcessingLogEntryItem['level']): string {
  switch (level) {
    case 'ERROR':
      return 'text-red-700 dark:text-red-400 font-semibold';
    case 'WARN':
      return 'text-amber-700 dark:text-amber-400 font-semibold';
    case 'SUCCESS':
      return 'text-emerald-700 dark:text-emerald-400 font-semibold';
    case 'DEBUG':
      return 'text-slate-500 dark:text-slate-400';
    default:
      return 'text-slate-800 dark:text-slate-200';
  }
}

export function ProcessingLogsView({
  activeWorkspace,
  interactionMode,
  liveLogs,
  isStreaming,
  onRunLiveScan,
}: ProcessingLogsViewProps) {
  const [scans, setScans] = useState<ScanRunItem[]>([]);
  const [logs, setLogs] = useState<ProcessingLogEntryItem[]>([]);
  const [selectedScanId, setSelectedScanId] = useState<string>('ALL');
  const [phaseFilter, setPhaseFilter] = useState<string>('ALL');
  const [levelFilter, setLevelFilter] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const [expandedSeqs, setExpandedSeqs] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);

  const loadLogs = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedScanId !== 'ALL') params.set('scanId', selectedScanId);
      if (phaseFilter !== 'ALL') params.set('phase', phaseFilter);
      if (levelFilter !== 'ALL') params.set('level', levelFilter);
      if (search.trim()) params.set('search', search.trim());
      params.set('limit', '600');

      const res = await fetch(`/api/logs?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setScans(data.scans || []);
        setLogs(data.logs || []);
      }
    } finally {
      setLoading(false);
    }
  }, [selectedScanId, phaseFilter, levelFilter, search]);

  useEffect(() => {
    if (!isStreaming) {
      void loadLogs();
    }
  }, [activeWorkspace.id, isStreaming, loadLogs]);

  const activeSourceLogs = isStreaming || (liveLogs.length > 0 && selectedScanId === 'LIVE') ? liveLogs : logs;

  const displayedLogs = activeSourceLogs.filter((entry) => {
    if (phaseFilter !== 'ALL' && entry.phase !== phaseFilter) return false;
    if (levelFilter !== 'ALL' && entry.level !== levelFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        entry.message.toLowerCase().includes(q) ||
        (entry.filePath || '').toLowerCase().includes(q) ||
        entry.phase.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const warnErrorCount = displayedLogs.filter((l) => l.level === 'WARN' || l.level === 'ERROR').length;
  const maxDuration = displayedLogs.reduce((acc, l) => (l.durationMs && l.durationMs > acc ? l.durationMs : acc), 0);

  function exportLogs(format: 'json' | 'txt') {
    const content =
      format === 'json'
        ? JSON.stringify(displayedLogs, null, 2)
        : displayedLogs
            .map(
              (l) =>
                `[${l.timestamp}] #${l.seq} [${l.level}] [${l.phase}]${l.durationMs !== null && l.durationMs !== undefined ? ` (${l.durationMs}ms)` : ''}${l.filePath ? ` ${l.filePath}` : ''} — ${l.message}`,
            )
            .join('\n');
    const blob = new Blob([content], { type: format === 'json' ? 'application/json' : 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `apidacs-logs-${activeWorkspace.id}.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Detailed Processing Logs · {activeWorkspace.name}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {interactionMode === 'guided'
                ? 'Watch every file discovery, AST parse timing, data-flow trace, and lifecycle decision recorded step-by-step.'
                : 'Authoritative SQLite scan_logs trace and real-time SSE processing telemetry.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => void loadLogs()}
              disabled={loading || isStreaming}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => exportLogs('txt')}
              disabled={displayedLogs.length === 0}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export .log</span>
            </button>
            <button
              type="button"
              onClick={() => exportLogs('json')}
              disabled={displayedLogs.length === 0}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={() => void onRunLiveScan()}
              disabled={isStreaming}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-md hover:bg-slate-800 dark:hover:bg-white disabled:opacity-50 whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{isStreaming ? 'Streaming Live...' : 'Run & Stream Live Scan'}</span>
            </button>
          </div>
        </div>

        {/* Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-slate-200 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-md overflow-hidden">
          <div className="bg-slate-50 dark:bg-slate-950/60 p-3">
            <div className="text-xs text-slate-500 dark:text-slate-400">Events Shown</div>
            <div className="mt-0.5 text-lg font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
              {displayedLogs.length}
            </div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-950/60 p-3">
            <div className="text-xs text-slate-500 dark:text-slate-400">Warnings / Errors</div>
            <div className="mt-0.5 text-lg font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
              {warnErrorCount}
            </div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-950/60 p-3">
            <div className="text-xs text-slate-500 dark:text-slate-400">Recorded Scan Runs</div>
            <div className="mt-0.5 text-lg font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
              {scans.length}
            </div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-950/60 p-3">
            <div className="text-xs text-slate-500 dark:text-slate-400">Peak Step Duration</div>
            <div className="mt-0.5 text-lg font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
              {maxDuration} ms
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-4">
            <select
              value={isStreaming ? 'LIVE' : selectedScanId}
              onChange={(e) => setSelectedScanId(e.target.value)}
              disabled={isStreaming}
              className="w-full px-3 py-1.5 text-xs font-mono bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-md"
            >
              <option value="ALL">All Recent Scan Runs</option>
              {liveLogs.length > 0 && <option value="LIVE">Latest Live Stream ({liveLogs.length} events)</option>}
              {scans.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.id} · {s.scan_mode} ({s.files_scanned} files)
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <select
              value={phaseFilter}
              onChange={(e) => setPhaseFilter(e.target.value)}
              className="w-full px-3 py-1.5 text-xs font-mono bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-md"
            >
              {PHASES.map((p) => (
                <option key={p} value={p}>
                  Phase: {p}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="w-full px-3 py-1.5 text-xs font-mono bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-md"
            >
              {LEVELS.map((lv) => (
                <option key={lv} value={lv}>
                  Level: {lv}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3 relative">
            <Search className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search message or file..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-md"
            />
          </div>
        </div>
      </section>

      {/* Log Stream Table */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
        {displayedLogs.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            No processing logs match the current filter. Click &ldquo;Run &amp; Stream Live Scan&rdquo; to capture detailed step-by-step logs.
          </div>
        ) : (
          <div className="overflow-x-auto max-h-[640px] overflow-y-auto">
            <table className="w-full text-xs">
              <thead className="sticky top-0 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-left text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="py-2.5 pl-4 pr-3">#</th>
                  <th className="py-2.5 pr-3">Timestamp</th>
                  <th className="py-2.5 pr-3">Phase</th>
                  <th className="py-2.5 pr-3">Level</th>
                  <th className="py-2.5 pr-3 text-right">Time</th>
                  <th className="py-2.5 pr-3">File / Target</th>
                  <th className="py-2.5 pr-4">Processing Event</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {displayedLogs.map((entry, idx) => {
                  const rowKey = entry.id || `${entry.scanId}-${entry.seq}-${idx}`;
                  const hasDetails = Boolean(entry.details && Object.keys(entry.details).length > 0);
                  const isExpanded = expandedSeqs.has(rowKey);
                  return (
                    <tr
                      key={rowKey}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/50 align-top"
                    >
                      <td className="py-2.5 pl-4 pr-3 font-mono tabular-nums text-slate-400 dark:text-slate-500 whitespace-nowrap">
                        {entry.seq}
                      </td>
                      <td className="py-2.5 pr-3 font-mono tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        {entry.timestamp.replace('T', ' ').slice(0, 23)}
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        {entry.phase}
                      </td>
                      <td className={`py-2.5 pr-3 font-mono whitespace-nowrap ${levelClass(entry.level)}`}>
                        {entry.level}
                      </td>
                      <td className="py-2.5 pr-3 text-right font-mono tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        {entry.durationMs !== null && entry.durationMs !== undefined ? `${entry.durationMs}ms` : '—'}
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-slate-600 dark:text-slate-400 max-w-[200px] truncate">
                        {entry.filePath || '—'}
                      </td>
                      <td className="py-2.5 pr-4 text-slate-900 dark:text-slate-100">
                        <div className="flex items-start justify-between gap-2">
                          <span className="break-words">{entry.message}</span>
                          {hasDetails && (
                            <button
                              type="button"
                              onClick={() => {
                                const next = new Set(expandedSeqs);
                                if (isExpanded) next.delete(rowKey);
                                else next.add(rowKey);
                                setExpandedSeqs(next);
                              }}
                              className="inline-flex items-center gap-0.5 text-[11px] font-mono text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 shrink-0"
                            >
                              {isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                              <span>details</span>
                            </button>
                          )}
                        </div>
                        {isExpanded && hasDetails && (
                          <pre className="mt-2 p-2.5 rounded bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-[11px] text-slate-700 dark:text-slate-300 overflow-x-auto whitespace-pre-wrap">
                            {JSON.stringify(entry.details, null, 2)}
                          </pre>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
