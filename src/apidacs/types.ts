export enum LifecycleState {
  NEW = 'NEW',
  REGISTERED = 'REGISTERED',
  PENDING = 'PENDING',
  INVESTIGATING = 'INVESTIGATING',
  INVESTIGATED = 'INVESTIGATED',
  REVIEW_REQUIRED = 'REVIEW_REQUIRED',
  APPROVED = 'APPROVED',
  REMEDIATION_PLANNED = 'REMEDIATION_PLANNED',
  REMEDIATION_IN_PROGRESS = 'REMEDIATION_IN_PROGRESS',
  VERIFICATION_PENDING = 'VERIFICATION_PENDING',
  VERIFYING = 'VERIFYING',
  RESOLUTION_VALIDATION = 'RESOLUTION_VALIDATION',
  CLOSED = 'CLOSED',
  STALE = 'STALE',
  REOPENED = 'REOPENED',
  BLOCKED = 'BLOCKED',
  DEFERRED = 'DEFERRED',
}

export enum PrimaryClassification {
  CONFIRMED_UNUSED = 'CONFIRMED_UNUSED',
  DISCONNECTED_DATA_FLOW = 'DISCONNECTED_DATA_FLOW',
  INCOMPLETE_IMPLEMENTATION = 'INCOMPLETE_IMPLEMENTATION',
  INDIRECTLY_CONSUMED = 'INDIRECTLY_CONSUMED',
  FRAMEWORK_MANAGED = 'FRAMEWORK_MANAGED',
  EXTERNAL_CONTRACT = 'EXTERNAL_CONTRACT',
  INTENTIONALLY_UNUSED = 'INTENTIONALLY_UNUSED',
  OBSOLETE = 'OBSOLETE',
  FALSE_POSITIVE = 'FALSE_POSITIVE',
  UNRESOLVED = 'UNRESOLVED',
}

export enum ConfidenceLevel {
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW',
  INSUFFICIENT = 'INSUFFICIENT',
}

export enum RelationshipConfidence {
  CONFIRMED = 'CONFIRMED',
  STRONG = 'STRONG',
  INFERRED = 'INFERRED',
  UNKNOWN = 'UNKNOWN',
  CONTRADICTORY = 'CONTRADICTORY',
}

export enum ImpactCategory {
  NONE_DEMONSTRATED = 'NONE_DEMONSTRATED',
  POTENTIAL = 'POTENTIAL',
  LOCALIZED = 'LOCALIZED',
  FEATURE_LEVEL = 'FEATURE_LEVEL',
  CROSS_COMPONENT = 'CROSS_COMPONENT',
  SYSTEM_WIDE = 'SYSTEM_WIDE',
  UNKNOWN = 'UNKNOWN',
}

export enum ChangeImpactSeverity {
  LOW = 'LOW',
  MODERATE = 'MODERATE',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
  UNKNOWN = 'UNKNOWN',
}

export enum Disposition {
  FIX_REQUIRED = 'FIX_REQUIRED',
  REMOVE_APPROVED = 'REMOVE_APPROVED',
  RETAIN_INTENTIONAL = 'RETAIN_INTENTIONAL',
  RETAIN_EXTERNAL = 'RETAIN_EXTERNAL',
  RETAIN_FRAMEWORK = 'RETAIN_FRAMEWORK',
  FALSE_POSITIVE_ACCEPTED = 'FALSE_POSITIVE_ACCEPTED',
  NO_CHANGE_REQUIRED = 'NO_CHANGE_REQUIRED',
  FURTHER_INVESTIGATION = 'FURTHER_INVESTIGATION',
  DEFERRED = 'DEFERRED',
}

export enum VariableLifecycleStage {
  DECLARED = 'DECLARED',
  INITIALIZED = 'INITIALIZED',
  ASSIGNED = 'ASSIGNED',
  READ = 'READ',
  PROPAGATED = 'PROPAGATED',
  TRANSFORMED = 'TRANSFORMED',
  CONSUMED = 'CONSUMED',
  VERIFIED = 'VERIFIED',
  DISCONNECTED = 'DISCONNECTED',
  UNRESOLVED = 'UNRESOLVED',
  OBSOLETE = 'OBSOLETE',
}

