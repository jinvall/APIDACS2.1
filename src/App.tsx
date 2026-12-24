import {
  Activity,
  Bot,
  CheckSquare,
  CreditCard,
  FileCode2,
  FolderGit2,
  HardDrive,
  Lock,
  Moon,
  Network,
  Package,
  RefreshCw,
  ScrollText,
  Shield,
  Sliders,
  Sun,
  Unlock,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { AcceptanceView } from './components/AcceptanceView';
import { ArchitectureView } from './components/ArchitectureView';
import { BillingView } from './components/BillingView';
import { ChatView } from './components/ChatView';
import { DocsView } from './components/DocsView';
import { ExecutablesView } from './components/ExecutablesView';
import { FindingsView } from './components/FindingsView';
import { OverviewView } from './components/OverviewView';
import { ProcessingLogsView } from './components/ProcessingLogsView';
import { ScanConfigView } from './components/ScanConfigView';
import { SecurityGateModal } from './components/SecurityGateModal';
import { WorkspacesView } from './components/WorkspacesView';
import {
  FindingItem,
  InteractionMode,
  OverviewPayload,
  ProcessingLogEntryItem,
  ProductTier,
  ScanConfigPayload,
  SecurityStatusPayload,
} from './types/apidacs';

type NavSection =
  | 'workspaces'
  | 'overview'
  | 'config'
  | 'logs'
  | 'findings'
  | 'architecture'
  | 'docs'
  | 'acceptance'
  | 'executables'
  | 'chat'
  | 'billing';

const NAV_ITEMS: Array<{ id: NavSection; label: string; icon: typeof Shield; tier: 'L1' | 'L2' | 'L3' | 'PLAN' }> = [
  { id: 'workspaces', label: 'Import & Drives', icon: HardDrive, tier: 'L1' },
  { id: 'overview', label: 'Overview & Gate', icon: Shield, tier: 'L1' },
  { id: 'config', label: 'Scan Config', icon: Sliders, tier: 'L1' },
  { id: 'logs', label: 'Processing Logs', icon: ScrollText, tier: 'L1' },
  { id: 'findings', label: 'Finding Lifecycle', icon: Activity, tier: 'L2' },
  { id: 'architecture', label: 'Data Flow & Graph', icon: Network, tier: 'L2' },
  { id: 'docs', label: 'Generated Docs', icon: FileCode2, tier: 'L1' },
  { id: 'acceptance', label: 'Acceptance Suite', icon: CheckSquare, tier: 'L1' },
  { id: 'executables', label: 'OS Executables', icon: Package, tier: 'L1' },
  { id: 'chat', label: 'AI Co-Pilot', icon: Bot, tier: 'L2' },
  { id: 'billing', label: 'Plans & Billing', icon: CreditCard, tier: 'PLAN' },
];

export default function App() {
  const [section, setSection] = useState<NavSection>('overview');
  const [interactionMode, setInteractionMode] = useState<InteractionMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('apidacs-interaction-mode');
      if (saved === 'guided' || saved === 'console' || saved === 'assistant') return saved;
    }
    return 'guided';
  });
  const [overview, setOverview] = useState<OverviewPayload | null>(null);
  const [findings, setFindings] = useState<FindingItem[]>([]);
  const [liveLogs, setLiveLogs] = useState<ProcessingLogEntryItem[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Level 3 Authorization token stays strictly in React memory (never localStorage/sessionStorage)
  const [level3Token, setLevel3Token] = useState<string | null>(null);
  const [securityStatus, setSecurityStatus] = useState<SecurityStatusPayload | null>(null);
  const [securityModalOpen, setSecurityModalOpen] = useState(false);
  const [securityNotice, setSecurityNotice] = useState<string | null>(null);
  const [selectedFindingId, setSelectedFindingId] = useState<string | null>(null);
  const [highlightedBillingTier, setHighlightedBillingTier] = useState<ProductTier | null>(null);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('apidacs-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    try {
      localStorage.setItem('apidacs-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('apidacs-interaction-mode', interactionMode);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [interactionMode]);

  const loadSecurityStatus = useCallback(async (tokenOverride?: string | null) => {
    const activeToken = tokenOverride !== undefined ? tokenOverride : level3Token;
    try {
      const res = await fetch('/api/security/status', {
        headers: activeToken ? { Authorization: `Bearer ${activeToken}` } : undefined,
      });
      if (res.ok) {
        const data = (await res.json()) as SecurityStatusPayload;
        setSecurityStatus(data);
        if (!data.level3Protection.unlocked && activeToken) {
          setLevel3Token(null);
        }
      }
    } catch {
      // Non-blocking status sync
    }
  }, [level3Token]);

  const loadData = useCallback(async (tokenOverride?: string | null) => {
    const activeToken = tokenOverride !== undefined ? tokenOverride : level3Token;
    try {
      setError(null);
      const ovHeaders: Record<string, string> = {};
      if (activeToken) ovHeaders.Authorization = `Bearer ${activeToken}`;
      const [ovRes, fndRes] = await Promise.all([
        fetch('/api/overview', { headers: ovHeaders }),
        fetch('/api/findings'),
      ]);
      if (!ovRes.ok) throw new Error('Failed to load registry overview');
      const ov = (await ovRes.json()) as OverviewPayload;
      const fnd = (await fndRes.json()) as { findings: FindingItem[] };
      setOverview(ov);
      setFindings(fnd.findings || []);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, [level3Token]);

  useEffect(() => {
    void loadData();
    void loadSecurityStatus();
  }, [loadData, loadSecurityStatus]);

  function openSecurityGate(notice?: string) {
    setSecurityNotice(notice || null);
    setSecurityModalOpen(true);
    void loadSecurityStatus();
  }

  function openBilling(tier?: ProductTier) {
    setHighlightedBillingTier(tier || null);
    setSection('billing');
  }

  async function handleRunLiveScan(overrideConfig?: ScanConfigPayload) {
    if (isStreaming) return;
    setIsStreaming(true);
    setLiveLogs([]);
    setError(null);
    setSection('logs');

    try {
      const response = await fetch('/api/scan/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          configOverride: overrideConfig,
        }),
      });

      if (!response.ok || !response.body) {
        const errPayload = await response.json().catch(() => ({ error: 'Scan stream failed to start' }));
        throw new Error(errPayload.error || `HTTP ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const events = buffer.split('\n\n');
        buffer = events.pop() || '';

        for (const evt of events) {
          const line = evt.split('\n').find((l) => l.startsWith('data: '));
          if (!line) continue;
          const payloadStr = line.slice(6).trim();
          if (!payloadStr) continue;
          const parsed = JSON.parse(payloadStr) as {
            type: 'log' | 'complete' | 'error';
            entry?: ProcessingLogEntryItem;
            error?: string;
          };
          if (parsed.type === 'log' && parsed.entry) {
            const entry = parsed.entry;
            setLiveLogs((prev) => [...prev, entry]);
          } else if (parsed.type === 'error' && parsed.error) {
            throw new Error(parsed.error);
          }
        }
      }

      await loadData();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsStreaming(false);
    }
  }

  async function handleModeChange(mode: 'AUDIT' | 'MONITOR' | 'ENFORCEMENT') {
    if (!level3Token || !securityStatus?.level3Protection.unlocked) {
      openSecurityGate(`Changing enforcement mode to ${mode} requires Level 3 authorization.`);
      return;
    }
    const res = await fetch('/api/mode', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${level3Token}`,
      },
      body: JSON.stringify({ mode }),
    });
    if (res.status === 403) {
      const errData = await res.json().catch(() => ({}));
      openSecurityGate(errData.error || 'Unlock Level 3 authorization to change enforcement mode.');
      return;
    }
    await loadData();
    await loadSecurityStatus();
  }

  async function handleSwitchWorkspace(workspaceId: string) {
    setLiveLogs([]);
    await fetch('/api/workspace/switch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ workspaceId }),
    });
    await loadData();
  }

  function handleSelectInteractionMode(mode: InteractionMode) {
    setInteractionMode(mode);
    if (mode === 'assistant') {
      setSection('chat');
    } else if (section === 'chat') {
      setSection('overview');
    }
  }

  const level3Unlocked = Boolean(level3Token && securityStatus?.level3Protection.unlocked);
  const needsInitialClaim = securityStatus?.level3Protection.needsInitialClaim ?? false;
  const currentNavLabel = NAV_ITEMS.find((n) => n.id === section)?.label || 'Overview';

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Left Sidebar Navigation */}
      <aside className="w-64 shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col">
        <div className="h-16 px-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/assets/aistudio/APIDACS_3ad2fd4b.png"
              alt="APIDACS launch icon"
              className="w-8 h-8 rounded-full object-contain shrink-0"
            />
            <span className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-100 font-display whitespace-nowrap">
              APIDACS
            </span>
          </div>
          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
            v{overview?.artifacts.releasePackages.version || '1.0.0'}
          </span>
        </div>

        {/* Interaction Style Choice */}
        <div className="p-3 border-b border-slate-200 dark:border-slate-800 space-y-1.5">
          <div className="px-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Interaction Style
          </div>
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-md">
            {(
              [
                ['guided', 'Guided'],
                ['console', 'Console'],
                ['assistant', 'AI Chat'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectInteractionMode(id)}
                className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                  interactionMode === id
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Level Security Access Controls (L1 / L2 / L3) */}
        <div className="px-3 py-2.5 border-b border-slate-200 dark:border-slate-800 space-y-1.5 text-[11px]">
          <div className="flex items-center justify-between px-1">
            <span className="font-medium text-slate-500 dark:text-slate-400">Security Levels</span>
            <button
              type="button"
              onClick={() => openSecurityGate()}
              className="font-mono text-[10px] text-sky-700 dark:text-sky-400 hover:underline"
            >
              Guide
            </button>
          </div>
          <button
            type="button"
            onClick={() => setSection('overview')}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md border text-xs font-medium transition-colors ${
              section === 'overview' || section === 'workspaces' || section === 'config' || section === 'logs' || section === 'docs'
                ? 'border-sky-300 dark:border-sky-800/80 bg-sky-50/70 dark:bg-sky-950/30 text-sky-900 dark:text-sky-200'
                : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span className="truncate">L1 · Discovery</span>
            <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400 shrink-0">Open</span>
          </button>
          <button
            type="button"
            onClick={() => setSection('findings')}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md border text-xs font-medium transition-colors ${
              section === 'findings' || section === 'architecture' || section === 'chat'
                ? 'border-sky-300 dark:border-sky-800/80 bg-sky-50/70 dark:bg-sky-950/30 text-sky-900 dark:text-sky-200'
                : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span className="truncate">L2 · Investigation</span>
            <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400 shrink-0">Open</span>
          </button>
          <button
            type="button"
            onClick={() => openSecurityGate()}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md border text-xs font-medium transition-colors ${
              level3Unlocked
                ? 'border-emerald-300 dark:border-emerald-800/80 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300'
                : 'border-amber-300 dark:border-amber-800/80 bg-amber-50/70 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200 hover:bg-amber-100/70 dark:hover:bg-amber-950/50'
            }`}
          >
            <span className="inline-flex items-center gap-1.5 truncate">
              {level3Unlocked ? <Unlock className="w-3.5 h-3.5 shrink-0" /> : <Lock className="w-3.5 h-3.5 shrink-0" />}
              <span className="truncate">L3 · Remediation</span>
            </span>
            <span className="font-mono text-[11px] shrink-0">
              {level3Unlocked ? 'Unlocked' : needsInitialClaim ? 'Setup' : 'Locked'}
            </span>
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-sm rounded-md transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-medium'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="inline-flex items-center gap-3 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                <span
                  className={`font-mono text-[10px] shrink-0 ${
                    active ? 'text-slate-300 dark:text-slate-600' : item.tier === 'PLAN' ? 'text-emerald-700 dark:text-emerald-400 font-semibold' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {item.tier === 'PLAN'
                    ? (overview?.entitlements?.currentTier === 'PAID_TIER_2'
                        ? 'T2'
                        : overview?.entitlements?.currentTier === 'PAID_TIER_1'
                          ? 'T1'
                          : 'FREE')
                    : item.tier}
                </span>
              </button>
            );
          })}
        </nav>

        {overview && (
          <div className="p-3.5 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 space-y-2">
            <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200 font-medium">
              <FolderGit2 className="w-3.5 h-3.5 shrink-0" />
              <select
                aria-label="Switch workspace"
                value={overview.activeWorkspace.id}
                onChange={(e) => void handleSwitchWorkspace(e.target.value)}
                className="flex-1 min-w-0 bg-transparent text-xs font-medium text-slate-800 dark:text-slate-200 focus:outline-none truncate cursor-pointer"
              >
                {overview.workspaces.map((ws) => (
                  <option key={ws.id} value={ws.id} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
                    {ws.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {overview.activeWorkspace.sourceType} · {overview.artifacts.hostPlatform.os}/{overview.artifacts.hostPlatform.arch}
            </div>
          </div>
        )}
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar Contract */}
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-8 flex items-center justify-between gap-8 shrink-0">
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 min-w-0">
            <span className="font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
              {overview?.activeWorkspace.name || 'Workspace'}
            </span>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">/</span>
            <span className="truncate">{currentNavLabel}</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden md:inline-flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-[11px] font-mono">
              <button
                type="button"
                onClick={() => setSection('overview')}
                title="Level 1 — Discovery & Observation (Read-Only)"
                className="px-2 py-1 rounded text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition-colors"
              >
                L1
              </button>
              <button
                type="button"
                onClick={() => setSection('findings')}
                title="Level 2 — Investigation & Classification (Read-Only)"
                className="px-2 py-1 rounded text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition-colors"
              >
                L2
              </button>
              <button
                type="button"
                onClick={() => openSecurityGate()}
                title={`Level 3 — Remediation & Gate Controls (${level3Unlocked ? 'Unlocked' : 'Locked'})`}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded transition-colors ${
                  level3Unlocked
                    ? 'text-emerald-700 dark:text-emerald-400 font-semibold hover:bg-white dark:hover:bg-slate-700'
                    : 'text-amber-700 dark:text-amber-400 font-semibold hover:bg-white dark:hover:bg-slate-700'
                }`}
              >
                {level3Unlocked ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                <span>L3</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-slate-600" />
                  <span>Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => void handleRunLiveScan()}
              disabled={isStreaming}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-md hover:bg-slate-800 dark:hover:bg-white disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isStreaming ? 'animate-spin' : ''}`} />
              <span>{isStreaming ? 'Scanning...' : 'Run Live Scan'}</span>
            </button>
          </div>
        </header>

        {/* Viewport */}
        <main className="flex-1 p-8 max-w-[1440px] w-full mx-auto">
          {error ? (
            <div className="bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/70 rounded-lg p-6 text-sm text-red-700 dark:text-red-400">
              {error}
            </div>
          ) : loading || !overview ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-8 text-sm text-slate-500 dark:text-slate-400">
              Initializing authoritative SQLite registry and AST inventory...
            </div>
          ) : (
            <>
              {section === 'workspaces' && (
                <WorkspacesView
                  activeWorkspace={overview.activeWorkspace}
                  workspaces={overview.workspaces}
                  interactionMode={interactionMode}
                  level3Token={level3Token}
                  level3Unlocked={level3Unlocked}
                  onRequestLevel3Unlock={openSecurityGate}
                  onRefresh={loadData}
                  onNavigate={(tab) => setSection(tab)}
                />
              )}
              {section === 'overview' && (
                <OverviewView
                  overview={overview}
                  interactionMode={interactionMode}
                  securityStatus={securityStatus}
                  level3Token={level3Token}
                  level3Unlocked={level3Unlocked}
                  onRequestLevel3Unlock={openSecurityGate}
                  onOpenBilling={openBilling}
                  onModeChange={handleModeChange}
                  onSwitchWorkspace={handleSwitchWorkspace}
                  onNavigate={(tab) => setSection(tab)}
                  onOpenFinding={(findingId) => {
                    setSelectedFindingId(findingId);
                    setSection('findings');
                  }}
                  onRunLiveScan={handleRunLiveScan}
                  onRefresh={loadData}
                />
              )}
              {section === 'config' && (
                <ScanConfigView
                  activeWorkspace={overview.activeWorkspace}
                  interactionMode={interactionMode}
                  onRunConfiguredScan={handleRunLiveScan}
                  onRefresh={loadData}
                />
              )}
              {section === 'logs' && (
                <ProcessingLogsView
                  activeWorkspace={overview.activeWorkspace}
                  interactionMode={interactionMode}
                  liveLogs={liveLogs}
                  isStreaming={isStreaming}
                  onRunLiveScan={handleRunLiveScan}
                />
              )}
              {section === 'findings' && (
                <FindingsView
                  findings={findings}
                  initialSelectedFindingId={selectedFindingId}
                  onRefresh={loadData}
                  level3Token={level3Token}
                  level3Unlocked={level3Unlocked}
                  onRequestLevel3Unlock={openSecurityGate}
                  onOpenBilling={openBilling}
                />
              )}
              {section === 'architecture' && (
                <ArchitectureView activeTarget={overview.activeTarget} />
              )}
              {section === 'docs' && (
                <DocsView activeTarget={overview.activeTarget} />
              )}
              {section === 'acceptance' && <AcceptanceView />}
              {section === 'executables' && (
                <ExecutablesView
                  artifacts={overview.artifacts}
                  level3Token={level3Token}
                  level3Unlocked={level3Unlocked}
                  onRequestLevel3Unlock={openSecurityGate}
                  onRefresh={loadData}
                />
              )}
              {section === 'chat' && (
                <ChatView
                  activeWorkspace={overview.activeWorkspace}
                  level3Token={level3Token}
                  level3Unlocked={level3Unlocked}
                  onRequestLevel3Unlock={openSecurityGate}
                  onWorkspaceChanged={loadData}
                />
              )}
              {section === 'billing' && (
                <BillingView
                  overview={overview}
                  entitlements={overview.entitlements}
                  highlightedTier={highlightedBillingTier}
                  onOpenSecurityGate={openSecurityGate}
                  onNavigate={(tab) => setSection(tab)}
                />
              )}
            </>
          )}
        </main>
      </div>

      <SecurityGateModal
        open={securityModalOpen}
        status={securityStatus}
        notice={securityNotice}
        currentTier={overview?.entitlements?.currentTier}
        level3Token={level3Token}
        onNavigate={(tab) => setSection(tab)}
        onOpenBilling={(tier) => openBilling(tier)}
        onClose={() => {
          setSecurityModalOpen(false);
          setSecurityNotice(null);
        }}
        onAuthenticated={(token, nextStatus) => {
          setLevel3Token(token);
          setSecurityStatus(nextStatus);
          setSecurityNotice(null);
          setSecurityModalOpen(false);
          void loadData(token);
        }}
        onLocked={(nextStatus) => {
          setLevel3Token(null);
          setSecurityStatus(nextStatus);
          setSecurityNotice(null);
          void loadData(null);
        }}
      />
    </div>
  );
}
