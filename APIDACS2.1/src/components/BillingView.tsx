import {
  ArrowRight,
  Check,
  Copy,
  CreditCard,
  ExternalLink,
  Lock,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';
import {
  EntitlementStatusPayload,
  OverviewPayload,
  ProductTier,
} from '../types/apidacs';

interface BillingViewProps {
  overview: OverviewPayload;
  entitlements?: EntitlementStatusPayload;
  highlightedTier?: ProductTier | null;
  onOpenSecurityGate: (notice?: string) => void;
  onNavigate: (tab: 'overview' | 'findings' | 'architecture') => void;
}

const PLAN_PRICING: Record<
  ProductTier,
  { monthly: number; annualMonthly: number; annualTotal: number; badge?: string; summary: string }
> = {
  FREE: {
    monthly: 0,
    annualMonthly: 0,
    annualTotal: 0,
    summary: 'Scan projects, inspect compliance gates, and discover findings with full read-only transparency.',
  },
  PAID_TIER_1: {
    monthly: 23,
    annualMonthly: 18.4,
    annualTotal: 220.8,
    summary: 'Deep 8-stage AST investigation, real source context, blast-radius graphs, and triage guidance.',
  },
  PAID_TIER_2: {
    monthly: 63,
    annualMonthly: 50.4,
    annualTotal: 604.8,
    badge: 'Recommended',
    summary: 'Everything in Tier 1 plus automated fix proposals, unified diffs, backup-protected apply, re-scan verification, and immutable closure.',
  },
};

function formatUsd(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

const TIER_ORDER: Record<ProductTier, number> = {
  FREE: 0,
  PAID_TIER_1: 1,
  PAID_TIER_2: 2,
};

const MATRIX_ROWS: Array<{
  feature: string;
  level: string;
  free: boolean;
  tier1: boolean;
  tier2: boolean;
}> = [
  { feature: 'Full & incremental project scanning', level: 'L1', free: true, tier1: true, tier2: true },
  { feature: 'Compliance gate decisions & audit docs', level: 'L1', free: true, tier1: true, tier2: true },
  { feature: 'Finding register, severities & summaries', level: 'L1', free: true, tier1: true, tier2: true },
  { feature: 'Deep root-cause & 8-stage AST investigation', level: 'L2', free: false, tier1: true, tier2: true },
  { feature: 'Upstream/downstream dependency impact analysis', level: 'L2', free: false, tier1: true, tier2: true },
  { feature: 'Evidence-based fix proposals & unified diffs', level: 'L2', free: false, tier1: false, tier2: true },
  { feature: 'One-click automated patch, verify & rollback (SHA-256)', level: 'L3', free: false, tier1: false, tier2: true },
  { feature: 'Batch automated remediation & immutable closure', level: 'L3', free: false, tier1: false, tier2: true },
];

export function BillingView({
  overview,
  entitlements,
  highlightedTier,
  onOpenSecurityGate,
  onNavigate,
}: BillingViewProps) {
  const [annual, setAnnual] = useState(true);
  const [selectedUpgrade, setSelectedUpgrade] = useState<ProductTier | null>(
    highlightedTier && highlightedTier !== 'FREE' ? highlightedTier : 'PAID_TIER_2',
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const effectiveEntitlements = entitlements || overview.entitlements;
  const currentTier: ProductTier = effectiveEntitlements?.currentTier || 'FREE';
  const tiers = effectiveEntitlements?.tiers || [];
  const checkoutUrls = effectiveEntitlements?.checkoutUrls;
  const subscription = effectiveEntitlements?.subscription ?? null;
  const webhookConfigured = Boolean(effectiveEntitlements?.webhookConfigured);
  const openFindings = overview.compliance.metrics.openFindings;
  const autoPatchCandidates = overview.recommendations?.summary.autoRemediableRulesCount ?? 0;
  const resolvedCount = overview.recommendations?.summary.resolvedReadyToCloseCount ?? 0;

  async function copySnippet(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      // Clipboard may be restricted in sandboxed contexts
    }
  }

  return (
    <div className="space-y-8">
      {/* Header & Current Plan Summary */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex flex-wrap items-center gap-2 text-xs font-mono text-emerald-700 dark:text-emerald-400">
              <CreditCard className="w-4 h-4" />
              <span>Plans &amp; Billing</span>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <span className="text-slate-600 dark:text-slate-400">
                Active: {currentTier.replace(/_/g, ' ')} ({effectiveEntitlements?.source || 'default'})
              </span>
            </div>
            <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
              Unlock Deep Investigation &amp; Automated Remediation
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Your workspace currently has <strong className="text-slate-900 dark:text-slate-100">{openFindings} open finding(s)</strong>
              {autoPatchCandidates > 0 ? ` (${autoPatchCandidates} eligible for automated patching)` : ''}
              {resolvedCount > 0 ? ` and ${resolvedCount} resolved finding(s) ready to auto-close` : ''}.
              Upgrade to turn discovery into verified, rollback-protected fixes.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
            <div className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-xs">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`px-3 py-1.5 rounded font-medium transition-colors ${
                  !annual
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`px-3 py-1.5 rounded font-medium transition-colors ${
                  annual
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                Annual (Save 20%)
              </button>
            </div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              {webhookConfigured
                ? 'Stripe webhook signature verification active'
                : effectiveEntitlements?.billingConfigured
                  ? 'Checkout links connected — add STRIPE_WEBHOOK_SECRET for automatic activation'
                  : 'Connect Stripe links and webhook secret below to accept payments'}
            </span>
          </div>
        </div>

        {/* Live Server-Verified Subscription Status */}
        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <div className="text-slate-500 dark:text-slate-400">Subscription status</div>
            <div className="mt-0.5 font-mono font-semibold text-slate-900 dark:text-slate-100">
              {subscription?.status || (effectiveEntitlements?.source === 'env' ? 'SELF-HOSTED ENV' : 'FREE (NONE)')}
            </div>
          </div>
          <div>
            <div className="text-slate-500 dark:text-slate-400">Billing interval</div>
            <div className="mt-0.5 font-mono text-slate-800 dark:text-slate-200">
              {subscription?.billingInterval || '—'}
            </div>
          </div>
          <div>
            <div className="text-slate-500 dark:text-slate-400">Current period end</div>
            <div className="mt-0.5 font-mono text-slate-800 dark:text-slate-200 tabular-nums">
              {subscription?.currentPeriodEnd ? new Date(subscription.currentPeriodEnd).toLocaleDateString() : '—'}
              {subscription?.cancelAtPeriodEnd ? ' (Cancels at end)' : ''}
            </div>
          </div>
          <div>
            <div className="text-slate-500 dark:text-slate-400">Webhook endpoint</div>
            <div className="mt-0.5 font-mono text-slate-800 dark:text-slate-200">
              /api/billing/webhook · {webhookConfigured ? 'Verified' : 'Unconfigured'}
            </div>
          </div>
        </div>
      </section>

      {/* 3-Tier Plan Cards */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        {tiers.map((tier) => {
          const fallback = PLAN_PRICING[tier.id];
          const monthlyUsd = tier.pricing?.monthlyPriceUsd ?? fallback.monthly;
          const annualMonthlyUsd = tier.pricing?.annualMonthlyPriceUsd ?? fallback.annualMonthly;
          const annualTotalUsd = tier.pricing?.annualTotalUsd ?? fallback.annualTotal;
          const price = annual ? annualMonthlyUsd : monthlyUsd;
          const isCurrent = tier.id === currentTier;
          const isUpgrade = TIER_ORDER[tier.id] > TIER_ORDER[currentTier];
          const isHighlighted =
            tier.id === highlightedTier || (!highlightedTier && tier.id === 'PAID_TIER_2');
          const checkoutUrl =
            tier.id === 'PAID_TIER_1'
              ? checkoutUrls?.PAID_TIER_1
              : tier.id === 'PAID_TIER_2'
                ? checkoutUrls?.PAID_TIER_2
                : null;

          return (
            <div
              key={tier.id}
              className={`bg-white dark:bg-slate-900 rounded-lg border p-6 flex flex-col justify-between gap-6 ${
                isHighlighted
                  ? 'border-emerald-500 dark:border-emerald-600 ring-1 ring-emerald-500/20'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {tier.id.replace(/_/g, ' ')}
                    </div>
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                      {tier.name.replace(/^.+ — /, '')}
                    </h2>
                  </div>
                  {isCurrent ? (
                    <span className="px-2 py-0.5 text-[11px] font-mono font-semibold rounded border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 shrink-0">
                      CURRENT
                    </span>
                  ) : fallback.badge ? (
                    <span className="px-2 py-0.5 text-[11px] font-mono font-semibold rounded border border-sky-300 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-300 shrink-0">
                      {fallback.badge.toUpperCase()}
                    </span>
                  ) : null}
                </div>

                <div className="space-y-1">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                      {formatUsd(price)}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {price === 0 ? 'forever' : '/ workspace / mo'}
                    </span>
                  </div>
                  {price > 0 && annual && (
                    <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 tabular-nums">
                      Billed annually at {formatUsd(annualTotalUsd)}/yr (20% off {formatUsd(monthlyUsd)}/mo)
                    </div>
                  )}
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {fallback.summary}
                </p>

                <ul className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                {isCurrent ? (
                  <button
                    type="button"
                    onClick={() => onNavigate(tier.id === 'FREE' ? 'overview' : 'findings')}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <span>Current Plan — Open Workspace</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : isUpgrade && checkoutUrl ? (
                  <a
                    href={checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium rounded-md transition-colors ${
                      tier.id === 'PAID_TIER_2'
                        ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                        : 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white'
                    }`}
                  >
                    <span>Upgrade to {tier.id === 'PAID_TIER_2' ? 'Paid Tier 2' : 'Paid Tier 1'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : isUpgrade ? (
                  <button
                    type="button"
                    onClick={() => setSelectedUpgrade(tier.id)}
                    className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium rounded-md transition-colors ${
                      tier.id === 'PAID_TIER_2'
                        ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                        : 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Get {tier.id === 'PAID_TIER_2' ? 'Paid Tier 2' : 'Paid Tier 1'}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('overview')}
                    className="w-full px-4 py-2 text-xs font-medium border border-slate-200 dark:border-slate-800 rounded-md text-slate-500 dark:text-slate-400"
                  >
                    Included in Current Plan
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* Checkout / Activation Panel */}
      {selectedUpgrade && selectedUpgrade !== 'FREE' && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Activate or Connect Billing for {selectedUpgrade.replace(/_/g, ' ')}
              </h3>
            </div>
            <span className="text-[11px] font-mono text-amber-700 dark:text-amber-400">
              {entitlements?.billingConfigured ? 'Checkout links active' : 'No payment processor connected yet'}
            </span>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
            APIDACS enforces plan entitlements strictly on the server so users cannot bypass billing from the browser.
            Connect your Stripe Payment Links below to accept live card payments, or enable a tier directly in your server environment for self-hosted/internal deployments.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  1. Connect Stripe Checkout &amp; Webhook Verification
                </span>
                <button
                  type="button"
                  onClick={() =>
                    void copySnippet(
                      'checkout',
                      'APIDACS_CHECKOUT_URL_TIER_1="https://buy.stripe.com/your-tier-1"\nAPIDACS_CHECKOUT_URL_TIER_2="https://buy.stripe.com/your-tier-2"\nSTRIPE_WEBHOOK_SECRET="whsec_your_secret"',
                    )
                  }
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-sky-700 dark:text-sky-400 hover:underline"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copiedKey === 'checkout' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="p-2.5 rounded bg-slate-950 text-slate-200 font-mono text-[11px] overflow-x-auto">
{`APIDACS_CHECKOUT_URL_TIER_1="https://buy.stripe.com/your-tier-1"
APIDACS_CHECKOUT_URL_TIER_2="https://buy.stripe.com/your-tier-2"
STRIPE_WEBHOOK_SECRET="whsec_your_secret"`}
              </pre>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Point Stripe webhooks to <span className="font-mono">POST /api/billing/webhook</span>. Plans activate only after HMAC-SHA256 signature verification.
              </p>
            </div>

            <div className="p-4 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  2. Direct Server Activation ({selectedUpgrade})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    void copySnippet('tier', `APIDACS_ENTITLEMENT_TIER="${selectedUpgrade}"`)
                  }
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-sky-700 dark:text-sky-400 hover:underline"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copiedKey === 'tier' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="p-2.5 rounded bg-slate-950 text-slate-200 font-mono text-[11px] overflow-x-auto">
                {`APIDACS_ENTITLEMENT_TIER="${selectedUpgrade}"`}
              </pre>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Restart the server after updating your environment or Secrets panel.
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => onOpenSecurityGate()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Manage L1 · L2 · L3 Security Gate</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('findings')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <span>Inspect Open Findings ({openFindings})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>
      )}

      {/* Feature & Security Level Matrix */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Plan &amp; Security Level Comparison
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-slate-500 dark:text-slate-400">
                <th className="py-2.5 pr-4 font-medium">Capability</th>
                <th className="py-2.5 px-3 font-medium">Security</th>
                <th className="py-2.5 px-3 text-center font-medium">Free</th>
                <th className="py-2.5 px-3 text-center font-medium">Paid Tier 1</th>
                <th className="py-2.5 pl-3 text-center font-medium">Paid Tier 2</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {MATRIX_ROWS.map((row) => (
                <tr key={row.feature} className="h-10">
                  <td className="pr-4 text-slate-800 dark:text-slate-200">{row.feature}</td>
                  <td className="px-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {row.level}
                  </td>
                  <td className="px-3 text-center">
                    {row.free ? (
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mx-auto" />
                    ) : (
                      <span className="text-slate-300 dark:text-slate-700">—</span>
                    )}
                  </td>
                  <td className="px-3 text-center">
                    {row.tier1 ? (
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mx-auto" />
                    ) : (
                      <span className="text-slate-300 dark:text-slate-700">—</span>
                    )}
                  </td>
                  <td className="pl-3 text-center">
                    {row.tier2 ? (
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mx-auto" />
                    ) : (
                      <span className="text-slate-300 dark:text-slate-700">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
