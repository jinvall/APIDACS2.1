export type InteractionMode = 'guided' | 'console' | 'assistant';

export interface WorkspaceEntry {
  id: string;
  name: string;
  rootPath: string;
  sourceType: 'builtin' | 'host-path' | 'uploaded-folder' | 'git-repo';
  sourceLabel: string;
  isBuiltin: boolean;
  isCopiedManaged: boolean;
  createdAt: string;
}

export interface ScanConfigPayload {
  presetId: 'full-audit' | 'fast-incremental' | 'ui-dataflow' | 'custom';
  scopeMode: 'entire-workspace' | 'selected-paths';
  includedPaths: string[];
  excludedPatterns: string[];
  extensions: string[];
  scanMode: 'FULL' | 'INCREMENTAL';
  maxFileSizeKb: number;
  respectGitignore: boolean;
  followSymlinks: boolean;
  autoInvestigate: boolean;
  runCompilerCheck: boolean;
  generateDocs: boolean;
  analyzers: {
    astDataFlow: boolean;
    uiBackendWiring: boolean;
    circularDeps: boolean;
    suppressions: boolean;
    testIntegrity: boolean;
    pythonScanner: boolean;
  };
  customPresets: Array<{
    id: string;
    name: string;
    description: string;
    config: Omit<ScanConfigPayload, 'customPresets' | 'updatedAt'>;
    createdAt: string;
  }>;
  updatedAt: string;
}

export interface OverviewPayload {
  activeTarget: string;
  activeWorkspace: WorkspaceEntry;
  workspaces: WorkspaceEntry[];
  scanConfig: ScanConfigPayload;
  project: {
    id: string;
    name: string;
    rootPath: string;
    enforcementMode: 'AUDIT' | 'MONITOR' | 'ENFORCEMENT';
  };
  git: {
    isGitRepo: boolean;
    branch: string;
    revision: string;
    dirty: boolean;
    changedFiles: string[];
  };
  compliance: {
    decision: 'PASS' | 'PASS_WITH_WARNINGS' | 'REVIEW_REQUIRED' | 'BLOCKED' | 'ANALYSIS_INCOMPLETE';
    exitCode: number;
    mode: string;
    evaluatedAt: string;
    summary: string;
    blockingReasons: string[];
    warnings: string[];
    reviewRequiredReasons: string[];
    incompleteReasons: string[];
    metrics: {
      totalFiles: number;
      totalVariables: number;
      totalFunctions: number;
      totalTypes: number;
      totalFeatures: number;
      totalEdges: number;
      openFindings: number;
      newRegressions: number;
      staleFindings: number;
      cyclesDetected: number;
    };
  };
  stateCounts: Record<string, number>;
  classificationCounts: Record<string, number>;
  recentScans: Array<{
    id: string;
    scan_mode: string;
    git_revision: string;
    git_branch: string;
    started_at: string;
    status: string;
    files_scanned: number;
    findings_count: number;
    summary: string;
  }>;
  artifacts: {
    cliBundlePath: string;
    cliBundleExists: boolean;
    cliBundleSizeBytes: number;
    nativeSeaBinaryPath: string;
    nativeSeaBinaryExists: boolean;
    nativeSeaBinarySizeBytes: number;
    installers: {
      universalZipExists: boolean;
      universalZipSizeBytes: number;
      debPackageExists: boolean;
      debPackageName: string | null;
      debPackageSizeBytes: number;
      iconsPresent: {
        windowsIco: boolean;
        macosIcns: boolean;
        linuxPng: boolean;
      };
    };
    releasePackages: {
      dirExists: boolean;
      version: string;
      artifacts: Array<{
        filename: string;
        platform: 'Linux' | 'Windows' | 'macOS' | 'Cross-Platform' | 'Manifest';
        sizeBytes: number;
        sha256: string;
      }>;
      sha256SumsExists: boolean;
      releaseNotesExists: boolean;
    };
    hostPlatform: {
      os: string;
      arch: string;
      nodeVersion: string;
      hostname: string;
    };
    targets: Array<{
      os: 'Windows' | 'macOS' | 'Linux';
      arch: string;
      binaryName: string;
      launcherCommand: string;
      seaTarget: string;
      status: string;
    }>;
  };
  recommendations?: ProjectRecommendationsPayload;
  entitlements?: EntitlementStatusPayload;
  workspaceHints?: {
    hasVendoredApidacsDir: boolean;
    vendoredApidacsOnly: boolean;
  };
}

