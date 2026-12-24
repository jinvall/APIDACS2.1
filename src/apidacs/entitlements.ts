import {
  BillingStore,
  PLAN_PRICING_SPECS,
  PlanPricingSpec,
  WorkspaceSubscriptionRecord,
} from './billing.js';

export type ProductTier = 'FREE' | 'PAID_TIER_1' | 'PAID_TIER_2';

export type EntitlementCapability =
  | 'FREE_AUDIT'
  | 'DETAILED_INVESTIGATION'
  | 'DEPENDENCY_IMPACT_ANALYSIS'
  | 'SUGGESTED_FIX_GENERATION'
  | 'REMEDIATION_EXECUTION'
  | 'POST_REMEDIATION_VERIFICATION';

export interface TierDefinition {
  id: ProductTier;
  name: string;
  tagline: string;
  capabilities: EntitlementCapability[];
  features: string[];
  pricing: PlanPricingSpec;
}

export const TIER_ORDER: Record<ProductTier, number> = {
  FREE: 0,
  PAID_TIER_1: 1,
  PAID_TIER_2: 2,
};

export const TIER_DEFINITIONS: Record<ProductTier, TierDefinition> = {
  FREE: {
    id: 'FREE',
    name: 'Free — Integrity Audit',
    tagline: 'Core project scanning, health overview, and finding discovery.',
    capabilities: ['FREE_AUDIT'],
    pricing: PLAN_PRICING_SPECS.FREE,
    features: [
      'Run full and incremental integrity scans',
      'Compliance gate evaluation and health scores',
      'Finding register, severities, categories, and summaries',
      'Eligibility indicators for deep investigation and fixes',
    ],
  },
  PAID_TIER_1: {
    id: 'PAID_TIER_1',
    name: 'Paid Tier 1 — Investigation & Findings',
    tagline: 'Deep technical diagnosis, source context, and dependency impact.',
    capabilities: [
      'FREE_AUDIT',
      'DETAILED_INVESTIGATION',
      'DEPENDENCY_IMPACT_ANALYSIS',
    ],
    pricing: PLAN_PRICING_SPECS.PAID_TIER_1,
    features: [
      'Everything in Free — Integrity Audit',
      'Eight-step AST investigation with exact file & line references',
      'Root-cause analysis and evidence-backed technical explanations',
      'Upstream/downstream dependency tracing and blast-radius analysis',
      'Related finding correlation, investigation reports, and triage guidance',
    ],
  },
  PAID_TIER_2: {
    id: 'PAID_TIER_2',
    name: 'Paid Tier 2 — Suggested Fixes & Remediation',
    tagline: 'Code-aware fix proposals, safe diffs, controlled apply, and verification.',
    capabilities: [
      'FREE_AUDIT',
      'DETAILED_INVESTIGATION',
      'DEPENDENCY_IMPACT_ANALYSIS',
      'SUGGESTED_FIX_GENERATION',
      'REMEDIATION_EXECUTION',
      'POST_REMEDIATION_VERIFICATION',
    ],
    pricing: PLAN_PRICING_SPECS.PAID_TIER_2,
    features: [
      'Everything in Paid Tier 1 — Investigation & Findings',
      'Evidence-based fix proposals and unified diff previews',
      'Proposal validation, explicit user approval, and atomic backups',
      'Automatic rollback with SHA-256 restoration verification',
      'Post-remediation rescanning, verification reports, and immutable history',
      'Batch remediation with individual approval controls',
    ],
  },
};

export const CAPABILITY_REQUIRED_TIER: Record<EntitlementCapability, ProductTier> = {
  FREE_AUDIT: 'FREE',
  DETAILED_INVESTIGATION: 'PAID_TIER_1',
  DEPENDENCY_IMPACT_ANALYSIS: 'PAID_TIER_1',
  SUGGESTED_FIX_GENERATION: 'PAID_TIER_2',
  REMEDIATION_EXECUTION: 'PAID_TIER_2',
  POST_REMEDIATION_VERIFICATION: 'PAID_TIER_2',
};

export interface EntitlementStatusPayload {
  currentTier: ProductTier;
  tierName: string;
  source: 'env' | 'subscription' | 'override' | 'default';
  capabilities: Record<EntitlementCapability, boolean>;
  requiredTierForCapability: Record<EntitlementCapability, ProductTier>;
  tiers: TierDefinition[];
  billingConfigured: boolean;
  webhookConfigured: boolean;
  billingNotice: string;
  checkoutUrls: {
    PAID_TIER_1: string | null;
    PAID_TIER_2: string | null;
  };
  subscription: WorkspaceSubscriptionRecord | null;
}

