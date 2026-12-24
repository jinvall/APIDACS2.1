import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { ensureDir, stableId } from './platform.js';

export type SecurityTierLevel = 1 | 2 | 3;

export interface SecurityTierDescriptor {
  level: SecurityTierLevel;
  name: string;
  invasive: boolean;
  requiresUnlock: boolean;
  description: string;
  capabilities: string[];
}

export const SECURITY_TIERS: SecurityTierDescriptor[] = [
  {
    level: 1,
    name: 'Level 1 — Discovery & Observation',
    invasive: false,
    requiresUnlock: false,
    description: 'Non-invasive read-only source discovery, AST indexing, dependency mapping, and processing logs.',
    capabilities: [
      'Browse drives, folders, and files',
      'Run full or incremental static scans',
      'Inspect findings, graphs, docs, and logs',
    ],
  },
  {
    level: 2,
    name: 'Level 2 — Investigation & Classification',
    invasive: false,
    requiresUnlock: false,
    description: 'Non-invasive read-only 8-step AST reference tracing, blast-radius analysis, and triage notes.',
    capabilities: [
      'Execute 8-step read-only investigations',
      'Run change-impact tracing',
      'Record classifications and triage dispositions',
    ],
  },
  {
    level: 3,
    name: 'Level 3 — Remediation & Gate Controls',
    invasive: true,
    requiresUnlock: true,
    description: 'Potentially high-impact actions that authorize remediation plans, verify/close findings, alter compliance gates, or remove workspaces.',
    capabilities: [
      'Create and authorize remediation plans',
      'Run closure, verification, or reopen transitions',
      'Modify enforcement modes, exceptions, and workspace deletion',
    ],
  },
];

export interface SecurityAuditRecord {
  id: string;
  tier: SecurityTierLevel;
  actor: string;
  action: string;
  targetId: string | null;
  outcome: 'ALLOWED' | 'BLOCKED' | 'SECURITY_EVENT';
  reason: string;
  createdAt: string;
}

export interface SecurityStatusPayload {
  tiers: SecurityTierDescriptor[];
  level3Protection: {
    passcodeSource: 'env' | 'claimed' | 'unclaimed';
    needsInitialClaim: boolean;
    unlocked: boolean;
    expiresAt: string | null;
    actor: string | null;
    minPasscodeLength: number;
  };
  recentAudit: SecurityAuditRecord[];
}

export class SecurityGateError extends Error {
  constructor(
    message: string,
    public readonly statusCode: number,
  ) {
    super(message);
    this.name = 'SecurityGateError';
  }
}

interface VerifiedTokenPayload {
  jti: string;
  sub: string;
  tier: 3;
  iat: number;
  exp: number;
}

const IN_MEMORY_SESSION_SECRET = crypto.randomBytes(32);
const PLACEHOLDER_PASSCODE = 'MY_APIDACS_REMEDIATION_PASSCODE';
const SESSION_TTL_MS = 30 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 60 * 1000;
export const MIN_PASSCODE_LENGTH = 12;

function getSessionSecret(): Buffer {
  const configured = process.env.APIDACS_SESSION_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return crypto.createHash('sha256').update(configured).digest();
  }
  return IN_MEMORY_SESSION_SECRET;
}

function getEnvPasscode(): string | null {
  const val = process.env.APIDACS_REMEDIATION_PASSCODE?.trim();
  if (!val || val === PLACEHOLDER_PASSCODE) return null;
  return val;
}

function getEnvBootstrapToken(): string | null {
  const val = process.env.APIDACS_BOOTSTRAP_TOKEN?.trim();
  if (!val || val.length < 16) return null;
  return val;
}