export type SigningProfile =
  | 'UNSIGNED'
  | 'CI_GPG_SIGNING'
  | 'CI_APPLE_NOTARIZATION'
  | 'CI_AUTHENTICODE';

export interface ReleaseIdentityConfig {
  version: string;
  maintainerName: string;
  maintainerEmail: string;
  bundleId: string;
  repository: string;
  defaultOperator: string;
  defaultApprover: string;
  signingProfile: SigningProfile;
  updatedAt: string;
}

export interface ReleaseSettingsPayload {
  config: ReleaseIdentityConfig;
  integrations: {
    geminiApiKeyConfigured: boolean;
    ciSigningSecretHint: string;
  };
}

export interface ChatMetaPayload {
  geminiConfigured: boolean;
  defaultModel: 'gemini-4-hydrogen' | 'gemini-3.1-flash-lite' | 'gemini-4-neon' | 'gemini-4-carbon';
  models: Array<{
    id: 'gemini-4-hydrogen' | 'gemini-3.1-flash-lite' | 'gemini-4-neon' | 'gemini-4-carbon';
    label: string;
    tier: 'Standard' | 'Fast' | 'Paid';
    bestFor: string;
  }>;
  roles: Array<{
    id: string;
    label: string;
    description: string;
    recommendedModel: 'gemini-4-hydrogen' | 'gemini-3.1-flash-lite' | 'gemini-4-neon' | 'gemini-4-carbon';
  }>;
}

export interface FindingItem {
  id: string;
  projectId: string;
  analyzerId: string;
  ruleId: string;
  category: string;
  message: string;
  filePath: string;
  symbol: string | null;
  line: number;
  severity: 'INFO' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  blocking: boolean;
  lifecycleState: string;
  primaryClassification: string | null;
  confidence: string | null;
  impactCategory: string | null;
  disposition: string | null;
  evidenceFreshness: string;
  firstSeenAt: string;
  lastSeenAt: string;
  notObservedInLatestScan: boolean;
  reopenCount: number;
  inBaseline: boolean;
  hasDeepInvestigation?: boolean;
  hasSuggestedFixes?: boolean;
  suggestedFixCount?: number;
}

export type ProductTier = 'FREE' | 'PAID_TIER_1' | 'PAID_TIER_2';

export type EntitlementCapability =
  | 'FREE_AUDIT'
  | 'DETAILED_INVESTIGATION'
  | 'DEPENDENCY_IMPACT_ANALYSIS'
  | 'SUGGESTED_FIX_GENERATION'
  | 'REMEDIATION_EXECUTION'
  | 'POST_REMEDIATION_VERIFICATION';

export interface PlanPricingSpec {
  tier: ProductTier;
  monthlyPriceUsd: number;
  annualDiscountPercent: number;
  annualMonthlyPriceUsd: number;
  annualTotalUsd: number;
}

export interface WorkspaceSubscriptionItem {
  workspaceId: string;
  tier: ProductTier;
  status: 'NONE' | 'ACTIVE' | 'TRIALING' | 'PAST_DUE' | 'CANCELED' | 'EXPIRED';
  billingInterval: 'monthly' | 'annual';
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  lastEventId: string | null;
  updatedAt: string;
}

export interface EntitlementStatusPayload {
  currentTier: ProductTier;
  tierName: string;
  source: 'env' | 'subscription' | 'override' | 'default';
  capabilities: Record<EntitlementCapability, boolean>;
  requiredTierForCapability: Record<EntitlementCapability, ProductTier>;
  tiers: Array<{
    id: ProductTier;
    name: string;
    tagline: string;
    capabilities: EntitlementCapability[];
    features: string[];
    pricing?: PlanPricingSpec;
  }>;
  billingConfigured: boolean;
  webhookConfigured?: boolean;
  billingNotice: string;
  checkoutUrls?: {
    PAID_TIER_1: string | null;
    PAID_TIER_2: string | null;
  };
  subscription?: WorkspaceSubscriptionItem | null;
}

export interface FixDiffLine {
  type: 'context' | 'add' | 'remove';
  oldLineNumber: number | null;
  newLineNumber: number | null;
  content: string;
}

export interface FixDiffHunk {
  oldStart: number;
  oldLines: number;
  newStart: number;
  newLines: number;
  lines: FixDiffLine[];
}

export interface FixFileChange {
  filePath: string;
  originalSha256: string;
  proposedSha256: string;
  originalContext: string;
  proposedContent: string;
  startLine: number;
  endLine: number;
  hunks: FixDiffHunk[];
  unifiedDiff: string;
  additions: number;
  deletions: number;
}