export enum FeatureStatus {
  PLANNED = 'PLANNED',
  PARTIALLY_IMPLEMENTED = 'PARTIALLY_IMPLEMENTED',
  IMPLEMENTED = 'IMPLEMENTED',
  INTEGRATED = 'INTEGRATED',
  VERIFIED = 'VERIFIED',
  BROKEN = 'BROKEN',
  BLOCKED = 'BLOCKED',
  DEPRECATED = 'DEPRECATED',
}

export enum EnforcementMode {
  AUDIT = 'AUDIT',
  MONITOR = 'MONITOR',
  ENFORCEMENT = 'ENFORCEMENT',
}

export enum ComplianceDecision {
  PASS = 'PASS',
  PASS_WITH_WARNINGS = 'PASS_WITH_WARNINGS',
  REVIEW_REQUIRED = 'REVIEW_REQUIRED',
  BLOCKED = 'BLOCKED',
  ANALYSIS_INCOMPLETE = 'ANALYSIS_INCOMPLETE',
}

export enum VerificationCategory {
  STATIC_ANALYSIS = 'STATIC_ANALYSIS',
  COMPILATION = 'COMPILATION',
  UNIT = 'UNIT',
  INTEGRATION = 'INTEGRATION',
  UI = 'UI',
  E2E = 'E2E',
  DEVICE_PLATFORM = 'DEVICE_PLATFORM',
  RUNTIME = 'RUNTIME',
  PERFORMANCE = 'PERFORMANCE',
  REGRESSION = 'REGRESSION',
}

export enum EvidenceFreshness {
  CURRENT = 'CURRENT',
  STALE = 'STALE',
  INVALIDATED = 'INVALIDATED',
  UNVERIFIED = 'UNVERIFIED',
}

export enum Severity {
  INFO = 'INFO',
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
}

export const VALID_STATE_TRANSITIONS: Record<LifecycleState, LifecycleState[]> = {
  [LifecycleState.NEW]: [LifecycleState.REGISTERED, LifecycleState.PENDING],
  [LifecycleState.REGISTERED]: [LifecycleState.PENDING, LifecycleState.INVESTIGATING],
  [LifecycleState.PENDING]: [LifecycleState.INVESTIGATING, LifecycleState.BLOCKED, LifecycleState.DEFERRED],
  [LifecycleState.INVESTIGATING]: [LifecycleState.INVESTIGATED, LifecycleState.BLOCKED, LifecycleState.PENDING],
  [LifecycleState.INVESTIGATED]: [
    LifecycleState.REVIEW_REQUIRED,
    LifecycleState.REMEDIATION_PLANNED,
    LifecycleState.APPROVED,
    LifecycleState.RESOLUTION_VALIDATION,
    LifecycleState.DEFERRED,
    LifecycleState.BLOCKED,
    LifecycleState.STALE,
  ],
  [LifecycleState.REVIEW_REQUIRED]: [
    LifecycleState.APPROVED,
    LifecycleState.REMEDIATION_PLANNED,
    LifecycleState.INVESTIGATING,
    LifecycleState.DEFERRED,
    LifecycleState.BLOCKED,
    LifecycleState.RESOLUTION_VALIDATION,
  ],
  [LifecycleState.REMEDIATION_PLANNED]: [
    LifecycleState.APPROVED,
    LifecycleState.REVIEW_REQUIRED,
    LifecycleState.DEFERRED,
    LifecycleState.BLOCKED,
  ],
  [LifecycleState.APPROVED]: [
    LifecycleState.REMEDIATION_IN_PROGRESS,
    LifecycleState.RESOLUTION_VALIDATION,
    LifecycleState.VERIFICATION_PENDING,
    LifecycleState.DEFERRED,
  ],
  [LifecycleState.REMEDIATION_IN_PROGRESS]: [
    LifecycleState.VERIFICATION_PENDING,
    LifecycleState.VERIFYING,
    LifecycleState.BLOCKED,
    LifecycleState.REVIEW_REQUIRED,
  ],
  [LifecycleState.VERIFICATION_PENDING]: [
    LifecycleState.VERIFYING,
    LifecycleState.REMEDIATION_IN_PROGRESS,
    LifecycleState.BLOCKED,
  ],
  [LifecycleState.VERIFYING]: [
    LifecycleState.RESOLUTION_VALIDATION,
    LifecycleState.REMEDIATION_IN_PROGRESS,
    LifecycleState.REVIEW_REQUIRED,
    LifecycleState.BLOCKED,
  ],
  [LifecycleState.RESOLUTION_VALIDATION]: [
    LifecycleState.CLOSED,
    LifecycleState.REMEDIATION_IN_PROGRESS,
    LifecycleState.INVESTIGATING,
    LifecycleState.REVIEW_REQUIRED,
  ],
  [LifecycleState.CLOSED]: [LifecycleState.REOPENED, LifecycleState.STALE],
  [LifecycleState.STALE]: [
    LifecycleState.INVESTIGATING,
    LifecycleState.REOPENED,
    LifecycleState.PENDING,
  ],
  [LifecycleState.REOPENED]: [
    LifecycleState.PENDING,
    LifecycleState.INVESTIGATING,
    LifecycleState.BLOCKED,
  ],
  [LifecycleState.BLOCKED]: [
    LifecycleState.PENDING,
    LifecycleState.INVESTIGATING,
    LifecycleState.DEFERRED,
    LifecycleState.REVIEW_REQUIRED,
  ],
  [LifecycleState.DEFERRED]: [
    LifecycleState.PENDING,
    LifecycleState.INVESTIGATING,
    LifecycleState.REVIEW_REQUIRED,
  ],
};

