import crypto from 'node:crypto';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { ensureDir, stableId } from './platform.js';
import type { ProductTier } from './entitlements.js';

export type SubscriptionStatus =
  | 'NONE'
  | 'ACTIVE'
  | 'TRIALING'
  | 'PAST_DUE'
  | 'CANCELED'
  | 'EXPIRED';

export type BillingInterval = 'monthly' | 'annual';

export interface PlanPricingSpec {
  tier: ProductTier;
  monthlyPriceUsd: number;
  annualDiscountPercent: number;
  annualMonthlyPriceUsd: number;
  annualTotalUsd: number;
}

export const PLAN_PRICING_SPECS: Record<ProductTier, PlanPricingSpec> = {
  FREE: {
    tier: 'FREE',
    monthlyPriceUsd: 0,
    annualDiscountPercent: 20,
    annualMonthlyPriceUsd: 0,
    annualTotalUsd: 0,
  },
  PAID_TIER_1: {
    tier: 'PAID_TIER_1',
    monthlyPriceUsd: 23,
    annualDiscountPercent: 20,
    annualMonthlyPriceUsd: computeAnnualMonthlyPrice(23, 20),
    annualTotalUsd: computeAnnualTotalPrice(23, 20),
  },
  PAID_TIER_2: {
    tier: 'PAID_TIER_2',
    monthlyPriceUsd: 63,
    annualDiscountPercent: 20,
    annualMonthlyPriceUsd: computeAnnualMonthlyPrice(63, 20),
    annualTotalUsd: computeAnnualTotalPrice(63, 20),
  },
};

export function computeAnnualMonthlyPrice(monthlyUsd: number, discountPercent = 20): number {
  if (monthlyUsd <= 0) return 0;
  return Math.round(monthlyUsd * (1 - discountPercent / 100) * 100) / 100;
}

export function computeAnnualTotalPrice(monthlyUsd: number, discountPercent = 20): number {
  if (monthlyUsd <= 0) return 0;
  return Math.round(monthlyUsd * 12 * (1 - discountPercent / 100) * 100) / 100;
}

export interface WorkspaceSubscriptionRecord {
  workspaceId: string;
  tier: ProductTier;
  status: SubscriptionStatus;
  billingInterval: BillingInterval;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  lastEventId: string | null;
  updatedAt: string;
}

export interface EntitlementAuditRecord {
  id: string;
  workspaceId: string;
  previousTier: ProductTier | null;
  newTier: ProductTier;
  status: SubscriptionStatus;
  source: string;
  eventId: string | null;
  reason: string;
  createdAt: string;
}

export interface StripeWebhookVerifyResult {
  valid: boolean;
  error?: string;
  timestamp?: number;
}

const DEFAULT_WEBHOOK_TOLERANCE_SEC = 300;

/**
 * Verifies a Stripe webhook signature header (`t=<unix>,v1=<hex>`) using
 * constant-time HMAC-SHA256 comparison and replay-window tolerance check.
 */
export function verifyStripeWebhookSignature(
  rawBody: string | Buffer,
  signatureHeader: string | undefined,
  webhookSecret: string | undefined,
  options: { nowUnixSec?: number; toleranceSec?: number } = {},
): StripeWebhookVerifyResult {
  if (!webhookSecret || !webhookSecret.trim()) {
    return { valid: false, error: 'Stripe webhook secret is not configured on the server.' };
  }
  if (!signatureHeader || !signatureHeader.trim()) {
    return { valid: false, error: 'Missing Stripe-Signature header.' };
  }

  let timestampStr = '';
  const signatures: string[] = [];
  for (const part of signatureHeader.split(',')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key === 't') timestampStr = val;
    if (key === 'v1' && val) signatures.push(val);
  }

  const timestamp = Number(timestampStr);
  if (!timestampStr || !Number.isFinite(timestamp) || signatures.length === 0) {
    return { valid: false, error: 'Malformed Stripe-Signature header.' };
  }

  const nowSec = options.nowUnixSec ?? Math.floor(Date.now() / 1000);
  const toleranceSec = options.toleranceSec ?? DEFAULT_WEBHOOK_TOLERANCE_SEC;
  if (Math.abs(nowSec - timestamp) > toleranceSec) {
    return { valid: false, error: 'Stripe webhook timestamp is outside the allowed tolerance window.' };
  }

  const bodyText = typeof rawBody === 'string' ? rawBody : rawBody.toString('utf8');
  const signedPayload = `${timestampStr}.${bodyText}`;
  const expectedHex = crypto
    .createHmac('sha256', webhookSecret.trim())
    .update(signedPayload, 'utf8')
    .digest('hex');
  const expectedBuf = Buffer.from(expectedHex, 'hex');

  for (const candidate of signatures) {
    if (!/^[0-9a-fA-F]+$/.test(candidate)) continue;
    const candidateBuf = Buffer.from(candidate, 'hex');
    if (expectedBuf.length === candidateBuf.length && crypto.timingSafeEqual(expectedBuf, candidateBuf)) {
      return { valid: true, timestamp };
    }
  }

  return { valid: false, error: 'Stripe webhook signature verification failed.' };
}