export interface FixValidationResult {
  status: 'PENDING' | 'VALID' | 'INVALID' | 'STALE' | 'MANUAL_REQUIRED' | 'APPLIED' | 'ROLLED_BACK';
  valid: boolean;
  checkedAt: string;
  checks: Array<{ name: string; passed: boolean; details: string }>;
  blockingErrors: string[];
  warnings: string[];
}

export type FixProposalStatus =
  | 'PENDING_INVESTIGATION'
  | 'GENERATING'
  | 'READY_FOR_REVIEW'
  | 'VALIDATION_FAILED'
  | 'PROPOSED'
  | 'APPROVED'
  | 'REJECTED'
  | 'APPLIED'
  | 'VERIFICATION_PENDING'
  | 'VERIFIED'
  | 'ROLLED_BACK'
  | 'FAILED';

export interface FixProposalRevisionItem {
  id: string;
  projectId: string;
  findingId: string;
  proposalId: string;
  revision: number;
  status: FixProposalStatus;
  validationStatus: FixValidationResult['status'];
  unifiedDiff: string;
  affectedFiles: string[];
  baselineHashes: Array<{ filePath: string; sha256: string }>;
  actor: string;
  reason: string;
  createdAt: string;
}

export interface FixProposalItem {
  id: string;
  projectId: string;
  findingId: string;
  providerId: string;
  title: string;
  category: string;
  affectedFiles: string[];
  changes: FixFileChange[];
  originalContext: string;
  proposedReplacement: string;
  unifiedDiff: string;
  explanation: string;
  expectedOutcome: string;
  potentialSideEffects: string[];
  dependentComponents: string[];
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  confidenceScore: number;
  validationStatus: FixValidationResult['status'];
  validationResult: FixValidationResult | null;
  manualInterventionRequired: boolean;
  manualGuidance: string | null;
  status: FixProposalStatus;
  approvedBy: string | null;
  approvedAt: string | null;
  rejectedBy: string | null;
  rejectedAt: string | null;
  rejectionReason: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface FixVerificationReportItem {
  verifiedAt: string;
  scanId: string;
  originalFindingId: string;
  originalFindingResolved: boolean;
  remainingFindingsCount: number;
  newlyIntroducedIssues: Array<{
    id: string;
    ruleId: string;
    severity: string;
    filePath: string;
    line: number;
    message: string;
  }>;
  overallStatus: 'VERIFIED_RESOLVED' | 'STILL_PRESENT' | 'REGRESSION_DETECTED';
  summary: string;
}

export interface FixExecutionBackupItem {
  filePath: string;
  existed: boolean;
  originalSha256: string;
  appliedSha256: string;
  restoredSha256?: string | null;
  restoreVerified?: boolean;
}

export interface FixExecutionItem {
  id: string;
  projectId: string;
  findingId: string;
  proposalId: string;
  actor: string;
  authorizationRef: string;
  status: 'APPLIED' | 'ROLLED_BACK' | 'FAILED';
  affectedFiles: string[];
  backups?: FixExecutionBackupItem[];
  appliedAt: string;
  rolledBackAt: string | null;
  rolledBackBy: string | null;
  rollbackReason: string | null;
  restoreVerified?: boolean;
  verificationRunId: string | null;
  verificationReport: FixVerificationReportItem | null;
  errorMessage: string | null;
}

export interface FixHistoryEventItem {
  id: string;
  findingId: string;
  proposalId: string | null;
  executionId: string | null;
  action: string;
  actor: string;
  details: string;
  createdAt: string;
}

export interface FixBundlePayload {
  proposals: FixProposalItem[];
  executions: FixExecutionItem[];
  history: FixHistoryEventItem[];
  revisions?: FixProposalRevisionItem[];
}

export interface InvestigationStageItem {
  id: string;
  investigationId: string;
  findingId: string;
  stageOrder: number;
  stageKey: string;
  stageName: string;
  status: 'COMPLETED' | 'FAILED' | 'SKIPPED';
  findings: string[];
  sourceRefs: string[];
  errors: string[];
  limitations: string[];
  metadata: Record<string, unknown>;
  completedAt: string;
}

export interface DetailedInvestigationPayload {
  findingId: string;
  generatedAt: string;
  investigationStatus?: 'COMPLETED' | 'INCOMPLETE' | 'NOT_RUN';
  stages?: InvestigationStageItem[];
  affectedModules?: string[];
  fullTechnicalDescription: string;
  rootCauseInvestigation: string;
  location: {
    filePath: string;
    line: number;
    column: number;
    symbol: string | null;
  };
  sourceContext: {
    filePath: string;
    startLine: number;
    endLine: number;
    targetLine: number;
    fileSha256: string;
    lines: Array<{
      lineNumber: number;
      content: string;
      isTarget: boolean;
    }>;
  } | null;
  sourceContextNote: string | null;
  upstreamDependencies: Array<{
    direction: 'upstream' | 'downstream';
    sourceLabel: string;
    targetLabel: string;
    edgeType: string;
    filePath: string;
    line: number;
    confidence: string;
    discoveryMethod: string;
  }>;
  downstreamDependencies: Array<{
    direction: 'upstream' | 'downstream';
    sourceLabel: string;
    targetLabel: string;
    edgeType: string;
    filePath: string;
    line: number;
    confidence: string;
    discoveryMethod: string;
  }>;
  relatedFindings: Array<{
    id: string;
    ruleId: string;
    severity: string;
    filePath: string;
    line: number;
    symbol: string | null;
    relationship: string;
  }>;
  possibleCommonCauses: string[];
  severityAssessment: {
    severity: string;
    blocking: boolean;
    rationale: string;
  };
  confidenceAssessment: {
    level: string;
    rationale: string;
  };
  whyItMatters: string;
  supportingEvidence: Array<{
    id: string;
    evidenceType: string;
    collectionMethod: string;
    locationOrSymbol: string;
    observation: string;
    stance: string;
    confidence: string;
    limitations: string | null;
  }>;
  explanatoryRemediation: {
    isExecutableFix: false;
    summary: string;
    recommendedSteps: string[];
    caution: string;
  };
  impactRecords: Array<Record<string, unknown>>;
  investigationRuns: Array<Record<string, unknown>>;
}

export interface FindingDetailPayload {
  finding: FindingItem;
  entitlements?: EntitlementStatusPayload;
  investigations: Array<Record<string, unknown>>;
  evidence: Array<Record<string, unknown>>;
  impact: Array<Record<string, unknown>>;
  detailedInvestigation?: DetailedInvestigationPayload | null;
  fixes?: FixBundlePayload | null;
  plans: Array<Record<string, unknown>>;
  approvals: Array<Record<string, unknown>>;
  verifications: Array<Record<string, unknown>>;
  verificationResults: Array<Record<string, unknown>>;
  regressions: Array<Record<string, unknown>>;
  closures: Array<Record<string, unknown>>;
  history: Array<Record<string, unknown>>;
  recommendations?: FindingRecommendationsPayload;
}

export interface SelfTestPayload {
  executedAt: string;
  platform: string;
  total: number;
  passed: number;
  failed: number;
  results: Array<{
    id: string;
    title: string;
    specRef: string;
    passed: boolean;
    isSyntheticFixture: boolean;
    details: string;
    durationMs: number;
  }>;
}

export interface DriveInfoItem {
  id: string;
  label: string;
  path: string;
  kind: 'workspace' | 'home' | 'root' | 'mount' | 'drive' | 'temp';
  filesystem?: string;
  totalBytes?: number;
  freeBytes?: number;
}

export interface FsEntryItem {
  name: string;
  path: string;
  kind: 'dir' | 'file';
  sizeBytes: number;
  modifiedAt: string;
  extension: string;
  isHidden: boolean;
  isProjectRoot: boolean;
}

export interface BrowseResultPayload {
  currentPath: string;
  parentPath: string | null;
  entries: FsEntryItem[];
  isProjectRoot: boolean;
  projectMarkers: string[];
}

export interface WorkspaceTreeNodeItem {
  name: string;
  relativePath: string;
  kind: 'dir' | 'file';
  sizeBytes?: number;
  extension?: string;
  children?: WorkspaceTreeNodeItem[];
}

export interface ScanPresetItem {
  id: 'full-audit' | 'fast-incremental' | 'ui-dataflow';
  name: string;
  description: string;
  patch: Partial<ScanConfigPayload>;
}

export interface ProcessingLogEntryItem {
  id?: string;
  scanId: string;
  seq: number;
  timestamp: string;
  phase:
    | 'DISCOVERY'
    | 'FILTERING'
    | 'PARSING'
    | 'DATA_FLOW'
    | 'DEPENDENCY_GRAPH'
    | 'LIFECYCLE'
    | 'INVESTIGATION'
    | 'DOCS'
    | 'GATE'
    | 'SYSTEM';
  level: 'DEBUG' | 'INFO' | 'WARN' | 'ERROR' | 'SUCCESS';
  filePath?: string | null;
  durationMs?: number | null;
  message: string;
  details?: Record<string, unknown> | null;
}

export interface ScanRunItem {
  id: string;
  scan_mode: string;
  git_branch: string;
  git_revision: string;
  started_at: string;
  status: string;
  files_scanned: number;
  findings_count: number;
  summary: string;
}

export type SecurityTierLevel = 1 | 2 | 3;

export interface SecurityTierDescriptor {
  level: SecurityTierLevel;
  name: string;
  invasive: boolean;
  requiresUnlock: boolean;
  description: string;
  capabilities: string[];
}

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
    minPasscodeLength?: number;
  };
  recentAudit: SecurityAuditRecord[];
}

