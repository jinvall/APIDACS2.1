import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { ensureDir, stableId } from './platform.js';
import {
  DependencyEdge,
  Disposition,
  EnforcementMode,
  EvidenceFreshness,
  FeatureRecord,
  FixCategory,
  FixExecutionBackup,
  FixExecutionRecord,
  FixFileChange,
  FixHistoryAction,
  FixHistoryEvent,
  FixProposal,
  FixProposalRevisionRecord,
  FixProposalStatus,
  FixRiskLevel,
  FixValidationResult,
  FixValidationStatus,
  FixVerificationReport,
  FunctionRecord,
  ImpactCategory,
  InvestigationStageKey,
  InvestigationStageRecord,
  InvestigationStageStatus,
  LifecycleState,
  PrimaryClassification,
  ConfidenceLevel,
  ProcessingLogLevel,
  ProcessingLogPhase,
  ProcessingLogRecord,
  Severity,
  SourceFileRecord,
  TypeRecord,
  VALID_STATE_TRANSITIONS,
  VariableRecord,
} from './types.js';

const SCHEMA_VERSION = 2;

export class IntegrityRegistry {
  public readonly dbPath: string;
  public readonly db: DatabaseSync;

  constructor(projectRoot: string, customDbPath?: string) {
    const resolvedRoot = path.resolve(projectRoot);
    const apidacsDir = path.join(resolvedRoot, '.apidacs');
    ensureDir(apidacsDir);
    this.dbPath = customDbPath ? path.resolve(customDbPath) : path.join(apidacsDir, 'registry.db');
    ensureDir(path.dirname(this.dbPath));
    this.db = new DatabaseSync(this.dbPath);
    this.db.exec('PRAGMA foreign_keys = ON;');
    this.db.exec('PRAGMA journal_mode = WAL;');
    this.migrate();
  }

  public close(): void {
    this.db.close();
  }

  public transaction<T>(fn: () => T): T {
    this.db.exec('BEGIN IMMEDIATE;');
    try {
      const result = fn();
      this.db.exec('COMMIT;');
      return result;
    } catch (err) {
      try {
        this.db.exec('ROLLBACK;');
      } catch {
        // Ignore rollback errors if connection already rolled back
      }
      throw err;
    }
  }

  public backup(destinationPath?: string): string {
    const dir = path.dirname(this.dbPath);
    const backupDir = path.join(dir, 'backups');
    ensureDir(backupDir);
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const target = destinationPath
      ? path.resolve(destinationPath)
      : path.join(backupDir, `registry-${stamp}.db`);
    this.db.exec('PRAGMA wal_checkpoint(TRUNCATE);');
    fs.copyFileSync(this.dbPath, target);
    return target;
  }