export function isSubscriptionActive(sub: WorkspaceSubscriptionRecord | null, nowMs = Date.now()): boolean {
  if (!sub) return false;
  if (sub.status !== 'ACTIVE' && sub.status !== 'TRIALING') return false;
  if (sub.currentPeriodEnd) {
    const endMs = Date.parse(sub.currentPeriodEnd);
    if (Number.isFinite(endMs) && endMs <= nowMs) {
      return false;
    }
  }
  return true;
}

function mapStripeTierFromMetadataOrPrice(obj: Record<string, unknown>): ProductTier | null {
  const metadata = obj.metadata as Record<string, unknown> | undefined;
  const metaTier = typeof metadata?.tier === 'string' ? metadata.tier.trim().toUpperCase() : '';
  if (metaTier === 'PAID_TIER_2' || metaTier === 'TIER_2' || metaTier === 'REMEDIATION') return 'PAID_TIER_2';
  if (metaTier === 'PAID_TIER_1' || metaTier === 'TIER_1' || metaTier === 'INVESTIGATION') return 'PAID_TIER_1';
  if (metaTier === 'FREE') return 'FREE';

  const items = (obj.items as { data?: Array<{ price?: { id?: string } }> } | undefined)?.data;
  const priceId = items?.[0]?.price?.id;
  if (priceId) {
    if (
      priceId === process.env.STRIPE_PRICE_ID_TIER_2_MONTHLY ||
      priceId === process.env.STRIPE_PRICE_ID_TIER_2_ANNUAL
    ) {
      return 'PAID_TIER_2';
    }
    if (
      priceId === process.env.STRIPE_PRICE_ID_TIER_1_MONTHLY ||
      priceId === process.env.STRIPE_PRICE_ID_TIER_1_ANNUAL
    ) {
      return 'PAID_TIER_1';
    }
  }
  return null;
}

function mapStripeInterval(obj: Record<string, unknown>): BillingInterval {
  const metadata = obj.metadata as Record<string, unknown> | undefined;
  if (metadata?.interval === 'annual' || metadata?.billingInterval === 'annual') {
    return 'annual';
  }
  const items = (obj.items as { data?: Array<{ price?: { recurring?: { interval?: string } } }> } | undefined)?.data;
  if (items?.[0]?.price?.recurring?.interval === 'year') {
    return 'annual';
  }
  return 'monthly';
}

function mapStripeStatus(raw: string | undefined): SubscriptionStatus {
  switch ((raw || '').toLowerCase()) {
    case 'active':
      return 'ACTIVE';
    case 'trialing':
      return 'TRIALING';
    case 'past_due':
    case 'unpaid':
      return 'PAST_DUE';
    case 'canceled':
      return 'CANCELED';
    case 'incomplete_expired':
      return 'EXPIRED';
    default:
      return 'NONE';
  }
}

export class BillingStore {
  private readonly dbPath: string;
  private readonly db: DatabaseSync;