export interface SourceFileRecord {
  id: string;
  projectId: string;
  path: string;
  language: string;
  sha256: string;
  lineCount: number;
  sizeBytes: number;
  isTest: boolean;
  isConfig: boolean;
  isGenerated: boolean;
  lastScannedAt: string;
}

export interface VariableRecord {
  id: string;
  projectId: string;
  name: string;
  filePath: string;
  scope: string;
  line: number;
  column: number;
  typeAnnotation: string;
  visibility: string;
  mutability: 'const' | 'let' | 'var' | 'property' | 'param';
  initialValue: string | null;
  initLocations: string[];
  assignLocations: string[];
  readLocations: string[];
  logOnlyReads: string[];
  passedToCalls: string[];
  transformations: string[];
  destinations: string[];
  intendedConsumer: string | null;
  actualConsumer: string | null;
  relatedFunctions: string[];
  relatedFeatures: string[];
  lifecycleStage: VariableLifecycleStage;
  confidence: RelationshipConfidence;
}

export interface FunctionRecord {
  id: string;
  projectId: string;
  name: string;
  filePath: string;
  declaringScope: string;
  line: number;
  visibility: string;
  parameters: Array<{ name: string; type: string; used: boolean }>;
  returnType: string;
  callers: string[];
  callees: string[];
  hasSideEffects: boolean;
  isExported: boolean;
  isFrameworkHook: boolean;
  ignoresConfigParam: boolean;
  returnValueDiscardedCount: number;
  testReferences: string[];
  verificationStatus: string;
}

export interface TypeRecord {
  id: string;
  projectId: string;
  name: string;
  kind: 'class' | 'interface' | 'type' | 'enum' | 'struct';
  filePath: string;
  line: number;
  isExported: boolean;
  extendsList: string[];
  implementsList: string[];
  members: Array<{ name: string; type: string; optional: boolean }>;
  consumers: string[];
}

export interface FeatureRecord {
  id: string;
  projectId: string;
  name: string;
  screenOrComponent: string;
  filePath: string;
  line: number;
  controlId: string;
  eventHandler: string;
  controllerOrHook: string;
  serviceOrEndpoint: string | null;
  backendOperation: string | null;
  dataSource: string | null;
  status: FeatureStatus;
  errorHandling: boolean;
  testCoverage: string[];
  notes: string;
}

export interface DependencyEdge {
  id: string;
  projectId: string;
  sourceId: string;
  sourceLabel: string;
  targetId: string;
  targetLabel: string;
  edgeType:
    | 'FILE_IMPORT'
    | 'DATA_FLOW'
    | 'FUNCTION_CALL'
    | 'TYPE_REFERENCE'
    | 'UI_TO_BACKEND'
    | 'TEST_COVERS'
    | 'CONFIG_BINDING';
  filePath: string;
  line: number;
  confidence: RelationshipConfidence;
  discoveryMethod: string;
  lastVerifiedAt: string;
}