function timingSafeEqualsText(a: string, b: string): boolean {
  const digestA = crypto.createHash('sha256').update(a).digest();
  const digestB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

function base64UrlEncode(input: Buffer | string): string {
  return Buffer.from(input).toString('base64url');
}

function base64UrlDecode(input: string): string {
  return Buffer.from(input, 'base64url').toString('utf8');
}

export class SecurityTierManager {
  private readonly dbPath: string;
  private readonly db: DatabaseSync;
  private readonly revokedTokens = new Set<string>();
  private bootstrapToken: string | null = null;
  private readonly bootstrapTokenFromEnv: boolean;

  constructor(workspaceRoot: string) {
    const apidacsDir = path.join(path.resolve(workspaceRoot), '.apidacs');
    ensureDir(apidacsDir);
    this.dbPath = path.join(apidacsDir, 'security.db');
    this.db = new DatabaseSync(this.dbPath);
    this.db.exec('PRAGMA journal_mode = WAL;');
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS security_credentials (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        password_hash TEXT NOT NULL,
        salt TEXT NOT NULL,
        updated_by TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS security_lockout (
        scope TEXT PRIMARY KEY,
        failed_attempts INTEGER NOT NULL DEFAULT 0,
        locked_until_ms INTEGER NOT NULL DEFAULT 0,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS security_audit (
        id TEXT PRIMARY KEY,
        tier INTEGER NOT NULL,
        actor TEXT NOT NULL,
        action TEXT NOT NULL,
        target_id TEXT,
        outcome TEXT NOT NULL,
        reason TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
    `);

    const envBoot = getEnvBootstrapToken();
    this.bootstrapTokenFromEnv = Boolean(envBoot);
    if (this.getPasscodeSource() === 'unclaimed') {
      this.bootstrapToken = envBoot || crypto.randomBytes(24).toString('base64url');
    }
  }

  public close(): void {
    this.db.close();
  }

  public getBootstrapToken(): string | null {
    return this.getPasscodeSource() === 'unclaimed' ? this.bootstrapToken : null;
  }

  public isBootstrapTokenConfiguredFromEnv(): boolean {
    return this.bootstrapTokenFromEnv;
  }

  public getPasscodeSource(): 'env' | 'claimed' | 'unclaimed' {
    if (getEnvPasscode()) return 'env';
    const row = this.db.prepare('SELECT id FROM security_credentials WHERE id = 1').get();
    return row ? 'claimed' : 'unclaimed';
  }

  public getStatus(authHeader?: string): SecurityStatusPayload {
    const source = this.getPasscodeSource();
    const verified = this.verifyBearerHeader(authHeader);
    const recentRows = verified
      ? (this.db
          .prepare('SELECT * FROM security_audit ORDER BY created_at DESC LIMIT 20')
          .all() as Array<Record<string, unknown>>)
      : [];

    return {
      tiers: SECURITY_TIERS,
      level3Protection: {
        passcodeSource: source,
        needsInitialClaim: source === 'unclaimed',
        unlocked: Boolean(verified),
        expiresAt: verified ? new Date(verified.exp).toISOString() : null,
        actor: verified ? verified.sub : null,
        minPasscodeLength: MIN_PASSCODE_LENGTH,
      },
      recentAudit: recentRows.map((r) => ({
        id: String(r.id),
        tier: Number(r.tier) as SecurityTierLevel,
        actor: String(r.actor),
        action: String(r.action),
        targetId: r.target_id ? String(r.target_id) : null,
        outcome: r.outcome as SecurityAuditRecord['outcome'],
        reason: String(r.reason),
        createdAt: String(r.created_at),
      })),
    };
  }

  private getLockoutState(scope: 'claim' | 'unlock'): { failedAttempts: number; lockedUntilMs: number } {
    const row = this.db
      .prepare('SELECT failed_attempts, locked_until_ms FROM security_lockout WHERE scope = ?')
      .get(scope) as { failed_attempts: number; locked_until_ms: number } | undefined;
    if (!row) return { failedAttempts: 0, lockedUntilMs: 0 };
    return {
      failedAttempts: Number(row.failed_attempts) || 0,
      lockedUntilMs: Number(row.locked_until_ms) || 0,
    };
  }

  private enforceNotLockedOut(scope: 'claim' | 'unlock', actor: string, action: string): void {
    const state = this.getLockoutState(scope);
    const nowMs = Date.now();
    if (nowMs < state.lockedUntilMs) {
      const waitSec = Math.ceil((state.lockedUntilMs - nowMs) / 1000);
      this.recordAudit(3, actor, action, null, 'BLOCKED', `Rate-limited ${scope} attempt.`);
      throw new SecurityGateError(`Too many failed attempts. Wait ${waitSec}s before trying again.`, 429);
    }
  }

  private recordFailedAttempt(scope: 'claim' | 'unlock'): void {
    const state = this.getLockoutState(scope);
    const nowMs = Date.now();
    let failedAttempts = state.failedAttempts + 1;
    let lockedUntilMs = 0;
    if (failedAttempts >= MAX_FAILED_ATTEMPTS) {
      lockedUntilMs = nowMs + LOCKOUT_MS;
      failedAttempts = 0;
    }
    this.db
      .prepare(
        `INSERT INTO security_lockout (scope, failed_attempts, locked_until_ms, updated_at)
         VALUES (?, ?, ?, ?)
         ON CONFLICT(scope) DO UPDATE SET
           failed_attempts = excluded.failed_attempts,
           locked_until_ms = excluded.locked_until_ms,
           updated_at = excluded.updated_at`,
      )
      .run(scope, failedAttempts, lockedUntilMs, new Date(nowMs).toISOString());
  }

  private clearLockout(scope: 'claim' | 'unlock'): void {
    this.db
      .prepare(
        `INSERT INTO security_lockout (scope, failed_attempts, locked_until_ms, updated_at)
         VALUES (?, 0, 0, ?)
         ON CONFLICT(scope) DO UPDATE SET
           failed_attempts = 0,
           locked_until_ms = 0,
           updated_at = excluded.updated_at`,
      )
      .run(scope, new Date().toISOString());
  }

  public claimInitialPasscode(
    passcode: string,
    actor = 'workspace-admin',
    bootstrapToken = '',
  ): { token: string; expiresAt: string } {
    this.enforceNotLockedOut('claim', actor, 'CLAIM_LEVEL3_PASSCODE');

    if (getEnvPasscode()) {
      throw new SecurityGateError('Level 3 passcode is already configured via server environment secrets.', 409);
    }

    const existingPre = this.db.prepare('SELECT COUNT(*) as c FROM security_credentials').get() as { c: number };
    if (existingPre.c > 0) {
      throw new SecurityGateError('Level 3 passcode has already been claimed on this workspace.', 409);
    }

    const expectedToken = this.bootstrapToken;
    const providedToken = String(bootstrapToken || '').trim();
    if (!expectedToken || !providedToken || !timingSafeEqualsText(providedToken, expectedToken)) {
      this.recordFailedAttempt('claim');
      this.recordAudit(
        3,
        actor,
        'CLAIM_LEVEL3_PASSCODE',
        null,
        'BLOCKED',
        'Invalid or missing bootstrap token during initial Level 3 claim.',
      );
      throw new SecurityGateError('Valid bootstrap token is required to claim the initial Level 3 passcode.', 403);
    }

    const trimmed = passcode.trim();
    if (trimmed.length < MIN_PASSCODE_LENGTH) {
      throw new SecurityGateError(`Passcode must be at least ${MIN_PASSCODE_LENGTH} characters long.`, 400);
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const derived = crypto.scryptSync(trimmed, salt, 64).toString('hex');
    const now = new Date().toISOString();

    this.db.exec('BEGIN IMMEDIATE;');
    try {
      const existing = this.db.prepare('SELECT COUNT(*) as c FROM security_credentials').get() as { c: number };
      if (existing.c > 0) {
        throw new SecurityGateError('Level 3 passcode has already been claimed on this workspace.', 409);
      }
      this.db
        .prepare(
          'INSERT INTO security_credentials (id, password_hash, salt, updated_by, updated_at) VALUES (1, ?, ?, ?, ?)',
        )
        .run(derived, salt, actor, now);
      this.db.exec('COMMIT;');
    } catch (err) {
      try {
        this.db.exec('ROLLBACK;');
      } catch {
        // Ignore rollback errors
      }
      throw err;
    }

    // Invalidate one-time bootstrap token and reset claim rate limit immediately
    this.bootstrapToken = null;
    this.clearLockout('claim');
    this.recordAudit(3, actor, 'CLAIM_LEVEL3_PASSCODE', null, 'SECURITY_EVENT', 'Initial Level 3 remediation passcode claimed.');
    return this.issueToken(actor);
  }

  public unlockWithPasscode(
    passcode: string,
    actor = 'workspace-operator',
  ): { token: string; expiresAt: string } {
    this.enforceNotLockedOut('unlock', actor, 'UNLOCK_LEVEL3');

    const source = this.getPasscodeSource();
    if (source === 'unclaimed') {
      throw new SecurityGateError('No Level 3 passcode has been claimed yet. Complete first-run passcode setup.', 409);
    }

    let valid = false;
    const candidate = passcode.trim();
    const envPass = getEnvPasscode();

    if (envPass) {
      valid = timingSafeEqualsText(candidate, envPass);
    } else {
      const row = this.db
        .prepare('SELECT password_hash, salt FROM security_credentials WHERE id = 1')
        .get() as { password_hash: string; salt: string } | undefined;
      if (row) {
        const expected = Buffer.from(row.password_hash, 'hex');
        const actual = crypto.scryptSync(candidate, row.salt, 64);
        if (expected.length === actual.length) {
          valid = crypto.timingSafeEqual(expected, actual);
        }
      }
    }

    if (!valid) {
      this.recordFailedAttempt('unlock');
      this.recordAudit(3, actor, 'UNLOCK_LEVEL3', null, 'BLOCKED', 'Invalid Level 3 passcode provided.');
      throw new SecurityGateError('Invalid Level 3 authorization passcode.', 401);
    }

    this.clearLockout('unlock');
    this.recordAudit(3, actor, 'UNLOCK_LEVEL3', null, 'SECURITY_EVENT', 'Level 3 remediation authorization unlocked.');
    return this.issueToken(actor);
  }

  public revokeBearerHeader(authHeader?: string): void {
    const verified = this.verifyBearerHeader(authHeader);
    if (verified) {
      this.revokedTokens.add(verified.jti);
      this.recordAudit(3, verified.sub, 'LOCK_LEVEL3', null, 'SECURITY_EVENT', 'Level 3 remediation authorization locked.');
    }
  }

  public verifyBearerHeader(authHeader?: string): VerifiedTokenPayload | null {
    if (!authHeader || typeof authHeader !== 'string') return null;
    if (!authHeader.startsWith('Bearer ')) return null;
    const token = authHeader.slice(7).trim();
    if (!token) return null;

    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [encodedPayload, encodedSig] = parts;
    if (!encodedPayload || !encodedSig) return null;

    const expectedSig = crypto
      .createHmac('sha256', getSessionSecret())
      .update(encodedPayload)
      .digest();
    let providedSig: Buffer;
    try {
      providedSig = Buffer.from(encodedSig, 'base64url');
    } catch {
      return null;
    }

    if (expectedSig.length !== providedSig.length) return null;
    if (!crypto.timingSafeEqual(expectedSig, providedSig)) return null;

    try {
      const parsed = JSON.parse(base64UrlDecode(encodedPayload)) as VerifiedTokenPayload;
      if (parsed.tier !== 3 || !parsed.jti || !parsed.exp || parsed.exp <= Date.now()) {
        return null;
      }
      if (this.revokedTokens.has(parsed.jti)) {
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  }

  public recordAudit(
    tier: SecurityTierLevel,
    actor: string,
    action: string,
    targetId: string | null,
    outcome: SecurityAuditRecord['outcome'],
    reason: string,
  ): void {
    const now = new Date().toISOString();
    const id = stableId('sec_aud', String(tier), action, now, Math.random().toString());
    this.db
      .prepare(
        `INSERT INTO security_audit (id, tier, actor, action, target_id, outcome, reason, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(id, tier, actor, action, targetId, outcome, reason, now);
  }

  private issueToken(sub: string): { token: string; expiresAt: string } {
    const iat = Date.now();
    const exp = iat + SESSION_TTL_MS;
    const payload: VerifiedTokenPayload = {
      jti: crypto.randomBytes(16).toString('hex'),
      sub,
      tier: 3,
      iat,
      exp,
    };
    const encodedPayload = base64UrlEncode(JSON.stringify(payload));
    const sig = crypto.createHmac('sha256', getSessionSecret()).update(encodedPayload).digest('base64url');
    return {
      token: `${encodedPayload}.${sig}`,
      expiresAt: new Date(exp).toISOString(),
    };
  }
}

export function getSecurityDbExists(workspaceRoot: string): boolean {
  return fs.existsSync(path.join(path.resolve(workspaceRoot), '.apidacs', 'security.db'));
}