  constructor(workspaceRoot: string) {
    const apidacsDir = path.join(path.resolve(workspaceRoot), '.apidacs');
    ensureDir(apidacsDir);
    this.dbPath = path.join(apidacsDir, 'billing.db');
    this.db = new DatabaseSync(this.dbPath);
    this.db.exec('PRAGMA journal_mode = WAL;');
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS workspace_subscriptions (
        workspace_id TEXT PRIMARY KEY,
        tier TEXT NOT NULL,
        status TEXT NOT NULL,
        billing_interval TEXT NOT NULL DEFAULT 'monthly',
        stripe_customer_id TEXT,
        stripe_subscription_id TEXT,
        current_period_end TEXT,
        cancel_at_period_end INTEGER NOT NULL DEFAULT 0,
        last_event_id TEXT,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS billing_webhook_events (
        event_id TEXT PRIMARY KEY,
        event_type TEXT NOT NULL,
        workspace_id TEXT,
        processed_at TEXT NOT NULL,
        outcome TEXT NOT NULL,
        summary TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS entitlement_audit_events (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        previous_tier TEXT,
        new_tier TEXT NOT NULL,
        status TEXT NOT NULL,
        source TEXT NOT NULL,
        event_id TEXT,
        reason TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
    `);
  }

  public close(): void {
    this.db.close();
  }

  public getSubscription(workspaceId: string): WorkspaceSubscriptionRecord | null {
    const row = this.db
      .prepare('SELECT * FROM workspace_subscriptions WHERE workspace_id = ?')
      .get(workspaceId) as Record<string, unknown> | undefined;
    if (!row) return null;
    const sub: WorkspaceSubscriptionRecord = {
      workspaceId: String(row.workspace_id),
      tier: String(row.tier) as ProductTier,
      status: String(row.status) as SubscriptionStatus,
      billingInterval: (String(row.billing_interval) === 'annual' ? 'annual' : 'monthly'),
      stripeCustomerId: row.stripe_customer_id ? String(row.stripe_customer_id) : null,
      stripeSubscriptionId: row.stripe_subscription_id ? String(row.stripe_subscription_id) : null,
      currentPeriodEnd: row.current_period_end ? String(row.current_period_end) : null,
      cancelAtPeriodEnd: Number(row.cancel_at_period_end) === 1,
      lastEventId: row.last_event_id ? String(row.last_event_id) : null,
      updatedAt: String(row.updated_at),
    };

    // Reflect expiration honestly without erasing history
    if (
      (sub.status === 'ACTIVE' || sub.status === 'TRIALING') &&
      sub.currentPeriodEnd &&
      Date.parse(sub.currentPeriodEnd) <= Date.now()
    ) {
      return {
        ...sub,
        status: 'EXPIRED',
      };
    }

    return sub;
  }

  public getEffectiveTier(workspaceId: string): ProductTier | null {
    const sub = this.getSubscription(workspaceId);
    if (!isSubscriptionActive(sub)) return null;
    return sub!.tier;
  }

  public listAuditEvents(workspaceId?: string, limit = 50): EntitlementAuditRecord[] {
    const rows = (workspaceId
      ? this.db
          .prepare('SELECT * FROM entitlement_audit_events WHERE workspace_id = ? ORDER BY created_at DESC LIMIT ?')
          .all(workspaceId, limit)
      : this.db
          .prepare('SELECT * FROM entitlement_audit_events ORDER BY created_at DESC LIMIT ?')
          .all(limit)) as Array<Record<string, unknown>>;
    return rows.map((r) => ({
      id: String(r.id),
      workspaceId: String(r.workspace_id),
      previousTier: r.previous_tier ? (String(r.previous_tier) as ProductTier) : null,
      newTier: String(r.new_tier) as ProductTier,
      status: String(r.status) as SubscriptionStatus,
      source: String(r.source),
      eventId: r.event_id ? String(r.event_id) : null,
      reason: String(r.reason),
      createdAt: String(r.created_at),
    }));
  }

  public recordSubscriptionChange(params: {
    workspaceId: string;
    tier: ProductTier;
    status: SubscriptionStatus;
    billingInterval?: BillingInterval;
    stripeCustomerId?: string | null;
    stripeSubscriptionId?: string | null;
    currentPeriodEnd?: string | null;
    cancelAtPeriodEnd?: boolean;
    eventId?: string | null;
    source: string;
    reason: string;
  }): WorkspaceSubscriptionRecord {
    const now = new Date().toISOString();
    const existing = this.getSubscription(params.workspaceId);
    const previousTier = existing ? existing.tier : null;

    this.db.exec('BEGIN IMMEDIATE;');
    try {
      this.db
        .prepare(
          `INSERT INTO workspace_subscriptions (
            workspace_id, tier, status, billing_interval, stripe_customer_id,
            stripe_subscription_id, current_period_end, cancel_at_period_end, last_event_id, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(workspace_id) DO UPDATE SET
            tier = excluded.tier,
            status = excluded.status,
            billing_interval = excluded.billing_interval,
            stripe_customer_id = COALESCE(excluded.stripe_customer_id, workspace_subscriptions.stripe_customer_id),
            stripe_subscription_id = COALESCE(excluded.stripe_subscription_id, workspace_subscriptions.stripe_subscription_id),
            current_period_end = excluded.current_period_end,
            cancel_at_period_end = excluded.cancel_at_period_end,
            last_event_id = excluded.last_event_id,
            updated_at = excluded.updated_at`,
        )
        .run(
          params.workspaceId,
          params.tier,
          params.status,
          params.billingInterval ?? existing?.billingInterval ?? 'monthly',
          params.stripeCustomerId ?? null,
          params.stripeSubscriptionId ?? null,
          params.currentPeriodEnd ?? null,
          params.cancelAtPeriodEnd ? 1 : 0,
          params.eventId ?? null,
          now,
        );

      this.db
        .prepare(
          `INSERT INTO entitlement_audit_events (
            id, workspace_id, previous_tier, new_tier, status, source, event_id, reason, created_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .run(
          stableId('entaud', params.workspaceId, now, params.eventId || Math.random().toString()),
          params.workspaceId,
          previousTier,
          params.tier,
          params.status,
          params.source,
          params.eventId ?? null,
          params.reason,
          now,
        );

      this.db.exec('COMMIT;');
    } catch (err) {
      try {
        this.db.exec('ROLLBACK;');
      } catch {
        // Ignore rollback failure
      }
      throw err;
    }

    return this.getSubscription(params.workspaceId)!;
  }

  /**
   * Processes a verified Stripe webhook event idempotently.
   * Callers MUST verify `Stripe-Signature` before invoking this method.
   */
  public applyVerifiedStripeEvent(event: {
    id: string;
    type: string;
    data?: { object?: Record<string, unknown> };
  }): { handled: boolean; duplicate: boolean; workspaceId: string | null; summary: string } {
    if (!event?.id || !event?.type) {
      throw new Error('Invalid Stripe webhook event payload: missing id or type.');
    }

    const dup = this.db
      .prepare('SELECT event_id FROM billing_webhook_events WHERE event_id = ?')
      .get(event.id) as { event_id: string } | undefined;
    if (dup) {
      return {
        handled: true,
        duplicate: true,
        workspaceId: null,
        summary: `Event ${event.id} was already processed.`,
      };
    }

    const obj = (event.data?.object ?? {}) as Record<string, unknown>;
    const metadata = obj.metadata as Record<string, unknown> | undefined;
    let workspaceId =
      (typeof metadata?.workspaceId === 'string' && metadata.workspaceId.trim()) ||
      (typeof obj.client_reference_id === 'string' && obj.client_reference_id.trim()) ||
      null;

    // Fallback: match existing record by stripe_subscription_id or stripe_customer_id
    if (!workspaceId) {
      const subId =
        typeof obj.subscription === 'string'
          ? obj.subscription
          : typeof obj.id === 'string' && event.type.startsWith('customer.subscription.')
            ? obj.id
            : null;
      if (subId) {
        const match = this.db
          .prepare('SELECT workspace_id FROM workspace_subscriptions WHERE stripe_subscription_id = ?')
          .get(subId) as { workspace_id: string } | undefined;
        if (match) workspaceId = match.workspace_id;
      }
    }
    if (!workspaceId && typeof obj.customer === 'string') {
      const match = this.db
        .prepare('SELECT workspace_id FROM workspace_subscriptions WHERE stripe_customer_id = ?')
        .get(obj.customer) as { workspace_id: string } | undefined;
      if (match) workspaceId = match.workspace_id;
    }

    const now = new Date().toISOString();
    let handled = false;
    let summary = `Ignored event type ${event.type}.`;

    if (workspaceId) {
      const existing = this.getSubscription(workspaceId);
      const periodEndSec =
        typeof obj.current_period_end === 'number'
          ? obj.current_period_end
          : typeof metadata?.currentPeriodEnd === 'number'
            ? metadata.currentPeriodEnd
            : null;
      const periodEndIso = periodEndSec ? new Date(periodEndSec * 1000).toISOString() : existing?.currentPeriodEnd ?? null;

      if (event.type === 'checkout.session.completed') {
        const tier = mapStripeTierFromMetadataOrPrice(obj);
        if (tier && tier !== 'FREE') {
          this.recordSubscriptionChange({
            workspaceId,
            tier,
            status: 'ACTIVE',
            billingInterval: mapStripeInterval(obj),
            stripeCustomerId: typeof obj.customer === 'string' ? obj.customer : null,
            stripeSubscriptionId: typeof obj.subscription === 'string' ? obj.subscription : null,
            currentPeriodEnd: periodEndIso,
            cancelAtPeriodEnd: false,
            eventId: event.id,
            source: 'stripe_webhook',
            reason: `Stripe checkout completed for ${tier}.`,
          });
          handled = true;
          summary = `Activated ${tier} for workspace ${workspaceId}.`;
        } else {
          summary = 'Checkout session missing recognized tier metadata; entitlement unchanged.';
        }
      } else if (
        event.type === 'customer.subscription.created' ||
        event.type === 'customer.subscription.updated'
      ) {
        const tier = mapStripeTierFromMetadataOrPrice(obj) ?? existing?.tier ?? 'FREE';
        const status = mapStripeStatus(typeof obj.status === 'string' ? obj.status : undefined);
        const effectiveTier: ProductTier = status === 'ACTIVE' || status === 'TRIALING' ? tier : 'FREE';
        this.recordSubscriptionChange({
          workspaceId,
          tier: effectiveTier === 'FREE' && status === 'PAST_DUE' ? tier : effectiveTier,
          status,
          billingInterval: mapStripeInterval(obj),
          stripeCustomerId: typeof obj.customer === 'string' ? obj.customer : null,
          stripeSubscriptionId: typeof obj.id === 'string' ? obj.id : null,
          currentPeriodEnd: periodEndIso,
          cancelAtPeriodEnd: obj.cancel_at_period_end === true,
          eventId: event.id,
          source: 'stripe_webhook',
          reason: `Stripe subscription ${event.type}: status=${status}.`,
        });
        handled = true;
        summary = `Updated subscription for ${workspaceId}: ${status} (${tier}).`;
      } else if (event.type === 'customer.subscription.deleted') {
        this.recordSubscriptionChange({
          workspaceId,
          tier: 'FREE',
          status: 'CANCELED',
          stripeCustomerId: typeof obj.customer === 'string' ? obj.customer : null,
          stripeSubscriptionId: typeof obj.id === 'string' ? obj.id : null,
          currentPeriodEnd: periodEndIso ?? now,
          cancelAtPeriodEnd: false,
          eventId: event.id,
          source: 'stripe_webhook',
          reason: 'Stripe subscription canceled/deleted; reverted workspace to FREE.',
        });
        handled = true;
        summary = `Canceled subscription for ${workspaceId}; reverted to FREE.`;
      } else if (event.type === 'invoice.payment_failed') {
        if (existing) {
          this.recordSubscriptionChange({
            workspaceId,
            tier: existing.tier,
            status: 'PAST_DUE',
            stripeCustomerId: typeof obj.customer === 'string' ? obj.customer : existing.stripeCustomerId,
            stripeSubscriptionId: typeof obj.subscription === 'string' ? obj.subscription : existing.stripeSubscriptionId,
            currentPeriodEnd: existing.currentPeriodEnd,
            cancelAtPeriodEnd: existing.cancelAtPeriodEnd,
            eventId: event.id,
            source: 'stripe_webhook',
            reason: 'Stripe invoice payment failed; marked PAST_DUE and paused paid entitlements.',
          });
          handled = true;
          summary = `Marked ${workspaceId} as PAST_DUE after failed payment.`;
        }
      } else if (event.type === 'invoice.payment_succeeded') {
        if (existing && existing.tier !== 'FREE') {
          this.recordSubscriptionChange({
            workspaceId,
            tier: existing.tier,
            status: 'ACTIVE',
            stripeCustomerId: typeof obj.customer === 'string' ? obj.customer : existing.stripeCustomerId,
            stripeSubscriptionId: typeof obj.subscription === 'string' ? obj.subscription : existing.stripeSubscriptionId,
            currentPeriodEnd: periodEndIso ?? existing.currentPeriodEnd,
            cancelAtPeriodEnd: false,
            eventId: event.id,
            source: 'stripe_webhook',
            reason: 'Stripe invoice payment succeeded; subscription restored to ACTIVE.',
          });
          handled = true;
          summary = `Restored ${workspaceId} to ACTIVE (${existing.tier}) after payment succeeded.`;
        }
      }
    } else {
      summary = `No workspaceId matched for Stripe event ${event.type}.`;
    }

    this.db
      .prepare(
        `INSERT INTO billing_webhook_events (event_id, event_type, workspace_id, processed_at, outcome, summary)
         VALUES (?, ?, ?, ?, ?, ?)`,
      )
      .run(event.id, event.type, workspaceId, now, handled ? 'PROCESSED' : 'IGNORED', summary);

    return { handled, duplicate: false, workspaceId, summary };
  }
}