export interface RawDiagnostic {
  analyzerId: string;
  analyzerVersion: string;
  ruleId: string;
  category: string;
  message: string;
  filePath: string;
  symbol: string | null;
  line: number;
  column: number;
  severity: Severity;
  blocking: boolean;
  fingerprint: string;
  structuralKey: string;
  payload: Record<string, unknown>;
  relatedElementId?: string | null;
}

export interface FindingSummary {
  id: string;
  projectId: string;
  analyzerId: string;
  ruleId: string;
  category: string;
  message: string;
  filePath: string;
  symbol: string | null;
  line: number;
  severity: Severity;
  blocking: boolean;
  lifecycleState: LifecycleState;
  primaryClassification: PrimaryClassification | null;
  confidence: ConfidenceLevel | null;
  impactCategory: ImpactCategory | null;
  disposition: Disposition | null;
  evidenceFreshness: EvidenceFreshness;
  firstSeenAt: string;
  lastSeenAt: string;
  lastObservedScanId: string;
  notObservedInLatestScan: boolean;
  reopenCount: number;
  inBaseline: boolean;
}

export interface InvestigationEvidenceRecord {
  id: string;
  findingId: string;
  investigationId: string;
  evidenceType: string;
  artifactRef: string;
  revision: string;
  locationOrSymbol: string;
  observation: string;
  stance: 'SUPPORTS' | 'CONTRADICTS' | 'CONTEXT';
  collectionMethod: string;
  timestamp: string;
  confidence: ConfidenceLevel;
  limitations: string | null;
}

export interface RemediationPlanRecord {
  id: string;
  findingId: string;
  investigationId: string;
  revision: number;
  rootCause: string;
  affectedFiles: string[];
  affectedSymbols: string[];
  affectedFeatures: string[];
  intendedBehavior: string;
  currentBehavior: string;
  requiredBehavior: string;
  proposedChanges: string;
  dependencyImpact: string;
  compatibilityNotes: string;
  risksAndSideEffects: string;
  requiredTests: string[];
  rollbackStrategy: string;
  approvalScope: string;
  createdAt: string;
  status: 'DRAFT' | 'APPROVED' | 'EXECUTED' | 'REJECTED';
}

export interface ComplianceEvaluation {
  decision: ComplianceDecision;
  exitCode: 0 | 1 | 2 | 3;
  mode: EnforcementMode;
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
}

export type ProcessingLogPhase =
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

export type ProcessingLogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR' | 'SUCCESS';

export interface ProcessingLogInput {
  phase: ProcessingLogPhase;
  level: ProcessingLogLevel;
  message: string;
  filePath?: string | null;
  durationMs?: number | null;
  details?: Record<string, unknown> | null;
  timestamp?: string;
}

export interface ProcessingLogRecord {
  id: string;
  projectId: string;
  scanId: string;
  seq: number;
  timestamp: string;
  phase: ProcessingLogPhase;
  level: ProcessingLogLevel;
  filePath: string | null;
  durationMs: number | null;
  message: string;
  details: Record<string, unknown> | null;
}

// ============================================================================
// Detailed Investigation & Suggested Fix Engine Models
// ============================================================================

export type FixCategory =
  | 'DEPENDENCY_PACKAGE_CONFIG'
  | 'MISSING_OR_INCORRECT_IMPORT'
  | 'TYPE_INTERFACE_INCONSISTENCY'
  | 'CONFIGURATION_ERROR'
  | 'BROKEN_DEPENDENCY_REFERENCE'
  | 'PROJECT_STRUCTURE_INTEGRITY'
  | 'BUILD_COMPILATION';

export type FixRiskLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export type FixValidationStatus =
  | 'PENDING'
  | 'VALID'
  | 'INVALID'
  | 'STALE'
  | 'MANUAL_REQUIRED'
  | 'APPLIED'
  | 'ROLLED_BACK';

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