export type RecommendationPriority = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export interface SuggestedNextMove {
  id: string;
  priority: RecommendationPriority;
  category:
    | 'SECURITY'
    | 'REMEDIATION'
    | 'VERIFICATION'
    | 'LIFECYCLE'
    | 'ARCHITECTURE'
    | 'TESTING'
    | 'GOVERNANCE'
    | 'HYGIENE';
  title: string;
  description: string;
  rationale: string;
  actionLabel: string;
  actionType:
    | 'UNLOCK_LEVEL3'
    | 'OPEN_FINDINGS'
    | 'OPEN_FINDING'
    | 'AUTO_REMEDIATE_BATCH'
    | 'RUN_SCAN'
    | 'OPEN_ARCHITECTURE'
    | 'OPEN_DOCS'
    | 'OPEN_ACCEPTANCE'
    | 'OPEN_CONFIG'
    | 'OPEN_EXECUTABLES'
    | 'SET_MODE'
    | 'ASK_ASSISTANT'
    | 'OPEN_BILLING';
  targetFindingId?: string;
  targetMode?: 'AUDIT' | 'MONITOR' | 'ENFORCEMENT';
  targetTier?: ProductTier;
  automated?: boolean;
  requiresLevel3?: boolean;
  requiresTier2?: boolean;
  affectedCount?: number;
}

