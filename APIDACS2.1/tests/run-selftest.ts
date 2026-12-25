import { runRemediationTestSuite } from '../src/apidacs/remediation-selftest.js';
import { runSelfTestSuite } from '../src/apidacs/selftest.js';

const summary = runSelfTestSuite();
console.log(
  `APIDACS Core Self-Test Suite (${summary.platform}): ${summary.passed}/${summary.total} passed, ${summary.failed} failed`,
);
for (const r of summary.results) {
  const badge = r.passed ? 'PASS' : 'FAIL';
  console.log(`  [${badge}] ${r.id}: ${r.title} (${r.durationMs}ms) — ${r.details}`);
}

const rem = runRemediationTestSuite();
console.log(
  `\nAPIDACS Investigation, Remediation & Billing Suite: ${rem.passed}/${rem.total} passed, ${rem.failed} failed`,
);
for (const r of rem.results) {
  const badge = r.passed ? 'PASS' : 'FAIL';
  console.log(`  [${badge}] ${r.id}: ${r.title} (${r.durationMs}ms) — ${r.details}`);
}

if (summary.failed > 0 || rem.failed > 0) {
  process.exit(1);
}