  private migrate(): void {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        version INTEGER PRIMARY KEY,
        applied_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS projects (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        root_path TEXT NOT NULL,
        enforcement_mode TEXT NOT NULL DEFAULT 'MONITOR',
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS analyzers (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        version TEXT NOT NULL,
        languages TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS scans (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        scan_mode TEXT NOT NULL,
        git_revision TEXT,
        git_branch TEXT,
        started_at TEXT NOT NULL,
        completed_at TEXT,
        status TEXT NOT NULL,
        files_scanned INTEGER NOT NULL DEFAULT 0,
        findings_count INTEGER NOT NULL DEFAULT 0,
        summary TEXT
      );

      CREATE TABLE IF NOT EXISTS source_files (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        path TEXT NOT NULL,
        language TEXT NOT NULL,
        sha256 TEXT NOT NULL,
        line_count INTEGER NOT NULL,
        size_bytes INTEGER NOT NULL,
        is_test INTEGER NOT NULL DEFAULT 0,
        is_config INTEGER NOT NULL DEFAULT 0,
        is_generated INTEGER NOT NULL DEFAULT 0,
        last_scanned_at TEXT NOT NULL,
        UNIQUE(project_id, path)
      );

      CREATE TABLE IF NOT EXISTS variables (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        name TEXT NOT NULL,
        file_path TEXT NOT NULL,
        scope TEXT NOT NULL,
        line INTEGER NOT NULL,
        column_num INTEGER NOT NULL,
        type_annotation TEXT NOT NULL,
        visibility TEXT NOT NULL,
        mutability TEXT NOT NULL,
        initial_value TEXT,
        init_locations TEXT NOT NULL,
        assign_locations TEXT NOT NULL,
        read_locations TEXT NOT NULL,
        log_only_reads TEXT NOT NULL,
        passed_to_calls TEXT NOT NULL,
        transformations TEXT NOT NULL,
        destinations TEXT NOT NULL,
        intended_consumer TEXT,
        actual_consumer TEXT,
        related_functions TEXT NOT NULL,
        related_features TEXT NOT NULL,
        lifecycle_stage TEXT NOT NULL,
        confidence TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS functions (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        name TEXT NOT NULL,
        file_path TEXT NOT NULL,
        declaring_scope TEXT NOT NULL,
        line INTEGER NOT NULL,
        visibility TEXT NOT NULL,
        parameters TEXT NOT NULL,
        return_type TEXT NOT NULL,
        callers TEXT NOT NULL,
        callees TEXT NOT NULL,
        has_side_effects INTEGER NOT NULL DEFAULT 0,
        is_exported INTEGER NOT NULL DEFAULT 0,
        is_framework_hook INTEGER NOT NULL DEFAULT 0,
        ignores_config_param INTEGER NOT NULL DEFAULT 0,
        return_value_discarded_count INTEGER NOT NULL DEFAULT 0,
        test_references TEXT NOT NULL,
        verification_status TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS types_registry (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        name TEXT NOT NULL,
        kind TEXT NOT NULL,
        file_path TEXT NOT NULL,
        line INTEGER NOT NULL,
        is_exported INTEGER NOT NULL DEFAULT 0,
        extends_list TEXT NOT NULL,
        implements_list TEXT NOT NULL,
        members TEXT NOT NULL,
        consumers TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS features (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        name TEXT NOT NULL,
        screen_or_component TEXT NOT NULL,
        file_path TEXT NOT NULL,
        line INTEGER NOT NULL,
        control_id TEXT NOT NULL,
        event_handler TEXT NOT NULL,
        controller_or_hook TEXT NOT NULL,
        service_or_endpoint TEXT,
        backend_operation TEXT,
        data_source TEXT,
        status TEXT NOT NULL,
        error_handling INTEGER NOT NULL DEFAULT 0,
        test_coverage TEXT NOT NULL,
        notes TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS dependency_edges (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        source_id TEXT NOT NULL,
        source_label TEXT NOT NULL,
        target_id TEXT NOT NULL,
        target_label TEXT NOT NULL,
        edge_type TEXT NOT NULL,
        file_path TEXT NOT NULL,
        line INTEGER NOT NULL,
        confidence TEXT NOT NULL,
        discovery_method TEXT NOT NULL,
        last_verified_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS findings (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        analyzer_id TEXT NOT NULL,
        rule_id TEXT NOT NULL,
        category TEXT NOT NULL,
        message TEXT NOT NULL,
        file_path TEXT NOT NULL,
        symbol TEXT,
        line INTEGER NOT NULL,
        column_num INTEGER NOT NULL,
        severity TEXT NOT NULL,
        blocking INTEGER NOT NULL DEFAULT 0,
        lifecycle_state TEXT NOT NULL,
        primary_classification TEXT,
        confidence TEXT,
        impact_category TEXT,
        disposition TEXT,
        evidence_freshness TEXT NOT NULL DEFAULT 'UNVERIFIED',
        fingerprint TEXT NOT NULL,
        structural_key TEXT NOT NULL,
        related_element_id TEXT,
        first_seen_at TEXT NOT NULL,
        last_seen_at TEXT NOT NULL,
        last_observed_scan_id TEXT NOT NULL,
        not_observed_in_latest_scan INTEGER NOT NULL DEFAULT 0,
        reopen_count INTEGER NOT NULL DEFAULT 0,
        in_baseline INTEGER NOT NULL DEFAULT 0
      );

      CREATE TABLE IF NOT EXISTS finding_observations (
        id TEXT PRIMARY KEY,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        scan_id TEXT NOT NULL REFERENCES scans(id) ON DELETE CASCADE,
        analyzer_id TEXT NOT NULL,
        analyzer_version TEXT NOT NULL,
        file_path TEXT NOT NULL,
        symbol TEXT,
        line INTEGER NOT NULL,
        column_num INTEGER NOT NULL,
        severity TEXT NOT NULL,
        blocking INTEGER NOT NULL,
        raw_payload TEXT NOT NULL,
        observed_at TEXT NOT NULL,
        UNIQUE(finding_id, scan_id)
      );

      CREATE TABLE IF NOT EXISTS finding_fingerprints (
        id TEXT PRIMARY KEY,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        fingerprint TEXT NOT NULL,
        structural_key TEXT NOT NULL,
        file_path TEXT NOT NULL,
        symbol TEXT,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS investigations (
        id TEXT PRIMARY KEY,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        cycle_number INTEGER NOT NULL,
        status TEXT NOT NULL,
        started_at TEXT NOT NULL,
        completed_at TEXT,
        revision TEXT NOT NULL,
        originating_element TEXT,
        direct_references TEXT NOT NULL,
        indirect_references TEXT NOT NULL,
        data_lifecycle_summary TEXT NOT NULL,
        intended_purpose TEXT,
        intended_consumer TEXT,
        actual_behavior TEXT,
        summary TEXT,
        freshness TEXT NOT NULL DEFAULT 'CURRENT'
      );

      CREATE TABLE IF NOT EXISTS investigation_evidence (
        id TEXT PRIMARY KEY,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        investigation_id TEXT NOT NULL REFERENCES investigations(id) ON DELETE CASCADE,
        evidence_type TEXT NOT NULL,
        artifact_ref TEXT NOT NULL,
        revision TEXT NOT NULL,
        location_or_symbol TEXT NOT NULL,
        observation TEXT NOT NULL,
        stance TEXT NOT NULL,
        collection_method TEXT NOT NULL,
        timestamp TEXT NOT NULL,
        confidence TEXT NOT NULL,
        limitations TEXT
      );

      CREATE TABLE IF NOT EXISTS investigation_references (
        id TEXT PRIMARY KEY,
        investigation_id TEXT NOT NULL REFERENCES investigations(id) ON DELETE CASCADE,
        ref_kind TEXT NOT NULL,
        file_path TEXT NOT NULL,
        line INTEGER NOT NULL,
        symbol TEXT NOT NULL,
        context TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS investigation_impact (
        id TEXT PRIMARY KEY,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        investigation_id TEXT NOT NULL REFERENCES investigations(id) ON DELETE CASCADE,
        impact_category TEXT NOT NULL,
        affected_elements TEXT NOT NULL,
        affected_features TEXT NOT NULL,
        basis TEXT NOT NULL,
        recorded_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS finding_classifications (
        id TEXT PRIMARY KEY,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        primary_classification TEXT NOT NULL,
        secondary_tags TEXT NOT NULL,
        confidence TEXT NOT NULL,
        rationale TEXT NOT NULL,
        classified_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS finding_dispositions (
        id TEXT PRIMARY KEY,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        disposition TEXT NOT NULL,
        rationale TEXT NOT NULL,
        decided_by TEXT NOT NULL,
        decided_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS remediation_plans (
        id TEXT PRIMARY KEY,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        investigation_id TEXT NOT NULL REFERENCES investigations(id) ON DELETE CASCADE,
        revision INTEGER NOT NULL,
        root_cause TEXT NOT NULL,
        affected_files TEXT NOT NULL,
        affected_symbols TEXT NOT NULL,
        affected_features TEXT NOT NULL,
        intended_behavior TEXT NOT NULL,
        current_behavior TEXT NOT NULL,
        required_behavior TEXT NOT NULL,
        proposed_changes TEXT NOT NULL,
        dependency_impact TEXT NOT NULL,
        compatibility_notes TEXT NOT NULL,
        risks_and_side_effects TEXT NOT NULL,
        required_tests TEXT NOT NULL,
        rollback_strategy TEXT NOT NULL,
        approval_scope TEXT NOT NULL,
        status TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS remediation_approvals (
        id TEXT PRIMARY KEY,
        plan_id TEXT NOT NULL REFERENCES remediation_plans(id) ON DELETE CASCADE,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        approver TEXT NOT NULL,
        authorized_revision TEXT NOT NULL,
        permitted_files TEXT NOT NULL,
        authorized_actions TEXT NOT NULL,
        restrictions TEXT NOT NULL,
        approved_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS remediation_runs (
        id TEXT PRIMARY KEY,
        plan_id TEXT NOT NULL REFERENCES remediation_plans(id) ON DELETE CASCADE,
        approval_id TEXT NOT NULL REFERENCES remediation_approvals(id) ON DELETE CASCADE,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        baseline_snapshot TEXT NOT NULL,
        status TEXT NOT NULL,
        deviations TEXT,
        started_at TEXT NOT NULL,
        completed_at TEXT
      );

      CREATE TABLE IF NOT EXISTS remediation_changes (
        id TEXT PRIMARY KEY,
        run_id TEXT NOT NULL REFERENCES remediation_runs(id) ON DELETE CASCADE,
        file_path TEXT NOT NULL,
        symbol TEXT NOT NULL,
        change_description TEXT NOT NULL,
        within_scope INTEGER NOT NULL DEFAULT 1,
        recorded_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS verification_runs (
        id TEXT PRIMARY KEY,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        plan_id TEXT,
        started_at TEXT NOT NULL,
        completed_at TEXT,
        overall_passed INTEGER NOT NULL DEFAULT 0,
        limitations TEXT
      );

      CREATE TABLE IF NOT EXISTS verification_results (
        id TEXT PRIMARY KEY,
        verification_run_id TEXT NOT NULL REFERENCES verification_runs(id) ON DELETE CASCADE,
        category TEXT NOT NULL,
        command TEXT NOT NULL,
        passed INTEGER NOT NULL,
        is_synthetic INTEGER NOT NULL DEFAULT 0,
        details TEXT NOT NULL,
        executed_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS regression_reports (
        id TEXT PRIMARY KEY,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        verification_run_id TEXT NOT NULL REFERENCES verification_runs(id) ON DELETE CASCADE,
        new_findings_count INTEGER NOT NULL,
        reappearing_findings_count INTEGER NOT NULL,
        failed_tests_count INTEGER NOT NULL,
        broken_data_flows_count INTEGER NOT NULL,
        passed INTEGER NOT NULL,
        summary TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS closure_records (
        id TEXT PRIMARY KEY,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        final_classification TEXT NOT NULL,
        final_disposition TEXT NOT NULL,
        rationale TEXT NOT NULL,
        investigation_id TEXT,
        plan_id TEXT,
        approval_id TEXT,
        verification_run_id TEXT,
        regression_report_id TEXT,
        actor TEXT NOT NULL,
        source_revision TEXT NOT NULL,
        closed_at TEXT NOT NULL,
        immutable_hash TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS finding_history (
        id TEXT PRIMARY KEY,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        actor TEXT NOT NULL,
        action TEXT NOT NULL,
        previous_state TEXT,
        new_state TEXT NOT NULL,
        source_revision TEXT,
        reason TEXT NOT NULL,
        result TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS finding_relationships (
        id TEXT PRIMARY KEY,
        source_finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        target_finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        relationship_type TEXT NOT NULL,
        rationale TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS evidence_dependencies (
        id TEXT PRIMARY KEY,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        investigation_id TEXT NOT NULL REFERENCES investigations(id) ON DELETE CASCADE,
        file_path TEXT NOT NULL,
        file_sha256 TEXT NOT NULL,
        symbol TEXT
      );

      CREATE TABLE IF NOT EXISTS exceptions (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        finding_id TEXT REFERENCES findings(id) ON DELETE SET NULL,
        element_ref TEXT NOT NULL,
        exception_type TEXT NOT NULL,
        reason TEXT NOT NULL,
        scope TEXT NOT NULL,
        risk TEXT NOT NULL,
        evidence TEXT NOT NULL,
        approver TEXT NOT NULL,
        approved_at TEXT NOT NULL,
        expires_at TEXT NOT NULL,
        follow_up TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'ACTIVE'
      );

      CREATE TABLE IF NOT EXISTS audit_events (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        actor TEXT NOT NULL,
        action TEXT NOT NULL,
        target_id TEXT,
        details TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS tests_registry (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        name TEXT NOT NULL,
        file_path TEXT NOT NULL,
        line INTEGER NOT NULL,
        category TEXT NOT NULL,
        is_skipped INTEGER NOT NULL DEFAULT 0,
        is_empty INTEGER NOT NULL DEFAULT 0,
        uses_mocks INTEGER NOT NULL DEFAULT 0,
        assertion_count INTEGER NOT NULL DEFAULT 0,
        covered_symbols TEXT NOT NULL,
        last_verified_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS scan_logs (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        scan_id TEXT NOT NULL,
        seq INTEGER NOT NULL,
        timestamp TEXT NOT NULL,
        phase TEXT NOT NULL,
        level TEXT NOT NULL,
        file_path TEXT,
        duration_ms INTEGER,
        message TEXT NOT NULL,
        details_json TEXT
      );

      CREATE INDEX IF NOT EXISTS idx_scan_logs_proj_scan ON scan_logs(project_id, scan_id, seq);

      CREATE TABLE IF NOT EXISTS fix_proposals (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        provider_id TEXT NOT NULL,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        affected_files_json TEXT NOT NULL,
        changes_json TEXT NOT NULL,
        original_context TEXT NOT NULL,
        proposed_replacement TEXT NOT NULL,
        unified_diff TEXT NOT NULL,
        explanation TEXT NOT NULL,
        expected_outcome TEXT NOT NULL,
        potential_side_effects_json TEXT NOT NULL,
        dependent_components_json TEXT NOT NULL,
        risk_level TEXT NOT NULL,
        confidence_score REAL NOT NULL,
        validation_status TEXT NOT NULL,
        validation_result_json TEXT,
        manual_intervention_required INTEGER NOT NULL DEFAULT 0,
        manual_guidance TEXT,
        status TEXT NOT NULL,
        approved_by TEXT,
        approved_at TEXT,
        rejected_by TEXT,
        rejected_at TEXT,
        rejection_reason TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_fix_proposals_finding ON fix_proposals(finding_id, created_at);

      CREATE TABLE IF NOT EXISTS fix_executions (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        proposal_id TEXT NOT NULL REFERENCES fix_proposals(id) ON DELETE CASCADE,
        actor TEXT NOT NULL,
        authorization_ref TEXT NOT NULL,
        status TEXT NOT NULL,
        affected_files_json TEXT NOT NULL,
        backups_json TEXT NOT NULL,
        applied_at TEXT NOT NULL,
        rolled_back_at TEXT,
        rolled_back_by TEXT,
        rollback_reason TEXT,
        verification_run_id TEXT,
        verification_json TEXT,
        error_message TEXT
      );

      CREATE INDEX IF NOT EXISTS idx_fix_executions_finding ON fix_executions(finding_id, applied_at);

      CREATE TABLE IF NOT EXISTS fix_history (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        proposal_id TEXT,
        execution_id TEXT,
        action TEXT NOT NULL,
        actor TEXT NOT NULL,
        details TEXT NOT NULL,
        metadata_json TEXT,
        created_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_fix_history_finding ON fix_history(finding_id, created_at);

      CREATE TABLE IF NOT EXISTS investigation_stages (
        id TEXT PRIMARY KEY,
        investigation_id TEXT NOT NULL REFERENCES investigations(id) ON DELETE CASCADE,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        stage_order INTEGER NOT NULL,
        stage_key TEXT NOT NULL,
        stage_name TEXT NOT NULL,
        status TEXT NOT NULL,
        findings_json TEXT NOT NULL,
        source_refs_json TEXT NOT NULL,
        errors_json TEXT NOT NULL,
        limitations_json TEXT NOT NULL,
        metadata_json TEXT NOT NULL,
        completed_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_inv_stages_inv ON investigation_stages(investigation_id, stage_order);
      CREATE INDEX IF NOT EXISTS idx_inv_stages_finding ON investigation_stages(finding_id);

      CREATE TABLE IF NOT EXISTS fix_proposal_revisions (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        finding_id TEXT NOT NULL REFERENCES findings(id) ON DELETE CASCADE,
        proposal_id TEXT NOT NULL REFERENCES fix_proposals(id) ON DELETE CASCADE,
        revision INTEGER NOT NULL,
        status TEXT NOT NULL,
        validation_status TEXT NOT NULL,
        unified_diff TEXT NOT NULL,
        affected_files_json TEXT NOT NULL,
        baseline_hashes_json TEXT NOT NULL,
        actor TEXT NOT NULL,
        reason TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_fix_revs_finding ON fix_proposal_revisions(finding_id, created_at);
    `);

    // Safe additive column migration for existing v1 databases
    const execCols = this.db.prepare('PRAGMA table_info(fix_executions)').all() as Array<{ name: string }>;
    if (!execCols.some((c) => c.name === 'restore_verified')) {
      this.db.exec('ALTER TABLE fix_executions ADD COLUMN restore_verified INTEGER NOT NULL DEFAULT 0;');
    }

    const existing = this.db
      .prepare('SELECT version FROM schema_migrations WHERE version = ?')
      .get(SCHEMA_VERSION);
    if (!existing) {
      this.db
        .prepare('INSERT OR IGNORE INTO schema_migrations (version, applied_at) VALUES (?, ?)')
        .run(SCHEMA_VERSION, new Date().toISOString());
    }
  }

  public ensureProject(rootPath: string, name?: string): { id: string; name: string; rootPath: string; enforcementMode: EnforcementMode } {
    const absRoot = path.resolve(rootPath);
    const id = stableId('proj', absRoot.toLowerCase());
    const now = new Date().toISOString();
    const row = this.db.prepare('SELECT * FROM projects WHERE id = ?').get(id) as
      | { id: string; name: string; root_path: string; enforcement_mode: string }
      | undefined;
    if (row) {
      return {
        id: row.id,
        name: row.name,
        rootPath: row.root_path,
        enforcementMode: row.enforcement_mode as EnforcementMode,
      };
    }
    const projName = name || path.basename(absRoot) || 'workspace';
    this.db
      .prepare(
        'INSERT INTO projects (id, name, root_path, enforcement_mode, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)',
      )
      .run(id, projName, absRoot, EnforcementMode.MONITOR, now, now);
    return {
      id,
      name: projName,
      rootPath: absRoot,
      enforcementMode: EnforcementMode.MONITOR,
    };
  }

  public setEnforcementMode(projectId: string, mode: EnforcementMode, actor = 'system'): void {
    const now = new Date().toISOString();
    this.transaction(() => {
      this.db
        .prepare('UPDATE projects SET enforcement_mode = ?, updated_at = ? WHERE id = ?')
        .run(mode, now, projectId);
      this.recordAuditEvent(projectId, actor, 'SET_ENFORCEMENT_MODE', projectId, `Enforcement mode changed to ${mode}`);
    });
  }

  public recordAuditEvent(
    projectId: string,
    actor: string,
    action: string,
    targetId: string | null,
    details: string,
  ): void {
    const id = stableId('aud', projectId, action, Date.now().toString(), Math.random().toString());
    this.db
      .prepare(
        'INSERT INTO audit_events (id, project_id, actor, action, target_id, details, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
      )
      .run(id, projectId, actor, action, targetId, details, new Date().toISOString());
  }

  public transitionFindingState(
    findingId: string,
    newState: LifecycleState,
    actor: string,
    action: string,
    reason: string,
    sourceRevision = 'HEAD',
  ): void {
    const row = this.db
      .prepare('SELECT id, project_id, lifecycle_state FROM findings WHERE id = ?')
      .get(findingId) as { id: string; project_id: string; lifecycle_state: string } | undefined;
    if (!row) {
      throw new Error(`Finding not found: ${findingId}`);
    }
    const current = row.lifecycle_state as LifecycleState;
    if (current === newState) return;
    const allowed = VALID_STATE_TRANSITIONS[current] || [];
    if (!allowed.includes(newState)) {
      throw new Error(`Invalid lifecycle transition for ${findingId}: ${current} -> ${newState}`);
    }
    const now = new Date().toISOString();
    this.db
      .prepare('UPDATE findings SET lifecycle_state = ? WHERE id = ?')
      .run(newState, findingId);
    const histId = stableId('hist', findingId, current, newState, now, Math.random().toString());
    this.db
      .prepare(
        `INSERT INTO finding_history
         (id, finding_id, project_id, actor, action, previous_state, new_state, source_revision, reason, result, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(histId, findingId, row.project_id, actor, action, current, newState, sourceRevision, reason, 'OK', now);
  }

  public replaceProjectElements(
    projectId: string,
    files: SourceFileRecord[],
    variables: VariableRecord[],
    functions: FunctionRecord[],
    types: TypeRecord[],
    features: FeatureRecord[],
    edges: DependencyEdge[],
    tests: Array<{
      id: string;
      name: string;
      filePath: string;
      line: number;
      category: string;
      isSkipped: boolean;
      isEmpty: boolean;
      usesMocks: boolean;
      assertionCount: number;
      coveredSymbols: string[];
      lastVerifiedAt: string;
    }>,
  ): void {
    this.transaction(() => {
      this.db.prepare('DELETE FROM source_files WHERE project_id = ?').run(projectId);
      this.db.prepare('DELETE FROM variables WHERE project_id = ?').run(projectId);
      this.db.prepare('DELETE FROM functions WHERE project_id = ?').run(projectId);
      this.db.prepare('DELETE FROM types_registry WHERE project_id = ?').run(projectId);
      this.db.prepare('DELETE FROM features WHERE project_id = ?').run(projectId);
      this.db.prepare('DELETE FROM dependency_edges WHERE project_id = ?').run(projectId);
      this.db.prepare('DELETE FROM tests_registry WHERE project_id = ?').run(projectId);

      const insertFile = this.db.prepare(
        `INSERT INTO source_files (id, project_id, path, language, sha256, line_count, size_bytes, is_test, is_config, is_generated, last_scanned_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      );
      for (const f of files) {
        insertFile.run(
          f.id,
          projectId,
          f.path,
          f.language,
          f.sha256,
          f.lineCount,
          f.sizeBytes,
          f.isTest ? 1 : 0,
          f.isConfig ? 1 : 0,
          f.isGenerated ? 1 : 0,
          f.lastScannedAt,
        );
      }

      const insertVar = this.db.prepare(
        `INSERT INTO variables (
          id, project_id, name, file_path, scope, line, column_num, type_annotation, visibility, mutability,
          initial_value, init_locations, assign_locations, read_locations, log_only_reads, passed_to_calls,
          transformations, destinations, intended_consumer, actual_consumer, related_functions, related_features,
          lifecycle_stage, confidence
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      );
      for (const v of variables) {
        insertVar.run(
          v.id,
          projectId,
          v.name,
          v.filePath,
          v.scope,
          v.line,
          v.column,
          v.typeAnnotation,
          v.visibility,
          v.mutability,
          v.initialValue,
          JSON.stringify(v.initLocations),
          JSON.stringify(v.assignLocations),
          JSON.stringify(v.readLocations),
          JSON.stringify(v.logOnlyReads),
          JSON.stringify(v.passedToCalls),
          JSON.stringify(v.transformations),
          JSON.stringify(v.destinations),
          v.intendedConsumer,
          v.actualConsumer,
          JSON.stringify(v.relatedFunctions),
          JSON.stringify(v.relatedFeatures),
          v.lifecycleStage,
          v.confidence,
        );
      }

      const insertFn = this.db.prepare(
        `INSERT INTO functions (
          id, project_id, name, file_path, declaring_scope, line, visibility, parameters, return_type,
          callers, callees, has_side_effects, is_exported, is_framework_hook, ignores_config_param,
          return_value_discarded_count, test_references, verification_status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      );
      for (const fn of functions) {
        insertFn.run(
          fn.id,
          projectId,
          fn.name,
          fn.filePath,
          fn.declaringScope,
          fn.line,
          fn.visibility,
          JSON.stringify(fn.parameters),
          fn.returnType,
          JSON.stringify(fn.callers),
          JSON.stringify(fn.callees),
          fn.hasSideEffects ? 1 : 0,
          fn.isExported ? 1 : 0,
          fn.isFrameworkHook ? 1 : 0,
          fn.ignoresConfigParam ? 1 : 0,
          fn.returnValueDiscardedCount,
          JSON.stringify(fn.testReferences),
          fn.verificationStatus,
        );
      }

      const insertType = this.db.prepare(
        `INSERT INTO types_registry (
          id, project_id, name, kind, file_path, line, is_exported, extends_list, implements_list, members, consumers
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      );
      for (const t of types) {
        insertType.run(
          t.id,
          projectId,
          t.name,
          t.kind,
          t.filePath,
          t.line,
          t.isExported ? 1 : 0,
          JSON.stringify(t.extendsList),
          JSON.stringify(t.implementsList),
          JSON.stringify(t.members),
          JSON.stringify(t.consumers),
        );
      }

      const insertFeat = this.db.prepare(
        `INSERT INTO features (
          id, project_id, name, screen_or_component, file_path, line, control_id, event_handler,
          controller_or_hook, service_or_endpoint, backend_operation, data_source, status, error_handling, test_coverage, notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      );
      for (const feat of features) {
        insertFeat.run(
          feat.id,
          projectId,
          feat.name,
          feat.screenOrComponent,
          feat.filePath,
          feat.line,
          feat.controlId,
          feat.eventHandler,
          feat.controllerOrHook,
          feat.serviceOrEndpoint,
          feat.backendOperation,
          feat.dataSource,
          feat.status,
          feat.errorHandling ? 1 : 0,
          JSON.stringify(feat.testCoverage),
          feat.notes,
        );
      }

      const insertEdge = this.db.prepare(
        `INSERT INTO dependency_edges (
          id, project_id, source_id, source_label, target_id, target_label, edge_type, file_path, line, confidence, discovery_method, last_verified_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      );
      for (const e of edges) {
        insertEdge.run(
          e.id,
          projectId,
          e.sourceId,
          e.sourceLabel,
          e.targetId,
          e.targetLabel,
          e.edgeType,
          e.filePath,
          e.line,
          e.confidence,
          e.discoveryMethod,
          e.lastVerifiedAt,
        );
      }

      const insertTest = this.db.prepare(
        `INSERT INTO tests_registry (
          id, project_id, name, file_path, line, category, is_skipped, is_empty, uses_mocks, assertion_count, covered_symbols, last_verified_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      );
      for (const tst of tests) {
        insertTest.run(
          tst.id,
          projectId,
          tst.name,
          tst.filePath,
          tst.line,
          tst.category,
          tst.isSkipped ? 1 : 0,
          tst.isEmpty ? 1 : 0,
          tst.usesMocks ? 1 : 0,
          tst.assertionCount,
          JSON.stringify(tst.coveredSymbols),
          tst.lastVerifiedAt,
        );
      }
    });
  }

  public validateConsistency(projectId: string): { valid: boolean; issues: string[] } {
    const issues: string[] = [];
    const fkErrors = this.db.prepare('PRAGMA foreign_key_check').all() as Array<Record<string, unknown>>;
    if (fkErrors.length > 0) {
      issues.push(`Foreign key integrity violations: ${fkErrors.length}`);
    }

    const dupIds = this.db
      .prepare('SELECT id, COUNT(*) as c FROM findings WHERE project_id = ? GROUP BY id HAVING c > 1')
      .all(projectId) as Array<{ id: string; c: number }>;
    if (dupIds.length > 0) {
      issues.push(`Duplicate finding IDs detected: ${dupIds.length}`);
    }

    const closedWithoutRecord = this.db
      .prepare(
        `SELECT f.id FROM findings f
         LEFT JOIN closure_records c ON f.id = c.finding_id
         WHERE f.project_id = ? AND f.lifecycle_state = 'CLOSED' AND c.id IS NULL`,
      )
      .all(projectId) as Array<{ id: string }>;
    if (closedWithoutRecord.length > 0) {
      issues.push(`Closed findings missing formal closure_records: ${closedWithoutRecord.map((r) => r.id).join(', ')}`);
    }

    const missingFiles = this.db
      .prepare(
        `SELECT f.id, f.file_path FROM findings f
         LEFT JOIN source_files sf ON f.project_id = sf.project_id AND f.file_path = sf.path
         WHERE f.project_id = ? AND f.not_observed_in_latest_scan = 0 AND f.file_path != '<project>' AND sf.id IS NULL`,
      )
      .all(projectId) as Array<{ id: string; file_path: string }>;
    if (missingFiles.length > 0) {
      issues.push(`Active findings referencing uninventoried files: ${missingFiles.length}`);
    }

    return { valid: issues.length === 0, issues };
  }

  public insertScanLogs(
    projectId: string,
    scanId: string,
    entries: Array<{
      seq: number;
      timestamp: string;
      phase: ProcessingLogPhase;
      level: ProcessingLogLevel;
      filePath?: string | null;
      durationMs?: number | null;
      message: string;
      details?: Record<string, unknown> | null;
    }>,
  ): void {
    if (entries.length === 0) return;
    const stmt = this.db.prepare(
      `INSERT INTO scan_logs (
        id, project_id, scan_id, seq, timestamp, phase, level, file_path, duration_ms, message, details_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    );
    for (const entry of entries) {
      stmt.run(
        stableId('log', scanId, String(entry.seq), entry.timestamp),
        projectId,
        scanId,
        entry.seq,
        entry.timestamp,
        entry.phase,
        entry.level,
        entry.filePath ?? null,
        entry.durationMs ?? null,
        entry.message,
        entry.details ? JSON.stringify(entry.details) : null,
      );
    }
  }

  public getScanLogs(
    projectId: string,
    options: {
      scanId?: string;
      level?: string;
      phase?: string;
      search?: string;
      limit?: number;
    } = {},
  ): ProcessingLogRecord[] {
    const clauses: string[] = ['project_id = ?'];
    const args: Array<string | number> = [projectId];

    if (options.scanId && options.scanId !== 'ALL') {
      clauses.push('scan_id = ?');
      args.push(options.scanId);
    }
    if (options.level && options.level !== 'ALL') {
      clauses.push('level = ?');
      args.push(options.level);
    }
    if (options.phase && options.phase !== 'ALL') {
      clauses.push('phase = ?');
      args.push(options.phase);
    }
    if (options.search && options.search.trim()) {
      const q = `%${options.search.trim()}%`;
      clauses.push('(message LIKE ? OR file_path LIKE ? OR details_json LIKE ?)');
      args.push(q, q, q);
    }

    const limit = Math.max(1, Math.min(2000, options.limit ?? 500));
    const sql = `SELECT * FROM scan_logs WHERE ${clauses.join(' AND ')} ORDER BY timestamp DESC, seq DESC LIMIT ?`;
    args.push(limit);

    const rows = this.db.prepare(sql).all(...args) as Array<Record<string, unknown>>;
    return rows.map((r) => ({
      id: String(r.id),
      projectId: String(r.project_id),
      scanId: String(r.scan_id),
      seq: Number(r.seq),
      timestamp: String(r.timestamp),
      phase: r.phase as ProcessingLogPhase,
      level: r.level as ProcessingLogLevel,
      filePath: r.file_path ? String(r.file_path) : null,
      durationMs: typeof r.duration_ms === 'number' ? r.duration_ms : r.duration_ms !== null ? Number(r.duration_ms) : null,
      message: String(r.message),
      details: safeJsonParse<Record<string, unknown> | null>(r.details_json as string | null, null),
    }));
  }

  public upsertFixProposal(proposal: FixProposal): void {
    this.db
      .prepare(
        `INSERT INTO fix_proposals (
          id, project_id, finding_id, provider_id, title, category, affected_files_json, changes_json,
          original_context, proposed_replacement, unified_diff, explanation, expected_outcome,
          potential_side_effects_json, dependent_components_json, risk_level, confidence_score,
          validation_status, validation_result_json, manual_intervention_required, manual_guidance,
          status, approved_by, approved_at, rejected_by, rejected_at, rejection_reason,
          created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          title = excluded.title,
          category = excluded.category,
          affected_files_json = excluded.affected_files_json,
          changes_json = excluded.changes_json,
          original_context = excluded.original_context,
          proposed_replacement = excluded.proposed_replacement,
          unified_diff = excluded.unified_diff,
          explanation = excluded.explanation,
          expected_outcome = excluded.expected_outcome,
          potential_side_effects_json = excluded.potential_side_effects_json,
          dependent_components_json = excluded.dependent_components_json,
          risk_level = excluded.risk_level,
          confidence_score = excluded.confidence_score,
          validation_status = excluded.validation_status,
          validation_result_json = excluded.validation_result_json,
          manual_intervention_required = excluded.manual_intervention_required,
          manual_guidance = excluded.manual_guidance,
          status = excluded.status,
          approved_by = excluded.approved_by,
          approved_at = excluded.approved_at,
          rejected_by = excluded.rejected_by,
          rejected_at = excluded.rejected_at,
          rejection_reason = excluded.rejection_reason,
          updated_at = excluded.updated_at`,
      )
      .run(
        proposal.id,
        proposal.projectId,
        proposal.findingId,
        proposal.providerId,
        proposal.title,
        proposal.category,
        JSON.stringify(proposal.affectedFiles),
        JSON.stringify(proposal.changes),
        proposal.originalContext,
        proposal.proposedReplacement,
        proposal.unifiedDiff,
        proposal.explanation,
        proposal.expectedOutcome,
        JSON.stringify(proposal.potentialSideEffects),
        JSON.stringify(proposal.dependentComponents),
        proposal.riskLevel,
        proposal.confidenceScore,
        proposal.validationStatus,
        proposal.validationResult ? JSON.stringify(proposal.validationResult) : null,
        proposal.manualInterventionRequired ? 1 : 0,
        proposal.manualGuidance,
        proposal.status,
        proposal.approvedBy,
        proposal.approvedAt,
        proposal.rejectedBy,
        proposal.rejectedAt,
        proposal.rejectionReason,
        proposal.createdAt,
        proposal.updatedAt,
      );
  }

  private mapFixProposalRow(r: Record<string, unknown>): FixProposal {
    return {
      id: String(r.id),
      projectId: String(r.project_id),
      findingId: String(r.finding_id),
      providerId: String(r.provider_id),
      title: String(r.title),
      category: r.category as FixCategory,
      affectedFiles: safeJsonParse<string[]>(r.affected_files_json as string, []),
      changes: safeJsonParse<FixFileChange[]>(r.changes_json as string, []),
      originalContext: String(r.original_context),
      proposedReplacement: String(r.proposed_replacement),
      unifiedDiff: String(r.unified_diff),
      explanation: String(r.explanation),
      expectedOutcome: String(r.expected_outcome),
      potentialSideEffects: safeJsonParse<string[]>(r.potential_side_effects_json as string, []),
      dependentComponents: safeJsonParse<string[]>(r.dependent_components_json as string, []),
      riskLevel: r.risk_level as FixRiskLevel,
      confidenceScore: Number(r.confidence_score),
      validationStatus: r.validation_status as FixValidationStatus,
      validationResult: safeJsonParse<FixValidationResult | null>(r.validation_result_json as string | null, null),
      manualInterventionRequired: Number(r.manual_intervention_required) === 1,
      manualGuidance: r.manual_guidance ? String(r.manual_guidance) : null,
      status: r.status as FixProposalStatus,
      approvedBy: r.approved_by ? String(r.approved_by) : null,
      approvedAt: r.approved_at ? String(r.approved_at) : null,
      rejectedBy: r.rejected_by ? String(r.rejected_by) : null,
      rejectedAt: r.rejected_at ? String(r.rejected_at) : null,
      rejectionReason: r.rejection_reason ? String(r.rejection_reason) : null,
      createdAt: String(r.created_at),
      updatedAt: String(r.updated_at),
    };
  }

  public getFixProposal(proposalId: string): FixProposal | null {
    const row = this.db
      .prepare('SELECT * FROM fix_proposals WHERE id = ?')
      .get(proposalId) as Record<string, unknown> | undefined;
    return row ? this.mapFixProposalRow(row) : null;
  }

  public listFixProposalsForFinding(findingId: string): FixProposal[] {
    const rows = this.db
      .prepare('SELECT * FROM fix_proposals WHERE finding_id = ? ORDER BY created_at DESC')
      .all(findingId) as Array<Record<string, unknown>>;
    return rows.map((r) => this.mapFixProposalRow(r));
  }

  public countFixProposalsForFinding(findingId: string): number {
    const row = this.db
      .prepare('SELECT COUNT(*) as c FROM fix_proposals WHERE finding_id = ?')
      .get(findingId) as { c: number };
    return Number(row?.c || 0);
  }

  public updateFixProposalState(
    proposalId: string,
    patch: {
      status?: FixProposalStatus;
      validationStatus?: FixValidationStatus;
      validationResult?: FixValidationResult | null;
      approvedBy?: string | null;
      approvedAt?: string | null;
      rejectedBy?: string | null;
      rejectedAt?: string | null;
      rejectionReason?: string | null;
    },
  ): void {
    const current = this.getFixProposal(proposalId);
    if (!current) throw new Error(`Fix proposal not found: ${proposalId}`);
    const now = new Date().toISOString();
    this.db
      .prepare(
        `UPDATE fix_proposals SET
          status = ?,
          validation_status = ?,
          validation_result_json = ?,
          approved_by = ?,
          approved_at = ?,
          rejected_by = ?,
          rejected_at = ?,
          rejection_reason = ?,
          updated_at = ?
         WHERE id = ?`,
      )
      .run(
        patch.status ?? current.status,
        patch.validationStatus ?? current.validationStatus,
        patch.validationResult !== undefined
          ? patch.validationResult
            ? JSON.stringify(patch.validationResult)
            : null
          : current.validationResult
            ? JSON.stringify(current.validationResult)
            : null,
        patch.approvedBy !== undefined ? patch.approvedBy : current.approvedBy,
        patch.approvedAt !== undefined ? patch.approvedAt : current.approvedAt,
        patch.rejectedBy !== undefined ? patch.rejectedBy : current.rejectedBy,
        patch.rejectedAt !== undefined ? patch.rejectedAt : current.rejectedAt,
        patch.rejectionReason !== undefined ? patch.rejectionReason : current.rejectionReason,
        now,
        proposalId,
      );
  }

  public insertFixExecution(exec: FixExecutionRecord): void {
    this.db
      .prepare(
        `INSERT INTO fix_executions (
          id, project_id, finding_id, proposal_id, actor, authorization_ref, status,
          affected_files_json, backups_json, applied_at, rolled_back_at, rolled_back_by,
          rollback_reason, verification_run_id, verification_json, error_message
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        exec.id,
        exec.projectId,
        exec.findingId,
        exec.proposalId,
        exec.actor,
        exec.authorizationRef,
        exec.status,
        JSON.stringify(exec.affectedFiles),
        JSON.stringify(exec.backups),
        exec.appliedAt,
        exec.rolledBackAt,
        exec.rolledBackBy,
        exec.rollbackReason,
        exec.verificationRunId,
        exec.verificationReport ? JSON.stringify(exec.verificationReport) : null,
        exec.errorMessage,
      );
  }

  private mapFixExecutionRow(r: Record<string, unknown>): FixExecutionRecord {
    return {
      id: String(r.id),
      projectId: String(r.project_id),
      findingId: String(r.finding_id),
      proposalId: String(r.proposal_id),
      actor: String(r.actor),
      authorizationRef: String(r.authorization_ref),
      status: r.status as FixExecutionRecord['status'],
      affectedFiles: safeJsonParse<string[]>(r.affected_files_json as string, []),
      backups: safeJsonParse<FixExecutionBackup[]>(r.backups_json as string, []),
      appliedAt: String(r.applied_at),
      rolledBackAt: r.rolled_back_at ? String(r.rolled_back_at) : null,
      rolledBackBy: r.rolled_back_by ? String(r.rolled_back_by) : null,
      rollbackReason: r.rollback_reason ? String(r.rollback_reason) : null,
      restoreVerified: Number(r.restore_verified || 0) === 1,
      verificationRunId: r.verification_run_id ? String(r.verification_run_id) : null,
      verificationReport: safeJsonParse<FixVerificationReport | null>(r.verification_json as string | null, null),
      errorMessage: r.error_message ? String(r.error_message) : null,
    };
  }

  public getFixExecution(executionId: string): FixExecutionRecord | null {
    const row = this.db
      .prepare('SELECT * FROM fix_executions WHERE id = ?')
      .get(executionId) as Record<string, unknown> | undefined;
    return row ? this.mapFixExecutionRow(row) : null;
  }

  public listFixExecutionsForFinding(findingId: string): FixExecutionRecord[] {
    const rows = this.db
      .prepare('SELECT * FROM fix_executions WHERE finding_id = ? ORDER BY applied_at DESC')
      .all(findingId) as Array<Record<string, unknown>>;
    return rows.map((r) => this.mapFixExecutionRow(r));
  }

  public updateFixExecution(
    executionId: string,
    patch: {
      status?: FixExecutionRecord['status'];
      backups?: FixExecutionBackup[];
      rolledBackAt?: string | null;
      rolledBackBy?: string | null;
      rollbackReason?: string | null;
      restoreVerified?: boolean;
      verificationRunId?: string | null;
      verificationReport?: FixVerificationReport | null;
      errorMessage?: string | null;
    },
  ): void {
    const current = this.getFixExecution(executionId);
    if (!current) throw new Error(`Fix execution not found: ${executionId}`);
    this.db
      .prepare(
        `UPDATE fix_executions SET
          status = ?,
          backups_json = ?,
          rolled_back_at = ?,
          rolled_back_by = ?,
          rollback_reason = ?,
          restore_verified = ?,
          verification_run_id = ?,
          verification_json = ?,
          error_message = ?
         WHERE id = ?`,
      )
      .run(
        patch.status ?? current.status,
        JSON.stringify(patch.backups ?? current.backups),
        patch.rolledBackAt !== undefined ? patch.rolledBackAt : current.rolledBackAt,
        patch.rolledBackBy !== undefined ? patch.rolledBackBy : current.rolledBackBy,
        patch.rollbackReason !== undefined ? patch.rollbackReason : current.rollbackReason,
        (patch.restoreVerified ?? current.restoreVerified) ? 1 : 0,
        patch.verificationRunId !== undefined ? patch.verificationRunId : current.verificationRunId,
        patch.verificationReport !== undefined
          ? patch.verificationReport
            ? JSON.stringify(patch.verificationReport)
            : null
          : current.verificationReport
            ? JSON.stringify(current.verificationReport)
            : null,
        patch.errorMessage !== undefined ? patch.errorMessage : current.errorMessage,
        executionId,
      );
  }

  public appendFixHistory(event: {
    projectId: string;
    findingId: string;
    proposalId?: string | null;
    executionId?: string | null;
    action: FixHistoryAction;
    actor: string;
    details: string;
    metadata?: Record<string, unknown> | null;
  }): FixHistoryEvent {
    const now = new Date().toISOString();
    const id = stableId('fixh', event.findingId, event.action, now, Math.random().toString());
    this.db
      .prepare(
        `INSERT INTO fix_history (
          id, project_id, finding_id, proposal_id, execution_id, action, actor, details, metadata_json, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        id,
        event.projectId,
        event.findingId,
        event.proposalId ?? null,
        event.executionId ?? null,
        event.action,
        event.actor,
        event.details,
        event.metadata ? JSON.stringify(event.metadata) : null,
        now,
      );
    return {
      id,
      projectId: event.projectId,
      findingId: event.findingId,
      proposalId: event.proposalId ?? null,
      executionId: event.executionId ?? null,
      action: event.action,
      actor: event.actor,
      details: event.details,
      metadata: event.metadata ?? null,
      createdAt: now,
    };
  }

  public listFixHistoryForFinding(findingId: string): FixHistoryEvent[] {
    const rows = this.db
      .prepare('SELECT * FROM fix_history WHERE finding_id = ? ORDER BY created_at ASC')
      .all(findingId) as Array<Record<string, unknown>>;
    return rows.map((r) => ({
      id: String(r.id),
      projectId: String(r.project_id),
      findingId: String(r.finding_id),
      proposalId: r.proposal_id ? String(r.proposal_id) : null,
      executionId: r.execution_id ? String(r.execution_id) : null,
      action: r.action as FixHistoryAction,
      actor: String(r.actor),
      details: String(r.details),
      metadata: safeJsonParse<Record<string, unknown> | null>(r.metadata_json as string | null, null),
      createdAt: String(r.created_at),
    }));
  }

  public insertInvestigationStages(stages: InvestigationStageRecord[]): void {
    const stmt = this.db.prepare(
      `INSERT INTO investigation_stages (
        id, investigation_id, finding_id, stage_order, stage_key, stage_name,
        status, findings_json, source_refs_json, errors_json, limitations_json,
        metadata_json, completed_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    );
    for (const s of stages) {
      stmt.run(
        s.id,
        s.investigationId,
        s.findingId,
        s.stageOrder,
        s.stageKey,
        s.stageName,
        s.status,
        JSON.stringify(s.findings),
        JSON.stringify(s.sourceRefs),
        JSON.stringify(s.errors),
        JSON.stringify(s.limitations),
        JSON.stringify(s.metadata),
        s.completedAt,
      );
    }
  }

  public listLatestInvestigationStagesForFinding(findingId: string): InvestigationStageRecord[] {
    const latest = this.db
      .prepare('SELECT id FROM investigations WHERE finding_id = ? ORDER BY cycle_number DESC LIMIT 1')
      .get(findingId) as { id: string } | undefined;
    if (!latest) return [];
    const rows = this.db
      .prepare('SELECT * FROM investigation_stages WHERE investigation_id = ? ORDER BY stage_order ASC')
      .all(latest.id) as Array<Record<string, unknown>>;
    return rows.map((r) => ({
      id: String(r.id),
      investigationId: String(r.investigation_id),
      findingId: String(r.finding_id),
      stageOrder: Number(r.stage_order),
      stageKey: String(r.stage_key) as InvestigationStageKey,
      stageName: String(r.stage_name),
      status: String(r.status) as InvestigationStageStatus,
      findings: safeJsonParse<string[]>(r.findings_json as string, []),
      sourceRefs: safeJsonParse<string[]>(r.source_refs_json as string, []),
      errors: safeJsonParse<string[]>(r.errors_json as string, []),
      limitations: safeJsonParse<string[]>(r.limitations_json as string, []),
      metadata: safeJsonParse<Record<string, unknown>>(r.metadata_json as string, {}),
      completedAt: String(r.completed_at),
    }));
  }

  public appendFixProposalRevision(
    proposal: FixProposal,
    actor: string,
    reason: string,
  ): FixProposalRevisionRecord {
    const row = this.db
      .prepare('SELECT COUNT(*) as c FROM fix_proposal_revisions WHERE proposal_id = ?')
      .get(proposal.id) as { c: number };
    const revision = Number(row?.c || 0) + 1;
    const now = new Date().toISOString();
    const id = stableId('fixrev', proposal.id, String(revision), now, Math.random().toString());
    const baselineHashes = proposal.changes.map((c) => ({
      filePath: c.filePath,
      sha256: c.originalSha256,
    }));

    this.db
      .prepare(
        `INSERT INTO fix_proposal_revisions (
          id, project_id, finding_id, proposal_id, revision, status, validation_status,
          unified_diff, affected_files_json, baseline_hashes_json, actor, reason, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        id,
        proposal.projectId,
        proposal.findingId,
        proposal.id,
        revision,
        proposal.status,
        proposal.validationStatus,
        proposal.unifiedDiff,
        JSON.stringify(proposal.affectedFiles),
        JSON.stringify(baselineHashes),
        actor,
        reason,
        now,
      );

    return {
      id,
      projectId: proposal.projectId,
      findingId: proposal.findingId,
      proposalId: proposal.id,
      revision,
      status: proposal.status,
      validationStatus: proposal.validationStatus,
      unifiedDiff: proposal.unifiedDiff,
      affectedFiles: proposal.affectedFiles,
      baselineHashes,
      actor,
      reason,
      createdAt: now,
    };
  }

  public listFixProposalRevisionsForFinding(findingId: string): FixProposalRevisionRecord[] {
    const rows = this.db
      .prepare('SELECT * FROM fix_proposal_revisions WHERE finding_id = ? ORDER BY created_at DESC')
      .all(findingId) as Array<Record<string, unknown>>;
    return rows.map((r) => ({
      id: String(r.id),
      projectId: String(r.project_id),
      findingId: String(r.finding_id),
      proposalId: String(r.proposal_id),
      revision: Number(r.revision),
      status: String(r.status) as FixProposalStatus,
      validationStatus: String(r.validation_status) as FixValidationStatus,
      unifiedDiff: String(r.unified_diff),
      affectedFiles: safeJsonParse<string[]>(r.affected_files_json as string, []),
      baselineHashes: safeJsonParse<Array<{ filePath: string; sha256: string }>>(r.baseline_hashes_json as string, []),
      actor: String(r.actor),
      reason: String(r.reason),
      createdAt: String(r.created_at),
    }));
  }

  public getFindingProjectId(findingId: string): string | null {
    const row = this.db
      .prepare('SELECT project_id FROM findings WHERE id = ?')
      .get(findingId) as { project_id: string } | undefined;
    return row ? String(row.project_id) : null;
  }

  public getPlanProjectId(planId: string): string | null {
    const row = this.db
      .prepare(
        `SELECT f.project_id FROM remediation_plans p
         JOIN findings f ON p.finding_id = f.id
         WHERE p.id = ?`,
      )
      .get(planId) as { project_id: string } | undefined;
    return row ? String(row.project_id) : null;
  }
}

export function safeJsonParse<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}
