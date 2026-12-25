export { computeLineDiff } from './diff.js';
export {
  FixEngine,
  type AutoRemediateBatchResult,
  type AutoRemediateResult,
  type AutoRemediateStep,
  type FixBundleForFinding,
} from './engine.js';
export { FixExecutor } from './executor.js';
export {
  BuildAndStructureFixProvider,
  createDefaultFixProviders,
  DataFlowAndUnusedFixProvider,
  DiagnosticSuppressionFixProvider,
  ImportAndDependencyFixProvider,
  PackageConfigFixProvider,
  TestIntegrityFixProvider,
  type FixProvider,
  type FixProviderContext,
} from './providers.js';
export { FixValidator } from './validator.js';