function readValidCheckoutUrl(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function normalizeProductTier(raw: string | undefined | null): ProductTier | null {
  if (!raw) return null;
  const normalized = raw.trim().toUpperCase();
  if (normalized === 'FREE') return 'FREE';
  if (normalized === 'PAID_TIER_1' || normalized === 'TIER_1' || normalized === 'INVESTIGATION') {
    return 'PAID_TIER_1';
  }
  if (normalized === 'PAID_TIER_2' || normalized === 'TIER_2' || normalized === 'REMEDIATION') {
    return 'PAID_TIER_2';
  }
  return null;
}

/**
 * Centralized server-side entitlement resolver.
 * Never accepts tier elevation from client headers or request bodies.
 * Resolution priority:
 *   1. Explicit constructor override (for automated tests)
 *   2. APIDACS_ENTITLEMENT_TIER env var (authorized self-hosted deployments)
 *   3. Verified active workspace subscription stored by BillingStore (Stripe webhooks)
 *   4. FREE default
 */
export class EntitlementManager {
  private readonly explicitTier?: ProductTier;
  private readonly billingStore?: BillingStore;

  constructor(options?: { tier?: ProductTier; billingStore?: BillingStore }) {
    this.explicitTier = options?.tier;
    this.billingStore = options?.billingStore;
  }

  public getCurrentTier(workspaceId?: string): {
    tier: ProductTier;
    source: 'env' | 'subscription' | 'override' | 'default';
  } {
    if (this.explicitTier) {
      return { tier: this.explicitTier, source: 'override' };
    }
    const fromEnv = normalizeProductTier(process.env.APIDACS_ENTITLEMENT_TIER);
    if (fromEnv) {
      return { tier: fromEnv, source: 'env' };
    }
    if (this.billingStore && workspaceId) {
      const subTier = this.billingStore.getEffectiveTier(workspaceId);
      if (subTier) {
        return { tier: subTier, source: 'subscription' };
      }
    }
    return { tier: 'FREE', source: 'default' };
  }

  public hasCapability(capability: EntitlementCapability, workspaceId?: string): boolean {
    const { tier } = this.getCurrentTier(workspaceId);
    return TIER_DEFINITIONS[tier].capabilities.includes(capability);
  }

  public getRequiredTier(capability: EntitlementCapability): ProductTier {
    return CAPABILITY_REQUIRED_TIER[capability];
  }

  public getStatus(workspaceId?: string): EntitlementStatusPayload {
    const { tier, source } = this.getCurrentTier(workspaceId);
    const def = TIER_DEFINITIONS[tier];
    const checkoutUrls = {
      PAID_TIER_1: readValidCheckoutUrl(process.env.APIDACS_CHECKOUT_URL_TIER_1),
      PAID_TIER_2: readValidCheckoutUrl(process.env.APIDACS_CHECKOUT_URL_TIER_2),
    };
    const webhookConfigured = Boolean(process.env.STRIPE_WEBHOOK_SECRET?.trim());
    const billingConfigured = Boolean(
      checkoutUrls.PAID_TIER_1 || checkoutUrls.PAID_TIER_2 || webhookConfigured,
    );
    const subscription =
      this.billingStore && workspaceId ? this.billingStore.getSubscription(workspaceId) : null;

    const capabilities: Record<EntitlementCapability, boolean> = {
      FREE_AUDIT: this.hasCapability('FREE_AUDIT', workspaceId),
      DETAILED_INVESTIGATION: this.hasCapability('DETAILED_INVESTIGATION', workspaceId),
      DEPENDENCY_IMPACT_ANALYSIS: this.hasCapability('DEPENDENCY_IMPACT_ANALYSIS', workspaceId),
      SUGGESTED_FIX_GENERATION: this.hasCapability('SUGGESTED_FIX_GENERATION', workspaceId),
      REMEDIATION_EXECUTION: this.hasCapability('REMEDIATION_EXECUTION', workspaceId),
      POST_REMEDIATION_VERIFICATION: this.hasCapability('POST_REMEDIATION_VERIFICATION', workspaceId),
    };

    return {
      currentTier: tier,
      tierName: def.name,
      source,
      capabilities,
      requiredTierForCapability: { ...CAPABILITY_REQUIRED_TIER },
      tiers: [
        TIER_DEFINITIONS.FREE,
        TIER_DEFINITIONS.PAID_TIER_1,
        TIER_DEFINITIONS.PAID_TIER_2,
      ],
      billingConfigured,
      webhookConfigured,
      checkoutUrls,
      subscription,
      billingNotice: billingConfigured
        ? webhookConfigured
          ? 'Stripe webhook signature verification is active. Subscriptions activate only after verified server-side payment events.'
          : 'Checkout links are configured. Add STRIPE_WEBHOOK_SECRET to verify payment events automatically, or set APIDACS_ENTITLEMENT_TIER for self-hosted deployments.'
        : 'Connect Stripe checkout links via APIDACS_CHECKOUT_URL_TIER_1 / APIDACS_CHECKOUT_URL_TIER_2 and STRIPE_WEBHOOK_SECRET, or set APIDACS_ENTITLEMENT_TIER on the server.',
    };
  }
}

export class EntitlementError extends Error {
  public readonly code = 'ENTITLEMENT_REQUIRED';
  public readonly statusCode = 403;
  public readonly capability: EntitlementCapability;
  public readonly requiredTier: ProductTier;
  public readonly currentTier: ProductTier;

  constructor(capability: EntitlementCapability, requiredTier: ProductTier, currentTier: ProductTier) {
    const reqName = TIER_DEFINITIONS[requiredTier].name;
    super(`This feature requires ${reqName}. Current tier: ${TIER_DEFINITIONS[currentTier].name}.`);
    this.name = 'EntitlementError';
    this.capability = capability;
    this.requiredTier = requiredTier;
    this.currentTier = currentTier;
  }
}