export interface FixProposalRevisionRecord {
  id: string;
  projectId: string;
  findingId: string;
  proposalId: string;
  revision: number;
  status: FixProposalStatus;
  validationStatus: FixValidationStatus;
  unifiedDiff: string;
  affectedFiles: string[];
  baselineHashes: Array<{ filePath: string; sha256: string }>;
  actor: string;
  reason: string;
  createdAt: string;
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

export interface FixValidationCheck {
  name: string;
  passed: boolean;
  details: string;
}

export interface FixValidationResult {
  status: FixValidationStatus;
  valid: boolean;
  checkedAt: string;
  checks: FixValidationCheck[];
  blockingErrors: string[];
  warnings: string[];
}

export interface FixProposal {
  id: string;
  projectId: string;
  findingId: string;
  providerId: string;
  title: string;
  category: FixCategory;
  affectedFiles: string[];
  changes: FixFileChange[];
  originalContext: string;
  proposedReplacement: string;
  unifiedDiff: string;
  explanation: string;
  expectedOutcome: string;
  potentialSideEffects: string[];
  dependentComponents: string[];
  riskLevel: FixRiskLevel;
  confidenceScore: number;
  validationStatus: FixValidationStatus;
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

export interface FixExecutionBackup {
  filePath: string;
  existed: boolean;
  originalContent: string;
  originalSha256: string;
  appliedSha256: string;
  restoredSha256?: string | null;
  restoreVerified?: boolean;
}

export interface FixVerificationReport {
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

export interface FixExecutionRecord {
  id: string;
  projectId: string;
  findingId: string;
  proposalId: string;
  actor: string;
  authorizationRef: string;
  status: 'APPLIED' | 'ROLLED_BACK' | 'FAILED';
  affectedFiles: string[];
  backups: FixExecutionBackup[];
  appliedAt: string;
  rolledBackAt: string | null;
  rolledBackBy: string | null;
  rollbackReason: string | null;
  restoreVerified?: boolean;
  verificationRunId: string | null;
  verificationReport: FixVerificationReport | null;
  errorMessage: string | null;
}

export type FixHistoryAction =
  | 'PROPOSED'
  | 'VALIDATED'
  | 'APPROVED'
  | 'REJECTED'
  | 'APPLIED'
  | 'VERIFIED'
  | 'ROLLED_BACK'
  | 'AUTO_CLOSED'
  | 'AUTO_REMEDIATED_AND_CLOSED'
  | 'FAILED';

export interface FixHistoryEvent {
  id: string;
  projectId: string;
  findingId: string;
  proposalId: string | null;
  executionId: string | null;
  action: FixHistoryAction;
  actor: string;
  details: string;
  metadata: Record<string, unknown> | null;
  createdAt: string;
}

export interface SourceCodeContext {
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
}

export interface DependencyRelationshipView {
  direction: 'upstream' | 'downstream';
  sourceLabel: string;
  targetLabel: string;
  edgeType: string;
  filePath: string;
  line: number;
  confidence: string;
  discoveryMethod: string;
}

export type InvestigationStageKey =
  | 'identification'
  | 'source_discovery'
  | 'ast_analysis'
  | 'dependency_analysis'
  | 'impact_analysis'
  | 'root_cause_analysis'
  | 'remediation_analysis'
  | 'investigation_report';

export type InvestigationStageStatus = 'COMPLETED' | 'FAILED' | 'SKIPPED';

export interface InvestigationStageRecord {
  id: string;
  investigationId: string;
  findingId: string;
  stageOrder: number;
  stageKey: InvestigationStageKey;
  stageName: string;
  status: InvestigationStageStatus;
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
  investigationStatus: 'COMPLETED' | 'INCOMPLETE' | 'NOT_RUN';
  stages: InvestigationStageRecord[];
  fullTechnicalDescription: string;
  rootCauseInvestigation: string;
  location: {
    filePath: string;
    line: number;
    column: number;
    symbol: string | null;
  };
  sourceContext: SourceCodeContext | null;
  sourceContextNote: string | null;
  upstreamDependencies: DependencyRelationshipView[];
  downstreamDependencies: DependencyRelationshipView[];
  affectedModules: string[];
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
    severity: Severity;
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