export interface ProjectRecommendationsPayload {
  generatedAt: string;
  primaryNextMove: SuggestedNextMove;
  suggestions: SuggestedNextMove[];
  summary: {
    totalOpen: number;
    blockingOrHighCount: number;
    resolvedReadyToCloseCount: number;
    staleCount: number;
    reopenedCount: number;
    exportedUnreferencedCount: number;
    autoRemediableRulesCount: number;
  };
}

export interface FindingNextMove {
  id: string;
  priority: RecommendationPriority;
  title: string;
  description: string;
  actionLabel: string;
  actionType:
    | 'AUTO_REMEDIATE_CLOSE'
    | 'AUTO_CLOSE_RESOLVED'
    | 'VERIFY_AND_CLOSE'
    | 'ROLLBACK_EXECUTION'
    | 'REINVESTIGATE'
    | 'GENERATE_FIXES'
    | 'CLOSE_RETAIN_EXTERNAL'
    | 'CLOSE_RETAIN_INTENTIONAL'
    | 'CLOSE_FALSE_POSITIVE'
    | 'CREATE_PLAN'
    | 'UNLOCK_LEVEL3'
    | 'REOPEN';
  automated: boolean;
  requiresLevel3: boolean;
  requiresTier2: boolean;
  proposalId?: string;
  executionId?: string;
  classification?: string;
  disposition?: string;
  rationale?: string;
}

export interface FindingRecommendationsPayload {
  primaryNextMove: FindingNextMove;
  alternatives: FindingNextMove[];
  canAutoRemediate: boolean;
  canAutoCloseResolved: boolean;
  autoApplyProposalId: string | null;
}

export interface AutoRemediateStep {
  step: string;
  ok: boolean;
  details: string;
}

export interface AutoRemediateResult {
  findingId: string;
  status:
    | 'REMEDIATED_AND_CLOSED'
    | 'AUTO_CLOSED_RESOLVED'
    | 'AUTO_CLOSED_NO_CHANGE'
    | 'ROLLED_BACK_ON_FAILURE'
    | 'MANUAL_REQUIRED'
    | 'ALREADY_CLOSED';
  summary: string;
  closureId: string | null;
  proposalId: string | null;
  executionId: string | null;
  rolledBack: boolean;
  report: FixVerificationReportItem | null;
  steps: AutoRemediateStep[];
}

export interface AutoRemediateBatchResult {
  attempted: number;
  closedCount: number;
  rolledBackCount: number;
  manualRequiredCount: number;
  failedCount: number;
  results: Array<AutoRemediateResult | { findingId: string; status: 'FAILED'; summary: string }>;
}


