# Module, File, and Element Dependencies

Total edges: 3828

| Type | Source | Target | Location | Confidence |
|---|---|---|---|---|
| `DATA_FLOW` | `__dirname (scripts/build-cli.mjs)` | `path.resolve` | `scripts/build-cli.mjs:7` | `CONFIRMED` |
| `DATA_FLOW` | `rootDir (scripts/build-cli.mjs)` | `path.join` | `scripts/build-cli.mjs:8` | `CONFIRMED` |
| `DATA_FLOW` | `outDir (scripts/build-cli.mjs)` | `path.join` | `scripts/build-cli.mjs:9` | `CONFIRMED` |
| `DATA_FLOW` | `outDir (scripts/build-cli.mjs)` | `fs.mkdirSync` | `scripts/build-cli.mjs:9` | `CONFIRMED` |
| `DATA_FLOW` | `outfile (scripts/build-cli.mjs)` | `fs.chmodSync` | `scripts/build-cli.mjs:10` | `CONFIRMED` |
| `DATA_FLOW` | `outfile (scripts/build-cli.mjs)` | `sha256File` | `scripts/build-cli.mjs:10` | `CONFIRMED` |
| `DATA_FLOW` | `checksumFile (scripts/build-cli.mjs)` | `fs.existsSync` | `scripts/build-cli.mjs:11` | `CONFIRMED` |
| `DATA_FLOW` | `checksumFile (scripts/build-cli.mjs)` | `fs.readFileSync` | `scripts/build-cli.mjs:11` | `CONFIRMED` |
| `DATA_FLOW` | `checksumFile (scripts/build-cli.mjs)` | `fs.writeFileSync` | `scripts/build-cli.mjs:11` | `CONFIRMED` |
| `DATA_FLOW` | `target (scripts/build-cli.mjs)` | `fs.existsSync` | `scripts/build-cli.mjs:38` | `CONFIRMED` |
| `DATA_FLOW` | `target (scripts/build-cli.mjs)` | `sha256File` | `scripts/build-cli.mjs:38` | `CONFIRMED` |
| `DATA_FLOW` | `__dirname (scripts/build-installers.mjs)` | `path.resolve` | `scripts/build-installers.mjs:7` | `CONFIRMED` |
| `DATA_FLOW` | `rootDir (scripts/build-installers.mjs)` | `path.join` | `scripts/build-installers.mjs:8` | `CONFIRMED` |
| `DATA_FLOW` | `outDir (scripts/build-installers.mjs)` | `fs.mkdirSync` | `scripts/build-installers.mjs:9` | `CONFIRMED` |
| `DATA_FLOW` | `outDir (scripts/build-installers.mjs)` | `path.join` | `scripts/build-installers.mjs:9` | `CONFIRMED` |
| `DATA_FLOW` | `cliBundle (scripts/build-installers.mjs)` | `fs.existsSync` | `scripts/build-installers.mjs:12` | `CONFIRMED` |
| `DATA_FLOW` | `optionalIcon (scripts/build-installers.mjs)` | `path.join` | `scripts/build-installers.mjs:78` | `CONFIRMED` |
| `DATA_FLOW` | `optionalIcon (scripts/build-installers.mjs)` | `includePaths.push` | `scripts/build-installers.mjs:78` | `CONFIRMED` |
| `DATA_FLOW` | `rel (scripts/build-installers.mjs)` | `path.join` | `scripts/build-installers.mjs:84` | `CONFIRMED` |
| `DATA_FLOW` | `full (scripts/build-installers.mjs)` | `fs.existsSync` | `scripts/build-installers.mjs:85` | `CONFIRMED` |
| `DATA_FLOW` | `full (scripts/build-installers.mjs)` | `fs.readFileSync` | `scripts/build-installers.mjs:85` | `CONFIRMED` |
| `DATA_FLOW` | `zipOut (scripts/build-installers.mjs)` | `fs.writeFileSync` | `scripts/build-installers.mjs:123` | `CONFIRMED` |
| `DATA_FLOW` | `buf (scripts/build-installers.mjs)` | `fs.writeFileSync` | `scripts/build-installers.mjs:124` | `CONFIRMED` |
| `DATA_FLOW` | `__dirname (scripts/build-release.mjs)` | `path.resolve` | `scripts/build-release.mjs:8` | `CONFIRMED` |
| `DATA_FLOW` | `rootDir (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:9` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:10` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (scripts/build-release.mjs)` | `fs.rmSync` | `scripts/build-release.mjs:10` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (scripts/build-release.mjs)` | `fs.mkdirSync` | `scripts/build-release.mjs:10` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (scripts/build-release.mjs)` | `fs.readdirSync` | `scripts/build-release.mjs:10` | `CONFIRMED` |
| `DATA_FLOW` | `cliBundle (scripts/build-release.mjs)` | `fs.existsSync` | `scripts/build-release.mjs:11` | `CONFIRMED` |
| `DATA_FLOW` | `cfgPath (scripts/build-release.mjs)` | `fs.existsSync` | `scripts/build-release.mjs:14` | `CONFIRMED` |
| `DATA_FLOW` | `cfgPath (scripts/build-release.mjs)` | `fs.readFileSync` | `scripts/build-release.mjs:14` | `CONFIRMED` |
| `DATA_FLOW` | `tmp (scripts/build-release.mjs)` | `fs.writeFileSync` | `scripts/build-release.mjs:38` | `CONFIRMED` |
| `DATA_FLOW` | `tmp (scripts/build-release.mjs)` | `fs.renameSync` | `scripts/build-release.mjs:38` | `CONFIRMED` |
| `DATA_FLOW` | `checksumFile (scripts/build-release.mjs)` | `fs.existsSync` | `scripts/build-release.mjs:44` | `CONFIRMED` |
| `DATA_FLOW` | `checksumFile (scripts/build-release.mjs)` | `fs.readFileSync` | `scripts/build-release.mjs:44` | `CONFIRMED` |
| `DATA_FLOW` | `target (scripts/build-release.mjs)` | `fs.existsSync` | `scripts/build-release.mjs:65` | `CONFIRMED` |
| `DATA_FLOW` | `target (scripts/build-release.mjs)` | `sha256File` | `scripts/build-release.mjs:65` | `CONFIRMED` |
| `DATA_FLOW` | `releaseReadme (scripts/build-release.mjs)` | `fs.writeFileSync` | `scripts/build-release.mjs:122` | `CONFIRMED` |
| `DATA_FLOW` | `buf (scripts/build-release.mjs)` | `writeAtomic` | `scripts/build-release.mjs:171` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (scripts/build-release.mjs)` | `fs.existsSync` | `scripts/build-release.mjs:176` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (scripts/build-release.mjs)` | `fs.readdirSync` | `scripts/build-release.mjs:176` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:176` | `CONFIRMED` |
| `DATA_FLOW` | `entry (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:178` | `CONFIRMED` |
| `DATA_FLOW` | `targetName (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:180` | `CONFIRMED` |
| `DATA_FLOW` | `linuxFiles (scripts/build-release.mjs)` | `addOptionalIcons` | `scripts/build-release.mjs:189` | `CONFIRMED` |
| `DATA_FLOW` | `stageParent (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:205` | `CONFIRMED` |
| `DATA_FLOW` | `stageParent (scripts/build-release.mjs)` | `fs.rmSync` | `scripts/build-release.mjs:205` | `CONFIRMED` |
| `DATA_FLOW` | `pkgRoot (scripts/build-release.mjs)` | `fs.mkdirSync` | `scripts/build-release.mjs:206` | `CONFIRMED` |
| `DATA_FLOW` | `pkgRoot (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:206` | `CONFIRMED` |
| `DATA_FLOW` | `rel (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:209` | `CONFIRMED` |
| `DATA_FLOW` | `rel (scripts/build-release.mjs)` | `list.push` | `scripts/build-release.mjs:209` | `CONFIRMED` |
| `DATA_FLOW` | `src (scripts/build-release.mjs)` | `fs.existsSync` | `scripts/build-release.mjs:210` | `CONFIRMED` |
| `DATA_FLOW` | `src (scripts/build-release.mjs)` | `fs.copyFileSync` | `scripts/build-release.mjs:210` | `CONFIRMED` |
| `DATA_FLOW` | `dest (scripts/build-release.mjs)` | `path.dirname` | `scripts/build-release.mjs:212` | `CONFIRMED` |
| `DATA_FLOW` | `dest (scripts/build-release.mjs)` | `fs.copyFileSync` | `scripts/build-release.mjs:212` | `CONFIRMED` |
| `DATA_FLOW` | `dest (scripts/build-release.mjs)` | `fs.chmodSync` | `scripts/build-release.mjs:212` | `CONFIRMED` |
| `DATA_FLOW` | `tarOut (scripts/build-release.mjs)` | `fs.renameSync` | `scripts/build-release.mjs:220` | `CONFIRMED` |
| `DATA_FLOW` | `tarTmp (scripts/build-release.mjs)` | `fs.renameSync` | `scripts/build-release.mjs:221` | `CONFIRMED` |
| `DATA_FLOW` | `winFiles (scripts/build-release.mjs)` | `addOptionalIcons` | `scripts/build-release.mjs:233` | `CONFIRMED` |
| `DATA_FLOW` | `winFiles (scripts/build-release.mjs)` | `buildZipArchive` | `scripts/build-release.mjs:233` | `CONFIRMED` |
| `DATA_FLOW` | `macFiles (scripts/build-release.mjs)` | `addOptionalIcons` | `scripts/build-release.mjs:257` | `CONFIRMED` |
| `DATA_FLOW` | `macFiles (scripts/build-release.mjs)` | `buildZipArchive` | `scripts/build-release.mjs:257` | `CONFIRMED` |
| `DATA_FLOW` | `macBin (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:264` | `CONFIRMED` |
| `DATA_FLOW` | `macBin (scripts/build-release.mjs)` | `macFiles.push` | `scripts/build-release.mjs:264` | `CONFIRMED` |
| `DATA_FLOW` | `universalFiles (scripts/build-release.mjs)` | `buildZipArchive` | `scripts/build-release.mjs:278` | `CONFIRMED` |
| `DATA_FLOW` | `full (scripts/build-release.mjs)` | `fs.existsSync` | `scripts/build-release.mjs:295` | `CONFIRMED` |
| `DATA_FLOW` | `full (scripts/build-release.mjs)` | `fs.readFileSync` | `scripts/build-release.mjs:295` | `CONFIRMED` |
| `DATA_FLOW` | `full (scripts/build-release.mjs)` | `sha256File` | `scripts/build-release.mjs:295` | `CONFIRMED` |
| `DATA_FLOW` | `full (scripts/build-release.mjs)` | `fs.statSync` | `scripts/build-release.mjs:295` | `CONFIRMED` |
| `DATA_FLOW` | `fname (scripts/build-release.mjs)` | `path.join` | `scripts/build-release.mjs:330` | `CONFIRMED` |
| `DATA_FLOW` | `__dirname (scripts/build-sea.mjs)` | `path.resolve` | `scripts/build-sea.mjs:6` | `CONFIRMED` |
| `DATA_FLOW` | `rootDir (scripts/build-sea.mjs)` | `path.join` | `scripts/build-sea.mjs:7` | `CONFIRMED` |
| `DATA_FLOW` | `distCli (scripts/build-sea.mjs)` | `fs.existsSync` | `scripts/build-sea.mjs:8` | `CONFIRMED` |
| `DATA_FLOW` | `distExecDir (scripts/build-sea.mjs)` | `fs.mkdirSync` | `scripts/build-sea.mjs:9` | `CONFIRMED` |
| `DATA_FLOW` | `distExecDir (scripts/build-sea.mjs)` | `path.join` | `scripts/build-sea.mjs:9` | `CONFIRMED` |
| `DATA_FLOW` | `targetName (scripts/build-sea.mjs)` | `path.join` | `scripts/build-sea.mjs:32` | `CONFIRMED` |
| `DATA_FLOW` | `targetBin (scripts/build-sea.mjs)` | `fs.copyFileSync` | `scripts/build-sea.mjs:39` | `CONFIRMED` |
| `DATA_FLOW` | `targetBin (scripts/build-sea.mjs)` | `fs.chmodSync` | `scripts/build-sea.mjs:39` | `CONFIRMED` |
| `DATA_FLOW` | `localPostject (scripts/build-sea.mjs)` | `fs.existsSync` | `scripts/build-sea.mjs:58` | `CONFIRMED` |
| `DATA_FLOW` | `injectCmd (scripts/build-sea.mjs)` | `spawnSync` | `scripts/build-sea.mjs:65` | `CONFIRMED` |
| `DATA_FLOW` | `injectArgs (scripts/build-sea.mjs)` | `spawnSync` | `scripts/build-sea.mjs:66` | `CONFIRMED` |
| `DATA_FLOW` | `PORT (server.ts)` | `app.listen` | `server.ts:74` | `CONFIRMED` |
| `DATA_FLOW` | `HOST (server.ts)` | `app.listen` | `server.ts:75` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `getActiveWorkspace` | `server.ts:76` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `loadWorkspaceCatalog` | `server.ts:76` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `getCrossPlatformArtifactsInfo` | `server.ts:76` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `switchActiveWorkspace` | `server.ts:76` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `importHostPathAsWorkspace` | `server.ts:76` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `importUploadedFilesAsWorkspace` | `server.ts:76` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `importGitRepoAsWorkspace` | `server.ts:76` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `deleteWorkspaceById` | `server.ts:76` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `listDrivesAndMounts` | `server.ts:76` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `loadReleaseConfig` | `server.ts:76` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `buildCliBundleSync` | `server.ts:76` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `createDistributionZipBuffer` | `server.ts:76` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `buildInstallersSync` | `server.ts:76` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `path.join` | `server.ts:76` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `buildReleasePackagesSync` | `server.ts:76` | `CONFIRMED` |
| `DATA_FLOW` | `WORKSPACE_ROOT (server.ts)` | `saveReleaseConfig` | `server.ts:76` | `CONFIRMED` |
| `DATA_FLOW` | `targetId (server.ts)` | `securityManager.recordAudit` | `server.ts:105` | `CONFIRMED` |
| `DATA_FLOW` | `reg (server.ts)` | `fn` | `server.ts:174` | `CONFIRMED` |
| `DATA_FLOW` | `reg (server.ts)` | `generateAllMarkdownDocs` | `server.ts:174` | `CONFIRMED` |
| `DATA_FLOW` | `reg (server.ts)` | `validateDocumentationConsistency` | `server.ts:174` | `CONFIRMED` |
| `DATA_FLOW` | `reg (server.ts)` | `buildDetailedInvestigation` | `server.ts:174` | `CONFIRMED` |
| `DATA_FLOW` | `engine (server.ts)` | `fn` | `server.ts:175` | `CONFIRMED` |
| `DATA_FLOW` | `bootstrapToken (server.ts)` | `securityManager.claimInitialPasscode` | `server.ts:211` | `CONFIRMED` |
| `DATA_FLOW` | `passcode (server.ts)` | `securityManager.claimInitialPasscode` | `server.ts:232` | `CONFIRMED` |
| `DATA_FLOW` | `passcode (server.ts)` | `securityManager.unlockWithPasscode` | `server.ts:232` | `CONFIRMED` |
| `DATA_FLOW` | `code (server.ts)` | `res.status` | `server.ts:241` | `CONFIRMED` |
| `DATA_FLOW` | `catalog (server.ts)` | `res.json` | `server.ts:345` | `CONFIRMED` |
| `DATA_FLOW` | `requestedId (server.ts)` | `switchActiveWorkspace` | `server.ts:353` | `CONFIRMED` |
| `DATA_FLOW` | `targetPath (server.ts)` | `browseDirectory` | `server.ts:498` | `CONFIRMED` |
| `DATA_FLOW` | `tree (server.ts)` | `res.json` | `server.ts:508` | `CONFIRMED` |
| `DATA_FLOW` | `data (server.ts)` | `res.json` | `server.ts:547` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `fn` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `reg.ensureProject` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `engine.runFullScanAndLifecycle` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `generateAllMarkdownDocs` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `engine.evaluateCompliance` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `getGitStatus` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `loadScanConfig` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `validateDocumentationConsistency` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `saveScanConfig` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `buildDetailedInvestigation` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `fixEngine.generateProposalsForFinding` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `fixEngine.approveProposal` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `fixEngine.applyProposal` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `fixEngine.rollbackExecution` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `fixEngine.verifyExecution` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `engine.verifyFinding` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `fixEngine.autoRemediateAndClose` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `fixEngine.autoCloseFinding` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `fixEngine.autoRemediateBatch` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `root (server.ts)` | `getDocsDir` | `server.ts:613` | `CONFIRMED` |
| `DATA_FLOW` | `savedConfig (server.ts)` | `mergeScanConfig` | `server.ts:614` | `CONFIRMED` |
| `DATA_FLOW` | `detail (server.ts)` | `res.json` | `server.ts:708` | `CONFIRMED` |
| `DATA_FLOW` | `recommendations (server.ts)` | `res.json` | `server.ts:762` | `CONFIRMED` |
| `DATA_FLOW` | `payload (server.ts)` | `res.json` | `server.ts:806` | `CONFIRMED` |
| `DATA_FLOW` | `finding (server.ts)` | `buildDetailedInvestigation` | `server.ts:827` | `CONFIRMED` |
| `DATA_FLOW` | `bundle (server.ts)` | `res.json` | `server.ts:852` | `CONFIRMED` |
| `DATA_FLOW` | `confidence (server.ts)` | `engine.setDisposition` | `server.ts:959` | `CONFIRMED` |
| `DATA_FLOW` | `proposedChanges (server.ts)` | `engine.createRemediationPlan` | `server.ts:976` | `CONFIRMED` |
| `DATA_FLOW` | `approver (server.ts)` | `engine.approveRemediationPlan` | `server.ts:989` | `CONFIRMED` |
| `DATA_FLOW` | `approver (server.ts)` | `String` | `server.ts:989` | `CONFIRMED` |
| `DATA_FLOW` | `reason (server.ts)` | `fixEngine.rejectProposal` | `server.ts:1025` | `CONFIRMED` |
| `DATA_FLOW` | `reason (server.ts)` | `engine.reopenFinding` | `server.ts:1025` | `CONFIRMED` |
| `DATA_FLOW` | `reason (server.ts)` | `String` | `server.ts:1025` | `CONFIRMED` |
| `DATA_FLOW` | `mode (server.ts)` | `includes` | `server.ts:1081` | `CONFIRMED` |
| `DATA_FLOW` | `mode (server.ts)` | `reg.setEnforcementMode` | `server.ts:1081` | `CONFIRMED` |
| `DATA_FLOW` | `disposition (server.ts)` | `includes` | `server.ts:1083` | `CONFIRMED` |
| `DATA_FLOW` | `disposition (server.ts)` | `engine.setDisposition` | `server.ts:1083` | `CONFIRMED` |
| `DATA_FLOW` | `classification (server.ts)` | `includes` | `server.ts:1088` | `CONFIRMED` |
| `DATA_FLOW` | `classification (server.ts)` | `engine.setDisposition` | `server.ts:1088` | `CONFIRMED` |
| `DATA_FLOW` | `rationale (server.ts)` | `engine.setDisposition` | `server.ts:1092` | `CONFIRMED` |
| `DATA_FLOW` | `rationale (server.ts)` | `engine.closeFinding` | `server.ts:1092` | `CONFIRMED` |
| `DATA_FLOW` | `actor (server.ts)` | `securityManager.claimInitialPasscode` | `server.ts:1129` | `CONFIRMED` |
| `DATA_FLOW` | `actor (server.ts)` | `securityManager.unlockWithPasscode` | `server.ts:1129` | `CONFIRMED` |
| `DATA_FLOW` | `actor (server.ts)` | `fixEngine.approveProposal` | `server.ts:1129` | `CONFIRMED` |
| `DATA_FLOW` | `actor (server.ts)` | `fixEngine.applyProposal` | `server.ts:1129` | `CONFIRMED` |
| `DATA_FLOW` | `actor (server.ts)` | `fixEngine.rollbackExecution` | `server.ts:1129` | `CONFIRMED` |
| `DATA_FLOW` | `actor (server.ts)` | `fixEngine.verifyExecution` | `server.ts:1129` | `CONFIRMED` |
| `DATA_FLOW` | `actor (server.ts)` | `fixEngine.autoRemediateAndClose` | `server.ts:1129` | `CONFIRMED` |
| `DATA_FLOW` | `actor (server.ts)` | `fixEngine.autoCloseFinding` | `server.ts:1129` | `CONFIRMED` |
| `DATA_FLOW` | `actor (server.ts)` | `fixEngine.autoRemediateBatch` | `server.ts:1129` | `CONFIRMED` |
| `DATA_FLOW` | `authRef (server.ts)` | `fixEngine.applyProposal` | `server.ts:1130` | `CONFIRMED` |
| `DATA_FLOW` | `authRef (server.ts)` | `fixEngine.autoRemediateAndClose` | `server.ts:1130` | `CONFIRMED` |
| `DATA_FLOW` | `authRef (server.ts)` | `fixEngine.autoRemediateBatch` | `server.ts:1130` | `CONFIRMED` |
| `DATA_FLOW` | `graph (server.ts)` | `res.json` | `server.ts:1209` | `CONFIRMED` |
| `DATA_FLOW` | `id (server.ts)` | `reg.countFixProposalsForFinding` | `server.ts:1262` | `CONFIRMED` |
| `DATA_FLOW` | `id (server.ts)` | `all` | `server.ts:1262` | `CONFIRMED` |
| `DATA_FLOW` | `id (server.ts)` | `reg.listFixProposalsForFinding` | `server.ts:1262` | `CONFIRMED` |
| `DATA_FLOW` | `id (server.ts)` | `reg.listFixExecutionsForFinding` | `server.ts:1262` | `CONFIRMED` |
| `DATA_FLOW` | `id (server.ts)` | `reg.listFixHistoryForFinding` | `server.ts:1262` | `CONFIRMED` |
| `DATA_FLOW` | `now (server.ts)` | `stableId` | `server.ts:1264` | `CONFIRMED` |
| `DATA_FLOW` | `now (server.ts)` | `run` | `server.ts:1264` | `CONFIRMED` |
| `DATA_FLOW` | `exId (server.ts)` | `run` | `server.ts:1265` | `CONFIRMED` |
| `DATA_FLOW` | `result (server.ts)` | `res.json` | `server.ts:1297` | `CONFIRMED` |
| `DATA_FLOW` | `p (server.ts)` | `fs.existsSync` | `server.ts:1301` | `CONFIRMED` |
| `DATA_FLOW` | `p (server.ts)` | `fs.statSync` | `server.ts:1301` | `CONFIRMED` |
| `DATA_FLOW` | `name (server.ts)` | `path.join` | `server.ts:1318` | `CONFIRMED` |
| `DATA_FLOW` | `name (server.ts)` | `MANDATORY_DOC_FILES.includes` | `server.ts:1318` | `CONFIRMED` |
| `DATA_FLOW` | `name (server.ts)` | `resolveContainedPath` | `server.ts:1318` | `CONFIRMED` |
| `DATA_FLOW` | `docsDir (server.ts)` | `path.join` | `server.ts:1325` | `CONFIRMED` |
| `DATA_FLOW` | `docsDir (server.ts)` | `resolveContainedPath` | `server.ts:1325` | `CONFIRMED` |
| `DATA_FLOW` | `docs (server.ts)` | `Object.keys` | `server.ts:1341` | `CONFIRMED` |
| `DATA_FLOW` | `suite (server.ts)` | `res.json` | `server.ts:1353` | `CONFIRMED` |
| `DATA_FLOW` | `buffer (server.ts)` | `res.send` | `server.ts:1375` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (server.ts)` | `resolveContainedPath` | `server.ts:1414` | `CONFIRMED` |
| `DATA_FLOW` | `out (server.ts)` | `res.json` | `server.ts:1422` | `CONFIRMED` |
| `DATA_FLOW` | `filename (server.ts)` | `resolveContainedPath` | `server.ts:1431` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (server.ts)` | `resolveContainedPath` | `server.ts:1436` | `CONFIRMED` |
| `DATA_FLOW` | `target (server.ts)` | `engine.analyzeChangeImpact` | `server.ts:1438` | `CONFIRMED` |
| `DATA_FLOW` | `target (server.ts)` | `fs.existsSync` | `server.ts:1438` | `CONFIRMED` |
| `DATA_FLOW` | `target (server.ts)` | `fs.readFileSync` | `server.ts:1438` | `CONFIRMED` |
| `DATA_FLOW` | `target (server.ts)` | `res.sendFile` | `server.ts:1438` | `CONFIRMED` |
| `DATA_FLOW` | `target (server.ts)` | `fs.statSync` | `server.ts:1438` | `CONFIRMED` |
| `DATA_FLOW` | `distDir (server.ts)` | `express.static` | `server.ts:1577` | `CONFIRMED` |
| `DATA_FLOW` | `distDir (server.ts)` | `path.join` | `server.ts:1577` | `CONFIRMED` |
| `DATA_FLOW` | `loadSecurityStatus (src/App.tsx)` | `loadSecurityStatus` | `src/App.tsx:120` | `CONFIRMED` |
| `DATA_FLOW` | `data (src/App.tsx)` | `setSecurityStatus` | `src/App.tsx:127` | `CONFIRMED` |
| `DATA_FLOW` | `loadData (src/App.tsx)` | `loadData` | `src/App.tsx:138` | `CONFIRMED` |
| `DATA_FLOW` | `ov (src/App.tsx)` | `setOverview` | `src/App.tsx:143` | `CONFIRMED` |
| `DATA_FLOW` | `payloadStr (src/App.tsx)` | `JSON.parse` | `src/App.tsx:201` | `CONFIRMED` |
| `DATA_FLOW` | `CODE_EXTENSIONS (src/apidacs/analyzer.ts)` | `Array.from` | `src/apidacs/analyzer.ts:27` | `CONFIRMED` |
| `DATA_FLOW` | `item (src/apidacs/analyzer.ts)` | `walkAst` | `src/apidacs/analyzer.ts:75` | `CONFIRMED` |
| `DATA_FLOW` | `astNode (src/apidacs/analyzer.ts)` | `visitor` | `src/apidacs/analyzer.ts:80` | `CONFIRMED` |
| `DATA_FLOW` | `astNode (src/apidacs/analyzer.ts)` | `Object.keys` | `src/apidacs/analyzer.ts:80` | `CONFIRMED` |
| `DATA_FLOW` | `astNode (src/apidacs/analyzer.ts)` | `walkAst` | `src/apidacs/analyzer.ts:80` | `CONFIRMED` |
| `DATA_FLOW` | `giPath (src/apidacs/analyzer.ts)` | `fs.existsSync` | `src/apidacs/analyzer.ts:141` | `CONFIRMED` |
| `DATA_FLOW` | `giPath (src/apidacs/analyzer.ts)` | `fs.readFileSync` | `src/apidacs/analyzer.ts:141` | `CONFIRMED` |
| `DATA_FLOW` | `part (src/apidacs/analyzer.ts)` | `excludeSet.has` | `src/apidacs/analyzer.ts:156` | `CONFIRMED` |
| `DATA_FLOW` | `clean (src/apidacs/analyzer.ts)` | `parts.includes` | `src/apidacs/analyzer.ts:160` | `CONFIRMED` |
| `DATA_FLOW` | `excludeSet (src/apidacs/analyzer.ts)` | `isIgnoredByPattern` | `src/apidacs/analyzer.ts:180` | `CONFIRMED` |
| `DATA_FLOW` | `allowedExts (src/apidacs/analyzer.ts)` | `Array.from` | `src/apidacs/analyzer.ts:181` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (src/apidacs/analyzer.ts)` | `seen.has` | `src/apidacs/analyzer.ts:228` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (src/apidacs/analyzer.ts)` | `path.extname` | `src/apidacs/analyzer.ts:228` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (src/apidacs/analyzer.ts)` | `fs.statSync` | `src/apidacs/analyzer.ts:228` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (src/apidacs/analyzer.ts)` | `toCanonicalRelativePath` | `src/apidacs/analyzer.ts:228` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (src/apidacs/analyzer.ts)` | `seen.add` | `src/apidacs/analyzer.ts:228` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (src/apidacs/analyzer.ts)` | `collected.push` | `src/apidacs/analyzer.ts:228` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (src/apidacs/analyzer.ts)` | `recurse` | `src/apidacs/analyzer.ts:228` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (src/apidacs/analyzer.ts)` | `maybeCollectFile` | `src/apidacs/analyzer.ts:228` | `CONFIRMED` |
| `DATA_FLOW` | `relTarget (src/apidacs/analyzer.ts)` | `resolveContainedPath` | `src/apidacs/analyzer.ts:249` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/analyzer.ts)` | `fs.existsSync` | `src/apidacs/analyzer.ts:251` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/analyzer.ts)` | `fs.statSync` | `src/apidacs/analyzer.ts:251` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/analyzer.ts)` | `recurse` | `src/apidacs/analyzer.ts:251` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/analyzer.ts)` | `maybeCollectFile` | `src/apidacs/analyzer.ts:251` | `CONFIRMED` |
| `DATA_FLOW` | `fromDir (src/apidacs/analyzer.ts)` | `path.posix.join` | `src/apidacs/analyzer.ts:303` | `CONFIRMED` |
| `DATA_FLOW` | `cand (src/apidacs/analyzer.ts)` | `allRelPaths.has` | `src/apidacs/analyzer.ts:319` | `CONFIRMED` |
| `DATA_FLOW` | `next (src/apidacs/analyzer.ts)` | `visited.has` | `src/apidacs/analyzer.ts:339` | `CONFIRMED` |
| `DATA_FLOW` | `next (src/apidacs/analyzer.ts)` | `dfs` | `src/apidacs/analyzer.ts:339` | `CONFIRMED` |
| `DATA_FLOW` | `next (src/apidacs/analyzer.ts)` | `stack.has` | `src/apidacs/analyzer.ts:339` | `CONFIRMED` |
| `DATA_FLOW` | `next (src/apidacs/analyzer.ts)` | `pathList.indexOf` | `src/apidacs/analyzer.ts:339` | `CONFIRMED` |
| `DATA_FLOW` | `idx (src/apidacs/analyzer.ts)` | `pathList.slice` | `src/apidacs/analyzer.ts:343` | `CONFIRMED` |
| `DATA_FLOW` | `sig (src/apidacs/analyzer.ts)` | `seenSignatures.has` | `src/apidacs/analyzer.ts:346` | `CONFIRMED` |
| `DATA_FLOW` | `sig (src/apidacs/analyzer.ts)` | `seenSignatures.add` | `src/apidacs/analyzer.ts:346` | `CONFIRMED` |
| `DATA_FLOW` | `node (src/apidacs/analyzer.ts)` | `Array.isArray` | `src/apidacs/analyzer.ts:360` | `CONFIRMED` |
| `DATA_FLOW` | `node (src/apidacs/analyzer.ts)` | `visited.add` | `src/apidacs/analyzer.ts:360` | `CONFIRMED` |
| `DATA_FLOW` | `node (src/apidacs/analyzer.ts)` | `stack.add` | `src/apidacs/analyzer.ts:360` | `CONFIRMED` |
| `DATA_FLOW` | `node (src/apidacs/analyzer.ts)` | `pathList.push` | `src/apidacs/analyzer.ts:360` | `CONFIRMED` |
| `DATA_FLOW` | `node (src/apidacs/analyzer.ts)` | `adjacency.get` | `src/apidacs/analyzer.ts:360` | `CONFIRMED` |
| `DATA_FLOW` | `node (src/apidacs/analyzer.ts)` | `stack.delete` | `src/apidacs/analyzer.ts:360` | `CONFIRMED` |
| `DATA_FLOW` | `node (src/apidacs/analyzer.ts)` | `visited.has` | `src/apidacs/analyzer.ts:360` | `CONFIRMED` |
| `DATA_FLOW` | `node (src/apidacs/analyzer.ts)` | `dfs` | `src/apidacs/analyzer.ts:360` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/analyzer.ts)` | `loadGitIgnorePatterns` | `src/apidacs/analyzer.ts:375` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/analyzer.ts)` | `toCanonicalRelativePath` | `src/apidacs/analyzer.ts:375` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/analyzer.ts)` | `resolveContainedPath` | `src/apidacs/analyzer.ts:375` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/analyzer.ts)` | `recurse` | `src/apidacs/analyzer.ts:375` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/analyzer.ts)` | `discoverSourceFiles` | `src/apidacs/analyzer.ts:375` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/analyzer.ts)` | `resolveImportTarget` | `src/apidacs/analyzer.ts:375` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/analyzer.ts)` | `path.join` | `src/apidacs/analyzer.ts:375` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/analyzer.ts)` | `safeSpawn` | `src/apidacs/analyzer.ts:375` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/analyzer.ts)` | `path.resolve` | `src/apidacs/analyzer.ts:375` | `CONFIRMED` |
| `DATA_FLOW` | `cfg (src/apidacs/analyzer.ts)` | `discoverSourceFiles` | `src/apidacs/analyzer.ts:376` | `CONFIRMED` |
| `DATA_FLOW` | `onLog (src/apidacs/analyzer.ts)` | `discoverSourceFiles` | `src/apidacs/analyzer.ts:377` | `CONFIRMED` |
| `DATA_FLOW` | `now (src/apidacs/analyzer.ts)` | `analyzePythonFile` | `src/apidacs/analyzer.ts:378` | `CONFIRMED` |
| `DATA_FLOW` | `files (src/apidacs/analyzer.ts)` | `dedupe` | `src/apidacs/analyzer.ts:381` | `CONFIRMED` |
| `DATA_FLOW` | `variables (src/apidacs/analyzer.ts)` | `analyzePythonFile` | `src/apidacs/analyzer.ts:382` | `CONFIRMED` |
| `DATA_FLOW` | `variables (src/apidacs/analyzer.ts)` | `dedupe` | `src/apidacs/analyzer.ts:382` | `CONFIRMED` |
| `DATA_FLOW` | `functions (src/apidacs/analyzer.ts)` | `analyzePythonFile` | `src/apidacs/analyzer.ts:383` | `CONFIRMED` |
| `DATA_FLOW` | `functions (src/apidacs/analyzer.ts)` | `dedupe` | `src/apidacs/analyzer.ts:383` | `CONFIRMED` |
| `DATA_FLOW` | `types (src/apidacs/analyzer.ts)` | `analyzePythonFile` | `src/apidacs/analyzer.ts:384` | `CONFIRMED` |
| `DATA_FLOW` | `types (src/apidacs/analyzer.ts)` | `dedupe` | `src/apidacs/analyzer.ts:384` | `CONFIRMED` |
| `DATA_FLOW` | `features (src/apidacs/analyzer.ts)` | `dedupe` | `src/apidacs/analyzer.ts:385` | `CONFIRMED` |
| `DATA_FLOW` | `edges (src/apidacs/analyzer.ts)` | `dedupe` | `src/apidacs/analyzer.ts:386` | `CONFIRMED` |
| `DATA_FLOW` | `tests (src/apidacs/analyzer.ts)` | `analyzePythonFile` | `src/apidacs/analyzer.ts:387` | `CONFIRMED` |
| `DATA_FLOW` | `tests (src/apidacs/analyzer.ts)` | `dedupe` | `src/apidacs/analyzer.ts:387` | `CONFIRMED` |
| `DATA_FLOW` | `diagnostics (src/apidacs/analyzer.ts)` | `analyzePythonFile` | `src/apidacs/analyzer.ts:388` | `CONFIRMED` |
| `DATA_FLOW` | `allRelPaths (src/apidacs/analyzer.ts)` | `resolveImportTarget` | `src/apidacs/analyzer.ts:391` | `CONFIRMED` |
| `DATA_FLOW` | `absFile (src/apidacs/analyzer.ts)` | `toCanonicalRelativePath` | `src/apidacs/analyzer.ts:393` | `CONFIRMED` |
| `DATA_FLOW` | `absFile (src/apidacs/analyzer.ts)` | `fs.readFileSync` | `src/apidacs/analyzer.ts:393` | `CONFIRMED` |
| `DATA_FLOW` | `relPath (src/apidacs/analyzer.ts)` | `allRelPaths.add` | `src/apidacs/analyzer.ts:394` | `CONFIRMED` |
| `DATA_FLOW` | `relPath (src/apidacs/analyzer.ts)` | `fileContentMap.set` | `src/apidacs/analyzer.ts:394` | `CONFIRMED` |
| `DATA_FLOW` | `relPath (src/apidacs/analyzer.ts)` | `path.extname` | `src/apidacs/analyzer.ts:394` | `CONFIRMED` |
| `DATA_FLOW` | `relPath (src/apidacs/analyzer.ts)` | `test` | `src/apidacs/analyzer.ts:394` | `CONFIRMED` |
| `DATA_FLOW` | `relPath (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:394` | `CONFIRMED` |
| `DATA_FLOW` | `relPath (src/apidacs/analyzer.ts)` | `detectLanguage` | `src/apidacs/analyzer.ts:394` | `CONFIRMED` |
| `DATA_FLOW` | `ext (src/apidacs/analyzer.ts)` | `allowedExts.has` | `src/apidacs/analyzer.ts:400` | `CONFIRMED` |
| `DATA_FLOW` | `fileAdjacency (src/apidacs/analyzer.ts)` | `findCycles` | `src/apidacs/analyzer.ts:430` | `CONFIRMED` |
| `DATA_FLOW` | `fileRec (src/apidacs/analyzer.ts)` | `analyzePythonFile` | `src/apidacs/analyzer.ts:433` | `CONFIRMED` |
| `DATA_FLOW` | `content (src/apidacs/analyzer.ts)` | `fileContentMap.set` | `src/apidacs/analyzer.ts:435` | `CONFIRMED` |
| `DATA_FLOW` | `content (src/apidacs/analyzer.ts)` | `hashNormalizedContent` | `src/apidacs/analyzer.ts:435` | `CONFIRMED` |
| `DATA_FLOW` | `content (src/apidacs/analyzer.ts)` | `Buffer.byteLength` | `src/apidacs/analyzer.ts:435` | `CONFIRMED` |
| `DATA_FLOW` | `content (src/apidacs/analyzer.ts)` | `analyzePythonFile` | `src/apidacs/analyzer.ts:435` | `CONFIRMED` |
| `DATA_FLOW` | `content (src/apidacs/analyzer.ts)` | `parse` | `src/apidacs/analyzer.ts:435` | `CONFIRMED` |
| `DATA_FLOW` | `loc (src/apidacs/analyzer.ts)` | `list.push` | `src/apidacs/analyzer.ts:441` | `CONFIRMED` |
| `DATA_FLOW` | `list (src/apidacs/analyzer.ts)` | `allCallNamesGlobal.set` | `src/apidacs/analyzer.ts:444` | `CONFIRMED` |
| `DATA_FLOW` | `tail (src/apidacs/analyzer.ts)` | `recordOne` | `src/apidacs/analyzer.ts:453` | `CONFIRMED` |
| `DATA_FLOW` | `commentIdx (src/apidacs/analyzer.ts)` | `lineText.slice` | `src/apidacs/analyzer.ts:482` | `CONFIRMED` |
| `DATA_FLOW` | `commentText (src/apidacs/analyzer.ts)` | `emitSuppressionDiagnostic` | `src/apidacs/analyzer.ts:484` | `CONFIRMED` |
| `DATA_FLOW` | `ast (src/apidacs/analyzer.ts)` | `walkAst` | `src/apidacs/analyzer.ts:515` | `CONFIRMED` |
| `DATA_FLOW` | `fileExports (src/apidacs/analyzer.ts)` | `exportedSymbolsByFile.set` | `src/apidacs/analyzer.ts:559` | `CONFIRMED` |
| `DATA_FLOW` | `spec (src/apidacs/analyzer.ts)` | `resolveImportTarget` | `src/apidacs/analyzer.ts:585` | `CONFIRMED` |
| `DATA_FLOW` | `spec (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:585` | `CONFIRMED` |
| `DATA_FLOW` | `targetFile (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:587` | `CONFIRMED` |
| `DATA_FLOW` | `targetFile (src/apidacs/analyzer.ts)` | `importedSymbolsByTargetFile.has` | `src/apidacs/analyzer.ts:587` | `CONFIRMED` |
| `DATA_FLOW` | `targetFile (src/apidacs/analyzer.ts)` | `importedSymbolsByTargetFile.set` | `src/apidacs/analyzer.ts:587` | `CONFIRMED` |
| `DATA_FLOW` | `targetFile (src/apidacs/analyzer.ts)` | `importedSymbolsByTargetFile.get` | `src/apidacs/analyzer.ts:587` | `CONFIRMED` |
| `DATA_FLOW` | `targetLabel (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:589` | `CONFIRMED` |
| `DATA_FLOW` | `idNode (src/apidacs/analyzer.ts)` | `extractTypeAnnotation` | `src/apidacs/analyzer.ts:667` | `CONFIRMED` |
| `DATA_FLOW` | `initNode (src/apidacs/analyzer.ts)` | `summarizeAstExpr` | `src/apidacs/analyzer.ts:674` | `CONFIRMED` |
| `DATA_FLOW` | `rec (src/apidacs/analyzer.ts)` | `localVars.set` | `src/apidacs/analyzer.ts:682` | `CONFIRMED` |
| `DATA_FLOW` | `fnNode (src/apidacs/analyzer.ts)` | `extractReturnType` | `src/apidacs/analyzer.ts:721` | `CONFIRMED` |
| `DATA_FLOW` | `pName (src/apidacs/analyzer.ts)` | `bodyIdentifiers.has` | `src/apidacs/analyzer.ts:754` | `CONFIRMED` |
| `DATA_FLOW` | `fnRec (src/apidacs/analyzer.ts)` | `localFunctions.set` | `src/apidacs/analyzer.ts:779` | `CONFIRMED` |
| `DATA_FLOW` | `fnRec (src/apidacs/analyzer.ts)` | `functions.push` | `src/apidacs/analyzer.ts:779` | `CONFIRMED` |
| `DATA_FLOW` | `callee (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:803` | `CONFIRMED` |
| `DATA_FLOW` | `p (src/apidacs/analyzer.ts)` | `extractTypeAnnotation` | `src/apidacs/analyzer.ts:822` | `CONFIRMED` |
| `DATA_FLOW` | `typeName (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:851` | `CONFIRMED` |
| `DATA_FLOW` | `typeName (src/apidacs/analyzer.ts)` | `fileExports.has` | `src/apidacs/analyzer.ts:851` | `CONFIRMED` |
| `DATA_FLOW` | `arg (src/apidacs/analyzer.ts)` | `getCalleeName` | `src/apidacs/analyzer.ts:898` | `CONFIRMED` |
| `DATA_FLOW` | `refName (src/apidacs/analyzer.ts)` | `recordCallSite` | `src/apidacs/analyzer.ts:902` | `CONFIRMED` |
| `DATA_FLOW` | `expr (src/apidacs/analyzer.ts)` | `getCalleeName` | `src/apidacs/analyzer.ts:939` | `CONFIRMED` |
| `DATA_FLOW` | `tag (src/apidacs/analyzer.ts)` | `test` | `src/apidacs/analyzer.ts:965` | `CONFIRMED` |
| `DATA_FLOW` | `attrName (src/apidacs/analyzer.ts)` | `test` | `src/apidacs/analyzer.ts:970` | `CONFIRMED` |
| `DATA_FLOW` | `cName (src/apidacs/analyzer.ts)` | `callees.push` | `src/apidacs/analyzer.ts:1011` | `CONFIRMED` |
| `DATA_FLOW` | `cName (src/apidacs/analyzer.ts)` | `recordCallSite` | `src/apidacs/analyzer.ts:1011` | `CONFIRMED` |
| `DATA_FLOW` | `cName (src/apidacs/analyzer.ts)` | `test` | `src/apidacs/analyzer.ts:1011` | `CONFIRMED` |
| `DATA_FLOW` | `cName (src/apidacs/analyzer.ts)` | `localFunctions.get` | `src/apidacs/analyzer.ts:1011` | `CONFIRMED` |
| `DATA_FLOW` | `testTitle (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:1014` | `CONFIRMED` |
| `DATA_FLOW` | `body (src/apidacs/analyzer.ts)` | `walkAst` | `src/apidacs/analyzer.ts:1021` | `CONFIRMED` |
| `DATA_FLOW` | `cn (src/apidacs/analyzer.ts)` | `calls.push` | `src/apidacs/analyzer.ts:1029` | `CONFIRMED` |
| `DATA_FLOW` | `cn (src/apidacs/analyzer.ts)` | `test` | `src/apidacs/analyzer.ts:1029` | `CONFIRMED` |
| `DATA_FLOW` | `cn (src/apidacs/analyzer.ts)` | `covered.push` | `src/apidacs/analyzer.ts:1029` | `CONFIRMED` |
| `DATA_FLOW` | `sym (src/apidacs/analyzer.ts)` | `testCoveredSymbolsGlobal.has` | `src/apidacs/analyzer.ts:1050` | `CONFIRMED` |
| `DATA_FLOW` | `sym (src/apidacs/analyzer.ts)` | `testCoveredSymbolsGlobal.set` | `src/apidacs/analyzer.ts:1050` | `CONFIRMED` |
| `DATA_FLOW` | `sym (src/apidacs/analyzer.ts)` | `testCoveredSymbolsGlobal.get` | `src/apidacs/analyzer.ts:1050` | `CONFIRMED` |
| `DATA_FLOW` | `calleeName (src/apidacs/analyzer.ts)` | `isLoggingCall` | `src/apidacs/analyzer.ts:1108` | `CONFIRMED` |
| `DATA_FLOW` | `locStr (src/apidacs/analyzer.ts)` | `v.logOnlyReads.push` | `src/apidacs/analyzer.ts:1148` | `CONFIRMED` |
| `DATA_FLOW` | `locStr (src/apidacs/analyzer.ts)` | `v.readLocations.push` | `src/apidacs/analyzer.ts:1148` | `CONFIRMED` |
| `DATA_FLOW` | `callTarget (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:1234` | `CONFIRMED` |
| `DATA_FLOW` | `ep (src/apidacs/analyzer.ts)` | `backendEndpoints.has` | `src/apidacs/analyzer.ts:1375` | `CONFIRMED` |
| `DATA_FLOW` | `cycle (src/apidacs/analyzer.ts)` | `cycles.push` | `src/apidacs/analyzer.ts:1397` | `CONFIRMED` |
| `DATA_FLOW` | `tscBin (src/apidacs/analyzer.ts)` | `fs.existsSync` | `src/apidacs/analyzer.ts:1426` | `CONFIRMED` |
| `DATA_FLOW` | `cmd (src/apidacs/analyzer.ts)` | `safeSpawn` | `src/apidacs/analyzer.ts:1427` | `CONFIRMED` |
| `DATA_FLOW` | `args (src/apidacs/analyzer.ts)` | `safeSpawn` | `src/apidacs/analyzer.ts:1428` | `CONFIRMED` |
| `DATA_FLOW` | `lineText (src/apidacs/analyzer.ts)` | `findPythonCommentStart` | `src/apidacs/analyzer.ts:1433` | `CONFIRMED` |
| `DATA_FLOW` | `m (src/apidacs/analyzer.ts)` | `extractTypeAnnotation` | `src/apidacs/analyzer.ts:1434` | `CONFIRMED` |
| `DATA_FLOW` | `rel (src/apidacs/analyzer.ts)` | `isIgnoredByPattern` | `src/apidacs/analyzer.ts:1436` | `CONFIRMED` |
| `DATA_FLOW` | `rel (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:1436` | `CONFIRMED` |
| `DATA_FLOW` | `line (src/apidacs/analyzer.ts)` | `String` | `src/apidacs/analyzer.ts:1567` | `CONFIRMED` |
| `DATA_FLOW` | `line (src/apidacs/analyzer.ts)` | `recordCallSite` | `src/apidacs/analyzer.ts:1567` | `CONFIRMED` |
| `DATA_FLOW` | `fnName (src/apidacs/analyzer.ts)` | `test` | `src/apidacs/analyzer.ts:1570` | `CONFIRMED` |
| `DATA_FLOW` | `fnName (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:1570` | `CONFIRMED` |
| `DATA_FLOW` | `fnName (src/apidacs/analyzer.ts)` | `fileExports.has` | `src/apidacs/analyzer.ts:1570` | `CONFIRMED` |
| `DATA_FLOW` | `fnName (src/apidacs/analyzer.ts)` | `localFunctions.set` | `src/apidacs/analyzer.ts:1570` | `CONFIRMED` |
| `DATA_FLOW` | `varName (src/apidacs/analyzer.ts)` | `fileExports.has` | `src/apidacs/analyzer.ts:1633` | `CONFIRMED` |
| `DATA_FLOW` | `varName (src/apidacs/analyzer.ts)` | `stableId` | `src/apidacs/analyzer.ts:1633` | `CONFIRMED` |
| `DATA_FLOW` | `varName (src/apidacs/analyzer.ts)` | `inferIntendedConsumer` | `src/apidacs/analyzer.ts:1633` | `CONFIRMED` |
| `DATA_FLOW` | `varName (src/apidacs/analyzer.ts)` | `localVars.set` | `src/apidacs/analyzer.ts:1633` | `CONFIRMED` |
| `DATA_FLOW` | `varName (src/apidacs/analyzer.ts)` | `test` | `src/apidacs/analyzer.ts:1633` | `CONFIRMED` |
| `DATA_FLOW` | `varName (src/apidacs/analyzer.ts)` | `content.split` | `src/apidacs/analyzer.ts:1633` | `CONFIRMED` |
| `DATA_FLOW` | `v (src/apidacs/analyzer.ts)` | `variables.push` | `src/apidacs/analyzer.ts:1636` | `CONFIRMED` |
| `DATA_FLOW` | `arg (src/apidacs/cli.ts)` | `positional.push` | `src/apidacs/cli.ts:37` | `CONFIRMED` |
| `DATA_FLOW` | `eqIdx (src/apidacs/cli.ts)` | `arg.slice` | `src/apidacs/cli.ts:39` | `CONFIRMED` |
| `DATA_FLOW` | `asJson (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:125` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `installGitHooks` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `startStandaloneServe` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `registry.ensureProject` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `engine.runFullScanAndLifecycle` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `generateAllMarkdownDocs` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `engine.evaluateCompliance` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `engine.verifyFinding` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `getGitStatus` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `validateDocumentationConsistency` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `projectRoot (src/apidacs/cli.ts)` | `reg.ensureProject` | `src/apidacs/cli.ts:126` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `all` | `src/apidacs/cli.ts:130` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `engine.setDisposition` | `src/apidacs/cli.ts:130` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `engine.closeFinding` | `src/apidacs/cli.ts:130` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `engine.reopenFinding` | `src/apidacs/cli.ts:130` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `engine.investigateFinding` | `src/apidacs/cli.ts:130` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `engine.createRemediationPlan` | `src/apidacs/cli.ts:130` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `engine.approveRemediationPlan` | `src/apidacs/cli.ts:130` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `get` | `src/apidacs/cli.ts:130` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `engine.verifyFinding` | `src/apidacs/cli.ts:130` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `includes` | `src/apidacs/cli.ts:130` | `CONFIRMED` |
| `DATA_FLOW` | `arg2 (src/apidacs/cli.ts)` | `engine.analyzeChangeImpact` | `src/apidacs/cli.ts:130` | `CONFIRMED` |
| `DATA_FLOW` | `port (src/apidacs/cli.ts)` | `startStandaloneServe` | `src/apidacs/cli.ts:172` | `CONFIRMED` |
| `DATA_FLOW` | `port (src/apidacs/cli.ts)` | `server.listen` | `src/apidacs/cli.ts:172` | `CONFIRMED` |
| `DATA_FLOW` | `registry (src/apidacs/cli.ts)` | `generateAllMarkdownDocs` | `src/apidacs/cli.ts:176` | `CONFIRMED` |
| `DATA_FLOW` | `registry (src/apidacs/cli.ts)` | `validateDocumentationConsistency` | `src/apidacs/cli.ts:176` | `CONFIRMED` |
| `DATA_FLOW` | `byState (src/apidacs/cli.ts)` | `Object.entries` | `src/apidacs/cli.ts:270` | `CONFIRMED` |
| `DATA_FLOW` | `summary (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:272` | `CONFIRMED` |
| `DATA_FLOW` | `hist (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:313` | `CONFIRMED` |
| `DATA_FLOW` | `cls (src/apidacs/cli.ts)` | `engine.setDisposition` | `src/apidacs/cli.ts:322` | `CONFIRMED` |
| `DATA_FLOW` | `disp (src/apidacs/cli.ts)` | `engine.setDisposition` | `src/apidacs/cli.ts:323` | `CONFIRMED` |
| `DATA_FLOW` | `conf (src/apidacs/cli.ts)` | `engine.setDisposition` | `src/apidacs/cli.ts:324` | `CONFIRMED` |
| `DATA_FLOW` | `rat (src/apidacs/cli.ts)` | `engine.setDisposition` | `src/apidacs/cli.ts:325` | `CONFIRMED` |
| `DATA_FLOW` | `f (src/apidacs/cli.ts)` | `engine.analyzeChangeImpact` | `src/apidacs/cli.ts:331` | `CONFIRMED` |
| `DATA_FLOW` | `reason (src/apidacs/cli.ts)` | `engine.reopenFinding` | `src/apidacs/cli.ts:347` | `CONFIRMED` |
| `DATA_FLOW` | `ev (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:383` | `CONFIRMED` |
| `DATA_FLOW` | `ev (src/apidacs/cli.ts)` | `JSON.stringify` | `src/apidacs/cli.ts:383` | `CONFIRMED` |
| `DATA_FLOW` | `plans (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:408` | `CONFIRMED` |
| `DATA_FLOW` | `plans (src/apidacs/cli.ts)` | `JSON.stringify` | `src/apidacs/cli.ts:408` | `CONFIRMED` |
| `DATA_FLOW` | `plan (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:417` | `CONFIRMED` |
| `DATA_FLOW` | `plan (src/apidacs/cli.ts)` | `JSON.stringify` | `src/apidacs/cli.ts:417` | `CONFIRMED` |
| `DATA_FLOW` | `res (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:425` | `CONFIRMED` |
| `DATA_FLOW` | `cycles (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:469` | `CONFIRMED` |
| `DATA_FLOW` | `cycles (src/apidacs/cli.ts)` | `JSON.stringify` | `src/apidacs/cli.ts:469` | `CONFIRMED` |
| `DATA_FLOW` | `filtered (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:477` | `CONFIRMED` |
| `DATA_FLOW` | `imp (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:488` | `CONFIRMED` |
| `DATA_FLOW` | `imp (src/apidacs/cli.ts)` | `JSON.stringify` | `src/apidacs/cli.ts:488` | `CONFIRMED` |
| `DATA_FLOW` | `impacts (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:493` | `CONFIRMED` |
| `DATA_FLOW` | `impacts (src/apidacs/cli.ts)` | `JSON.stringify` | `src/apidacs/cli.ts:493` | `CONFIRMED` |
| `DATA_FLOW` | `tests (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:501` | `CONFIRMED` |
| `DATA_FLOW` | `tests (src/apidacs/cli.ts)` | `JSON.stringify` | `src/apidacs/cli.ts:501` | `CONFIRMED` |
| `DATA_FLOW` | `list (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:507` | `CONFIRMED` |
| `DATA_FLOW` | `val (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:525` | `CONFIRMED` |
| `DATA_FLOW` | `docs (src/apidacs/cli.ts)` | `Object.keys` | `src/apidacs/cli.ts:533` | `CONFIRMED` |
| `DATA_FLOW` | `comp (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:577` | `CONFIRMED` |
| `DATA_FLOW` | `comp (src/apidacs/cli.ts)` | `JSON.stringify` | `src/apidacs/cli.ts:577` | `CONFIRMED` |
| `DATA_FLOW` | `rows (src/apidacs/cli.ts)` | `printJsonOrText` | `src/apidacs/cli.ts:578` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/docs.ts)` | `fs.existsSync` | `src/apidacs/docs.ts:329` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/docs.ts)` | `fs.readFileSync` | `src/apidacs/docs.ts:329` | `CONFIRMED` |
| `DATA_FLOW` | `actual (src/apidacs/docs.ts)` | `hashNormalizedContent` | `src/apidacs/docs.ts:334` | `CONFIRMED` |
| `DATA_FLOW` | `docsDir (src/apidacs/docs.ts)` | `ensureDir` | `src/apidacs/docs.ts:352` | `CONFIRMED` |
| `DATA_FLOW` | `docsDir (src/apidacs/docs.ts)` | `path.join` | `src/apidacs/docs.ts:352` | `CONFIRMED` |
| `DATA_FLOW` | `name (src/apidacs/docs.ts)` | `path.join` | `src/apidacs/docs.ts:354` | `CONFIRMED` |
| `DATA_FLOW` | `name (src/apidacs/docs.ts)` | `missingFiles.push` | `src/apidacs/docs.ts:354` | `CONFIRMED` |
| `DATA_FLOW` | `name (src/apidacs/docs.ts)` | `driftedFiles.push` | `src/apidacs/docs.ts:354` | `CONFIRMED` |
| `DATA_FLOW` | `name (src/apidacs/docs.ts)` | `backup.set` | `src/apidacs/docs.ts:354` | `CONFIRMED` |
| `DATA_FLOW` | `p (src/apidacs/docs.ts)` | `fs.existsSync` | `src/apidacs/docs.ts:361` | `CONFIRMED` |
| `DATA_FLOW` | `p (src/apidacs/docs.ts)` | `fs.readFileSync` | `src/apidacs/docs.ts:361` | `CONFIRMED` |
| `DATA_FLOW` | `p (src/apidacs/docs.ts)` | `fs.unlinkSync` | `src/apidacs/docs.ts:361` | `CONFIRMED` |
| `DATA_FLOW` | `p (src/apidacs/docs.ts)` | `fs.writeFileSync` | `src/apidacs/docs.ts:361` | `CONFIRMED` |
| `DATA_FLOW` | `oldEnd (src/apidacs/fix-engine/diff.ts)` | `oldLines.slice` | `src/apidacs/fix-engine/diff.ts:31` | `CONFIRMED` |
| `DATA_FLOW` | `newEnd (src/apidacs/fix-engine/diff.ts)` | `newLines.slice` | `src/apidacs/fix-engine/diff.ts:32` | `CONFIRMED` |
| `DATA_FLOW` | `oldLines (src/apidacs/fix-engine/diff.ts)` | `diffLineArrays` | `src/apidacs/fix-engine/diff.ts:161` | `CONFIRMED` |
| `DATA_FLOW` | `newLines (src/apidacs/fix-engine/diff.ts)` | `diffLineArrays` | `src/apidacs/fix-engine/diff.ts:162` | `CONFIRMED` |
| `DATA_FLOW` | `idx (src/apidacs/fix-engine/diff.ts)` | `changeIndices.push` | `src/apidacs/fix-engine/diff.ts:189` | `CONFIRMED` |
| `DATA_FLOW` | `start (src/apidacs/fix-engine/diff.ts)` | `edits.slice` | `src/apidacs/fix-engine/diff.ts:190` | `CONFIRMED` |
| `DATA_FLOW` | `end (src/apidacs/fix-engine/diff.ts)` | `Math.max` | `src/apidacs/fix-engine/diff.ts:191` | `CONFIRMED` |
| `DATA_FLOW` | `prefix (src/apidacs/fix-engine/diff.ts)` | `oldLines.slice` | `src/apidacs/fix-engine/diff.ts:219` | `CONFIRMED` |
| `DATA_FLOW` | `prefix (src/apidacs/fix-engine/diff.ts)` | `newLines.slice` | `src/apidacs/fix-engine/diff.ts:219` | `CONFIRMED` |
| `DATA_FLOW` | `deps (src/apidacs/fix-engine/engine.ts)` | `Array.from` | `src/apidacs/fix-engine/engine.ts:91` | `CONFIRMED` |
| `DATA_FLOW` | `proposal (src/apidacs/fix-engine/engine.ts)` | `validator.validateProposal` | `src/apidacs/fix-engine/engine.ts:229` | `CONFIRMED` |
| `DATA_FLOW` | `proposal (src/apidacs/fix-engine/engine.ts)` | `registry.upsertFixProposal` | `src/apidacs/fix-engine/engine.ts:229` | `CONFIRMED` |
| `DATA_FLOW` | `disposition (src/apidacs/fix-engine/engine.ts)` | `FixEngine.NO_CHANGE_DISPOSITIONS.has` | `src/apidacs/fix-engine/engine.ts:546` | `CONFIRMED` |
| `DATA_FLOW` | `disposition (src/apidacs/fix-engine/engine.ts)` | `defaultClassificationForDisposition` | `src/apidacs/fix-engine/engine.ts:546` | `CONFIRMED` |
| `DATA_FLOW` | `disposition (src/apidacs/fix-engine/engine.ts)` | `lifecycle.setDisposition` | `src/apidacs/fix-engine/engine.ts:546` | `CONFIRMED` |
| `DATA_FLOW` | `targetClassification (src/apidacs/fix-engine/engine.ts)` | `lifecycle.setDisposition` | `src/apidacs/fix-engine/engine.ts:606` | `CONFIRMED` |
| `DATA_FLOW` | `now (src/apidacs/fix-engine/engine.ts)` | `run` | `src/apidacs/fix-engine/engine.ts:698` | `CONFIRMED` |
| `DATA_FLOW` | `steps (src/apidacs/fix-engine/engine.ts)` | `ensureReadyForRemediationOrClose` | `src/apidacs/fix-engine/engine.ts:774` | `CONFIRMED` |
| `DATA_FLOW` | `steps (src/apidacs/fix-engine/engine.ts)` | `syncDocsQuietly` | `src/apidacs/fix-engine/engine.ts:774` | `CONFIRMED` |
| `DATA_FLOW` | `finding (src/apidacs/fix-engine/engine.ts)` | `getDependentComponents` | `src/apidacs/fix-engine/engine.ts:775` | `CONFIRMED` |
| `DATA_FLOW` | `finding (src/apidacs/fix-engine/engine.ts)` | `p.supports` | `src/apidacs/fix-engine/engine.ts:775` | `CONFIRMED` |
| `DATA_FLOW` | `classification (src/apidacs/fix-engine/engine.ts)` | `lifecycle.setDisposition` | `src/apidacs/fix-engine/engine.ts:900` | `CONFIRMED` |
| `DATA_FLOW` | `rationale (src/apidacs/fix-engine/engine.ts)` | `lifecycle.setDisposition` | `src/apidacs/fix-engine/engine.ts:1039` | `CONFIRMED` |
| `DATA_FLOW` | `rationale (src/apidacs/fix-engine/engine.ts)` | `lifecycle.closeFinding` | `src/apidacs/fix-engine/engine.ts:1039` | `CONFIRMED` |
| `DATA_FLOW` | `limit (src/apidacs/fix-engine/engine.ts)` | `slice` | `src/apidacs/fix-engine/engine.ts:1093` | `CONFIRMED` |
| `DATA_FLOW` | `res (src/apidacs/fix-engine/engine.ts)` | `results.push` | `src/apidacs/fix-engine/engine.ts:1127` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/fix-engine/executor.ts)` | `path.join` | `src/apidacs/fix-engine/executor.ts:10` | `CONFIRMED` |
| `DATA_FLOW` | `tmpName (src/apidacs/fix-engine/executor.ts)` | `path.join` | `src/apidacs/fix-engine/executor.ts:11` | `CONFIRMED` |
| `DATA_FLOW` | `tmpPath (src/apidacs/fix-engine/executor.ts)` | `fs.writeFileSync` | `src/apidacs/fix-engine/executor.ts:12` | `CONFIRMED` |
| `DATA_FLOW` | `tmpPath (src/apidacs/fix-engine/executor.ts)` | `fs.renameSync` | `src/apidacs/fix-engine/executor.ts:12` | `CONFIRMED` |
| `DATA_FLOW` | `proposal (src/apidacs/fix-engine/executor.ts)` | `validator.validateProposal` | `src/apidacs/fix-engine/executor.ts:33` | `CONFIRMED` |
| `DATA_FLOW` | `originalContent (src/apidacs/fix-engine/executor.ts)` | `hashNormalizedContent` | `src/apidacs/fix-engine/executor.ts:71` | `CONFIRMED` |
| `DATA_FLOW` | `executionId (src/apidacs/fix-engine/executor.ts)` | `registry.getFixExecution` | `src/apidacs/fix-engine/executor.ts:115` | `CONFIRMED` |
| `DATA_FLOW` | `executionId (src/apidacs/fix-engine/executor.ts)` | `registry.updateFixExecution` | `src/apidacs/fix-engine/executor.ts:115` | `CONFIRMED` |
| `DATA_FLOW` | `execution (src/apidacs/fix-engine/executor.ts)` | `registry.insertFixExecution` | `src/apidacs/fix-engine/executor.ts:116` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/fix-engine/executor.ts)` | `fs.readFileSync` | `src/apidacs/fix-engine/executor.ts:201` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/fix-engine/executor.ts)` | `atomicWriteFile` | `src/apidacs/fix-engine/executor.ts:201` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/fix-engine/executor.ts)` | `fs.existsSync` | `src/apidacs/fix-engine/executor.ts:201` | `CONFIRMED` |
| `DATA_FLOW` | `now (src/apidacs/fix-engine/executor.ts)` | `stableId` | `src/apidacs/fix-engine/executor.ts:205` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/fix-engine/providers.ts)` | `fs.existsSync` | `src/apidacs/fix-engine/providers.ts:31` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/fix-engine/providers.ts)` | `fs.statSync` | `src/apidacs/fix-engine/providers.ts:31` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/fix-engine/providers.ts)` | `fs.readFileSync` | `src/apidacs/fix-engine/providers.ts:31` | `CONFIRMED` |
| `DATA_FLOW` | `content (src/apidacs/fix-engine/providers.ts)` | `hashNormalizedContent` | `src/apidacs/fix-engine/providers.ts:33` | `CONFIRMED` |
| `DATA_FLOW` | `sliceStart (src/apidacs/fix-engine/providers.ts)` | `origLines.slice` | `src/apidacs/fix-engine/providers.ts:43` | `CONFIRMED` |
| `DATA_FLOW` | `sliceEnd (src/apidacs/fix-engine/providers.ts)` | `origLines.slice` | `src/apidacs/fix-engine/providers.ts:44` | `CONFIRMED` |
| `DATA_FLOW` | `start (src/apidacs/fix-engine/providers.ts)` | `lines.slice` | `src/apidacs/fix-engine/providers.ts:127` | `CONFIRMED` |
| `DATA_FLOW` | `end (src/apidacs/fix-engine/providers.ts)` | `lines.slice` | `src/apidacs/fix-engine/providers.ts:128` | `CONFIRMED` |
| `DATA_FLOW` | `specifier (src/apidacs/fix-engine/providers.ts)` | `test` | `src/apidacs/fix-engine/providers.ts:332` | `CONFIRMED` |
| `DATA_FLOW` | `importerDir (src/apidacs/fix-engine/providers.ts)` | `path.resolve` | `src/apidacs/fix-engine/providers.ts:335` | `CONFIRMED` |
| `DATA_FLOW` | `tsCandidate (src/apidacs/fix-engine/providers.ts)` | `fs.existsSync` | `src/apidacs/fix-engine/providers.ts:336` | `CONFIRMED` |
| `DATA_FLOW` | `tsxCandidate (src/apidacs/fix-engine/providers.ts)` | `fs.existsSync` | `src/apidacs/fix-engine/providers.ts:337` | `CONFIRMED` |
| `DATA_FLOW` | `jsCandidate (src/apidacs/fix-engine/providers.ts)` | `fs.existsSync` | `src/apidacs/fix-engine/providers.ts:338` | `CONFIRMED` |
| `DATA_FLOW` | `line (src/apidacs/fix-engine/providers.ts)` | `test` | `src/apidacs/fix-engine/providers.ts:484` | `CONFIRMED` |
| `DATA_FLOW` | `line (src/apidacs/fix-engine/providers.ts)` | `declRegex.test` | `src/apidacs/fix-engine/providers.ts:484` | `CONFIRMED` |
| `DATA_FLOW` | `sym (src/apidacs/fix-engine/providers.ts)` | `test` | `src/apidacs/fix-engine/providers.ts:485` | `CONFIRMED` |
| `DATA_FLOW` | `declRegex (src/apidacs/fix-engine/providers.ts)` | `line.replace` | `src/apidacs/fix-engine/providers.ts:495` | `CONFIRMED` |
| `DATA_FLOW` | `proposedContent (src/apidacs/fix-engine/providers.ts)` | `computeLineDiff` | `src/apidacs/fix-engine/providers.ts:501` | `CONFIRMED` |
| `DATA_FLOW` | `proposedContent (src/apidacs/fix-engine/providers.ts)` | `hashNormalizedContent` | `src/apidacs/fix-engine/providers.ts:501` | `CONFIRMED` |
| `DATA_FLOW` | `proposedContent (src/apidacs/fix-engine/providers.ts)` | `makeFileChange` | `src/apidacs/fix-engine/providers.ts:501` | `CONFIRMED` |
| `DATA_FLOW` | `parentDir (src/apidacs/fix-engine/validator.ts)` | `fs.existsSync` | `src/apidacs/fix-engine/validator.ts:15` | `CONFIRMED` |
| `DATA_FLOW` | `parentDir (src/apidacs/fix-engine/validator.ts)` | `fs.realpathSync` | `src/apidacs/fix-engine/validator.ts:15` | `CONFIRMED` |
| `DATA_FLOW` | `ext (src/apidacs/fix-engine/validator.ts)` | `includes` | `src/apidacs/fix-engine/validator.ts:24` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/fix-engine/validator.ts)` | `isInsideRealDir` | `src/apidacs/fix-engine/validator.ts:119` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/fix-engine/validator.ts)` | `fs.existsSync` | `src/apidacs/fix-engine/validator.ts:119` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/fix-engine/validator.ts)` | `fs.statSync` | `src/apidacs/fix-engine/validator.ts:119` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/fix-engine/validator.ts)` | `fs.readFileSync` | `src/apidacs/fix-engine/validator.ts:119` | `CONFIRMED` |
| `DATA_FLOW` | `diskContent (src/apidacs/fix-engine/validator.ts)` | `hashNormalizedContent` | `src/apidacs/fix-engine/validator.ts:153` | `CONFIRMED` |
| `DATA_FLOW` | `msg (src/apidacs/fix-engine/validator.ts)` | `blockingErrors.push` | `src/apidacs/fix-engine/validator.ts:181` | `CONFIRMED` |
| `DATA_FLOW` | `normalized (src/apidacs/fs-explorer.ts)` | `path.basename` | `src/apidacs/fs-explorer.ts:57` | `CONFIRMED` |
| `DATA_FLOW` | `totalBytes (src/apidacs/fs-explorer.ts)` | `Number.isFinite` | `src/apidacs/fs-explorer.ts:73` | `CONFIRMED` |
| `DATA_FLOW` | `freeBytes (src/apidacs/fs-explorer.ts)` | `Number.isFinite` | `src/apidacs/fs-explorer.ts:74` | `CONFIRMED` |
| `DATA_FLOW` | `code (src/apidacs/fs-explorer.ts)` | `String.fromCharCode` | `src/apidacs/fs-explorer.ts:119` | `CONFIRMED` |
| `DATA_FLOW` | `drivePath (src/apidacs/fs-explorer.ts)` | `fs.existsSync` | `src/apidacs/fs-explorer.ts:121` | `CONFIRMED` |
| `DATA_FLOW` | `totalKb (src/apidacs/fs-explorer.ts)` | `Number.isFinite` | `src/apidacs/fs-explorer.ts:147` | `CONFIRMED` |
| `DATA_FLOW` | `availKb (src/apidacs/fs-explorer.ts)` | `Number.isFinite` | `src/apidacs/fs-explorer.ts:148` | `CONFIRMED` |
| `DATA_FLOW` | `mountPoint (src/apidacs/fs-explorer.ts)` | `isRestrictedPath` | `src/apidacs/fs-explorer.ts:149` | `CONFIRMED` |
| `DATA_FLOW` | `mountPoint (src/apidacs/fs-explorer.ts)` | `path.basename` | `src/apidacs/fs-explorer.ts:149` | `CONFIRMED` |
| `DATA_FLOW` | `candidate (src/apidacs/fs-explorer.ts)` | `fs.existsSync` | `src/apidacs/fs-explorer.ts:168` | `CONFIRMED` |
| `DATA_FLOW` | `marker (src/apidacs/fs-explorer.ts)` | `path.join` | `src/apidacs/fs-explorer.ts:185` | `CONFIRMED` |
| `DATA_FLOW` | `marker (src/apidacs/fs-explorer.ts)` | `found.push` | `src/apidacs/fs-explorer.ts:185` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/fs-explorer.ts)` | `seenPaths.has` | `src/apidacs/fs-explorer.ts:198` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/fs-explorer.ts)` | `fs.existsSync` | `src/apidacs/fs-explorer.ts:198` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/fs-explorer.ts)` | `seenPaths.add` | `src/apidacs/fs-explorer.ts:198` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/fs-explorer.ts)` | `getStatFsCapacity` | `src/apidacs/fs-explorer.ts:198` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/fs-explorer.ts)` | `isRestrictedPath` | `src/apidacs/fs-explorer.ts:198` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/fs-explorer.ts)` | `fs.statSync` | `src/apidacs/fs-explorer.ts:198` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/fs-explorer.ts)` | `path.dirname` | `src/apidacs/fs-explorer.ts:198` | `CONFIRMED` |
| `DATA_FLOW` | `targetDir (src/apidacs/fs-explorer.ts)` | `fs.readdirSync` | `src/apidacs/fs-explorer.ts:206` | `CONFIRMED` |
| `DATA_FLOW` | `targetDir (src/apidacs/fs-explorer.ts)` | `path.join` | `src/apidacs/fs-explorer.ts:206` | `CONFIRMED` |
| `DATA_FLOW` | `targetDir (src/apidacs/fs-explorer.ts)` | `path.dirname` | `src/apidacs/fs-explorer.ts:206` | `CONFIRMED` |
| `DATA_FLOW` | `targetDir (src/apidacs/fs-explorer.ts)` | `detectProjectMarkers` | `src/apidacs/fs-explorer.ts:206` | `CONFIRMED` |
| `DATA_FLOW` | `parent (src/apidacs/fs-explorer.ts)` | `isRestrictedPath` | `src/apidacs/fs-explorer.ts:237` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/fs-explorer.ts)` | `toCanonicalRelativePath` | `src/apidacs/fs-explorer.ts:256` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/fs-explorer.ts)` | `walk` | `src/apidacs/fs-explorer.ts:256` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (src/apidacs/fs-explorer.ts)` | `isRestrictedPath` | `src/apidacs/fs-explorer.ts:286` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (src/apidacs/fs-explorer.ts)` | `fs.lstatSync` | `src/apidacs/fs-explorer.ts:286` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (src/apidacs/fs-explorer.ts)` | `detectProjectMarkers` | `src/apidacs/fs-explorer.ts:286` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (src/apidacs/fs-explorer.ts)` | `toCanonicalRelativePath` | `src/apidacs/fs-explorer.ts:286` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (src/apidacs/fs-explorer.ts)` | `walk` | `src/apidacs/fs-explorer.ts:286` | `CONFIRMED` |
| `DATA_FLOW` | `fullPath (src/apidacs/fs-explorer.ts)` | `fs.statSync` | `src/apidacs/fs-explorer.ts:286` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/git.ts)` | `safeSpawn` | `src/apidacs/git.ts:48` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/git.ts)` | `path.join` | `src/apidacs/git.ts:48` | `CONFIRMED` |
| `DATA_FLOW` | `gitDir (src/apidacs/git.ts)` | `fs.existsSync` | `src/apidacs/git.ts:49` | `CONFIRMED` |
| `DATA_FLOW` | `gitDir (src/apidacs/git.ts)` | `path.join` | `src/apidacs/git.ts:49` | `CONFIRMED` |
| `DATA_FLOW` | `hooksDir (src/apidacs/git.ts)` | `ensureDir` | `src/apidacs/git.ts:53` | `CONFIRMED` |
| `DATA_FLOW` | `hooksDir (src/apidacs/git.ts)` | `path.join` | `src/apidacs/git.ts:53` | `CONFIRMED` |
| `DATA_FLOW` | `preCommitPath (src/apidacs/git.ts)` | `fs.writeFileSync` | `src/apidacs/git.ts:56` | `CONFIRMED` |
| `DATA_FLOW` | `prePushPath (src/apidacs/git.ts)` | `fs.writeFileSync` | `src/apidacs/git.ts:57` | `CONFIRMED` |
| `DATA_FLOW` | `preCommitContent (src/apidacs/git.ts)` | `fs.writeFileSync` | `src/apidacs/git.ts:67` | `CONFIRMED` |
| `DATA_FLOW` | `prePushContent (src/apidacs/git.ts)` | `fs.writeFileSync` | `src/apidacs/git.ts:79` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/investigation-details.ts)` | `fs.existsSync` | `src/apidacs/investigation-details.ts:33` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/investigation-details.ts)` | `fs.statSync` | `src/apidacs/investigation-details.ts:33` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/investigation-details.ts)` | `assertRealPathContained` | `src/apidacs/investigation-details.ts:33` | `CONFIRMED` |
| `DATA_FLOW` | `resolved (src/apidacs/investigation-details.ts)` | `fs.readFileSync` | `src/apidacs/investigation-details.ts:33` | `CONFIRMED` |
| `DATA_FLOW` | `raw (src/apidacs/investigation-details.ts)` | `hashNormalizedContent` | `src/apidacs/investigation-details.ts:53` | `CONFIRMED` |
| `DATA_FLOW` | `fileNorm (src/apidacs/investigation-details.ts)` | `tgt.includes` | `src/apidacs/investigation-details.ts:247` | `CONFIRMED` |
| `DATA_FLOW` | `fileNorm (src/apidacs/investigation-details.ts)` | `src.includes` | `src/apidacs/investigation-details.ts:247` | `CONFIRMED` |
| `DATA_FLOW` | `key (src/apidacs/investigation-details.ts)` | `seenEdge.has` | `src/apidacs/investigation-details.ts:259` | `CONFIRMED` |
| `DATA_FLOW` | `key (src/apidacs/investigation-details.ts)` | `seenEdge.add` | `src/apidacs/investigation-details.ts:259` | `CONFIRMED` |
| `DATA_FLOW` | `rFile (src/apidacs/investigation-details.ts)` | `upstreamFiles.has` | `src/apidacs/investigation-details.ts:306` | `CONFIRMED` |
| `DATA_FLOW` | `rFile (src/apidacs/investigation-details.ts)` | `downstreamFiles.has` | `src/apidacs/investigation-details.ts:306` | `CONFIRMED` |
| `DATA_FLOW` | `scanMode (src/apidacs/lifecycle.ts)` | `stableId` | `src/apidacs/lifecycle.ts:58` | `CONFIRMED` |
| `DATA_FLOW` | `scanMode (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:58` | `CONFIRMED` |
| `DATA_FLOW` | `actor (src/apidacs/lifecycle.ts)` | `registry.transitionFindingState` | `src/apidacs/lifecycle.ts:59` | `CONFIRMED` |
| `DATA_FLOW` | `actor (src/apidacs/lifecycle.ts)` | `evaluateEvidenceFreshness` | `src/apidacs/lifecycle.ts:59` | `CONFIRMED` |
| `DATA_FLOW` | `actor (src/apidacs/lifecycle.ts)` | `registry.recordAuditEvent` | `src/apidacs/lifecycle.ts:59` | `CONFIRMED` |
| `DATA_FLOW` | `actor (src/apidacs/lifecycle.ts)` | `investigateFinding` | `src/apidacs/lifecycle.ts:59` | `CONFIRMED` |
| `DATA_FLOW` | `actor (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:59` | `CONFIRMED` |
| `DATA_FLOW` | `scanId (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:61` | `CONFIRMED` |
| `DATA_FLOW` | `scanId (src/apidacs/lifecycle.ts)` | `insertObservation` | `src/apidacs/lifecycle.ts:61` | `CONFIRMED` |
| `DATA_FLOW` | `scanId (src/apidacs/lifecycle.ts)` | `registry.recordAuditEvent` | `src/apidacs/lifecycle.ts:61` | `CONFIRMED` |
| `DATA_FLOW` | `scanId (src/apidacs/lifecycle.ts)` | `registry.insertScanLogs` | `src/apidacs/lifecycle.ts:61` | `CONFIRMED` |
| `DATA_FLOW` | `scanId (src/apidacs/lifecycle.ts)` | `stableId` | `src/apidacs/lifecycle.ts:61` | `CONFIRMED` |
| `DATA_FLOW` | `logBuffer (src/apidacs/lifecycle.ts)` | `registry.insertScanLogs` | `src/apidacs/lifecycle.ts:63` | `CONFIRMED` |
| `DATA_FLOW` | `record (src/apidacs/lifecycle.ts)` | `logBuffer.push` | `src/apidacs/lifecycle.ts:77` | `CONFIRMED` |
| `DATA_FLOW` | `analysis (src/apidacs/lifecycle.ts)` | `evaluateEvidenceFreshness` | `src/apidacs/lifecycle.ts:104` | `CONFIRMED` |
| `DATA_FLOW` | `diag (src/apidacs/lifecycle.ts)` | `reconcileDiagnostic` | `src/apidacs/lifecycle.ts:159` | `CONFIRMED` |
| `DATA_FLOW` | `diag (src/apidacs/lifecycle.ts)` | `insertObservation` | `src/apidacs/lifecycle.ts:159` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:162` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (src/apidacs/lifecycle.ts)` | `stableId` | `src/apidacs/lifecycle.ts:162` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (src/apidacs/lifecycle.ts)` | `insertObservation` | `src/apidacs/lifecycle.ts:162` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (src/apidacs/lifecycle.ts)` | `registry.transitionFindingState` | `src/apidacs/lifecycle.ts:162` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (src/apidacs/lifecycle.ts)` | `observedFindingIds.add` | `src/apidacs/lifecycle.ts:162` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (src/apidacs/lifecycle.ts)` | `queuedForInvestigation.push` | `src/apidacs/lifecycle.ts:162` | `CONFIRMED` |
| `DATA_FLOW` | `findingId (src/apidacs/lifecycle.ts)` | `get` | `src/apidacs/lifecycle.ts:162` | `CONFIRMED` |
| `DATA_FLOW` | `obsId (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:382` | `CONFIRMED` |
| `DATA_FLOW` | `fid (src/apidacs/lifecycle.ts)` | `investigateFinding` | `src/apidacs/lifecycle.ts:435` | `CONFIRMED` |
| `DATA_FLOW` | `fid (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:435` | `CONFIRMED` |
| `DATA_FLOW` | `fid (src/apidacs/lifecycle.ts)` | `get` | `src/apidacs/lifecycle.ts:435` | `CONFIRMED` |
| `DATA_FLOW` | `fid (src/apidacs/lifecycle.ts)` | `registry.transitionFindingState` | `src/apidacs/lifecycle.ts:435` | `CONFIRMED` |
| `DATA_FLOW` | `projectId (src/apidacs/lifecycle.ts)` | `get` | `src/apidacs/lifecycle.ts:483` | `CONFIRMED` |
| `DATA_FLOW` | `projectId (src/apidacs/lifecycle.ts)` | `all` | `src/apidacs/lifecycle.ts:483` | `CONFIRMED` |
| `DATA_FLOW` | `cycleNumber (src/apidacs/lifecycle.ts)` | `String` | `src/apidacs/lifecycle.ts:494` | `CONFIRMED` |
| `DATA_FLOW` | `cycleNumber (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:494` | `CONFIRMED` |
| `DATA_FLOW` | `invId (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:495` | `CONFIRMED` |
| `DATA_FLOW` | `invId (src/apidacs/lifecycle.ts)` | `stableId` | `src/apidacs/lifecycle.ts:495` | `CONFIRMED` |
| `DATA_FLOW` | `directRefs (src/apidacs/lifecycle.ts)` | `JSON.stringify` | `src/apidacs/lifecycle.ts:520` | `CONFIRMED` |
| `DATA_FLOW` | `indirectRefs (src/apidacs/lifecycle.ts)` | `JSON.stringify` | `src/apidacs/lifecycle.ts:521` | `CONFIRMED` |
| `DATA_FLOW` | `confidence (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:545` | `CONFIRMED` |
| `DATA_FLOW` | `impactCategory (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:546` | `CONFIRMED` |
| `DATA_FLOW` | `rationale (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:548` | `CONFIRMED` |
| `DATA_FLOW` | `rationale (src/apidacs/lifecycle.ts)` | `registry.transitionFindingState` | `src/apidacs/lifecycle.ts:548` | `CONFIRMED` |
| `DATA_FLOW` | `actualBehavior (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:549` | `CONFIRMED` |
| `DATA_FLOW` | `dataLifecycleSummary (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:612` | `CONFIRMED` |
| `DATA_FLOW` | `evId1 (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:645` | `CONFIRMED` |
| `DATA_FLOW` | `planId (src/apidacs/lifecycle.ts)` | `get` | `src/apidacs/lifecycle.ts:810` | `CONFIRMED` |
| `DATA_FLOW` | `planId (src/apidacs/lifecycle.ts)` | `stableId` | `src/apidacs/lifecycle.ts:810` | `CONFIRMED` |
| `DATA_FLOW` | `planId (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:810` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/lifecycle.ts)` | `get` | `src/apidacs/lifecycle.ts:811` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/lifecycle.ts)` | `all` | `src/apidacs/lifecycle.ts:811` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:811` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/lifecycle.ts)` | `stableId` | `src/apidacs/lifecycle.ts:811` | `CONFIRMED` |
| `DATA_FLOW` | `symbol (src/apidacs/lifecycle.ts)` | `get` | `src/apidacs/lifecycle.ts:812` | `CONFIRMED` |
| `DATA_FLOW` | `symbol (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:812` | `CONFIRMED` |
| `DATA_FLOW` | `approvalId (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:897` | `CONFIRMED` |
| `DATA_FLOW` | `reopenedCount (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:995` | `CONFIRMED` |
| `DATA_FLOW` | `runId (src/apidacs/lifecycle.ts)` | `stableId` | `src/apidacs/lifecycle.ts:1000` | `CONFIRMED` |
| `DATA_FLOW` | `runId (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:1000` | `CONFIRMED` |
| `DATA_FLOW` | `regId (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:1001` | `CONFIRMED` |
| `DATA_FLOW` | `disposition (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:1090` | `CONFIRMED` |
| `DATA_FLOW` | `disposition (src/apidacs/lifecycle.ts)` | `includes` | `src/apidacs/lifecycle.ts:1090` | `CONFIRMED` |
| `DATA_FLOW` | `classification (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:1091` | `CONFIRMED` |
| `DATA_FLOW` | `closureId (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:1168` | `CONFIRMED` |
| `DATA_FLOW` | `finalRationale (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:1169` | `CONFIRMED` |
| `DATA_FLOW` | `finalRationale (src/apidacs/lifecycle.ts)` | `registry.transitionFindingState` | `src/apidacs/lifecycle.ts:1169` | `CONFIRMED` |
| `DATA_FLOW` | `immutableHash (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:1170` | `CONFIRMED` |
| `DATA_FLOW` | `now (src/apidacs/lifecycle.ts)` | `stableId` | `src/apidacs/lifecycle.ts:1302` | `CONFIRMED` |
| `DATA_FLOW` | `now (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:1302` | `CONFIRMED` |
| `DATA_FLOW` | `now (src/apidacs/lifecycle.ts)` | `insertObservation` | `src/apidacs/lifecycle.ts:1302` | `CONFIRMED` |
| `DATA_FLOW` | `newRegressions (src/apidacs/lifecycle.ts)` | `run` | `src/apidacs/lifecycle.ts:1318` | `CONFIRMED` |
| `DATA_FLOW` | `sumsPath (src/apidacs/packager.ts)` | `fs.existsSync` | `src/apidacs/packager.ts:62` | `CONFIRMED` |
| `DATA_FLOW` | `sumsPath (src/apidacs/packager.ts)` | `fs.readFileSync` | `src/apidacs/packager.ts:62` | `CONFIRMED` |
| `DATA_FLOW` | `cliBundlePath (src/apidacs/packager.ts)` | `fs.existsSync` | `src/apidacs/packager.ts:78` | `CONFIRMED` |
| `DATA_FLOW` | `cliBundlePath (src/apidacs/packager.ts)` | `fs.statSync` | `src/apidacs/packager.ts:78` | `CONFIRMED` |
| `DATA_FLOW` | `seaName (src/apidacs/packager.ts)` | `path.join` | `src/apidacs/packager.ts:82` | `CONFIRMED` |
| `DATA_FLOW` | `nativeSeaBinaryPath (src/apidacs/packager.ts)` | `fs.existsSync` | `src/apidacs/packager.ts:88` | `CONFIRMED` |
| `DATA_FLOW` | `nativeSeaBinaryPath (src/apidacs/packager.ts)` | `fs.statSync` | `src/apidacs/packager.ts:88` | `CONFIRMED` |
| `DATA_FLOW` | `universalZipPath (src/apidacs/packager.ts)` | `fs.existsSync` | `src/apidacs/packager.ts:92` | `CONFIRMED` |
| `DATA_FLOW` | `universalZipPath (src/apidacs/packager.ts)` | `fs.statSync` | `src/apidacs/packager.ts:92` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (src/apidacs/packager.ts)` | `fs.existsSync` | `src/apidacs/packager.ts:96` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (src/apidacs/packager.ts)` | `fs.readdirSync` | `src/apidacs/packager.ts:96` | `CONFIRMED` |
| `DATA_FLOW` | `installerDir (src/apidacs/packager.ts)` | `path.join` | `src/apidacs/packager.ts:96` | `CONFIRMED` |
| `DATA_FLOW` | `debPackageName (src/apidacs/packager.ts)` | `Boolean` | `src/apidacs/packager.ts:97` | `CONFIRMED` |
| `DATA_FLOW` | `iconsDir (src/apidacs/packager.ts)` | `path.join` | `src/apidacs/packager.ts:111` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (src/apidacs/packager.ts)` | `path.join` | `src/apidacs/packager.ts:118` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (src/apidacs/packager.ts)` | `fs.existsSync` | `src/apidacs/packager.ts:118` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (src/apidacs/packager.ts)` | `readSha256Sums` | `src/apidacs/packager.ts:118` | `CONFIRMED` |
| `DATA_FLOW` | `releaseDir (src/apidacs/packager.ts)` | `fs.readdirSync` | `src/apidacs/packager.ts:118` | `CONFIRMED` |
| `DATA_FLOW` | `filename (src/apidacs/packager.ts)` | `path.join` | `src/apidacs/packager.ts:123` | `CONFIRMED` |
| `DATA_FLOW` | `filename (src/apidacs/packager.ts)` | `detectArtifactPlatform` | `src/apidacs/packager.ts:123` | `CONFIRMED` |
| `DATA_FLOW` | `outDir (src/apidacs/packager.ts)` | `ensureDir` | `src/apidacs/packager.ts:195` | `CONFIRMED` |
| `DATA_FLOW` | `outDir (src/apidacs/packager.ts)` | `path.join` | `src/apidacs/packager.ts:195` | `CONFIRMED` |
| `DATA_FLOW` | `outFile (src/apidacs/packager.ts)` | `fs.existsSync` | `src/apidacs/packager.ts:197` | `CONFIRMED` |
| `DATA_FLOW` | `outFile (src/apidacs/packager.ts)` | `fs.statSync` | `src/apidacs/packager.ts:197` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/packager.ts)` | `loadReleaseConfig` | `src/apidacs/packager.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/packager.ts)` | `path.join` | `src/apidacs/packager.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/packager.ts)` | `safeSpawn` | `src/apidacs/packager.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/packager.ts)` | `buildCliBundleSync` | `src/apidacs/packager.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `cliPath (src/apidacs/packager.ts)` | `fs.existsSync` | `src/apidacs/packager.ts:235` | `CONFIRMED` |
| `DATA_FLOW` | `cliPath (src/apidacs/packager.ts)` | `fs.readFileSync` | `src/apidacs/packager.ts:235` | `CONFIRMED` |
| `DATA_FLOW` | `rel (src/apidacs/packager.ts)` | `path.join` | `src/apidacs/packager.ts:275` | `CONFIRMED` |
| `DATA_FLOW` | `rel (src/apidacs/packager.ts)` | `zip.file` | `src/apidacs/packager.ts:275` | `CONFIRMED` |
| `DATA_FLOW` | `full (src/apidacs/packager.ts)` | `fs.statSync` | `src/apidacs/packager.ts:276` | `CONFIRMED` |
| `DATA_FLOW` | `full (src/apidacs/packager.ts)` | `fs.readFileSync` | `src/apidacs/packager.ts:276` | `CONFIRMED` |
| `DATA_FLOW` | `full (src/apidacs/packager.ts)` | `fs.existsSync` | `src/apidacs/packager.ts:276` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/platform.ts)` | `path.relative` | `src/apidacs/platform.ts:37` | `CONFIRMED` |
| `DATA_FLOW` | `absTarget (src/apidacs/platform.ts)` | `path.relative` | `src/apidacs/platform.ts:38` | `CONFIRMED` |
| `DATA_FLOW` | `absBase (src/apidacs/platform.ts)` | `path.resolve` | `src/apidacs/platform.ts:47` | `CONFIRMED` |
| `DATA_FLOW` | `normalized (src/apidacs/platform.ts)` | `update` | `src/apidacs/platform.ts:60` | `CONFIRMED` |
| `DATA_FLOW` | `suggestions (src/apidacs/recommendations.ts)` | `sortByPriority` | `src/apidacs/recommendations.ts:165` | `CONFIRMED` |
| `DATA_FLOW` | `candidates (src/apidacs/recommendations.ts)` | `sortByPriority` | `src/apidacs/recommendations.ts:424` | `CONFIRMED` |
| `DATA_FLOW` | `SCHEMA_VERSION (src/apidacs/registry.ts)` | `get` | `src/apidacs/registry.ts:38` | `CONFIRMED` |
| `DATA_FLOW` | `SCHEMA_VERSION (src/apidacs/registry.ts)` | `run` | `src/apidacs/registry.ts:38` | `CONFIRMED` |
| `DATA_FLOW` | `resolvedRoot (src/apidacs/registry.ts)` | `path.join` | `src/apidacs/registry.ts:45` | `CONFIRMED` |
| `DATA_FLOW` | `apidacsDir (src/apidacs/registry.ts)` | `ensureDir` | `src/apidacs/registry.ts:46` | `CONFIRMED` |
| `DATA_FLOW` | `apidacsDir (src/apidacs/registry.ts)` | `path.join` | `src/apidacs/registry.ts:46` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/registry.ts)` | `path.join` | `src/apidacs/registry.ts:77` | `CONFIRMED` |
| `DATA_FLOW` | `backupDir (src/apidacs/registry.ts)` | `ensureDir` | `src/apidacs/registry.ts:78` | `CONFIRMED` |
| `DATA_FLOW` | `backupDir (src/apidacs/registry.ts)` | `path.join` | `src/apidacs/registry.ts:78` | `CONFIRMED` |
| `DATA_FLOW` | `target (src/apidacs/registry.ts)` | `fs.copyFileSync` | `src/apidacs/registry.ts:81` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/registry.ts)` | `path.basename` | `src/apidacs/registry.ts:650` | `CONFIRMED` |
| `DATA_FLOW` | `absRoot (src/apidacs/registry.ts)` | `run` | `src/apidacs/registry.ts:650` | `CONFIRMED` |
| `DATA_FLOW` | `projName (src/apidacs/registry.ts)` | `run` | `src/apidacs/registry.ts:664` | `CONFIRMED` |
| `DATA_FLOW` | `histId (src/apidacs/registry.ts)` | `run` | `src/apidacs/registry.ts:727` | `CONFIRMED` |
| `DATA_FLOW` | `fn (src/apidacs/registry.ts)` | `fn` | `src/apidacs/registry.ts:832` | `CONFIRMED` |
| `DATA_FLOW` | `q (src/apidacs/registry.ts)` | `args.push` | `src/apidacs/registry.ts:1051` | `CONFIRMED` |
| `DATA_FLOW` | `limit (src/apidacs/registry.ts)` | `args.push` | `src/apidacs/registry.ts:1056` | `CONFIRMED` |
| `DATA_FLOW` | `sql (src/apidacs/registry.ts)` | `db.prepare` | `src/apidacs/registry.ts:1057` | `CONFIRMED` |
| `DATA_FLOW` | `row (src/apidacs/registry.ts)` | `mapFixProposalRow` | `src/apidacs/registry.ts:1302` | `CONFIRMED` |
| `DATA_FLOW` | `row (src/apidacs/registry.ts)` | `mapFixExecutionRow` | `src/apidacs/registry.ts:1302` | `CONFIRMED` |
| `DATA_FLOW` | `current (src/apidacs/registry.ts)` | `stableId` | `src/apidacs/registry.ts:1327` | `CONFIRMED` |
| `DATA_FLOW` | `current (src/apidacs/registry.ts)` | `run` | `src/apidacs/registry.ts:1327` | `CONFIRMED` |
| `DATA_FLOW` | `now (src/apidacs/registry.ts)` | `run` | `src/apidacs/registry.ts:1369` | `CONFIRMED` |
| `DATA_FLOW` | `now (src/apidacs/registry.ts)` | `stableId` | `src/apidacs/registry.ts:1369` | `CONFIRMED` |
| `DATA_FLOW` | `id (src/apidacs/registry.ts)` | `get` | `src/apidacs/registry.ts:1370` | `CONFIRMED` |
| `DATA_FLOW` | `id (src/apidacs/registry.ts)` | `run` | `src/apidacs/registry.ts:1370` | `CONFIRMED` |
| `DATA_FLOW` | `DEFAULT_RELEASE_CONFIG (src/apidacs/release-config.ts)` | `validateAndNormalizeReleaseConfig` | `src/apidacs/release-config.ts:30` | `CONFIRMED` |
| `DATA_FLOW` | `versionRaw (src/apidacs/release-config.ts)` | `test` | `src/apidacs/release-config.ts:56` | `CONFIRMED` |
| `DATA_FLOW` | `maintainerEmail (src/apidacs/release-config.ts)` | `test` | `src/apidacs/release-config.ts:62` | `CONFIRMED` |
| `DATA_FLOW` | `bundleId (src/apidacs/release-config.ts)` | `test` | `src/apidacs/release-config.ts:67` | `CONFIRMED` |
| `DATA_FLOW` | `repository (src/apidacs/release-config.ts)` | `test` | `src/apidacs/release-config.ts:72` | `CONFIRMED` |
| `DATA_FLOW` | `parsed (src/apidacs/release-config.ts)` | `validateAndNormalizeReleaseConfig` | `src/apidacs/release-config.ts:108` | `CONFIRMED` |
| `DATA_FLOW` | `current (src/apidacs/release-config.ts)` | `validateAndNormalizeReleaseConfig` | `src/apidacs/release-config.ts:119` | `CONFIRMED` |
| `DATA_FLOW` | `normalized (src/apidacs/release-config.ts)` | `JSON.stringify` | `src/apidacs/release-config.ts:120` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/release-config.ts)` | `fs.existsSync` | `src/apidacs/release-config.ts:121` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/release-config.ts)` | `fs.readFileSync` | `src/apidacs/release-config.ts:121` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/release-config.ts)` | `path.dirname` | `src/apidacs/release-config.ts:121` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/release-config.ts)` | `fs.writeFileSync` | `src/apidacs/release-config.ts:121` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/remediation-selftest.ts)` | `path.join` | `src/apidacs/remediation-selftest.ts:26` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/remediation-selftest.ts)` | `fn` | `src/apidacs/remediation-selftest.ts:26` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/remediation-selftest.ts)` | `fs.rmSync` | `src/apidacs/remediation-selftest.ts:26` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/remediation-selftest.ts)` | `lifecycle.runFullScanAndLifecycle` | `src/apidacs/remediation-selftest.ts:26` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/remediation-selftest.ts)` | `reg.ensureProject` | `src/apidacs/remediation-selftest.ts:26` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/remediation-selftest.ts)` | `buildDetailedInvestigation` | `src/apidacs/remediation-selftest.ts:26` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/remediation-selftest.ts)` | `fixEngine.generateProposalsForFinding` | `src/apidacs/remediation-selftest.ts:26` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/remediation-selftest.ts)` | `validator.validateProposal` | `src/apidacs/remediation-selftest.ts:26` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/remediation-selftest.ts)` | `fixEngine.applyProposal` | `src/apidacs/remediation-selftest.ts:26` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/remediation-selftest.ts)` | `fixEngine.approveProposal` | `src/apidacs/remediation-selftest.ts:26` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/remediation-selftest.ts)` | `fixEngine.rollbackExecution` | `src/apidacs/remediation-selftest.ts:26` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/remediation-selftest.ts)` | `fixEngine.verifyExecution` | `src/apidacs/remediation-selftest.ts:26` | `CONFIRMED` |
| `DATA_FLOW` | `cycle (src/apidacs/remediation-selftest.ts)` | `assert` | `src/apidacs/remediation-selftest.ts:176` | `CONFIRMED` |
| `DATA_FLOW` | `origSample (src/apidacs/remediation-selftest.ts)` | `hashNormalizedContent` | `src/apidacs/remediation-selftest.ts:186` | `CONFIRMED` |
| `DATA_FLOW` | `staleProposal (src/apidacs/remediation-selftest.ts)` | `validator.validateProposal` | `src/apidacs/remediation-selftest.ts:187` | `CONFIRMED` |
| `DATA_FLOW` | `badSyntaxProposal (src/apidacs/remediation-selftest.ts)` | `validator.validateProposal` | `src/apidacs/remediation-selftest.ts:211` | `CONFIRMED` |
| `DATA_FLOW` | `oldText (src/apidacs/remediation-selftest.ts)` | `computeLineDiff` | `src/apidacs/remediation-selftest.ts:233` | `CONFIRMED` |
| `DATA_FLOW` | `newText (src/apidacs/remediation-selftest.ts)` | `computeLineDiff` | `src/apidacs/remediation-selftest.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `threwUnapproved (src/apidacs/remediation-selftest.ts)` | `assert` | `src/apidacs/remediation-selftest.ts:258` | `CONFIRMED` |
| `DATA_FLOW` | `threwNoAuth (src/apidacs/remediation-selftest.ts)` | `assert` | `src/apidacs/remediation-selftest.ts:268` | `CONFIRMED` |
| `DATA_FLOW` | `targetPath (src/apidacs/remediation-selftest.ts)` | `fs.readFileSync` | `src/apidacs/remediation-selftest.ts:362` | `CONFIRMED` |
| `DATA_FLOW` | `untouchedPath (src/apidacs/remediation-selftest.ts)` | `fs.readFileSync` | `src/apidacs/remediation-selftest.ts:363` | `CONFIRMED` |
| `DATA_FLOW` | `target (src/apidacs/remediation-selftest.ts)` | `path.dirname` | `src/apidacs/remediation-selftest.ts:398` | `CONFIRMED` |
| `DATA_FLOW` | `target (src/apidacs/remediation-selftest.ts)` | `fs.writeFileSync` | `src/apidacs/remediation-selftest.ts:398` | `CONFIRMED` |
| `DATA_FLOW` | `target (src/apidacs/remediation-selftest.ts)` | `fs.readFileSync` | `src/apidacs/remediation-selftest.ts:398` | `CONFIRMED` |
| `DATA_FLOW` | `patched (src/apidacs/remediation-selftest.ts)` | `fs.writeFileSync` | `src/apidacs/remediation-selftest.ts:413` | `CONFIRMED` |
| `DATA_FLOW` | `blockedUserEdit (src/apidacs/remediation-selftest.ts)` | `assert` | `src/apidacs/remediation-selftest.ts:415` | `CONFIRMED` |
| `DATA_FLOW` | `reg (src/apidacs/remediation-selftest.ts)` | `buildDetailedInvestigation` | `src/apidacs/remediation-selftest.ts:476` | `CONFIRMED` |
| `DATA_FLOW` | `finding (src/apidacs/remediation-selftest.ts)` | `assert` | `src/apidacs/remediation-selftest.ts:480` | `CONFIRMED` |
| `DATA_FLOW` | `prop (src/apidacs/remediation-selftest.ts)` | `assert` | `src/apidacs/remediation-selftest.ts:482` | `CONFIRMED` |
| `DATA_FLOW` | `DEFAULT_SCAN_CONFIG (src/apidacs/scan-config.ts)` | `mergeScanConfig` | `src/apidacs/scan-config.ts:73` | `CONFIRMED` |
| `DATA_FLOW` | `raw (src/apidacs/scan-config.ts)` | `mergeScanConfig` | `src/apidacs/scan-config.ts:189` | `CONFIRMED` |
| `DATA_FLOW` | `current (src/apidacs/scan-config.ts)` | `mergeScanConfig` | `src/apidacs/scan-config.ts:241` | `CONFIRMED` |
| `DATA_FLOW` | `next (src/apidacs/scan-config.ts)` | `JSON.stringify` | `src/apidacs/scan-config.ts:242` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/scan-config.ts)` | `fs.existsSync` | `src/apidacs/scan-config.ts:243` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/scan-config.ts)` | `fs.readFileSync` | `src/apidacs/scan-config.ts:243` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/scan-config.ts)` | `path.dirname` | `src/apidacs/scan-config.ts:243` | `CONFIRMED` |
| `DATA_FLOW` | `filePath (src/apidacs/scan-config.ts)` | `fs.writeFileSync` | `src/apidacs/scan-config.ts:243` | `CONFIRMED` |
| `DATA_FLOW` | `configured (src/apidacs/security-tiers.ts)` | `update` | `src/apidacs/security-tiers.ts:107` | `CONFIRMED` |
| `DATA_FLOW` | `digestA (src/apidacs/security-tiers.ts)` | `crypto.timingSafeEqual` | `src/apidacs/security-tiers.ts:127` | `CONFIRMED` |
| `DATA_FLOW` | `digestB (src/apidacs/security-tiers.ts)` | `crypto.timingSafeEqual` | `src/apidacs/security-tiers.ts:128` | `CONFIRMED` |
| `DATA_FLOW` | `apidacsDir (src/apidacs/security-tiers.ts)` | `ensureDir` | `src/apidacs/security-tiers.ts:148` | `CONFIRMED` |
| `DATA_FLOW` | `apidacsDir (src/apidacs/security-tiers.ts)` | `path.join` | `src/apidacs/security-tiers.ts:148` | `CONFIRMED` |
| `DATA_FLOW` | `envBoot (src/apidacs/security-tiers.ts)` | `Boolean` | `src/apidacs/security-tiers.ts:181` | `CONFIRMED` |
| `DATA_FLOW` | `failedAttempts (src/apidacs/security-tiers.ts)` | `run` | `src/apidacs/security-tiers.ts:262` | `CONFIRMED` |
| `DATA_FLOW` | `lockedUntilMs (src/apidacs/security-tiers.ts)` | `run` | `src/apidacs/security-tiers.ts:263` | `CONFIRMED` |
| `DATA_FLOW` | `expectedToken (src/apidacs/security-tiers.ts)` | `timingSafeEqualsText` | `src/apidacs/security-tiers.ts:309` | `CONFIRMED` |
| `DATA_FLOW` | `providedToken (src/apidacs/security-tiers.ts)` | `timingSafeEqualsText` | `src/apidacs/security-tiers.ts:310` | `CONFIRMED` |
| `DATA_FLOW` | `trimmed (src/apidacs/security-tiers.ts)` | `crypto.scryptSync` | `src/apidacs/security-tiers.ts:324` | `CONFIRMED` |
| `DATA_FLOW` | `salt (src/apidacs/security-tiers.ts)` | `crypto.scryptSync` | `src/apidacs/security-tiers.ts:329` | `CONFIRMED` |
| `DATA_FLOW` | `salt (src/apidacs/security-tiers.ts)` | `run` | `src/apidacs/security-tiers.ts:329` | `CONFIRMED` |
| `DATA_FLOW` | `derived (src/apidacs/security-tiers.ts)` | `run` | `src/apidacs/security-tiers.ts:330` | `CONFIRMED` |
| `DATA_FLOW` | `candidate (src/apidacs/security-tiers.ts)` | `timingSafeEqualsText` | `src/apidacs/security-tiers.ts:373` | `CONFIRMED` |
| `DATA_FLOW` | `candidate (src/apidacs/security-tiers.ts)` | `crypto.scryptSync` | `src/apidacs/security-tiers.ts:373` | `CONFIRMED` |
| `DATA_FLOW` | `envPass (src/apidacs/security-tiers.ts)` | `timingSafeEqualsText` | `src/apidacs/security-tiers.ts:374` | `CONFIRMED` |
| `DATA_FLOW` | `expected (src/apidacs/security-tiers.ts)` | `crypto.timingSafeEqual` | `src/apidacs/security-tiers.ts:383` | `CONFIRMED` |
| `DATA_FLOW` | `actual (src/apidacs/security-tiers.ts)` | `crypto.timingSafeEqual` | `src/apidacs/security-tiers.ts:384` | `CONFIRMED` |
| `DATA_FLOW` | `verified (src/apidacs/security-tiers.ts)` | `Boolean` | `src/apidacs/security-tiers.ts:403` | `CONFIRMED` |
| `DATA_FLOW` | `expectedSig (src/apidacs/security-tiers.ts)` | `crypto.timingSafeEqual` | `src/apidacs/security-tiers.ts:421` | `CONFIRMED` |
| `DATA_FLOW` | `providedSig (src/apidacs/security-tiers.ts)` | `crypto.timingSafeEqual` | `src/apidacs/security-tiers.ts:425` | `CONFIRMED` |
| `DATA_FLOW` | `now (src/apidacs/security-tiers.ts)` | `run` | `src/apidacs/security-tiers.ts:457` | `CONFIRMED` |
| `DATA_FLOW` | `now (src/apidacs/security-tiers.ts)` | `stableId` | `src/apidacs/security-tiers.ts:457` | `CONFIRMED` |
| `DATA_FLOW` | `id (src/apidacs/security-tiers.ts)` | `run` | `src/apidacs/security-tiers.ts:458` | `CONFIRMED` |
| `DATA_FLOW` | `payload (src/apidacs/security-tiers.ts)` | `JSON.stringify` | `src/apidacs/security-tiers.ts:470` | `CONFIRMED` |
| `DATA_FLOW` | `encodedPayload (src/apidacs/security-tiers.ts)` | `update` | `src/apidacs/security-tiers.ts:477` | `CONFIRMED` |
| `DATA_FLOW` | `encodedPayload (src/apidacs/security-tiers.ts)` | `base64UrlDecode` | `src/apidacs/security-tiers.ts:477` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `path.join` | `src/apidacs/selftest.ts:33` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `fn` | `src/apidacs/selftest.ts:33` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `fs.rmSync` | `src/apidacs/selftest.ts:33` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `engine.runFullScanAndLifecycle` | `src/apidacs/selftest.ts:33` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `reg.ensureProject` | `src/apidacs/selftest.ts:33` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `engine.verifyFinding` | `src/apidacs/selftest.ts:33` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `generateAllMarkdownDocs` | `src/apidacs/selftest.ts:33` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `validateDocumentationConsistency` | `src/apidacs/selftest.ts:33` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `getDocsDir` | `src/apidacs/selftest.ts:33` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `engine.evaluateCompliance` | `src/apidacs/selftest.ts:33` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `fixEngine.autoRemediateAndClose` | `src/apidacs/selftest.ts:33` | `CONFIRMED` |
| `DATA_FLOW` | `dir (src/apidacs/selftest.ts)` | `fixEngine.autoCloseFinding` | `src/apidacs/selftest.ts:33` | `CONFIRMED` |
| `DATA_FLOW` | `target (src/apidacs/selftest.ts)` | `path.dirname` | `src/apidacs/selftest.ts:36` | `CONFIRMED` |
| `DATA_FLOW` | `target (src/apidacs/selftest.ts)` | `fs.writeFileSync` | `src/apidacs/selftest.ts:36` | `CONFIRMED` |
| `DATA_FLOW` | `fid (src/apidacs/selftest.ts)` | `engine.closeFinding` | `src/apidacs/selftest.ts:392` | `CONFIRMED` |
| `DATA_FLOW` | `fid (src/apidacs/selftest.ts)` | `engine.createRemediationPlan` | `src/apidacs/selftest.ts:392` | `CONFIRMED` |
| `DATA_FLOW` | `fid (src/apidacs/selftest.ts)` | `engine.verifyFinding` | `src/apidacs/selftest.ts:392` | `CONFIRMED` |
| `DATA_FLOW` | `bootToken (src/apidacs/selftest.ts)` | `mgr1.claimInitialPasscode` | `src/apidacs/selftest.ts:525` | `CONFIRMED` |
| `DATA_FLOW` | `reg (src/apidacs/selftest.ts)` | `generateAllMarkdownDocs` | `src/apidacs/selftest.ts:754` | `CONFIRMED` |
| `DATA_FLOW` | `reg (src/apidacs/selftest.ts)` | `validateDocumentationConsistency` | `src/apidacs/selftest.ts:754` | `CONFIRMED` |
| `DATA_FLOW` | `demoRoot (src/apidacs/workspaces.ts)` | `fs.existsSync` | `src/apidacs/workspaces.ts:106` | `CONFIRMED` |
| `DATA_FLOW` | `demoRoot (src/apidacs/workspaces.ts)` | `path.join` | `src/apidacs/workspaces.ts:106` | `CONFIRMED` |
| `DATA_FLOW` | `absHost (src/apidacs/workspaces.ts)` | `getDemoWorkspaceRoot` | `src/apidacs/workspaces.ts:136` | `CONFIRMED` |
| `DATA_FLOW` | `absHost (src/apidacs/workspaces.ts)` | `path.basename` | `src/apidacs/workspaces.ts:136` | `CONFIRMED` |
| `DATA_FLOW` | `absHost (src/apidacs/workspaces.ts)` | `getCatalogPath` | `src/apidacs/workspaces.ts:136` | `CONFIRMED` |
| `DATA_FLOW` | `absHost (src/apidacs/workspaces.ts)` | `defaultCatalog` | `src/apidacs/workspaces.ts:136` | `CONFIRMED` |
| `DATA_FLOW` | `absHost (src/apidacs/workspaces.ts)` | `saveWorkspaceCatalog` | `src/apidacs/workspaces.ts:136` | `CONFIRMED` |
| `DATA_FLOW` | `initial (src/apidacs/workspaces.ts)` | `saveWorkspaceCatalog` | `src/apidacs/workspaces.ts:139` | `CONFIRMED` |
| `DATA_FLOW` | `nextCatalog (src/apidacs/workspaces.ts)` | `saveWorkspaceCatalog` | `src/apidacs/workspaces.ts:152` | `CONFIRMED` |
| `DATA_FLOW` | `fallback (src/apidacs/workspaces.ts)` | `saveWorkspaceCatalog` | `src/apidacs/workspaces.ts:170` | `CONFIRMED` |
| `DATA_FLOW` | `catalogPath (src/apidacs/workspaces.ts)` | `fs.existsSync` | `src/apidacs/workspaces.ts:177` | `CONFIRMED` |
| `DATA_FLOW` | `catalogPath (src/apidacs/workspaces.ts)` | `fs.readFileSync` | `src/apidacs/workspaces.ts:177` | `CONFIRMED` |
| `DATA_FLOW` | `catalogPath (src/apidacs/workspaces.ts)` | `path.dirname` | `src/apidacs/workspaces.ts:177` | `CONFIRMED` |
| `DATA_FLOW` | `catalogPath (src/apidacs/workspaces.ts)` | `fs.writeFileSync` | `src/apidacs/workspaces.ts:177` | `CONFIRMED` |
| `DATA_FLOW` | `srcPath (src/apidacs/workspaces.ts)` | `walk` | `src/apidacs/workspaces.ts:209` | `CONFIRMED` |
| `DATA_FLOW` | `srcPath (src/apidacs/workspaces.ts)` | `fs.statSync` | `src/apidacs/workspaces.ts:209` | `CONFIRMED` |
| `DATA_FLOW` | `srcPath (src/apidacs/workspaces.ts)` | `fs.copyFileSync` | `src/apidacs/workspaces.ts:209` | `CONFIRMED` |
| `DATA_FLOW` | `destPath (src/apidacs/workspaces.ts)` | `walk` | `src/apidacs/workspaces.ts:210` | `CONFIRMED` |
| `DATA_FLOW` | `destPath (src/apidacs/workspaces.ts)` | `fs.copyFileSync` | `src/apidacs/workspaces.ts:210` | `CONFIRMED` |
| `DATA_FLOW` | `rawTarget (src/apidacs/workspaces.ts)` | `path.resolve` | `src/apidacs/workspaces.ts:230` | `CONFIRMED` |
| `DATA_FLOW` | `absTarget (src/apidacs/workspaces.ts)` | `fs.existsSync` | `src/apidacs/workspaces.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `absTarget (src/apidacs/workspaces.ts)` | `fs.statSync` | `src/apidacs/workspaces.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `absTarget (src/apidacs/workspaces.ts)` | `path.dirname` | `src/apidacs/workspaces.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `absTarget (src/apidacs/workspaces.ts)` | `path.basename` | `src/apidacs/workspaces.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `absTarget (src/apidacs/workspaces.ts)` | `stableId` | `src/apidacs/workspaces.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `absTarget (src/apidacs/workspaces.ts)` | `copyProjectTree` | `src/apidacs/workspaces.ts:234` | `CONFIRMED` |
| `DATA_FLOW` | `mode (src/apidacs/workspaces.ts)` | `stableId` | `src/apidacs/workspaces.ts:244` | `CONFIRMED` |
| `DATA_FLOW` | `finalRoot (src/apidacs/workspaces.ts)` | `saveScanConfig` | `src/apidacs/workspaces.ts:253` | `CONFIRMED` |
| `DATA_FLOW` | `sanitizedRel (src/apidacs/workspaces.ts)` | `resolveContainedPath` | `src/apidacs/workspaces.ts:308` | `CONFIRMED` |
| `DATA_FLOW` | `host (src/apidacs/workspaces.ts)` | `ALLOWED_GIT_HOSTS.has` | `src/apidacs/workspaces.ts:352` | `CONFIRMED` |
| `DATA_FLOW` | `cleanName (src/apidacs/workspaces.ts)` | `stableId` | `src/apidacs/workspaces.ts:369` | `CONFIRMED` |
| `DATA_FLOW` | `id (src/apidacs/workspaces.ts)` | `path.join` | `src/apidacs/workspaces.ts:371` | `CONFIRMED` |
| `DATA_FLOW` | `managedDir (src/apidacs/workspaces.ts)` | `copyProjectTree` | `src/apidacs/workspaces.ts:372` | `CONFIRMED` |
| `DATA_FLOW` | `managedDir (src/apidacs/workspaces.ts)` | `ensureDir` | `src/apidacs/workspaces.ts:372` | `CONFIRMED` |
| `DATA_FLOW` | `managedDir (src/apidacs/workspaces.ts)` | `resolveContainedPath` | `src/apidacs/workspaces.ts:372` | `CONFIRMED` |
| `DATA_FLOW` | `managedDir (src/apidacs/workspaces.ts)` | `fs.rmSync` | `src/apidacs/workspaces.ts:372` | `CONFIRMED` |
| `DATA_FLOW` | `managedDir (src/apidacs/workspaces.ts)` | `path.dirname` | `src/apidacs/workspaces.ts:372` | `CONFIRMED` |
| `DATA_FLOW` | `managedDir (src/apidacs/workspaces.ts)` | `fs.existsSync` | `src/apidacs/workspaces.ts:372` | `CONFIRMED` |
| `DATA_FLOW` | `entry (src/apidacs/workspaces.ts)` | `cat.workspaces.push` | `src/apidacs/workspaces.ts:383` | `CONFIRMED` |
| `DATA_FLOW` | `cat (src/apidacs/workspaces.ts)` | `saveWorkspaceCatalog` | `src/apidacs/workspaces.ts:402` | `CONFIRMED` |
| `DATA_FLOW` | `target (src/apidacs/workspaces.ts)` | `path.dirname` | `src/apidacs/workspaces.ts:403` | `CONFIRMED` |
| `DATA_FLOW` | `target (src/apidacs/workspaces.ts)` | `fs.writeFileSync` | `src/apidacs/workspaces.ts:403` | `CONFIRMED` |
| `DATA_FLOW` | `resolvedTarget (src/apidacs/workspaces.ts)` | `fs.existsSync` | `src/apidacs/workspaces.ts:412` | `CONFIRMED` |
| `DATA_FLOW` | `resolvedTarget (src/apidacs/workspaces.ts)` | `fs.rmSync` | `src/apidacs/workspaces.ts:412` | `CONFIRMED` |
| `DATA_FLOW` | `data (src/components/AcceptanceView.tsx)` | `setSuite` | `src/components/AcceptanceView.tsx:13` | `CONFIRMED` |
| `DATA_FLOW` | `q (src/components/ArchitectureView.tsx)` | `includes` | `src/components/ArchitectureView.tsx:90` | `CONFIRMED` |
| `DATA_FLOW` | `payloadStr (src/components/ChatView.tsx)` | `JSON.parse` | `src/components/ChatView.tsx:128` | `CONFIRMED` |
| `DATA_FLOW` | `msg (src/components/ChatView.tsx)` | `setErrorMsg` | `src/components/ChatView.tsx:142` | `CONFIRMED` |
| `DATA_FLOW` | `nextRole (src/components/ChatView.tsx)` | `setSelectedRoleId` | `src/components/ChatView.tsx:204` | `CONFIRMED` |
| `DATA_FLOW` | `q (src/components/FindingsView.tsx)` | `includes` | `src/components/FindingsView.tsx:110` | `CONFIRMED` |
| `DATA_FLOW` | `data (src/components/FindingsView.tsx)` | `setDetail` | `src/components/FindingsView.tsx:220` | `CONFIRMED` |
| `DATA_FLOW` | `result (src/components/FindingsView.tsx)` | `setAutoResult` | `src/components/FindingsView.tsx:229` | `CONFIRMED` |
| `DATA_FLOW` | `loadLogs (src/components/ProcessingLogsView.tsx)` | `loadLogs` | `src/components/ProcessingLogsView.tsx:64` | `CONFIRMED` |
| `DATA_FLOW` | `displayedLogs (src/components/ProcessingLogsView.tsx)` | `JSON.stringify` | `src/components/ProcessingLogsView.tsx:93` | `CONFIRMED` |
| `DATA_FLOW` | `q (src/components/ProcessingLogsView.tsx)` | `includes` | `src/components/ProcessingLogsView.tsx:97` | `CONFIRMED` |
| `DATA_FLOW` | `blob (src/components/ProcessingLogsView.tsx)` | `URL.createObjectURL` | `src/components/ProcessingLogsView.tsx:120` | `CONFIRMED` |
| `DATA_FLOW` | `url (src/components/ProcessingLogsView.tsx)` | `URL.revokeObjectURL` | `src/components/ProcessingLogsView.tsx:121` | `CONFIRMED` |
| `DATA_FLOW` | `rowKey (src/components/ProcessingLogsView.tsx)` | `expandedSeqs.has` | `src/components/ProcessingLogsView.tsx:292` | `CONFIRMED` |
| `DATA_FLOW` | `rowKey (src/components/ProcessingLogsView.tsx)` | `next.delete` | `src/components/ProcessingLogsView.tsx:292` | `CONFIRMED` |
| `DATA_FLOW` | `rowKey (src/components/ProcessingLogsView.tsx)` | `next.add` | `src/components/ProcessingLogsView.tsx:292` | `CONFIRMED` |
| `DATA_FLOW` | `next (src/components/ProcessingLogsView.tsx)` | `setExpandedSeqs` | `src/components/ProcessingLogsView.tsx:325` | `CONFIRMED` |
| `DATA_FLOW` | `loadAll (src/components/ScanConfigView.tsx)` | `loadAll` | `src/components/ScanConfigView.tsx:47` | `CONFIRMED` |
| `DATA_FLOW` | `topDirs (src/components/ScanConfigView.tsx)` | `setExpandedDirs` | `src/components/ScanConfigView.tsx:62` | `CONFIRMED` |
| `DATA_FLOW` | `clean (src/components/ScanConfigView.tsx)` | `config.excludedPatterns.includes` | `src/components/ScanConfigView.tsx:171` | `CONFIRMED` |
| `DATA_FLOW` | `next (src/components/ScanConfigView.tsx)` | `setConfig` | `src/components/ScanConfigView.tsx:197` | `CONFIRMED` |
| `DATA_FLOW` | `next (src/components/ScanConfigView.tsx)` | `saveConfig` | `src/components/ScanConfigView.tsx:197` | `CONFIRMED` |
| `DATA_FLOW` | `next (src/components/ScanConfigView.tsx)` | `setExpandedDirs` | `src/components/ScanConfigView.tsx:197` | `CONFIRMED` |
| `DATA_FLOW` | `loadDrives (src/components/WorkspacesView.tsx)` | `loadDrives` | `src/components/WorkspacesView.tsx:84` | `CONFIRMED` |
| `DATA_FLOW` | `collected (src/components/WorkspacesView.tsx)` | `setPendingFiles` | `src/components/WorkspacesView.tsx:121` | `CONFIRMED` |
| `DATA_FLOW` | `inferredRootName (src/components/WorkspacesView.tsx)` | `setUploadName` | `src/components/WorkspacesView.tsx:122` | `CONFIRMED` |
| `DATA_FLOW` | `dotIdx (src/components/WorkspacesView.tsx)` | `file.name.slice` | `src/components/WorkspacesView.tsx:131` | `CONFIRMED` |
| `DATA_FLOW` | `ext (src/components/WorkspacesView.tsx)` | `ALLOWED_UPLOAD_EXTS.has` | `src/components/WorkspacesView.tsx:132` | `CONFIRMED` |
| `DATA_FLOW` | `distDir (vite.config.ts)` | `path.resolve` | `vite.config.ts:22` | `CONFIRMED` |
| `DATA_FLOW` | `distDir (vite.config.ts)` | `fs.existsSync` | `vite.config.ts:22` | `CONFIRMED` |
| `DATA_FLOW` | `srcAssets (vite.config.ts)` | `fs.existsSync` | `vite.config.ts:23` | `CONFIRMED` |
| `DATA_FLOW` | `srcAssets (vite.config.ts)` | `fs.cpSync` | `vite.config.ts:23` | `CONFIRMED` |
| `DATA_FLOW` | `distAssets (vite.config.ts)` | `fs.cpSync` | `vite.config.ts:24` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-cli.mjs` | `node:crypto` | `scripts/build-cli.mjs:1` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-cli.mjs` | `esbuild` | `scripts/build-cli.mjs:2` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-cli.mjs` | `node:fs` | `scripts/build-cli.mjs:3` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-cli.mjs` | `node:path` | `scripts/build-cli.mjs:4` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-cli.mjs` | `node:url` | `scripts/build-cli.mjs:5` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-installers.mjs` | `node:fs` | `scripts/build-installers.mjs:1` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-installers.mjs` | `node:path` | `scripts/build-installers.mjs:2` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-installers.mjs` | `node:child_process` | `scripts/build-installers.mjs:3` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-installers.mjs` | `node:url` | `scripts/build-installers.mjs:4` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-installers.mjs` | `jszip` | `scripts/build-installers.mjs:5` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-release.mjs` | `node:crypto` | `scripts/build-release.mjs:1` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-release.mjs` | `node:fs` | `scripts/build-release.mjs:2` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-release.mjs` | `node:path` | `scripts/build-release.mjs:3` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-release.mjs` | `node:child_process` | `scripts/build-release.mjs:4` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-release.mjs` | `node:url` | `scripts/build-release.mjs:5` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-release.mjs` | `jszip` | `scripts/build-release.mjs:6` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-sea.mjs` | `node:fs` | `scripts/build-sea.mjs:1` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-sea.mjs` | `node:path` | `scripts/build-sea.mjs:2` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-sea.mjs` | `node:child_process` | `scripts/build-sea.mjs:3` | `CONFIRMED` |
| `FILE_IMPORT` | `scripts/build-sea.mjs` | `node:url` | `scripts/build-sea.mjs:4` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `express` | `server.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `node:fs` | `server.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `node:path` | `server.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `vite` | `server.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/docs.ts` | `server.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/gemini-chat.ts` | `server.ts:12` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/fs-explorer.ts` | `server.ts:20` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/git.ts` | `server.ts:25` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/lifecycle.ts` | `server.ts:26` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/packager.ts` | `server.ts:27` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/platform.ts` | `server.ts:34` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/release-config.ts` | `server.ts:35` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/registry.ts` | `server.ts:36` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/scan-config.ts` | `server.ts:37` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/selftest.ts` | `server.ts:44` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/types.ts` | `server.ts:45` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/entitlements.ts` | `server.ts:52` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/fix-engine/index.ts` | `server.ts:56` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/investigation-details.ts` | `server.ts:57` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/recommendations.ts` | `server.ts:58` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/security-tiers.ts` | `server.ts:62` | `CONFIRMED` |
| `FILE_IMPORT` | `server.ts` | `src/apidacs/workspaces.ts` | `server.ts:63` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `lucide-react` | `src/App.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `react` | `src/App.tsx:19` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/components/AcceptanceView.tsx` | `src/App.tsx:20` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/components/ArchitectureView.tsx` | `src/App.tsx:21` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/components/ChatView.tsx` | `src/App.tsx:22` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/components/DocsView.tsx` | `src/App.tsx:23` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/components/ExecutablesView.tsx` | `src/App.tsx:24` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/components/FindingsView.tsx` | `src/App.tsx:25` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/components/OverviewView.tsx` | `src/App.tsx:26` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/components/ProcessingLogsView.tsx` | `src/App.tsx:27` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/components/ScanConfigView.tsx` | `src/App.tsx:28` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/components/SecurityGateModal.tsx` | `src/App.tsx:29` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/components/WorkspacesView.tsx` | `src/App.tsx:30` | `CONFIRMED` |
| `FILE_IMPORT` | `src/App.tsx` | `src/types/apidacs.ts` | `src/App.tsx:31` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/analyzer.ts` | `node:fs` | `src/apidacs/analyzer.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/analyzer.ts` | `node:path` | `src/apidacs/analyzer.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/analyzer.ts` | `@babel/parser` | `src/apidacs/analyzer.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/analyzer.ts` | `src/apidacs/platform.ts` | `src/apidacs/analyzer.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/analyzer.ts` | `src/apidacs/scan-config.ts` | `src/apidacs/analyzer.ts:11` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/analyzer.ts` | `src/apidacs/types.ts` | `src/apidacs/analyzer.ts:12` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli-entry.ts` | `src/apidacs/cli.ts` | `src/apidacs/cli-entry.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `node:fs` | `src/apidacs/cli.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `node:http` | `src/apidacs/cli.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `node:path` | `src/apidacs/cli.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `src/apidacs/docs.ts` | `src/apidacs/cli.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `src/apidacs/git.ts` | `src/apidacs/cli.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `src/apidacs/lifecycle.ts` | `src/apidacs/cli.ts:6` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `src/apidacs/platform.ts` | `src/apidacs/cli.ts:7` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `src/apidacs/registry.ts` | `src/apidacs/cli.ts:8` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `src/apidacs/selftest.ts` | `src/apidacs/cli.ts:9` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/cli.ts` | `src/apidacs/types.ts` | `src/apidacs/cli.ts:10` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/docs.ts` | `node:fs` | `src/apidacs/docs.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/docs.ts` | `node:path` | `src/apidacs/docs.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/docs.ts` | `src/apidacs/platform.ts` | `src/apidacs/docs.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/docs.ts` | `src/apidacs/registry.ts` | `src/apidacs/docs.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/docs.ts` | `src/apidacs/selftest-catalog.ts` | `src/apidacs/docs.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/diff.ts` | `src/apidacs/types.ts` | `src/apidacs/fix-engine/diff.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/engine.ts` | `src/apidacs/docs.ts` | `src/apidacs/fix-engine/engine.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/engine.ts` | `src/apidacs/lifecycle.ts` | `src/apidacs/fix-engine/engine.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/engine.ts` | `src/apidacs/registry.ts` | `src/apidacs/fix-engine/engine.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/engine.ts` | `src/apidacs/types.ts` | `src/apidacs/fix-engine/engine.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/engine.ts` | `src/apidacs/fix-engine/executor.ts` | `src/apidacs/fix-engine/engine.ts:15` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/engine.ts` | `src/apidacs/fix-engine/providers.ts` | `src/apidacs/fix-engine/engine.ts:16` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/engine.ts` | `src/apidacs/fix-engine/validator.ts` | `src/apidacs/fix-engine/engine.ts:17` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/executor.ts` | `node:crypto` | `src/apidacs/fix-engine/executor.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/executor.ts` | `node:fs` | `src/apidacs/fix-engine/executor.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/executor.ts` | `node:path` | `src/apidacs/fix-engine/executor.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/executor.ts` | `src/apidacs/platform.ts` | `src/apidacs/fix-engine/executor.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/executor.ts` | `src/apidacs/registry.ts` | `src/apidacs/fix-engine/executor.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/executor.ts` | `src/apidacs/types.ts` | `src/apidacs/fix-engine/executor.ts:6` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/executor.ts` | `src/apidacs/fix-engine/validator.ts` | `src/apidacs/fix-engine/executor.ts:7` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/providers.ts` | `node:fs` | `src/apidacs/fix-engine/providers.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/providers.ts` | `node:path` | `src/apidacs/fix-engine/providers.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/providers.ts` | `src/apidacs/platform.ts` | `src/apidacs/fix-engine/providers.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/providers.ts` | `src/apidacs/registry.ts` | `src/apidacs/fix-engine/providers.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/providers.ts` | `src/apidacs/types.ts` | `src/apidacs/fix-engine/providers.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/providers.ts` | `src/apidacs/fix-engine/diff.ts` | `src/apidacs/fix-engine/providers.ts:12` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/validator.ts` | `node:fs` | `src/apidacs/fix-engine/validator.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/validator.ts` | `node:path` | `src/apidacs/fix-engine/validator.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/validator.ts` | `@babel/parser` | `src/apidacs/fix-engine/validator.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/validator.ts` | `src/apidacs/platform.ts` | `src/apidacs/fix-engine/validator.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fix-engine/validator.ts` | `src/apidacs/types.ts` | `src/apidacs/fix-engine/validator.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fs-explorer.ts` | `node:fs` | `src/apidacs/fs-explorer.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fs-explorer.ts` | `node:os` | `src/apidacs/fs-explorer.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fs-explorer.ts` | `node:path` | `src/apidacs/fs-explorer.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/fs-explorer.ts` | `src/apidacs/platform.ts` | `src/apidacs/fs-explorer.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/gemini-chat.ts` | `@google/genai` | `src/apidacs/gemini-chat.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/git.ts` | `node:fs` | `src/apidacs/git.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/git.ts` | `node:path` | `src/apidacs/git.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/git.ts` | `src/apidacs/platform.ts` | `src/apidacs/git.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/investigation-details.ts` | `node:fs` | `src/apidacs/investigation-details.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/investigation-details.ts` | `node:path` | `src/apidacs/investigation-details.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/investigation-details.ts` | `src/apidacs/platform.ts` | `src/apidacs/investigation-details.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/investigation-details.ts` | `src/apidacs/registry.ts` | `src/apidacs/investigation-details.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/investigation-details.ts` | `src/apidacs/types.ts` | `src/apidacs/investigation-details.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/lifecycle.ts` | `node:crypto` | `src/apidacs/lifecycle.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/lifecycle.ts` | `src/apidacs/analyzer.ts` | `src/apidacs/lifecycle.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/lifecycle.ts` | `src/apidacs/git.ts` | `src/apidacs/lifecycle.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/lifecycle.ts` | `src/apidacs/platform.ts` | `src/apidacs/lifecycle.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/lifecycle.ts` | `src/apidacs/registry.ts` | `src/apidacs/lifecycle.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/lifecycle.ts` | `src/apidacs/scan-config.ts` | `src/apidacs/lifecycle.ts:6` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/lifecycle.ts` | `src/apidacs/types.ts` | `src/apidacs/lifecycle.ts:7` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/packager.ts` | `node:crypto` | `src/apidacs/packager.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/packager.ts` | `node:fs` | `src/apidacs/packager.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/packager.ts` | `node:path` | `src/apidacs/packager.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/packager.ts` | `jszip` | `src/apidacs/packager.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/packager.ts` | `src/apidacs/git.ts` | `src/apidacs/packager.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/packager.ts` | `src/apidacs/platform.ts` | `src/apidacs/packager.ts:6` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/packager.ts` | `src/apidacs/release-config.ts` | `src/apidacs/packager.ts:7` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/platform.ts` | `node:crypto` | `src/apidacs/platform.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/platform.ts` | `node:fs` | `src/apidacs/platform.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/platform.ts` | `node:os` | `src/apidacs/platform.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/platform.ts` | `node:path` | `src/apidacs/platform.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/platform.ts` | `node:child_process` | `src/apidacs/platform.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/recommendations.ts` | `src/apidacs/entitlements.ts` | `src/apidacs/recommendations.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/recommendations.ts` | `src/apidacs/types.ts` | `src/apidacs/recommendations.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/registry.ts` | `node:fs` | `src/apidacs/registry.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/registry.ts` | `node:path` | `src/apidacs/registry.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/registry.ts` | `node:sqlite` | `src/apidacs/registry.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/registry.ts` | `src/apidacs/platform.ts` | `src/apidacs/registry.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/registry.ts` | `src/apidacs/types.ts` | `src/apidacs/registry.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/release-config.ts` | `node:fs` | `src/apidacs/release-config.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/release-config.ts` | `node:path` | `src/apidacs/release-config.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/release-config.ts` | `src/apidacs/platform.ts` | `src/apidacs/release-config.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/remediation-selftest.ts` | `node:fs` | `src/apidacs/remediation-selftest.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/remediation-selftest.ts` | `node:os` | `src/apidacs/remediation-selftest.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/remediation-selftest.ts` | `node:path` | `src/apidacs/remediation-selftest.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/remediation-selftest.ts` | `src/apidacs/entitlements.ts` | `src/apidacs/remediation-selftest.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/remediation-selftest.ts` | `src/apidacs/fix-engine/index.ts` | `src/apidacs/remediation-selftest.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/remediation-selftest.ts` | `src/apidacs/investigation-details.ts` | `src/apidacs/remediation-selftest.ts:6` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/remediation-selftest.ts` | `src/apidacs/lifecycle.ts` | `src/apidacs/remediation-selftest.ts:7` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/remediation-selftest.ts` | `src/apidacs/platform.ts` | `src/apidacs/remediation-selftest.ts:8` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/remediation-selftest.ts` | `src/apidacs/registry.ts` | `src/apidacs/remediation-selftest.ts:9` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/remediation-selftest.ts` | `src/apidacs/security-tiers.ts` | `src/apidacs/remediation-selftest.ts:10` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/remediation-selftest.ts` | `src/apidacs/types.ts` | `src/apidacs/remediation-selftest.ts:11` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/scan-config.ts` | `node:fs` | `src/apidacs/scan-config.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/scan-config.ts` | `node:path` | `src/apidacs/scan-config.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/scan-config.ts` | `src/apidacs/platform.ts` | `src/apidacs/scan-config.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/security-tiers.ts` | `node:crypto` | `src/apidacs/security-tiers.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/security-tiers.ts` | `node:fs` | `src/apidacs/security-tiers.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/security-tiers.ts` | `node:path` | `src/apidacs/security-tiers.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/security-tiers.ts` | `node:sqlite` | `src/apidacs/security-tiers.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/security-tiers.ts` | `src/apidacs/platform.ts` | `src/apidacs/security-tiers.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/selftest.ts` | `node:fs` | `src/apidacs/selftest.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/selftest.ts` | `node:os` | `src/apidacs/selftest.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/selftest.ts` | `node:path` | `src/apidacs/selftest.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/selftest.ts` | `src/apidacs/docs.ts` | `src/apidacs/selftest.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/selftest.ts` | `src/apidacs/entitlements.ts` | `src/apidacs/selftest.ts:5` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/selftest.ts` | `src/apidacs/fix-engine/index.ts` | `src/apidacs/selftest.ts:6` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/selftest.ts` | `src/apidacs/lifecycle.ts` | `src/apidacs/selftest.ts:7` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/selftest.ts` | `src/apidacs/recommendations.ts` | `src/apidacs/selftest.ts:8` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/selftest.ts` | `src/apidacs/registry.ts` | `src/apidacs/selftest.ts:9` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/selftest.ts` | `src/apidacs/security-tiers.ts` | `src/apidacs/selftest.ts:10` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/selftest.ts` | `src/apidacs/types.ts` | `src/apidacs/selftest.ts:11` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/workspaces.ts` | `node:fs` | `src/apidacs/workspaces.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/workspaces.ts` | `node:path` | `src/apidacs/workspaces.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/workspaces.ts` | `src/apidacs/platform.ts` | `src/apidacs/workspaces.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/apidacs/workspaces.ts` | `src/apidacs/scan-config.ts` | `src/apidacs/workspaces.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/AcceptanceView.tsx` | `lucide-react` | `src/components/AcceptanceView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/AcceptanceView.tsx` | `react` | `src/components/AcceptanceView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/AcceptanceView.tsx` | `src/types/apidacs.ts` | `src/components/AcceptanceView.tsx:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ArchitectureView.tsx` | `lucide-react` | `src/components/ArchitectureView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ArchitectureView.tsx` | `react` | `src/components/ArchitectureView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ChatView.tsx` | `lucide-react` | `src/components/ChatView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ChatView.tsx` | `react` | `src/components/ChatView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ChatView.tsx` | `src/types/apidacs.ts` | `src/components/ChatView.tsx:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/DocsView.tsx` | `lucide-react` | `src/components/DocsView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/DocsView.tsx` | `react` | `src/components/DocsView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ExecutablesView.tsx` | `lucide-react` | `src/components/ExecutablesView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ExecutablesView.tsx` | `react` | `src/components/ExecutablesView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ExecutablesView.tsx` | `src/types/apidacs.ts` | `src/components/ExecutablesView.tsx:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/FindingsView.tsx` | `lucide-react` | `src/components/FindingsView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/FindingsView.tsx` | `react` | `src/components/FindingsView.tsx:16` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/FindingsView.tsx` | `src/types/apidacs.ts` | `src/components/FindingsView.tsx:17` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/FindingsView.tsx` | `src/components/SuggestedFixesPanel.tsx` | `src/components/FindingsView.tsx:24` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/OverviewView.tsx` | `lucide-react` | `src/components/OverviewView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/OverviewView.tsx` | `react` | `src/components/OverviewView.tsx:14` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/OverviewView.tsx` | `src/types/apidacs.ts` | `src/components/OverviewView.tsx:15` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ProcessingLogsView.tsx` | `lucide-react` | `src/components/ProcessingLogsView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ProcessingLogsView.tsx` | `react` | `src/components/ProcessingLogsView.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ProcessingLogsView.tsx` | `src/types/apidacs.ts` | `src/components/ProcessingLogsView.tsx:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ScanConfigView.tsx` | `lucide-react` | `src/components/ScanConfigView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ScanConfigView.tsx` | `react` | `src/components/ScanConfigView.tsx:13` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/ScanConfigView.tsx` | `src/types/apidacs.ts` | `src/components/ScanConfigView.tsx:14` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/SecurityGateModal.tsx` | `lucide-react` | `src/components/SecurityGateModal.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/SecurityGateModal.tsx` | `react` | `src/components/SecurityGateModal.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/SecurityGateModal.tsx` | `src/types/apidacs.ts` | `src/components/SecurityGateModal.tsx:3` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/SuggestedFixesPanel.tsx` | `lucide-react` | `src/components/SuggestedFixesPanel.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/SuggestedFixesPanel.tsx` | `react` | `src/components/SuggestedFixesPanel.tsx:14` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/SuggestedFixesPanel.tsx` | `src/types/apidacs.ts` | `src/components/SuggestedFixesPanel.tsx:15` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/WorkspacesView.tsx` | `lucide-react` | `src/components/WorkspacesView.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/WorkspacesView.tsx` | `react` | `src/components/WorkspacesView.tsx:16` | `CONFIRMED` |
| `FILE_IMPORT` | `src/components/WorkspacesView.tsx` | `src/types/apidacs.ts` | `src/components/WorkspacesView.tsx:17` | `CONFIRMED` |
| `FILE_IMPORT` | `src/main.tsx` | `react-dom/client` | `src/main.tsx:1` | `CONFIRMED` |
| `FILE_IMPORT` | `src/main.tsx` | `src/App.tsx` | `src/main.tsx:2` | `CONFIRMED` |
| `FILE_IMPORT` | `src/main.tsx` | `src/index.css` | `src/main.tsx:3` | `CONFIRMED` |
| `FILE_IMPORT` | `tests/run-selftest.ts` | `src/apidacs/selftest.ts` | `tests/run-selftest.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `vite.config.ts` | `@tailwindcss/vite` | `vite.config.ts:1` | `CONFIRMED` |
| `FILE_IMPORT` | `vite.config.ts` | `@vitejs/plugin-react` | `vite.config.ts:2` | `CONFIRMED` |
| `FILE_IMPORT` | `vite.config.ts` | `fs` | `vite.config.ts:3` | `CONFIRMED` |
| `FILE_IMPORT` | `vite.config.ts` | `path` | `vite.config.ts:4` | `CONFIRMED` |
| `FILE_IMPORT` | `vite.config.ts` | `vite` | `vite.config.ts:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `sha256File()` | `digest()` | `scripts/build-cli.mjs:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `sha256File()` | `update()` | `scripts/build-cli.mjs:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `sha256File()` | `crypto.createHash()` | `scripts/build-cli.mjs:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `sha256File()` | `fs.readFileSync()` | `scripts/build-cli.mjs:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyChecksums()` | `fs.existsSync()` | `scripts/build-cli.mjs:17` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyChecksums()` | `console.error()` | `scripts/build-cli.mjs:17` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyChecksums()` | `process.exit()` | `scripts/build-cli.mjs:17` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyChecksums()` | `filter()` | `scripts/build-cli.mjs:17` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyChecksums()` | `map()` | `scripts/build-cli.mjs:17` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyChecksums()` | `split()` | `scripts/build-cli.mjs:17` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyChecksums()` | `fs.readFileSync()` | `scripts/build-cli.mjs:17` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyChecksums()` | `l.trim()` | `scripts/build-cli.mjs:17` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyChecksums()` | `line.match()` | `scripts/build-cli.mjs:17` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyChecksums()` | `path.join()` | `scripts/build-cli.mjs:17` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyChecksums()` | `sha256File()` | `scripts/build-cli.mjs:17` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyChecksums()` | `expected.toLowerCase()` | `scripts/build-cli.mjs:17` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyChecksums()` | `console.log()` | `scripts/build-cli.mjs:17` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadConfig()` | `path.join()` | `scripts/build-release.mjs:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadConfig()` | `fs.existsSync()` | `scripts/build-release.mjs:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadConfig()` | `JSON.parse()` | `scripts/build-release.mjs:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadConfig()` | `fs.readFileSync()` | `scripts/build-release.mjs:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `sha256File()` | `crypto.createHash()` | `scripts/build-release.mjs:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `sha256File()` | `hash.update()` | `scripts/build-release.mjs:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `sha256File()` | `fs.readFileSync()` | `scripts/build-release.mjs:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `sha256File()` | `hash.digest()` | `scripts/build-release.mjs:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `writeAtomic()` | `fs.writeFileSync()` | `scripts/build-release.mjs:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `writeAtomic()` | `fs.renameSync()` | `scripts/build-release.mjs:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyReleaseChecksums()` | `path.join()` | `scripts/build-release.mjs:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyReleaseChecksums()` | `fs.existsSync()` | `scripts/build-release.mjs:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyReleaseChecksums()` | `console.error()` | `scripts/build-release.mjs:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyReleaseChecksums()` | `process.exit()` | `scripts/build-release.mjs:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyReleaseChecksums()` | `filter()` | `scripts/build-release.mjs:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyReleaseChecksums()` | `map()` | `scripts/build-release.mjs:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyReleaseChecksums()` | `split()` | `scripts/build-release.mjs:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyReleaseChecksums()` | `fs.readFileSync()` | `scripts/build-release.mjs:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyReleaseChecksums()` | `l.trim()` | `scripts/build-release.mjs:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyReleaseChecksums()` | `line.match()` | `scripts/build-release.mjs:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyReleaseChecksums()` | `sha256File()` | `scripts/build-release.mjs:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyReleaseChecksums()` | `expected.toLowerCase()` | `scripts/build-release.mjs:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyReleaseChecksums()` | `console.log()` | `scripts/build-release.mjs:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `addOptionalIcons()` | `fs.existsSync()` | `scripts/build-release.mjs:140` | `CONFIRMED` |
| `FUNCTION_CALL` | `addOptionalIcons()` | `path.join()` | `scripts/build-release.mjs:140` | `CONFIRMED` |
| `FUNCTION_CALL` | `addOptionalIcons()` | `list.push()` | `scripts/build-release.mjs:140` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `path.join()` | `scripts/build-release.mjs:150` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `fs.existsSync()` | `scripts/build-release.mjs:150` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `rel.endsWith()` | `scripts/build-release.mjs:150` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `rel.startsWith()` | `scripts/build-release.mjs:150` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `zip.file()` | `scripts/build-release.mjs:150` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `fs.readFileSync()` | `scripts/build-release.mjs:150` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `zip.generateAsync()` | `scripts/build-release.mjs:150` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildZipArchive()` | `writeAtomic()` | `scripts/build-release.mjs:150` | `CONFIRMED` |
| `FUNCTION_CALL` | `requireCapability()` | `entitlementManager.hasCapability()` | `server.ts:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `requireCapability()` | `entitlementManager.getStatus()` | `server.ts:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `requireCapability()` | `entitlementManager.getRequiredTier()` | `server.ts:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `requireCapability()` | `json()` | `server.ts:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `requireCapability()` | `res.status()` | `server.ts:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `requireCapability()` | `requiredTier.replace()` | `server.ts:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `requireCapability()` | `next()` | `server.ts:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `requireLevel3()` | `securityManager.verifyBearerHeader()` | `server.ts:99` | `CONFIRMED` |
| `FUNCTION_CALL` | `requireLevel3()` | `securityManager.recordAudit()` | `server.ts:99` | `CONFIRMED` |
| `FUNCTION_CALL` | `requireLevel3()` | `json()` | `server.ts:99` | `CONFIRMED` |
| `FUNCTION_CALL` | `requireLevel3()` | `res.status()` | `server.ts:99` | `CONFIRMED` |
| `FUNCTION_CALL` | `requireLevel3()` | `securityManager.getPasscodeSource()` | `server.ts:99` | `CONFIRMED` |
| `FUNCTION_CALL` | `requireLevel3()` | `next()` | `server.ts:99` | `CONFIRMED` |
| `FUNCTION_CALL` | `getActiveWorkspaceInfo()` | `getActiveWorkspace()` | `server.ts:164` | `CONFIRMED` |
| `FUNCTION_CALL` | `getActiveRoot()` | `getActiveWorkspaceInfo()` | `server.ts:168` | `CONFIRMED` |
| `FUNCTION_CALL` | `withRegistry()` | `getActiveRoot()` | `server.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `withRegistry()` | `fn()` | `server.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `withRegistry()` | `reg.close()` | `server.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `withRegistry()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `reg.ensureProject()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `get()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `reg.db.prepare()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.runFullScanAndLifecycle()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `generateAllMarkdownDocs()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `express()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `app.use()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `express.json()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `app.get()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.json()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `securityManager.getStatus()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `json()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.status()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `app.post()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `req.body.actor.trim()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `securityManager.claimInitialPasscode()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `securityManager.unlockWithPasscode()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `securityManager.revokeBearerHeader()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `entitlementManager.getStatus()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `getActiveWorkspaceInfo()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `loadWorkspaceCatalog()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.evaluateCompliance()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.getFindingSummaries()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `all()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `getGitStatus()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `getCrossPlatformArtifactsInfo()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `loadScanConfig()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `validateDocumentationConsistency()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `computeProjectRecommendations()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `switchActiveWorkspace()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `importHostPathAsWorkspace()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `Array.isArray()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `importUploadedFilesAsWorkspace()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `importGitRepoAsWorkspace()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `app.delete()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `requireLevel3()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `deleteWorkspaceById()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `listDrivesAndMounts()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `browseDirectory()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `buildWorkspaceTree()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `getActiveRoot()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `saveScanConfig()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `Number()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `reg.getScanLogs()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `mergeScanConfig()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.setHeader()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.write()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `JSON.stringify()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `Date.now()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `toISOString()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.end()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `includes()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `Object.values()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `loadReleaseConfig()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `reg.setEnforcementMode()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `map()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `reg.countFixProposalsForFinding()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `entitlementManager.hasCapability()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `find()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `buildDetailedInvestigation()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `reg.listFixProposalsForFinding()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `reg.listFixExecutionsForFinding()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `reg.listFixHistoryForFinding()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `computeFindingRecommendations()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `requireCapability()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.investigateFinding()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fixEngine.getBundleForFinding()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fixEngine.generateProposalsForFinding()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `req.body.reason.trim()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fixEngine.rejectProposal()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fixEngine.approveProposal()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fixEngine.applyProposal()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fixEngine.rollbackExecution()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fixEngine.verifyExecution()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `String()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.setDisposition()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.createRemediationPlan()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `req.body.approver.trim()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.approveRemediationPlan()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.verifyFinding()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.closeFinding()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.reopenFinding()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `req.body.proposalId.trim()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fixEngine.autoRemediateAndClose()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fixEngine.autoCloseFinding()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `entitlementManager.getRequiredTier()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `requiredTier.replace()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `req.body.findingIds.filter()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fixEngine.autoRemediateBatch()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `rows.map()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `safeJsonParse()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `trim()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `engine.analyzeChangeImpact()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `stableId()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `run()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `getDocsDir()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `MANDATORY_DOC_FILES.map()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `path.join()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fs.existsSync()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fs.statSync()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `MANDATORY_DOC_FILES.includes()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `resolveContainedPath()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `fs.readFileSync()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `Object.keys()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `runSelfTestSuite()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `buildCliBundleSync()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `createDistributionZipBuffer()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.send()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `buildInstallersSync()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `res.sendFile()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `buildReleasePackagesSync()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `filename.includes()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `filename.startsWith()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `isFile()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `filename.endsWith()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `Boolean()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `saveReleaseConfig()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `GEMINI_ROLE_PRESETS.map()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `req.body.message.trim()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `resolveChatModel()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `join()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `findings.slice()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `scanConfig.includedPaths.join()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `scanConfig.extensions.join()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `streamGeminiChat()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `formatGeminiError()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `createViteServer()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `express.static()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `securityManager.getPasscodeSource()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `securityManager.isBootstrapTokenConfiguredFromEnv()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `console.log()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `securityManager.getBootstrapToken()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `startServer()` | `app.listen()` | `server.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `useState()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `localStorage.getItem()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `useEffect()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `root.classList.add()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `root.classList.remove()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `localStorage.setItem()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `useCallback()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `fetch()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `res.json()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setSecurityStatus()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setLevel3Token()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setError()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `Promise.all()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `ovRes.json()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `fndRes.json()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setOverview()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setFindings()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setLoading()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `loadData()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `loadSecurityStatus()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setSecurityNotice()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setSecurityModalOpen()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setIsStreaming()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setLiveLogs()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setSection()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `JSON.stringify()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `catch()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `response.json()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `response.body.getReader()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `reader.read()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `decoder.decode()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `buffer.split()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `events.pop()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `find()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `evt.split()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `l.startsWith()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `trim()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `line.slice()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `JSON.parse()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `openSecurityGate()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setInteractionMode()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `Boolean()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `NAV_ITEMS.find()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `map()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `handleSelectInteractionMode()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `NAV_ITEMS.map()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `handleSwitchWorkspace()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `overview.workspaces.map()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setTheme()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `handleRunLiveScan()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `App()` | `setSelectedFindingId()` | `src/App.tsx:65` | `CONFIRMED` |
| `FUNCTION_CALL` | `openSecurityGate()` | `setSecurityNotice()` | `src/App.tsx:159` | `CONFIRMED` |
| `FUNCTION_CALL` | `openSecurityGate()` | `setSecurityModalOpen()` | `src/App.tsx:159` | `CONFIRMED` |
| `FUNCTION_CALL` | `openSecurityGate()` | `loadSecurityStatus()` | `src/App.tsx:159` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `setIsStreaming()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `setLiveLogs()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `setError()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `setSection()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `fetch()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `JSON.stringify()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `catch()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `response.json()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `response.body.getReader()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `reader.read()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `decoder.decode()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `buffer.split()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `events.pop()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `find()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `evt.split()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `l.startsWith()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `trim()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `line.slice()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `JSON.parse()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRunLiveScan()` | `loadData()` | `src/App.tsx:165` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleModeChange()` | `openSecurityGate()` | `src/App.tsx:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleModeChange()` | `fetch()` | `src/App.tsx:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleModeChange()` | `JSON.stringify()` | `src/App.tsx:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleModeChange()` | `catch()` | `src/App.tsx:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleModeChange()` | `res.json()` | `src/App.tsx:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleModeChange()` | `loadData()` | `src/App.tsx:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleModeChange()` | `loadSecurityStatus()` | `src/App.tsx:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSwitchWorkspace()` | `setLiveLogs()` | `src/App.tsx:247` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSwitchWorkspace()` | `fetch()` | `src/App.tsx:247` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSwitchWorkspace()` | `JSON.stringify()` | `src/App.tsx:247` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSwitchWorkspace()` | `loadData()` | `src/App.tsx:247` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSelectInteractionMode()` | `setInteractionMode()` | `src/App.tsx:257` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSelectInteractionMode()` | `setSection()` | `src/App.tsx:257` | `CONFIRMED` |
| `FUNCTION_CALL` | `walkAst()` | `Array.isArray()` | `src/apidacs/analyzer.ts:72` | `CONFIRMED` |
| `FUNCTION_CALL` | `walkAst()` | `walkAst()` | `src/apidacs/analyzer.ts:72` | `CONFIRMED` |
| `FUNCTION_CALL` | `walkAst()` | `visitor()` | `src/apidacs/analyzer.ts:72` | `CONFIRMED` |
| `FUNCTION_CALL` | `walkAst()` | `Object.keys()` | `src/apidacs/analyzer.ts:72` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCalleeName()` | `getCalleeName()` | `src/apidacs/analyzer.ts:92` | `CONFIRMED` |
| `FUNCTION_CALL` | `isLoggingCall()` | `test()` | `src/apidacs/analyzer.ts:109` | `CONFIRMED` |
| `FUNCTION_CALL` | `detectLanguage()` | `toLowerCase()` | `src/apidacs/analyzer.ts:116` | `CONFIRMED` |
| `FUNCTION_CALL` | `detectLanguage()` | `path.extname()` | `src/apidacs/analyzer.ts:116` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `path.join()` | `src/apidacs/analyzer.ts:140` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `fs.existsSync()` | `src/apidacs/analyzer.ts:140` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `filter()` | `src/apidacs/analyzer.ts:140` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `map()` | `src/apidacs/analyzer.ts:140` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `split()` | `src/apidacs/analyzer.ts:140` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `fs.readFileSync()` | `src/apidacs/analyzer.ts:140` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `l.trim()` | `src/apidacs/analyzer.ts:140` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadGitIgnorePatterns()` | `l.startsWith()` | `src/apidacs/analyzer.ts:140` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `relPath.split()` | `src/apidacs/analyzer.ts:154` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `excludeSet.has()` | `src/apidacs/analyzer.ts:154` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `replace()` | `src/apidacs/analyzer.ts:154` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `pat.replace()` | `src/apidacs/analyzer.ts:154` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `relPath.startsWith()` | `src/apidacs/analyzer.ts:154` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `parts.includes()` | `src/apidacs/analyzer.ts:154` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `clean.startsWith()` | `src/apidacs/analyzer.ts:154` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `relPath.endsWith()` | `src/apidacs/analyzer.ts:154` | `CONFIRMED` |
| `FUNCTION_CALL` | `isIgnoredByPattern()` | `clean.slice()` | `src/apidacs/analyzer.ts:154` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `path.resolve()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `mergeScanConfig()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `loadGitIgnorePatterns()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `cfg.excludedPatterns.filter()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `p.includes()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `p.startsWith()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `Array.from()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `seen.has()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `toLowerCase()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `path.extname()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `allowedExts.has()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `fs.statSync()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `toCanonicalRelativePath()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `toFixed()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `seen.add()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `collected.push()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `fs.readdirSync()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `entries.sort()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `a.name.localeCompare()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `entry.isSymbolicLink()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `path.join()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `isIgnoredByPattern()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `entry.isDirectory()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `recurse()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `entry.isFile()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `maybeCollectFile()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `resolveContainedPath()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `fs.existsSync()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `st.isDirectory()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `discoverSourceFiles()` | `st.isFile()` | `src/apidacs/analyzer.ts:172` | `CONFIRMED` |
| `FUNCTION_CALL` | `maybeCollectFile()` | `seen.has()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `maybeCollectFile()` | `toLowerCase()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `maybeCollectFile()` | `path.extname()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `maybeCollectFile()` | `allowedExts.has()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `maybeCollectFile()` | `fs.statSync()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `maybeCollectFile()` | `toCanonicalRelativePath()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `maybeCollectFile()` | `toFixed()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `maybeCollectFile()` | `seen.add()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `maybeCollectFile()` | `collected.push()` | `src/apidacs/analyzer.ts:190` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `fs.readdirSync()` | `src/apidacs/analyzer.ts:216` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `entries.sort()` | `src/apidacs/analyzer.ts:216` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `a.name.localeCompare()` | `src/apidacs/analyzer.ts:216` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `entry.isSymbolicLink()` | `src/apidacs/analyzer.ts:216` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `path.join()` | `src/apidacs/analyzer.ts:216` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `toCanonicalRelativePath()` | `src/apidacs/analyzer.ts:216` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `isIgnoredByPattern()` | `src/apidacs/analyzer.ts:216` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `entry.isDirectory()` | `src/apidacs/analyzer.ts:216` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `recurse()` | `src/apidacs/analyzer.ts:216` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `entry.isFile()` | `src/apidacs/analyzer.ts:216` | `CONFIRMED` |
| `FUNCTION_CALL` | `recurse()` | `maybeCollectFile()` | `src/apidacs/analyzer.ts:216` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveImportTarget()` | `specifier.startsWith()` | `src/apidacs/analyzer.ts:296` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveImportTarget()` | `path.posix.dirname()` | `src/apidacs/analyzer.ts:296` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveImportTarget()` | `path.posix.normalize()` | `src/apidacs/analyzer.ts:296` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveImportTarget()` | `path.posix.join()` | `src/apidacs/analyzer.ts:296` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveImportTarget()` | `joined.replace()` | `src/apidacs/analyzer.ts:296` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveImportTarget()` | `allRelPaths.has()` | `src/apidacs/analyzer.ts:296` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `visited.add()` | `src/apidacs/analyzer.ts:325` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `stack.add()` | `src/apidacs/analyzer.ts:325` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `pathList.push()` | `src/apidacs/analyzer.ts:325` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `adjacency.get()` | `src/apidacs/analyzer.ts:325` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `visited.has()` | `src/apidacs/analyzer.ts:325` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `dfs()` | `src/apidacs/analyzer.ts:325` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `stack.has()` | `src/apidacs/analyzer.ts:325` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `pathList.indexOf()` | `src/apidacs/analyzer.ts:325` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `pathList.slice()` | `src/apidacs/analyzer.ts:325` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `join()` | `src/apidacs/analyzer.ts:325` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `sort()` | `src/apidacs/analyzer.ts:325` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `cycle.slice()` | `src/apidacs/analyzer.ts:325` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `seenSignatures.has()` | `src/apidacs/analyzer.ts:325` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `seenSignatures.add()` | `src/apidacs/analyzer.ts:325` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `cycles.push()` | `src/apidacs/analyzer.ts:325` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `pathList.pop()` | `src/apidacs/analyzer.ts:325` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `stack.delete()` | `src/apidacs/analyzer.ts:325` | `CONFIRMED` |
| `FUNCTION_CALL` | `findCycles()` | `adjacency.keys()` | `src/apidacs/analyzer.ts:325` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `visited.add()` | `src/apidacs/analyzer.ts:332` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `stack.add()` | `src/apidacs/analyzer.ts:332` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `pathList.push()` | `src/apidacs/analyzer.ts:332` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `adjacency.get()` | `src/apidacs/analyzer.ts:332` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `visited.has()` | `src/apidacs/analyzer.ts:332` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `dfs()` | `src/apidacs/analyzer.ts:332` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `stack.has()` | `src/apidacs/analyzer.ts:332` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `pathList.indexOf()` | `src/apidacs/analyzer.ts:332` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `pathList.slice()` | `src/apidacs/analyzer.ts:332` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `join()` | `src/apidacs/analyzer.ts:332` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `sort()` | `src/apidacs/analyzer.ts:332` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `cycle.slice()` | `src/apidacs/analyzer.ts:332` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `seenSignatures.has()` | `src/apidacs/analyzer.ts:332` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `seenSignatures.add()` | `src/apidacs/analyzer.ts:332` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `cycles.push()` | `src/apidacs/analyzer.ts:332` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `pathList.pop()` | `src/apidacs/analyzer.ts:332` | `CONFIRMED` |
| `FUNCTION_CALL` | `dfs()` | `stack.delete()` | `src/apidacs/analyzer.ts:332` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `path.resolve()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `mergeScanConfig()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `toISOString()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `discoverSourceFiles()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `toCanonicalRelativePath()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `allRelPaths.add()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fs.readFileSync()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileContentMap.set()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `hashNormalizedContent()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `content.split()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `toLowerCase()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `path.extname()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `test()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `relPath.includes()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `relPath.endsWith()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `relPath.startsWith()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `content.includes()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `files.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `stableId()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `detectLanguage()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `Buffer.byteLength()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `Date.now()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileContentMap.get()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `allCallNamesGlobal.get()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `allCallNamesGlobal.set()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `list.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `recordOne()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `rawName.includes()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `pop()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `rawName.split()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `diagnostics.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `snippet.trim()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `lines.forEach()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `findPythonCommentStart()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `lineText.slice()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `commentText.match()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `emitSuppressionDiagnostic()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `analyzePythonFile()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `lang.toUpperCase()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `parse()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `Array.isArray()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `rawComment.value.split()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `commentLines.forEach()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `cLine.match()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `exportedSymbolsByFile.set()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileAdjacency.has()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileAdjacency.set()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `walkAst()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `resolveImportTarget()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileAdjacency.get()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `importedSymbolsByTargetFile.has()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `importedSymbolsByTargetFile.set()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `importedSymbolsByTargetFile.get()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `edges.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `String()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileExports.add()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `summarizeAstExpr()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `extractTypeAnnotation()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileExports.has()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `inferIntendedConsumer()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `localVars.set()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `bodyIdentifiers.add()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `getCalleeName()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `callees.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `recordCallSite()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `filter()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `paramNodes.map()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `bodyIdentifiers.has()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `params.some()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileRec.path.endsWith()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `extractReturnType()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `Array.from()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `localFunctions.set()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `functions.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `params.filter()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `members.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `Boolean()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `types.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `toUpperCase()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `cName.split()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `backendEndpoints.set()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fetchEndpointsInFile.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `localFunctions.get()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `calls.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `endpoints.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `uiBindingsInFile.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `path.basename()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `covered.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `tests.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileRec.path.includes()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `testCoveredSymbolsGlobal.has()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `testCoveredSymbolsGlobal.set()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `testCoveredSymbolsGlobal.get()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `cName.startsWith()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `localVars.get()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.assignLocations.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `isLoggingCall()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.logOnlyReads.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.passedToCalls.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.destinations.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.readLocations.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.transformations.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `localVars.values()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.logOnlyReads.join()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `v.assignLocations.join()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `variables.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `endpoints.find()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `backendEndpoints.has()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `features.push()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fileImports.has()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fn.filePath.includes()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `backendEndpoints.get()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `findCycles()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `cycle.join()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `join()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `sort()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `fs.existsSync()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `path.join()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `safeSpawn()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `trim()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `slice()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `output.split()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `lineText.match()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `Number()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `m.slice()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `values()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `items.map()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeProject()` | `dedupe()` | `src/apidacs/analyzer.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `summarizeAstExpr()` | `JSON.stringify()` | `src/apidacs/analyzer.ts:1474` | `CONFIRMED` |
| `FUNCTION_CALL` | `summarizeAstExpr()` | `String()` | `src/apidacs/analyzer.ts:1474` | `CONFIRMED` |
| `FUNCTION_CALL` | `summarizeAstExpr()` | `getCalleeName()` | `src/apidacs/analyzer.ts:1474` | `CONFIRMED` |
| `FUNCTION_CALL` | `extractTypeAnnotation()` | `inner.type.replace()` | `src/apidacs/analyzer.ts:1496` | `CONFIRMED` |
| `FUNCTION_CALL` | `extractReturnType()` | `extractTypeAnnotation()` | `src/apidacs/analyzer.ts:1510` | `CONFIRMED` |
| `FUNCTION_CALL` | `inferIntendedConsumer()` | `test()` | `src/apidacs/analyzer.ts:1516` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `content.split()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `lines.forEach()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `lineText.match()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `filter()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `map()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `defMatch.split()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `trim()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `split()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `p.trim()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `functions.push()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `stableId()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `fnName.startsWith()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `rawParams.map()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `tests.push()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `String()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `content.includes()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `content.match()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `types.push()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `clsMatch.startsWith()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `startsWith()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `lineText.trim()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `varName.startsWith()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `slice()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `assignMatch.trim()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `variables.push()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzePythonFile()` | `diagnostics.push()` | `src/apidacs/analyzer.ts:1554` | `CONFIRMED` |
| `FUNCTION_CALL` | `parseArgs()` | `arg.startsWith()` | `src/apidacs/cli.ts:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `parseArgs()` | `arg.indexOf()` | `src/apidacs/cli.ts:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `parseArgs()` | `arg.slice()` | `src/apidacs/cli.ts:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `parseArgs()` | `next.startsWith()` | `src/apidacs/cli.ts:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `parseArgs()` | `positional.push()` | `src/apidacs/cli.ts:33` | `CONFIRMED` |
| `FUNCTION_CALL` | `printJsonOrText()` | `console.log()` | `src/apidacs/cli.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `printJsonOrText()` | `JSON.stringify()` | `src/apidacs/cli.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `printJsonOrText()` | `formatter()` | `src/apidacs/cli.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `printHelp()` | `console.log()` | `src/apidacs/cli.ts:72` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `parseArgs()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `Boolean()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `path.resolve()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `process.cwd()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `getPlatformContext()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `printJsonOrText()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `printHelp()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `runSelfTestSuite()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `res.results.map()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `lines.join()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `installGitHooks()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `res.installed.join()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `Number()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `startStandaloneServe()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `registry.ensureProject()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.runFullScanAndLifecycle()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `generateAllMarkdownDocs()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.evaluateCompliance()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `join()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `comp.blockingReasons.map()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `comp.reviewRequiredReasons.map()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `registry.validateConsistency()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `val.issues.join()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `registry.backup()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.getFindingSummaries()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `map()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `Object.entries()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `list.map()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `f.lifecycleState.padEnd()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `f.severity.padEnd()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `list.find()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `console.error()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `all()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `registry.db.prepare()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `hist.map()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.setDisposition()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `console.log()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.analyzeChangeImpact()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `JSON.stringify()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.closeFinding()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.reopenFinding()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.investigateFinding()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `list.filter()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `filtered.map()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.createRemediationPlan()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.approveRemediationPlan()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `get()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `engine.verifyFinding()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `rows.filter()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `safeJsonParse()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `rows.map()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `edges.filter()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `includes()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `String()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `getGitStatus()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `git.changedFiles.map()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `Object.values()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `registry.setEnforcementMode()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `validateDocumentationConsistency()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `val.driftedFiles.join()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `val.missingFiles.join()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `Object.keys()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `positional.join()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `runCli()` | `registry.close()` | `src/apidacs/cli.ts:123` | `CONFIRMED` |
| `FUNCTION_CALL` | `escapeHtml()` | `replace()` | `src/apidacs/cli.ts:548` | `CONFIRMED` |
| `FUNCTION_CALL` | `escapeHtml()` | `value.replace()` | `src/apidacs/cli.ts:548` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `http.createServer()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `reg.ensureProject()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `split()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `res.writeHead()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `res.end()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `JSON.stringify()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `getPlatformContext()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `engine.evaluateCompliance()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `engine.getFindingSummaries()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `includes()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `join()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `map()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `findings.slice()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `escapeHtml()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `reg.close()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `server.listen()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `console.log()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `resolve()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `process.on()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `startStandaloneServe()` | `server.close()` | `src/apidacs/cli.ts:557` | `CONFIRMED` |
| `FUNCTION_CALL` | `getDocsDir()` | `path.join()` | `src/apidacs/docs.ts:26` | `CONFIRMED` |
| `FUNCTION_CALL` | `getDocsDir()` | `path.resolve()` | `src/apidacs/docs.ts:26` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `registry.ensureProject()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `getDocsDir()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `ensureDir()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `get()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `registry.db.prepare()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `String()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `all()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `findings.filter()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `join()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `edges.map()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `vars.map()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `safeJsonParse()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `types.map()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `Number()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `fns.map()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `calls.join()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `dests.slice()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `features.map()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `findings.map()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `plans.map()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `replace()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `tests.map()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `SELF_TEST_CATALOG.map()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `t.title.replace()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `exceptions.map()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `history.map()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `fs.writeFileSync()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateAllMarkdownDocs()` | `path.join()` | `src/apidacs/docs.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `getDocsDir()` | `src/apidacs/docs.ts:319` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `buildExpectedDocsWithoutWriting()` | `src/apidacs/docs.ts:319` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `path.join()` | `src/apidacs/docs.ts:319` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `fs.existsSync()` | `src/apidacs/docs.ts:319` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `missingFiles.push()` | `src/apidacs/docs.ts:319` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `fs.readFileSync()` | `src/apidacs/docs.ts:319` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `hashNormalizedContent()` | `src/apidacs/docs.ts:319` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateDocumentationConsistency()` | `driftedFiles.push()` | `src/apidacs/docs.ts:319` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `getDocsDir()` | `src/apidacs/docs.ts:347` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `path.join()` | `src/apidacs/docs.ts:347` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `backup.set()` | `src/apidacs/docs.ts:347` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `fs.existsSync()` | `src/apidacs/docs.ts:347` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `fs.readFileSync()` | `src/apidacs/docs.ts:347` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `generateAllMarkdownDocs()` | `src/apidacs/docs.ts:347` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `backup.entries()` | `src/apidacs/docs.ts:347` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `fs.unlinkSync()` | `src/apidacs/docs.ts:347` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildExpectedDocsWithoutWriting()` | `fs.writeFileSync()` | `src/apidacs/docs.ts:347` | `CONFIRMED` |
| `FUNCTION_CALL` | `normalizeProductTier()` | `toUpperCase()` | `src/apidacs/entitlements.ts:95` | `CONFIRMED` |
| `FUNCTION_CALL` | `normalizeProductTier()` | `raw.trim()` | `src/apidacs/entitlements.ts:95` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCurrentTier()` | `normalizeProductTier()` | `src/apidacs/entitlements.ts:121` | `CONFIRMED` |
| `FUNCTION_CALL` | `hasCapability()` | `getCurrentTier()` | `src/apidacs/entitlements.ts:132` | `CONFIRMED` |
| `FUNCTION_CALL` | `hasCapability()` | `TIER_DEFINITIONS.tier.capabilities.includes()` | `src/apidacs/entitlements.ts:132` | `CONFIRMED` |
| `FUNCTION_CALL` | `getStatus()` | `getCurrentTier()` | `src/apidacs/entitlements.ts:141` | `CONFIRMED` |
| `FUNCTION_CALL` | `getStatus()` | `hasCapability()` | `src/apidacs/entitlements.ts:141` | `CONFIRMED` |
| `FUNCTION_CALL` | `normalizeLines()` | `text.replace()` | `src/apidacs/fix-engine/diff.ts:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `normalizeLines()` | `normalized.split()` | `src/apidacs/fix-engine/diff.ts:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `normalizeLines()` | `lines.pop()` | `src/apidacs/fix-engine/diff.ts:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `diffLineArrays()` | `Math.min()` | `src/apidacs/fix-engine/diff.ts:24` | `CONFIRMED` |
| `FUNCTION_CALL` | `diffLineArrays()` | `edits.push()` | `src/apidacs/fix-engine/diff.ts:24` | `CONFIRMED` |
| `FUNCTION_CALL` | `diffLineArrays()` | `oldLines.slice()` | `src/apidacs/fix-engine/diff.ts:24` | `CONFIRMED` |
| `FUNCTION_CALL` | `diffLineArrays()` | `newLines.slice()` | `src/apidacs/fix-engine/diff.ts:24` | `CONFIRMED` |
| `FUNCTION_CALL` | `diffLineArrays()` | `Array.from()` | `src/apidacs/fix-engine/diff.ts:24` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeLineDiff()` | `normalizeLines()` | `src/apidacs/fix-engine/diff.ts:148` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeLineDiff()` | `diffLineArrays()` | `src/apidacs/fix-engine/diff.ts:148` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeLineDiff()` | `edits.forEach()` | `src/apidacs/fix-engine/diff.ts:148` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeLineDiff()` | `changeIndices.push()` | `src/apidacs/fix-engine/diff.ts:148` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeLineDiff()` | `Math.max()` | `src/apidacs/fix-engine/diff.ts:148` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeLineDiff()` | `Math.min()` | `src/apidacs/fix-engine/diff.ts:148` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeLineDiff()` | `ranges.push()` | `src/apidacs/fix-engine/diff.ts:148` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeLineDiff()` | `ranges.map()` | `src/apidacs/fix-engine/diff.ts:148` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeLineDiff()` | `edits.slice()` | `src/apidacs/fix-engine/diff.ts:148` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeLineDiff()` | `slice.find()` | `src/apidacs/fix-engine/diff.ts:148` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeLineDiff()` | `slice.filter()` | `src/apidacs/fix-engine/diff.ts:148` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeLineDiff()` | `unifiedLines.push()` | `src/apidacs/fix-engine/diff.ts:148` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeLineDiff()` | `unifiedLines.join()` | `src/apidacs/fix-engine/diff.ts:148` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `createDefaultFixProviders()` | `src/apidacs/fix-engine/engine.ts:68` | `CONFIRMED` |
| `FUNCTION_CALL` | `getBundleForFinding()` | `registry.listFixProposalsForFinding()` | `src/apidacs/fix-engine/engine.ts:78` | `CONFIRMED` |
| `FUNCTION_CALL` | `getBundleForFinding()` | `registry.listFixExecutionsForFinding()` | `src/apidacs/fix-engine/engine.ts:78` | `CONFIRMED` |
| `FUNCTION_CALL` | `getBundleForFinding()` | `registry.listFixHistoryForFinding()` | `src/apidacs/fix-engine/engine.ts:78` | `CONFIRMED` |
| `FUNCTION_CALL` | `getDependentComponents()` | `all()` | `src/apidacs/fix-engine/engine.ts:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `getDependentComponents()` | `registry.db.prepare()` | `src/apidacs/fix-engine/engine.ts:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `getDependentComponents()` | `edge.target_label.includes()` | `src/apidacs/fix-engine/engine.ts:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `getDependentComponents()` | `edge.source_label.includes()` | `src/apidacs/fix-engine/engine.ts:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `getDependentComponents()` | `deps.add()` | `src/apidacs/fix-engine/engine.ts:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `getDependentComponents()` | `slice()` | `src/apidacs/fix-engine/engine.ts:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `getDependentComponents()` | `Array.from()` | `src/apidacs/fix-engine/engine.ts:86` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateProposalsForFinding()` | `registry.ensureProject()` | `src/apidacs/fix-engine/engine.ts:109` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateProposalsForFinding()` | `find()` | `src/apidacs/fix-engine/engine.ts:109` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateProposalsForFinding()` | `lifecycle.getFindingSummaries()` | `src/apidacs/fix-engine/engine.ts:109` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateProposalsForFinding()` | `getDependentComponents()` | `src/apidacs/fix-engine/engine.ts:109` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateProposalsForFinding()` | `providers.filter()` | `src/apidacs/fix-engine/engine.ts:109` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateProposalsForFinding()` | `p.supports()` | `src/apidacs/fix-engine/engine.ts:109` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateProposalsForFinding()` | `provider.generate()` | `src/apidacs/fix-engine/engine.ts:109` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateProposalsForFinding()` | `generated.push()` | `src/apidacs/fix-engine/engine.ts:109` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateProposalsForFinding()` | `toISOString()` | `src/apidacs/fix-engine/engine.ts:109` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateProposalsForFinding()` | `finding.id.slice()` | `src/apidacs/fix-engine/engine.ts:109` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateProposalsForFinding()` | `registry.getFixProposal()` | `src/apidacs/fix-engine/engine.ts:109` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateProposalsForFinding()` | `validator.validateProposal()` | `src/apidacs/fix-engine/engine.ts:109` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateProposalsForFinding()` | `registry.upsertFixProposal()` | `src/apidacs/fix-engine/engine.ts:109` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateProposalsForFinding()` | `registry.appendFixHistory()` | `src/apidacs/fix-engine/engine.ts:109` | `CONFIRMED` |
| `FUNCTION_CALL` | `generateProposalsForFinding()` | `getBundleForFinding()` | `src/apidacs/fix-engine/engine.ts:109` | `CONFIRMED` |
| `FUNCTION_CALL` | `rejectProposal()` | `registry.getFixProposal()` | `src/apidacs/fix-engine/engine.ts:204` | `CONFIRMED` |
| `FUNCTION_CALL` | `rejectProposal()` | `toISOString()` | `src/apidacs/fix-engine/engine.ts:204` | `CONFIRMED` |
| `FUNCTION_CALL` | `rejectProposal()` | `registry.updateFixProposalState()` | `src/apidacs/fix-engine/engine.ts:204` | `CONFIRMED` |
| `FUNCTION_CALL` | `rejectProposal()` | `registry.appendFixHistory()` | `src/apidacs/fix-engine/engine.ts:204` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveProposal()` | `registry.getFixProposal()` | `src/apidacs/fix-engine/engine.ts:228` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveProposal()` | `validator.validateProposal()` | `src/apidacs/fix-engine/engine.ts:228` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveProposal()` | `registry.updateFixProposalState()` | `src/apidacs/fix-engine/engine.ts:228` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveProposal()` | `validation.blockingErrors.join()` | `src/apidacs/fix-engine/engine.ts:228` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveProposal()` | `toISOString()` | `src/apidacs/fix-engine/engine.ts:228` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveProposal()` | `registry.appendFixHistory()` | `src/apidacs/fix-engine/engine.ts:228` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `executor.applyProposal()` | `src/apidacs/fix-engine/engine.ts:267` | `CONFIRMED` |
| `FUNCTION_CALL` | `rollbackExecution()` | `executor.rollbackExecution()` | `src/apidacs/fix-engine/engine.ts:276` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyExecution()` | `registry.getFixExecution()` | `src/apidacs/fix-engine/engine.ts:290` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyExecution()` | `registry.ensureProject()` | `src/apidacs/fix-engine/engine.ts:290` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyExecution()` | `map()` | `src/apidacs/fix-engine/engine.ts:290` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyExecution()` | `filter()` | `src/apidacs/fix-engine/engine.ts:290` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyExecution()` | `lifecycle.getFindingSummaries()` | `src/apidacs/fix-engine/engine.ts:290` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyExecution()` | `lifecycle.runFullScanAndLifecycle()` | `src/apidacs/fix-engine/engine.ts:290` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyExecution()` | `afterFindings.find()` | `src/apidacs/fix-engine/engine.ts:290` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyExecution()` | `Boolean()` | `src/apidacs/fix-engine/engine.ts:290` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyExecution()` | `afterFindings.filter()` | `src/apidacs/fix-engine/engine.ts:290` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyExecution()` | `openAfter.filter()` | `src/apidacs/fix-engine/engine.ts:290` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyExecution()` | `beforeOpenIds.has()` | `src/apidacs/fix-engine/engine.ts:290` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyExecution()` | `lifecycle.verifyFinding()` | `src/apidacs/fix-engine/engine.ts:290` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyExecution()` | `toISOString()` | `src/apidacs/fix-engine/engine.ts:290` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyExecution()` | `registry.updateFixExecution()` | `src/apidacs/fix-engine/engine.ts:290` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyExecution()` | `registry.appendFixHistory()` | `src/apidacs/fix-engine/engine.ts:290` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFindingOrThrow()` | `registry.ensureProject()` | `src/apidacs/fix-engine/engine.ts:397` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFindingOrThrow()` | `find()` | `src/apidacs/fix-engine/engine.ts:397` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFindingOrThrow()` | `lifecycle.getFindingSummaries()` | `src/apidacs/fix-engine/engine.ts:397` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureReadyForRemediationOrClose()` | `get()` | `src/apidacs/fix-engine/engine.ts:406` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureReadyForRemediationOrClose()` | `registry.db.prepare()` | `src/apidacs/fix-engine/engine.ts:406` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureReadyForRemediationOrClose()` | `readyStates.has()` | `src/apidacs/fix-engine/engine.ts:406` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureReadyForRemediationOrClose()` | `lifecycle.investigateFinding()` | `src/apidacs/fix-engine/engine.ts:406` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureReadyForRemediationOrClose()` | `steps.push()` | `src/apidacs/fix-engine/engine.ts:406` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionBackToReviewIfStuck()` | `get()` | `src/apidacs/fix-engine/engine.ts:471` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionBackToReviewIfStuck()` | `registry.db.prepare()` | `src/apidacs/fix-engine/engine.ts:471` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionBackToReviewIfStuck()` | `registry.transitionFindingState()` | `src/apidacs/fix-engine/engine.ts:471` | `CONFIRMED` |
| `FUNCTION_CALL` | `syncDocsQuietly()` | `generateAllMarkdownDocs()` | `src/apidacs/fix-engine/engine.ts:492` | `CONFIRMED` |
| `FUNCTION_CALL` | `syncDocsQuietly()` | `steps.push()` | `src/apidacs/fix-engine/engine.ts:492` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `getFindingOrThrow()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `ensureReadyForRemediationOrClose()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `FixEngine.NO_CHANGE_DISPOSITIONS.has()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `join()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `Array.from()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `defaultClassificationForDisposition()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `lifecycle.setDisposition()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `steps.push()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `lifecycle.closeFinding()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `registry.appendFixHistory()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `syncDocsQuietly()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `get()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `registry.db.prepare()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `lifecycle.createRemediationPlan()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `lifecycle.approveRemediationPlan()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `lifecycle.verifyFinding()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `transitionBackToReviewIfStuck()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `toISOString()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `run()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `Date.now()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `findingId.slice()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoCloseFinding()` | `JSON.stringify()` | `src/apidacs/fix-engine/engine.ts:514` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `getFindingOrThrow()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `autoCloseFinding()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `find()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `registry.listFixExecutionsForFinding()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `ensureReadyForRemediationOrClose()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `verifyExecution()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `steps.push()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `generateProposalsForFinding()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `bundle.proposals.filter()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `candidates.find()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `sort()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `FixEngine.NO_CHANGE_DISPOSITIONS.has()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `Math.round()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `get()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `registry.db.prepare()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `lifecycle.setDisposition()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `lifecycle.createRemediationPlan()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `lifecycle.approveRemediationPlan()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `approveProposal()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `applyProposal()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `execution.affectedFiles.join()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `rollbackExecution()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `transitionBackToReviewIfStuck()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `lifecycle.verifyFinding()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `lifecycle.closeFinding()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `registry.appendFixHistory()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateAndClose()` | `syncDocsQuietly()` | `src/apidacs/fix-engine/engine.ts:760` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateBatch()` | `registry.ensureProject()` | `src/apidacs/fix-engine/engine.ts:1081` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateBatch()` | `Math.max()` | `src/apidacs/fix-engine/engine.ts:1081` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateBatch()` | `Math.min()` | `src/apidacs/fix-engine/engine.ts:1081` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateBatch()` | `filter()` | `src/apidacs/fix-engine/engine.ts:1081` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateBatch()` | `lifecycle.getFindingSummaries()` | `src/apidacs/fix-engine/engine.ts:1081` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateBatch()` | `targets.filter()` | `src/apidacs/fix-engine/engine.ts:1081` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateBatch()` | `allowed.has()` | `src/apidacs/fix-engine/engine.ts:1081` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateBatch()` | `slice()` | `src/apidacs/fix-engine/engine.ts:1081` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateBatch()` | `targets.sort()` | `src/apidacs/fix-engine/engine.ts:1081` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateBatch()` | `autoRemediateAndClose()` | `src/apidacs/fix-engine/engine.ts:1081` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateBatch()` | `autoCloseFinding()` | `src/apidacs/fix-engine/engine.ts:1081` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateBatch()` | `results.push()` | `src/apidacs/fix-engine/engine.ts:1081` | `CONFIRMED` |
| `FUNCTION_CALL` | `autoRemediateBatch()` | `generateAllMarkdownDocs()` | `src/apidacs/fix-engine/engine.ts:1081` | `CONFIRMED` |
| `FUNCTION_CALL` | `atomicWriteFile()` | `path.dirname()` | `src/apidacs/fix-engine/executor.ts:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `atomicWriteFile()` | `toString()` | `src/apidacs/fix-engine/executor.ts:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `atomicWriteFile()` | `crypto.randomBytes()` | `src/apidacs/fix-engine/executor.ts:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `atomicWriteFile()` | `path.join()` | `src/apidacs/fix-engine/executor.ts:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `atomicWriteFile()` | `fs.writeFileSync()` | `src/apidacs/fix-engine/executor.ts:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `atomicWriteFile()` | `fs.renameSync()` | `src/apidacs/fix-engine/executor.ts:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `registry.getFixProposal()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `authorizationRef.trim()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `validator.validateProposal()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `registry.updateFixProposalState()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `registry.appendFixHistory()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `validation.blockingErrors.join()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `resolveContainedPath()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `fs.readFileSync()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `hashNormalizedContent()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `backups.push()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `atomicWriteFile()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `writtenPaths.push()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `writtenPaths.reverse()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `toISOString()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `stableId()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `toString()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `Math.random()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `registry.transaction()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `registry.insertFixExecution()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `proposal.affectedFiles.join()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `backups.map()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyProposal()` | `registry.recordAuditEvent()` | `src/apidacs/fix-engine/executor.ts:27` | `CONFIRMED` |
| `FUNCTION_CALL` | `rollbackExecution()` | `registry.getFixExecution()` | `src/apidacs/fix-engine/executor.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `rollbackExecution()` | `resolveContainedPath()` | `src/apidacs/fix-engine/executor.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `rollbackExecution()` | `fs.existsSync()` | `src/apidacs/fix-engine/executor.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `rollbackExecution()` | `hashNormalizedContent()` | `src/apidacs/fix-engine/executor.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `rollbackExecution()` | `fs.readFileSync()` | `src/apidacs/fix-engine/executor.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `rollbackExecution()` | `atomicWriteFile()` | `src/apidacs/fix-engine/executor.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `rollbackExecution()` | `toISOString()` | `src/apidacs/fix-engine/executor.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `rollbackExecution()` | `registry.transaction()` | `src/apidacs/fix-engine/executor.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `rollbackExecution()` | `registry.updateFixExecution()` | `src/apidacs/fix-engine/executor.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `rollbackExecution()` | `registry.updateFixProposalState()` | `src/apidacs/fix-engine/executor.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `rollbackExecution()` | `registry.appendFixHistory()` | `src/apidacs/fix-engine/executor.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `rollbackExecution()` | `exec.affectedFiles.join()` | `src/apidacs/fix-engine/executor.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `rollbackExecution()` | `registry.recordAuditEvent()` | `src/apidacs/fix-engine/executor.ts:167` | `CONFIRMED` |
| `FUNCTION_CALL` | `readContainedFile()` | `resolveContainedPath()` | `src/apidacs/fix-engine/providers.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `readContainedFile()` | `fs.existsSync()` | `src/apidacs/fix-engine/providers.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `readContainedFile()` | `isFile()` | `src/apidacs/fix-engine/providers.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `readContainedFile()` | `fs.statSync()` | `src/apidacs/fix-engine/providers.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `readContainedFile()` | `fs.readFileSync()` | `src/apidacs/fix-engine/providers.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `readContainedFile()` | `hashNormalizedContent()` | `src/apidacs/fix-engine/providers.ts:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `makeFileChange()` | `computeLineDiff()` | `src/apidacs/fix-engine/providers.ts:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `makeFileChange()` | `split()` | `src/apidacs/fix-engine/providers.ts:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `makeFileChange()` | `originalContent.replace()` | `src/apidacs/fix-engine/providers.ts:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `makeFileChange()` | `Math.max()` | `src/apidacs/fix-engine/providers.ts:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `makeFileChange()` | `Math.min()` | `src/apidacs/fix-engine/providers.ts:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `makeFileChange()` | `join()` | `src/apidacs/fix-engine/providers.ts:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `makeFileChange()` | `origLines.slice()` | `src/apidacs/fix-engine/providers.ts:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `makeFileChange()` | `hashNormalizedContent()` | `src/apidacs/fix-engine/providers.ts:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildProposal()` | `toISOString()` | `src/apidacs/fix-engine/providers.ts:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildProposal()` | `stableId()` | `src/apidacs/fix-engine/providers.ts:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildProposal()` | `Array.from()` | `src/apidacs/fix-engine/providers.ts:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildProposal()` | `params.changes.map()` | `src/apidacs/fix-engine/providers.ts:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildProposal()` | `join()` | `src/apidacs/fix-engine/providers.ts:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildProposal()` | `filter()` | `src/apidacs/fix-engine/providers.ts:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `getLineSnippet()` | `split()` | `src/apidacs/fix-engine/providers.ts:125` | `CONFIRMED` |
| `FUNCTION_CALL` | `getLineSnippet()` | `content.replace()` | `src/apidacs/fix-engine/providers.ts:125` | `CONFIRMED` |
| `FUNCTION_CALL` | `getLineSnippet()` | `Math.max()` | `src/apidacs/fix-engine/providers.ts:125` | `CONFIRMED` |
| `FUNCTION_CALL` | `getLineSnippet()` | `Math.min()` | `src/apidacs/fix-engine/providers.ts:125` | `CONFIRMED` |
| `FUNCTION_CALL` | `getLineSnippet()` | `join()` | `src/apidacs/fix-engine/providers.ts:125` | `CONFIRMED` |
| `FUNCTION_CALL` | `getLineSnippet()` | `lines.slice()` | `src/apidacs/fix-engine/providers.ts:125` | `CONFIRMED` |
| `FUNCTION_CALL` | `preserveLineEnding()` | `original.includes()` | `src/apidacs/fix-engine/providers.ts:132` | `CONFIRMED` |
| `FUNCTION_CALL` | `preserveLineEnding()` | `updatedNormalized.replace()` | `src/apidacs/fix-engine/providers.ts:132` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `readContainedFile()` | `src/apidacs/fix-engine/providers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `buildProposal()` | `src/apidacs/fix-engine/providers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `split()` | `src/apidacs/fix-engine/providers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `file.content.replace()` | `src/apidacs/fix-engine/providers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `Math.max()` | `src/apidacs/fix-engine/providers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `Math.min()` | `src/apidacs/fix-engine/providers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `targetLine.includes()` | `src/apidacs/fix-engine/providers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `targetLine.replace()` | `src/apidacs/fix-engine/providers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `preserveLineEnding()` | `src/apidacs/fix-engine/providers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `nextLines.join()` | `src/apidacs/fix-engine/providers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `makeFileChange()` | `src/apidacs/fix-engine/providers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `getLineSnippet()` | `src/apidacs/fix-engine/providers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `targetLine.trim()` | `src/apidacs/fix-engine/providers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `readContainedFile()` | `src/apidacs/fix-engine/providers.ts:244` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `split()` | `src/apidacs/fix-engine/providers.ts:244` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `file.content.replace()` | `src/apidacs/fix-engine/providers.ts:244` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `Math.max()` | `src/apidacs/fix-engine/providers.ts:244` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `Math.min()` | `src/apidacs/fix-engine/providers.ts:244` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `test()` | `src/apidacs/fix-engine/providers.ts:244` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `line.replace()` | `src/apidacs/fix-engine/providers.ts:244` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `preserveLineEnding()` | `src/apidacs/fix-engine/providers.ts:244` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `nextLines.join()` | `src/apidacs/fix-engine/providers.ts:244` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `makeFileChange()` | `src/apidacs/fix-engine/providers.ts:244` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `buildProposal()` | `src/apidacs/fix-engine/providers.ts:244` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `getLineSnippet()` | `src/apidacs/fix-engine/providers.ts:244` | `CONFIRMED` |
| `FUNCTION_CALL` | `supports()` | `finding.message.includes()` | `src/apidacs/fix-engine/providers.ts:312` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `readContainedFile()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `ctx.finding.message.includes()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `split()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `file.content.replace()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `Math.max()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `Math.min()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `line.match()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `test()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `path.dirname()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `path.resolve()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `fs.existsSync()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `line.replace()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `preserveLineEnding()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `nextLines.join()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `makeFileChange()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `buildProposal()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `getLineSnippet()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `join()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `ctx.dependentComponents.slice()` | `src/apidacs/fix-engine/providers.ts:322` | `CONFIRMED` |
| `FUNCTION_CALL` | `supports()` | `finding.filePath.toLowerCase()` | `src/apidacs/fix-engine/providers.ts:412` | `CONFIRMED` |
| `FUNCTION_CALL` | `supports()` | `lower.endsWith()` | `src/apidacs/fix-engine/providers.ts:412` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `readContainedFile()` | `src/apidacs/fix-engine/providers.ts:422` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `getLineSnippet()` | `src/apidacs/fix-engine/providers.ts:422` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `JSON.parse()` | `src/apidacs/fix-engine/providers.ts:422` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `buildProposal()` | `src/apidacs/fix-engine/providers.ts:422` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `ctx.finding.filePath.endsWith()` | `src/apidacs/fix-engine/providers.ts:422` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `readContainedFile()` | `src/apidacs/fix-engine/providers.ts:478` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `split()` | `src/apidacs/fix-engine/providers.ts:478` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `file.content.replace()` | `src/apidacs/fix-engine/providers.ts:478` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `Math.max()` | `src/apidacs/fix-engine/providers.ts:478` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `Math.min()` | `src/apidacs/fix-engine/providers.ts:478` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `sym.startsWith()` | `src/apidacs/fix-engine/providers.ts:478` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `test()` | `src/apidacs/fix-engine/providers.ts:478` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `declRegex.test()` | `src/apidacs/fix-engine/providers.ts:478` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `line.replace()` | `src/apidacs/fix-engine/providers.ts:478` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `preserveLineEnding()` | `src/apidacs/fix-engine/providers.ts:478` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `nextLines.join()` | `src/apidacs/fix-engine/providers.ts:478` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `makeFileChange()` | `src/apidacs/fix-engine/providers.ts:478` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `proposals.push()` | `src/apidacs/fix-engine/providers.ts:478` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `buildProposal()` | `src/apidacs/fix-engine/providers.ts:478` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `getLineSnippet()` | `src/apidacs/fix-engine/providers.ts:478` | `CONFIRMED` |
| `FUNCTION_CALL` | `supports()` | `test()` | `src/apidacs/fix-engine/providers.ts:567` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `readContainedFile()` | `src/apidacs/fix-engine/providers.ts:575` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `test()` | `src/apidacs/fix-engine/providers.ts:575` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `buildProposal()` | `src/apidacs/fix-engine/providers.ts:575` | `CONFIRMED` |
| `FUNCTION_CALL` | `generate()` | `getLineSnippet()` | `src/apidacs/fix-engine/providers.ts:575` | `CONFIRMED` |
| `FUNCTION_CALL` | `isInsideRealDir()` | `fs.realpathSync()` | `src/apidacs/fix-engine/validator.ts:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `isInsideRealDir()` | `fs.existsSync()` | `src/apidacs/fix-engine/validator.ts:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `isInsideRealDir()` | `realTarget.startsWith()` | `src/apidacs/fix-engine/validator.ts:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `isInsideRealDir()` | `path.dirname()` | `src/apidacs/fix-engine/validator.ts:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `isInsideRealDir()` | `realParent.startsWith()` | `src/apidacs/fix-engine/validator.ts:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateSyntax()` | `toLowerCase()` | `src/apidacs/fix-engine/validator.ts:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateSyntax()` | `path.extname()` | `src/apidacs/fix-engine/validator.ts:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateSyntax()` | `JSON.parse()` | `src/apidacs/fix-engine/validator.ts:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateSyntax()` | `includes()` | `src/apidacs/fix-engine/validator.ts:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateSyntax()` | `plugins.push()` | `src/apidacs/fix-engine/validator.ts:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateSyntax()` | `parse()` | `src/apidacs/fix-engine/validator.ts:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `toISOString()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `checks.push()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `path.isAbsolute()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `change.filePath.includes()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `blockingErrors.push()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `split()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `change.filePath.replace()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `normalizedParts.some()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `FORBIDDEN_SEGMENTS.has()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `resolveContainedPath()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `isInsideRealDir()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `fs.existsSync()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `isFile()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `fs.statSync()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `fs.readFileSync()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `hashNormalizedContent()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `diskHash.slice()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `diskContent.trim()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `change.proposedContent.trim()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `validateSyntax()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateProposal()` | `warnings.push()` | `src/apidacs/fix-engine/validator.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `isRestrictedPath()` | `path.resolve()` | `src/apidacs/fs-explorer.ts:56` | `CONFIRMED` |
| `FUNCTION_CALL` | `isRestrictedPath()` | `normalized.startsWith()` | `src/apidacs/fs-explorer.ts:56` | `CONFIRMED` |
| `FUNCTION_CALL` | `isRestrictedPath()` | `path.basename()` | `src/apidacs/fs-explorer.ts:56` | `CONFIRMED` |
| `FUNCTION_CALL` | `getStatFsCapacity()` | `fs.statfsSync()` | `src/apidacs/fs-explorer.ts:70` | `CONFIRMED` |
| `FUNCTION_CALL` | `getStatFsCapacity()` | `Number()` | `src/apidacs/fs-explorer.ts:70` | `CONFIRMED` |
| `FUNCTION_CALL` | `getStatFsCapacity()` | `Number.isFinite()` | `src/apidacs/fs-explorer.ts:70` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `path.resolve()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `seenPaths.has()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `fs.existsSync()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `seenPaths.add()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `getStatFsCapacity()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `drives.push()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `pushDrive()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `os.homedir()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `String.fromCharCode()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `safeSpawn()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `slice()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `dfRes.stdout.split()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `split()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `line.trim()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `Number()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `join()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `parts.slice()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `isRestrictedPath()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `mountPoint.startsWith()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `path.basename()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `Number.isFinite()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `listDrivesAndMounts()` | `os.tmpdir()` | `src/apidacs/fs-explorer.ts:84` | `CONFIRMED` |
| `FUNCTION_CALL` | `detectProjectMarkers()` | `fs.existsSync()` | `src/apidacs/fs-explorer.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `detectProjectMarkers()` | `path.join()` | `src/apidacs/fs-explorer.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `detectProjectMarkers()` | `found.push()` | `src/apidacs/fs-explorer.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `path.resolve()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `isRestrictedPath()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `fs.existsSync()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `fs.statSync()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `stat.isDirectory()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `path.dirname()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `fs.readdirSync()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `path.join()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `fs.lstatSync()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `entry.isDirectory()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `entry.name.startsWith()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `detectProjectMarkers()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `entries.push()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `st.mtime.toISOString()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `toLowerCase()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `path.extname()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `entries.sort()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `a.name.localeCompare()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `browseDirectory()` | `entries.slice()` | `src/apidacs/fs-explorer.ts:197` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildWorkspaceTree()` | `path.resolve()` | `src/apidacs/fs-explorer.ts:252` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildWorkspaceTree()` | `fs.readdirSync()` | `src/apidacs/fs-explorer.ts:252` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildWorkspaceTree()` | `entries.sort()` | `src/apidacs/fs-explorer.ts:252` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildWorkspaceTree()` | `a.isDirectory()` | `src/apidacs/fs-explorer.ts:252` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildWorkspaceTree()` | `b.isDirectory()` | `src/apidacs/fs-explorer.ts:252` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildWorkspaceTree()` | `a.name.localeCompare()` | `src/apidacs/fs-explorer.ts:252` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildWorkspaceTree()` | `entry.isDirectory()` | `src/apidacs/fs-explorer.ts:252` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildWorkspaceTree()` | `TREE_SKIP_DIRS.has()` | `src/apidacs/fs-explorer.ts:252` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildWorkspaceTree()` | `path.join()` | `src/apidacs/fs-explorer.ts:252` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildWorkspaceTree()` | `toCanonicalRelativePath()` | `src/apidacs/fs-explorer.ts:252` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildWorkspaceTree()` | `nodes.push()` | `src/apidacs/fs-explorer.ts:252` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildWorkspaceTree()` | `walk()` | `src/apidacs/fs-explorer.ts:252` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildWorkspaceTree()` | `entry.isFile()` | `src/apidacs/fs-explorer.ts:252` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildWorkspaceTree()` | `fs.statSync()` | `src/apidacs/fs-explorer.ts:252` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildWorkspaceTree()` | `toLowerCase()` | `src/apidacs/fs-explorer.ts:252` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildWorkspaceTree()` | `path.extname()` | `src/apidacs/fs-explorer.ts:252` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `fs.readdirSync()` | `src/apidacs/fs-explorer.ts:260` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `entries.sort()` | `src/apidacs/fs-explorer.ts:260` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `a.isDirectory()` | `src/apidacs/fs-explorer.ts:260` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `b.isDirectory()` | `src/apidacs/fs-explorer.ts:260` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `a.name.localeCompare()` | `src/apidacs/fs-explorer.ts:260` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `entry.isDirectory()` | `src/apidacs/fs-explorer.ts:260` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `TREE_SKIP_DIRS.has()` | `src/apidacs/fs-explorer.ts:260` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `path.join()` | `src/apidacs/fs-explorer.ts:260` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `toCanonicalRelativePath()` | `src/apidacs/fs-explorer.ts:260` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `nodes.push()` | `src/apidacs/fs-explorer.ts:260` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `walk()` | `src/apidacs/fs-explorer.ts:260` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `entry.isFile()` | `src/apidacs/fs-explorer.ts:260` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `fs.statSync()` | `src/apidacs/fs-explorer.ts:260` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `toLowerCase()` | `src/apidacs/fs-explorer.ts:260` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `path.extname()` | `src/apidacs/fs-explorer.ts:260` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveChatModel()` | `ALLOWED_MODELS.has()` | `src/apidacs/gemini-chat.ts:117` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveSystemInstruction()` | `ROLE_MAP.get()` | `src/apidacs/gemini-chat.ts:124` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveSystemInstruction()` | `workspaceContext.trim()` | `src/apidacs/gemini-chat.ts:124` | `CONFIRMED` |
| `FUNCTION_CALL` | `formatGeminiError()` | `String()` | `src/apidacs/gemini-chat.ts:133` | `CONFIRMED` |
| `FUNCTION_CALL` | `formatGeminiError()` | `raw.includes()` | `src/apidacs/gemini-chat.ts:133` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `createServerGeminiClient()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `resolveSystemInstruction()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `map()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `slice()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `params.history.filter()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `turn.text.trim()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `turn.text.slice()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `ai.chats.create()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `chat.sendMessageStream()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `streamGeminiChat()` | `params.message.slice()` | `src/apidacs/gemini-chat.ts:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `path.resolve()` | `src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `safeSpawn()` | `src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `map()` | `src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `filter()` | `src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `statusRes.stdout.split()` | `src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `trim()` | `src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `line.slice()` | `src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `getGitStatus()` | `p.replace()` | `src/apidacs/git.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `installGitHooks()` | `path.resolve()` | `src/apidacs/git.ts:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `installGitHooks()` | `path.join()` | `src/apidacs/git.ts:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `installGitHooks()` | `fs.existsSync()` | `src/apidacs/git.ts:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `installGitHooks()` | `ensureDir()` | `src/apidacs/git.ts:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `installGitHooks()` | `fs.writeFileSync()` | `src/apidacs/git.ts:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `assertRealPathContained()` | `fs.realpathSync()` | `src/apidacs/investigation-details.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `assertRealPathContained()` | `fs.existsSync()` | `src/apidacs/investigation-details.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `assertRealPathContained()` | `realTarget.startsWith()` | `src/apidacs/investigation-details.ts:13` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSourceContext()` | `resolveContainedPath()` | `src/apidacs/investigation-details.ts:20` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSourceContext()` | `fs.existsSync()` | `src/apidacs/investigation-details.ts:20` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSourceContext()` | `isFile()` | `src/apidacs/investigation-details.ts:20` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSourceContext()` | `fs.statSync()` | `src/apidacs/investigation-details.ts:20` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSourceContext()` | `assertRealPathContained()` | `src/apidacs/investigation-details.ts:20` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSourceContext()` | `fs.readFileSync()` | `src/apidacs/investigation-details.ts:20` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSourceContext()` | `hashNormalizedContent()` | `src/apidacs/investigation-details.ts:20` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSourceContext()` | `split()` | `src/apidacs/investigation-details.ts:20` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSourceContext()` | `raw.replace()` | `src/apidacs/investigation-details.ts:20` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSourceContext()` | `Math.max()` | `src/apidacs/investigation-details.ts:20` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSourceContext()` | `Math.min()` | `src/apidacs/investigation-details.ts:20` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSourceContext()` | `lines.push()` | `src/apidacs/investigation-details.ts:20` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `all()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `registry.db.prepare()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `String()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `seenEdge.has()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `tgt.endsWith()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `tgt.includes()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `src.includes()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `src.endsWith()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `seenEdge.add()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `upstreamDependencies.push()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `Number()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `downstreamDependencies.push()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `upstreamDependencies.map()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `downstreamDependencies.map()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `upstreamFiles.has()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `downstreamFiles.has()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `relatedFindings.push()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `readSourceContext()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `buildRuleGuidance()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `latestInv.summary.trim()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `relatedFindings.filter()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `possibleCommonCauses.push()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `get()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `toISOString()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildDetailedInvestigation()` | `evidenceRows.map()` | `src/apidacs/investigation-details.ts:225` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `Date.now()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.ensureProject()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `getGitStatus()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `toISOString()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `stableId()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `toString()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `Math.random()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `logBuffer.push()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `emitLog()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `analyzeProject()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.replaceProjectElements()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `get()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.transaction()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `run()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `reconcileDiagnostic()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `insertObservation()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.transitionFindingState()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `observedFindingIds.add()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `queuedForInvestigation.push()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `all()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `observedFindingIds.has()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `evaluateEvidenceFreshness()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.recordAuditEvent()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `investigateFinding()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runFullScanAndLifecycle()` | `registry.insertScanLogs()` | `src/apidacs/lifecycle.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `reconcileDiagnostic()` | `get()` | `src/apidacs/lifecycle.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `reconcileDiagnostic()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:366` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertObservation()` | `stableId()` | `src/apidacs/lifecycle.ts:381` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertObservation()` | `run()` | `src/apidacs/lifecycle.ts:381` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertObservation()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:381` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertObservation()` | `JSON.stringify()` | `src/apidacs/lifecycle.ts:381` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `analysis.files.map()` | `src/apidacs/lifecycle.ts:406` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `all()` | `src/apidacs/lifecycle.ts:406` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:406` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `fileHashByPath.get()` | `src/apidacs/lifecycle.ts:406` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `staleSet.add()` | `src/apidacs/lifecycle.ts:406` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `run()` | `src/apidacs/lifecycle.ts:406` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `get()` | `src/apidacs/lifecycle.ts:406` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateEvidenceFreshness()` | `registry.transitionFindingState()` | `src/apidacs/lifecycle.ts:406` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `get()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `registry.transitionFindingState()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `String()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `toISOString()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `stableId()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `all()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `safeJsonParse()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `directRefs.push()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `reads.map()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `assigns.map()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `indirectRefs.push()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `logs.map()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `calls.map()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `callers.map()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `callees.map()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `Number()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `registry.transaction()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `run()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `JSON.stringify()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `slice()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `investigateFinding()` | `relatedEdges.map()` | `src/apidacs/lifecycle.ts:459` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `get()` | `src/apidacs/lifecycle.ts:736` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:736` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `toISOString()` | `src/apidacs/lifecycle.ts:736` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `registry.transaction()` | `src/apidacs/lifecycle.ts:736` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `run()` | `src/apidacs/lifecycle.ts:736` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `stableId()` | `src/apidacs/lifecycle.ts:736` | `CONFIRMED` |
| `FUNCTION_CALL` | `setDisposition()` | `registry.transitionFindingState()` | `src/apidacs/lifecycle.ts:736` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `get()` | `src/apidacs/lifecycle.ts:787` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:787` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `toISOString()` | `src/apidacs/lifecycle.ts:787` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `stableId()` | `src/apidacs/lifecycle.ts:787` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `String()` | `src/apidacs/lifecycle.ts:787` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `registry.transaction()` | `src/apidacs/lifecycle.ts:787` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `run()` | `src/apidacs/lifecycle.ts:787` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `JSON.stringify()` | `src/apidacs/lifecycle.ts:787` | `CONFIRMED` |
| `FUNCTION_CALL` | `createRemediationPlan()` | `registry.transitionFindingState()` | `src/apidacs/lifecycle.ts:787` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `get()` | `src/apidacs/lifecycle.ts:891` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:891` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `toISOString()` | `src/apidacs/lifecycle.ts:891` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `stableId()` | `src/apidacs/lifecycle.ts:891` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `registry.transaction()` | `src/apidacs/lifecycle.ts:891` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `run()` | `src/apidacs/lifecycle.ts:891` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `String()` | `src/apidacs/lifecycle.ts:891` | `CONFIRMED` |
| `FUNCTION_CALL` | `approveRemediationPlan()` | `registry.transitionFindingState()` | `src/apidacs/lifecycle.ts:891` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `get()` | `src/apidacs/lifecycle.ts:932` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:932` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `registry.transitionFindingState()` | `src/apidacs/lifecycle.ts:932` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `runFullScanAndLifecycle()` | `src/apidacs/lifecycle.ts:932` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `Number()` | `src/apidacs/lifecycle.ts:932` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `includes()` | `src/apidacs/lifecycle.ts:932` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `toISOString()` | `src/apidacs/lifecycle.ts:932` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `stableId()` | `src/apidacs/lifecycle.ts:932` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `registry.transaction()` | `src/apidacs/lifecycle.ts:932` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyFinding()` | `run()` | `src/apidacs/lifecycle.ts:932` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `get()` | `src/apidacs/lifecycle.ts:1084` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:1084` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `includes()` | `src/apidacs/lifecycle.ts:1084` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `registry.transitionFindingState()` | `src/apidacs/lifecycle.ts:1084` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `toISOString()` | `src/apidacs/lifecycle.ts:1084` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `stableId()` | `src/apidacs/lifecycle.ts:1084` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `hashNormalizedContent()` | `src/apidacs/lifecycle.ts:1084` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `JSON.stringify()` | `src/apidacs/lifecycle.ts:1084` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `registry.transaction()` | `src/apidacs/lifecycle.ts:1084` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `run()` | `src/apidacs/lifecycle.ts:1084` | `CONFIRMED` |
| `FUNCTION_CALL` | `closeFinding()` | `String()` | `src/apidacs/lifecycle.ts:1084` | `CONFIRMED` |
| `FUNCTION_CALL` | `reopenFinding()` | `registry.transaction()` | `src/apidacs/lifecycle.ts:1225` | `CONFIRMED` |
| `FUNCTION_CALL` | `reopenFinding()` | `run()` | `src/apidacs/lifecycle.ts:1225` | `CONFIRMED` |
| `FUNCTION_CALL` | `reopenFinding()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:1225` | `CONFIRMED` |
| `FUNCTION_CALL` | `reopenFinding()` | `registry.transitionFindingState()` | `src/apidacs/lifecycle.ts:1225` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `all()` | `src/apidacs/lifecycle.ts:1235` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:1235` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `some()` | `src/apidacs/lifecycle.ts:1235` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `upstream.map()` | `src/apidacs/lifecycle.ts:1235` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `downstream.map()` | `src/apidacs/lifecycle.ts:1235` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `features.map()` | `src/apidacs/lifecycle.ts:1235` | `CONFIRMED` |
| `FUNCTION_CALL` | `analyzeChangeImpact()` | `tests.map()` | `src/apidacs/lifecycle.ts:1235` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `registry.ensureProject()` | `src/apidacs/lifecycle.ts:1298` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `registry.validateConsistency()` | `src/apidacs/lifecycle.ts:1298` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `toISOString()` | `src/apidacs/lifecycle.ts:1298` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `get()` | `src/apidacs/lifecycle.ts:1298` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:1298` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `countQuery()` | `src/apidacs/lifecycle.ts:1298` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `blockingReasons.push()` | `src/apidacs/lifecycle.ts:1298` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `incompleteReasons.push()` | `src/apidacs/lifecycle.ts:1298` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `reviewRequiredReasons.push()` | `src/apidacs/lifecycle.ts:1298` | `CONFIRMED` |
| `FUNCTION_CALL` | `evaluateCompliance()` | `warnings.push()` | `src/apidacs/lifecycle.ts:1298` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFindingSummaries()` | `all()` | `src/apidacs/lifecycle.ts:1424` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFindingSummaries()` | `registry.db.prepare()` | `src/apidacs/lifecycle.ts:1424` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFindingSummaries()` | `rows.map()` | `src/apidacs/lifecycle.ts:1424` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFindingSummaries()` | `String()` | `src/apidacs/lifecycle.ts:1424` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFindingSummaries()` | `Number()` | `src/apidacs/lifecycle.ts:1424` | `CONFIRMED` |
| `FUNCTION_CALL` | `detectArtifactPlatform()` | `filename.includes()` | `src/apidacs/packager.ts:53` | `CONFIRMED` |
| `FUNCTION_CALL` | `detectArtifactPlatform()` | `filename.endsWith()` | `src/apidacs/packager.ts:53` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSha256Sums()` | `path.join()` | `src/apidacs/packager.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSha256Sums()` | `fs.existsSync()` | `src/apidacs/packager.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSha256Sums()` | `split()` | `src/apidacs/packager.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSha256Sums()` | `fs.readFileSync()` | `src/apidacs/packager.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSha256Sums()` | `exec()` | `src/apidacs/packager.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `readSha256Sums()` | `line.trim()` | `src/apidacs/packager.ts:61` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `path.resolve()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `loadReleaseConfig()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `path.join()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `fs.existsSync()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `fs.statSync()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `reverse()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `sort()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `filter()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `fs.readdirSync()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `f.endsWith()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `readSha256Sums()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `filename.startsWith()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `filename.endsWith()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `stat.isFile()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `digest()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `update()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `crypto.createHash()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `fs.readFileSync()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `releaseArtifacts.push()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `detectArtifactPlatform()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `Boolean()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCrossPlatformArtifactsInfo()` | `getPlatformContext()` | `src/apidacs/packager.ts:75` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildCliBundleSync()` | `path.resolve()` | `src/apidacs/packager.ts:193` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildCliBundleSync()` | `path.join()` | `src/apidacs/packager.ts:193` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildCliBundleSync()` | `ensureDir()` | `src/apidacs/packager.ts:193` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildCliBundleSync()` | `safeSpawn()` | `src/apidacs/packager.ts:193` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildCliBundleSync()` | `fs.existsSync()` | `src/apidacs/packager.ts:193` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildCliBundleSync()` | `fs.statSync()` | `src/apidacs/packager.ts:193` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildInstallersSync()` | `path.resolve()` | `src/apidacs/packager.ts:213` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildInstallersSync()` | `path.join()` | `src/apidacs/packager.ts:213` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildInstallersSync()` | `safeSpawn()` | `src/apidacs/packager.ts:213` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildReleasePackagesSync()` | `path.resolve()` | `src/apidacs/packager.ts:223` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildReleasePackagesSync()` | `path.join()` | `src/apidacs/packager.ts:223` | `CONFIRMED` |
| `FUNCTION_CALL` | `buildReleasePackagesSync()` | `safeSpawn()` | `src/apidacs/packager.ts:223` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `path.resolve()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `path.join()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `fs.existsSync()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `buildCliBundleSync()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `zip.file()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `fs.readFileSync()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `rel.endsWith()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `rel.startsWith()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `JSON.stringify()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `generateCiWorkflowYaml()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `createDistributionZipBuffer()` | `zip.generateAsync()` | `src/apidacs/packager.ts:233` | `CONFIRMED` |
| `FUNCTION_CALL` | `getPlatformContext()` | `os.hostname()` | `src/apidacs/platform.ts:18` | `CONFIRMED` |
| `FUNCTION_CALL` | `toCanonicalRelativePath()` | `path.resolve()` | `src/apidacs/platform.ts:36` | `CONFIRMED` |
| `FUNCTION_CALL` | `toCanonicalRelativePath()` | `path.relative()` | `src/apidacs/platform.ts:36` | `CONFIRMED` |
| `FUNCTION_CALL` | `toCanonicalRelativePath()` | `join()` | `src/apidacs/platform.ts:36` | `CONFIRMED` |
| `FUNCTION_CALL` | `toCanonicalRelativePath()` | `rel.split()` | `src/apidacs/platform.ts:36` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveContainedPath()` | `path.resolve()` | `src/apidacs/platform.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `resolveContainedPath()` | `resolved.startsWith()` | `src/apidacs/platform.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `hashNormalizedContent()` | `content.replace()` | `src/apidacs/platform.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `hashNormalizedContent()` | `digest()` | `src/apidacs/platform.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `hashNormalizedContent()` | `update()` | `src/apidacs/platform.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `hashNormalizedContent()` | `crypto.createHash()` | `src/apidacs/platform.ts:59` | `CONFIRMED` |
| `FUNCTION_CALL` | `stableId()` | `slice()` | `src/apidacs/platform.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `stableId()` | `digest()` | `src/apidacs/platform.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `stableId()` | `update()` | `src/apidacs/platform.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `stableId()` | `crypto.createHash()` | `src/apidacs/platform.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `stableId()` | `parts.join()` | `src/apidacs/platform.ts:64` | `CONFIRMED` |
| `FUNCTION_CALL` | `safeSpawn()` | `spawnSync()` | `src/apidacs/platform.ts:73` | `CONFIRMED` |
| `FUNCTION_CALL` | `safeSpawn()` | `trim()` | `src/apidacs/platform.ts:73` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureDir()` | `fs.mkdirSync()` | `src/apidacs/platform.ts:95` | `CONFIRMED` |
| `FUNCTION_CALL` | `sortByPriority()` | `sort()` | `src/apidacs/recommendations.ts:125` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeProjectRecommendations()` | `findings.filter()` | `src/apidacs/recommendations.ts:129` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeProjectRecommendations()` | `open.filter()` | `src/apidacs/recommendations.ts:129` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeProjectRecommendations()` | `AUTO_FIX_CANDIDATE_RULES.has()` | `src/apidacs/recommendations.ts:129` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeProjectRecommendations()` | `suggestions.push()` | `src/apidacs/recommendations.ts:129` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeProjectRecommendations()` | `sortByPriority()` | `src/apidacs/recommendations.ts:129` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeProjectRecommendations()` | `toISOString()` | `src/apidacs/recommendations.ts:129` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeProjectRecommendations()` | `sorted.slice()` | `src/apidacs/recommendations.ts:129` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeFindingRecommendations()` | `sort()` | `src/apidacs/recommendations.ts:392` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeFindingRecommendations()` | `filter()` | `src/apidacs/recommendations.ts:392` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeFindingRecommendations()` | `executions.find()` | `src/apidacs/recommendations.ts:392` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeFindingRecommendations()` | `candidates.push()` | `src/apidacs/recommendations.ts:392` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeFindingRecommendations()` | `Math.round()` | `src/apidacs/recommendations.ts:392` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeFindingRecommendations()` | `AUTO_FIX_CANDIDATE_RULES.has()` | `src/apidacs/recommendations.ts:392` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeFindingRecommendations()` | `sortByPriority()` | `src/apidacs/recommendations.ts:392` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeFindingRecommendations()` | `sorted.slice()` | `src/apidacs/recommendations.ts:392` | `CONFIRMED` |
| `FUNCTION_CALL` | `computeFindingRecommendations()` | `Boolean()` | `src/apidacs/recommendations.ts:392` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `path.resolve()` | `src/apidacs/registry.ts:44` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `path.join()` | `src/apidacs/registry.ts:44` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `ensureDir()` | `src/apidacs/registry.ts:44` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `path.dirname()` | `src/apidacs/registry.ts:44` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `db.exec()` | `src/apidacs/registry.ts:44` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `migrate()` | `src/apidacs/registry.ts:44` | `CONFIRMED` |
| `FUNCTION_CALL` | `close()` | `db.close()` | `src/apidacs/registry.ts:56` | `CONFIRMED` |
| `FUNCTION_CALL` | `transaction()` | `db.exec()` | `src/apidacs/registry.ts:60` | `CONFIRMED` |
| `FUNCTION_CALL` | `transaction()` | `fn()` | `src/apidacs/registry.ts:60` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `path.dirname()` | `src/apidacs/registry.ts:76` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `path.join()` | `src/apidacs/registry.ts:76` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `ensureDir()` | `src/apidacs/registry.ts:76` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `replace()` | `src/apidacs/registry.ts:76` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `toISOString()` | `src/apidacs/registry.ts:76` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `path.resolve()` | `src/apidacs/registry.ts:76` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `db.exec()` | `src/apidacs/registry.ts:76` | `CONFIRMED` |
| `FUNCTION_CALL` | `backup()` | `fs.copyFileSync()` | `src/apidacs/registry.ts:76` | `CONFIRMED` |
| `FUNCTION_CALL` | `migrate()` | `db.exec()` | `src/apidacs/registry.ts:89` | `CONFIRMED` |
| `FUNCTION_CALL` | `migrate()` | `get()` | `src/apidacs/registry.ts:89` | `CONFIRMED` |
| `FUNCTION_CALL` | `migrate()` | `db.prepare()` | `src/apidacs/registry.ts:89` | `CONFIRMED` |
| `FUNCTION_CALL` | `migrate()` | `run()` | `src/apidacs/registry.ts:89` | `CONFIRMED` |
| `FUNCTION_CALL` | `migrate()` | `toISOString()` | `src/apidacs/registry.ts:89` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `path.resolve()` | `src/apidacs/registry.ts:649` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `stableId()` | `src/apidacs/registry.ts:649` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `absRoot.toLowerCase()` | `src/apidacs/registry.ts:649` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `toISOString()` | `src/apidacs/registry.ts:649` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `get()` | `src/apidacs/registry.ts:649` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `db.prepare()` | `src/apidacs/registry.ts:649` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `path.basename()` | `src/apidacs/registry.ts:649` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureProject()` | `run()` | `src/apidacs/registry.ts:649` | `CONFIRMED` |
| `FUNCTION_CALL` | `setEnforcementMode()` | `toISOString()` | `src/apidacs/registry.ts:678` | `CONFIRMED` |
| `FUNCTION_CALL` | `setEnforcementMode()` | `transaction()` | `src/apidacs/registry.ts:678` | `CONFIRMED` |
| `FUNCTION_CALL` | `setEnforcementMode()` | `run()` | `src/apidacs/registry.ts:678` | `CONFIRMED` |
| `FUNCTION_CALL` | `setEnforcementMode()` | `db.prepare()` | `src/apidacs/registry.ts:678` | `CONFIRMED` |
| `FUNCTION_CALL` | `setEnforcementMode()` | `recordAuditEvent()` | `src/apidacs/registry.ts:678` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `stableId()` | `src/apidacs/registry.ts:688` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `toString()` | `src/apidacs/registry.ts:688` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `Date.now()` | `src/apidacs/registry.ts:688` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `Math.random()` | `src/apidacs/registry.ts:688` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `run()` | `src/apidacs/registry.ts:688` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `db.prepare()` | `src/apidacs/registry.ts:688` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAuditEvent()` | `toISOString()` | `src/apidacs/registry.ts:688` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `get()` | `src/apidacs/registry.ts:703` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `db.prepare()` | `src/apidacs/registry.ts:703` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `allowed.includes()` | `src/apidacs/registry.ts:703` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `toISOString()` | `src/apidacs/registry.ts:703` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `run()` | `src/apidacs/registry.ts:703` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `stableId()` | `src/apidacs/registry.ts:703` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `toString()` | `src/apidacs/registry.ts:703` | `CONFIRMED` |
| `FUNCTION_CALL` | `transitionFindingState()` | `Math.random()` | `src/apidacs/registry.ts:703` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `transaction()` | `src/apidacs/registry.ts:737` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `run()` | `src/apidacs/registry.ts:737` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `db.prepare()` | `src/apidacs/registry.ts:737` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertFile.run()` | `src/apidacs/registry.ts:737` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertVar.run()` | `src/apidacs/registry.ts:737` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `JSON.stringify()` | `src/apidacs/registry.ts:737` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertFn.run()` | `src/apidacs/registry.ts:737` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertType.run()` | `src/apidacs/registry.ts:737` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertFeat.run()` | `src/apidacs/registry.ts:737` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertEdge.run()` | `src/apidacs/registry.ts:737` | `CONFIRMED` |
| `FUNCTION_CALL` | `replaceProjectElements()` | `insertTest.run()` | `src/apidacs/registry.ts:737` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateConsistency()` | `all()` | `src/apidacs/registry.ts:949` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateConsistency()` | `db.prepare()` | `src/apidacs/registry.ts:949` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateConsistency()` | `issues.push()` | `src/apidacs/registry.ts:949` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateConsistency()` | `join()` | `src/apidacs/registry.ts:949` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateConsistency()` | `closedWithoutRecord.map()` | `src/apidacs/registry.ts:949` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertScanLogs()` | `db.prepare()` | `src/apidacs/registry.ts:988` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertScanLogs()` | `stmt.run()` | `src/apidacs/registry.ts:988` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertScanLogs()` | `stableId()` | `src/apidacs/registry.ts:988` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertScanLogs()` | `String()` | `src/apidacs/registry.ts:988` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertScanLogs()` | `JSON.stringify()` | `src/apidacs/registry.ts:988` | `CONFIRMED` |
| `FUNCTION_CALL` | `getScanLogs()` | `clauses.push()` | `src/apidacs/registry.ts:1025` | `CONFIRMED` |
| `FUNCTION_CALL` | `getScanLogs()` | `args.push()` | `src/apidacs/registry.ts:1025` | `CONFIRMED` |
| `FUNCTION_CALL` | `getScanLogs()` | `options.search.trim()` | `src/apidacs/registry.ts:1025` | `CONFIRMED` |
| `FUNCTION_CALL` | `getScanLogs()` | `Math.max()` | `src/apidacs/registry.ts:1025` | `CONFIRMED` |
| `FUNCTION_CALL` | `getScanLogs()` | `Math.min()` | `src/apidacs/registry.ts:1025` | `CONFIRMED` |
| `FUNCTION_CALL` | `getScanLogs()` | `clauses.join()` | `src/apidacs/registry.ts:1025` | `CONFIRMED` |
| `FUNCTION_CALL` | `getScanLogs()` | `all()` | `src/apidacs/registry.ts:1025` | `CONFIRMED` |
| `FUNCTION_CALL` | `getScanLogs()` | `db.prepare()` | `src/apidacs/registry.ts:1025` | `CONFIRMED` |
| `FUNCTION_CALL` | `getScanLogs()` | `rows.map()` | `src/apidacs/registry.ts:1025` | `CONFIRMED` |
| `FUNCTION_CALL` | `getScanLogs()` | `String()` | `src/apidacs/registry.ts:1025` | `CONFIRMED` |
| `FUNCTION_CALL` | `getScanLogs()` | `Number()` | `src/apidacs/registry.ts:1025` | `CONFIRMED` |
| `FUNCTION_CALL` | `getScanLogs()` | `safeJsonParse()` | `src/apidacs/registry.ts:1025` | `CONFIRMED` |
| `FUNCTION_CALL` | `upsertFixProposal()` | `run()` | `src/apidacs/registry.ts:1076` | `CONFIRMED` |
| `FUNCTION_CALL` | `upsertFixProposal()` | `db.prepare()` | `src/apidacs/registry.ts:1076` | `CONFIRMED` |
| `FUNCTION_CALL` | `upsertFixProposal()` | `JSON.stringify()` | `src/apidacs/registry.ts:1076` | `CONFIRMED` |
| `FUNCTION_CALL` | `mapFixProposalRow()` | `String()` | `src/apidacs/registry.ts:1146` | `CONFIRMED` |
| `FUNCTION_CALL` | `mapFixProposalRow()` | `safeJsonParse()` | `src/apidacs/registry.ts:1146` | `CONFIRMED` |
| `FUNCTION_CALL` | `mapFixProposalRow()` | `Number()` | `src/apidacs/registry.ts:1146` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFixProposal()` | `get()` | `src/apidacs/registry.ts:1180` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFixProposal()` | `db.prepare()` | `src/apidacs/registry.ts:1180` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFixProposal()` | `mapFixProposalRow()` | `src/apidacs/registry.ts:1180` | `CONFIRMED` |
| `FUNCTION_CALL` | `listFixProposalsForFinding()` | `all()` | `src/apidacs/registry.ts:1187` | `CONFIRMED` |
| `FUNCTION_CALL` | `listFixProposalsForFinding()` | `db.prepare()` | `src/apidacs/registry.ts:1187` | `CONFIRMED` |
| `FUNCTION_CALL` | `listFixProposalsForFinding()` | `rows.map()` | `src/apidacs/registry.ts:1187` | `CONFIRMED` |
| `FUNCTION_CALL` | `listFixProposalsForFinding()` | `mapFixProposalRow()` | `src/apidacs/registry.ts:1187` | `CONFIRMED` |
| `FUNCTION_CALL` | `countFixProposalsForFinding()` | `get()` | `src/apidacs/registry.ts:1194` | `CONFIRMED` |
| `FUNCTION_CALL` | `countFixProposalsForFinding()` | `db.prepare()` | `src/apidacs/registry.ts:1194` | `CONFIRMED` |
| `FUNCTION_CALL` | `countFixProposalsForFinding()` | `Number()` | `src/apidacs/registry.ts:1194` | `CONFIRMED` |
| `FUNCTION_CALL` | `updateFixProposalState()` | `getFixProposal()` | `src/apidacs/registry.ts:1201` | `CONFIRMED` |
| `FUNCTION_CALL` | `updateFixProposalState()` | `toISOString()` | `src/apidacs/registry.ts:1201` | `CONFIRMED` |
| `FUNCTION_CALL` | `updateFixProposalState()` | `run()` | `src/apidacs/registry.ts:1201` | `CONFIRMED` |
| `FUNCTION_CALL` | `updateFixProposalState()` | `db.prepare()` | `src/apidacs/registry.ts:1201` | `CONFIRMED` |
| `FUNCTION_CALL` | `updateFixProposalState()` | `JSON.stringify()` | `src/apidacs/registry.ts:1201` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertFixExecution()` | `run()` | `src/apidacs/registry.ts:1251` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertFixExecution()` | `db.prepare()` | `src/apidacs/registry.ts:1251` | `CONFIRMED` |
| `FUNCTION_CALL` | `insertFixExecution()` | `JSON.stringify()` | `src/apidacs/registry.ts:1251` | `CONFIRMED` |
| `FUNCTION_CALL` | `mapFixExecutionRow()` | `String()` | `src/apidacs/registry.ts:1280` | `CONFIRMED` |
| `FUNCTION_CALL` | `mapFixExecutionRow()` | `safeJsonParse()` | `src/apidacs/registry.ts:1280` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFixExecution()` | `get()` | `src/apidacs/registry.ts:1301` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFixExecution()` | `db.prepare()` | `src/apidacs/registry.ts:1301` | `CONFIRMED` |
| `FUNCTION_CALL` | `getFixExecution()` | `mapFixExecutionRow()` | `src/apidacs/registry.ts:1301` | `CONFIRMED` |
| `FUNCTION_CALL` | `listFixExecutionsForFinding()` | `all()` | `src/apidacs/registry.ts:1308` | `CONFIRMED` |
| `FUNCTION_CALL` | `listFixExecutionsForFinding()` | `db.prepare()` | `src/apidacs/registry.ts:1308` | `CONFIRMED` |
| `FUNCTION_CALL` | `listFixExecutionsForFinding()` | `rows.map()` | `src/apidacs/registry.ts:1308` | `CONFIRMED` |
| `FUNCTION_CALL` | `listFixExecutionsForFinding()` | `mapFixExecutionRow()` | `src/apidacs/registry.ts:1308` | `CONFIRMED` |
| `FUNCTION_CALL` | `updateFixExecution()` | `getFixExecution()` | `src/apidacs/registry.ts:1315` | `CONFIRMED` |
| `FUNCTION_CALL` | `updateFixExecution()` | `run()` | `src/apidacs/registry.ts:1315` | `CONFIRMED` |
| `FUNCTION_CALL` | `updateFixExecution()` | `db.prepare()` | `src/apidacs/registry.ts:1315` | `CONFIRMED` |
| `FUNCTION_CALL` | `updateFixExecution()` | `JSON.stringify()` | `src/apidacs/registry.ts:1315` | `CONFIRMED` |
| `FUNCTION_CALL` | `appendFixHistory()` | `toISOString()` | `src/apidacs/registry.ts:1359` | `CONFIRMED` |
| `FUNCTION_CALL` | `appendFixHistory()` | `stableId()` | `src/apidacs/registry.ts:1359` | `CONFIRMED` |
| `FUNCTION_CALL` | `appendFixHistory()` | `toString()` | `src/apidacs/registry.ts:1359` | `CONFIRMED` |
| `FUNCTION_CALL` | `appendFixHistory()` | `Math.random()` | `src/apidacs/registry.ts:1359` | `CONFIRMED` |
| `FUNCTION_CALL` | `appendFixHistory()` | `run()` | `src/apidacs/registry.ts:1359` | `CONFIRMED` |
| `FUNCTION_CALL` | `appendFixHistory()` | `db.prepare()` | `src/apidacs/registry.ts:1359` | `CONFIRMED` |
| `FUNCTION_CALL` | `appendFixHistory()` | `JSON.stringify()` | `src/apidacs/registry.ts:1359` | `CONFIRMED` |
| `FUNCTION_CALL` | `listFixHistoryForFinding()` | `all()` | `src/apidacs/registry.ts:1403` | `CONFIRMED` |
| `FUNCTION_CALL` | `listFixHistoryForFinding()` | `db.prepare()` | `src/apidacs/registry.ts:1403` | `CONFIRMED` |
| `FUNCTION_CALL` | `listFixHistoryForFinding()` | `rows.map()` | `src/apidacs/registry.ts:1403` | `CONFIRMED` |
| `FUNCTION_CALL` | `listFixHistoryForFinding()` | `String()` | `src/apidacs/registry.ts:1403` | `CONFIRMED` |
| `FUNCTION_CALL` | `listFixHistoryForFinding()` | `safeJsonParse()` | `src/apidacs/registry.ts:1403` | `CONFIRMED` |
| `FUNCTION_CALL` | `safeJsonParse()` | `JSON.parse()` | `src/apidacs/registry.ts:1422` | `CONFIRMED` |
| `FUNCTION_CALL` | `getConfigPath()` | `path.join()` | `src/apidacs/release-config.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `getConfigPath()` | `path.resolve()` | `src/apidacs/release-config.ts:42` | `CONFIRMED` |
| `FUNCTION_CALL` | `cleanSingleLine()` | `slice()` | `src/apidacs/release-config.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `cleanSingleLine()` | `trim()` | `src/apidacs/release-config.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `cleanSingleLine()` | `val.replace()` | `src/apidacs/release-config.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateAndNormalizeReleaseConfig()` | `cleanSingleLine()` | `src/apidacs/release-config.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateAndNormalizeReleaseConfig()` | `test()` | `src/apidacs/release-config.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateAndNormalizeReleaseConfig()` | `slice()` | `src/apidacs/release-config.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateAndNormalizeReleaseConfig()` | `input.repository.replace()` | `src/apidacs/release-config.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateAndNormalizeReleaseConfig()` | `VALID_SIGNING_PROFILES.includes()` | `src/apidacs/release-config.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateAndNormalizeReleaseConfig()` | `toISOString()` | `src/apidacs/release-config.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadReleaseConfig()` | `getConfigPath()` | `src/apidacs/release-config.ts:102` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadReleaseConfig()` | `fs.existsSync()` | `src/apidacs/release-config.ts:102` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadReleaseConfig()` | `JSON.parse()` | `src/apidacs/release-config.ts:102` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadReleaseConfig()` | `fs.readFileSync()` | `src/apidacs/release-config.ts:102` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadReleaseConfig()` | `validateAndNormalizeReleaseConfig()` | `src/apidacs/release-config.ts:102` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `loadReleaseConfig()` | `src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `validateAndNormalizeReleaseConfig()` | `src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `getConfigPath()` | `src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `ensureDir()` | `src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `path.dirname()` | `src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `fs.writeFileSync()` | `src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveReleaseConfig()` | `JSON.stringify()` | `src/apidacs/release-config.ts:115` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempFixture()` | `fs.mkdtempSync()` | `src/apidacs/remediation-selftest.ts:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempFixture()` | `path.join()` | `src/apidacs/remediation-selftest.ts:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempFixture()` | `os.tmpdir()` | `src/apidacs/remediation-selftest.ts:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempFixture()` | `Object.entries()` | `src/apidacs/remediation-selftest.ts:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempFixture()` | `fs.mkdirSync()` | `src/apidacs/remediation-selftest.ts:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempFixture()` | `path.dirname()` | `src/apidacs/remediation-selftest.ts:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempFixture()` | `fs.writeFileSync()` | `src/apidacs/remediation-selftest.ts:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempFixture()` | `fn()` | `src/apidacs/remediation-selftest.ts:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempFixture()` | `fs.rmSync()` | `src/apidacs/remediation-selftest.ts:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `Date.now()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `fn()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `results.push()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `run()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `withTempFixture()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `lifecycle.runFullScanAndLifecycle()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `reg.ensureProject()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `find()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `lifecycle.getFindingSummaries()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `assert()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `buildDetailedInvestigation()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `lines.some()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `l.content.includes()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `reg.close()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `path.join()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `fs.readFileSync()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `fixEngine.generateProposalsForFinding()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `prop.originalContext.includes()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `prop.proposedReplacement.includes()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `cycleBundle.proposals.every()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `hashNormalizedContent()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `validator.validateProposal()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `computeLineDiff()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `diff.unifiedDiff.includes()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `fixEngine.applyProposal()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `fixEngine.approveProposal()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `sec.verifyBearerHeader()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `sec.close()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `includes()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `reg.listFixHistoryForFinding()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `hist.some()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `fs.writeFileSync()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `fixEngine.rollbackExecution()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `proposals.find()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `fixEngine.verifyExecution()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `free.hasCapability()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `t1.hasCapability()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `t2.hasCapability()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `free.getStatus()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `results.filter()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `runRemediationTestSuite()` | `toISOString()` | `src/apidacs/remediation-selftest.ts:43` | `CONFIRMED` |
| `FUNCTION_CALL` | `run()` | `Date.now()` | `src/apidacs/remediation-selftest.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `run()` | `fn()` | `src/apidacs/remediation-selftest.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `run()` | `results.push()` | `src/apidacs/remediation-selftest.ts:52` | `CONFIRMED` |
| `FUNCTION_CALL` | `getScanConfigPath()` | `path.join()` | `src/apidacs/scan-config.ts:171` | `CONFIRMED` |
| `FUNCTION_CALL` | `getScanConfigPath()` | `path.resolve()` | `src/apidacs/scan-config.ts:171` | `CONFIRMED` |
| `FUNCTION_CALL` | `normalizeStringArray()` | `Array.isArray()` | `src/apidacs/scan-config.ts:175` | `CONFIRMED` |
| `FUNCTION_CALL` | `normalizeStringArray()` | `filter()` | `src/apidacs/scan-config.ts:175` | `CONFIRMED` |
| `FUNCTION_CALL` | `normalizeStringArray()` | `val.map()` | `src/apidacs/scan-config.ts:175` | `CONFIRMED` |
| `FUNCTION_CALL` | `normalizeStringArray()` | `item.trim()` | `src/apidacs/scan-config.ts:175` | `CONFIRMED` |
| `FUNCTION_CALL` | `normalizeStringArray()` | `Array.from()` | `src/apidacs/scan-config.ts:175` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadScanConfig()` | `getScanConfigPath()` | `src/apidacs/scan-config.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadScanConfig()` | `fs.existsSync()` | `src/apidacs/scan-config.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadScanConfig()` | `JSON.parse()` | `src/apidacs/scan-config.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadScanConfig()` | `fs.readFileSync()` | `src/apidacs/scan-config.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadScanConfig()` | `mergeScanConfig()` | `src/apidacs/scan-config.ts:183` | `CONFIRMED` |
| `FUNCTION_CALL` | `mergeScanConfig()` | `Number.isFinite()` | `src/apidacs/scan-config.ts:196` | `CONFIRMED` |
| `FUNCTION_CALL` | `mergeScanConfig()` | `Math.max()` | `src/apidacs/scan-config.ts:196` | `CONFIRMED` |
| `FUNCTION_CALL` | `mergeScanConfig()` | `Math.min()` | `src/apidacs/scan-config.ts:196` | `CONFIRMED` |
| `FUNCTION_CALL` | `mergeScanConfig()` | `Math.round()` | `src/apidacs/scan-config.ts:196` | `CONFIRMED` |
| `FUNCTION_CALL` | `mergeScanConfig()` | `map()` | `src/apidacs/scan-config.ts:196` | `CONFIRMED` |
| `FUNCTION_CALL` | `mergeScanConfig()` | `normalizeStringArray()` | `src/apidacs/scan-config.ts:196` | `CONFIRMED` |
| `FUNCTION_CALL` | `mergeScanConfig()` | `replace()` | `src/apidacs/scan-config.ts:196` | `CONFIRMED` |
| `FUNCTION_CALL` | `mergeScanConfig()` | `p.replace()` | `src/apidacs/scan-config.ts:196` | `CONFIRMED` |
| `FUNCTION_CALL` | `mergeScanConfig()` | `e.startsWith()` | `src/apidacs/scan-config.ts:196` | `CONFIRMED` |
| `FUNCTION_CALL` | `mergeScanConfig()` | `e.toLowerCase()` | `src/apidacs/scan-config.ts:196` | `CONFIRMED` |
| `FUNCTION_CALL` | `mergeScanConfig()` | `Array.isArray()` | `src/apidacs/scan-config.ts:196` | `CONFIRMED` |
| `FUNCTION_CALL` | `mergeScanConfig()` | `toISOString()` | `src/apidacs/scan-config.ts:196` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveScanConfig()` | `loadScanConfig()` | `src/apidacs/scan-config.ts:240` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveScanConfig()` | `mergeScanConfig()` | `src/apidacs/scan-config.ts:240` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveScanConfig()` | `getScanConfigPath()` | `src/apidacs/scan-config.ts:240` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveScanConfig()` | `ensureDir()` | `src/apidacs/scan-config.ts:240` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveScanConfig()` | `path.dirname()` | `src/apidacs/scan-config.ts:240` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveScanConfig()` | `fs.writeFileSync()` | `src/apidacs/scan-config.ts:240` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveScanConfig()` | `JSON.stringify()` | `src/apidacs/scan-config.ts:240` | `CONFIRMED` |
| `FUNCTION_CALL` | `getSessionSecret()` | `digest()` | `src/apidacs/security-tiers.ts:106` | `CONFIRMED` |
| `FUNCTION_CALL` | `getSessionSecret()` | `update()` | `src/apidacs/security-tiers.ts:106` | `CONFIRMED` |
| `FUNCTION_CALL` | `getSessionSecret()` | `crypto.createHash()` | `src/apidacs/security-tiers.ts:106` | `CONFIRMED` |
| `FUNCTION_CALL` | `timingSafeEqualsText()` | `digest()` | `src/apidacs/security-tiers.ts:126` | `CONFIRMED` |
| `FUNCTION_CALL` | `timingSafeEqualsText()` | `update()` | `src/apidacs/security-tiers.ts:126` | `CONFIRMED` |
| `FUNCTION_CALL` | `timingSafeEqualsText()` | `crypto.createHash()` | `src/apidacs/security-tiers.ts:126` | `CONFIRMED` |
| `FUNCTION_CALL` | `timingSafeEqualsText()` | `crypto.timingSafeEqual()` | `src/apidacs/security-tiers.ts:126` | `CONFIRMED` |
| `FUNCTION_CALL` | `base64UrlEncode()` | `toString()` | `src/apidacs/security-tiers.ts:132` | `CONFIRMED` |
| `FUNCTION_CALL` | `base64UrlEncode()` | `Buffer.from()` | `src/apidacs/security-tiers.ts:132` | `CONFIRMED` |
| `FUNCTION_CALL` | `base64UrlDecode()` | `toString()` | `src/apidacs/security-tiers.ts:136` | `CONFIRMED` |
| `FUNCTION_CALL` | `base64UrlDecode()` | `Buffer.from()` | `src/apidacs/security-tiers.ts:136` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `path.join()` | `src/apidacs/security-tiers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `path.resolve()` | `src/apidacs/security-tiers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `ensureDir()` | `src/apidacs/security-tiers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `db.exec()` | `src/apidacs/security-tiers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `getEnvBootstrapToken()` | `src/apidacs/security-tiers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `Boolean()` | `src/apidacs/security-tiers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `getPasscodeSource()` | `src/apidacs/security-tiers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `toString()` | `src/apidacs/security-tiers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `constructor()` | `crypto.randomBytes()` | `src/apidacs/security-tiers.ts:147` | `CONFIRMED` |
| `FUNCTION_CALL` | `close()` | `db.close()` | `src/apidacs/security-tiers.ts:188` | `CONFIRMED` |
| `FUNCTION_CALL` | `getBootstrapToken()` | `getPasscodeSource()` | `src/apidacs/security-tiers.ts:192` | `CONFIRMED` |
| `FUNCTION_CALL` | `getPasscodeSource()` | `getEnvPasscode()` | `src/apidacs/security-tiers.ts:200` | `CONFIRMED` |
| `FUNCTION_CALL` | `getPasscodeSource()` | `get()` | `src/apidacs/security-tiers.ts:200` | `CONFIRMED` |
| `FUNCTION_CALL` | `getPasscodeSource()` | `db.prepare()` | `src/apidacs/security-tiers.ts:200` | `CONFIRMED` |
| `FUNCTION_CALL` | `getStatus()` | `getPasscodeSource()` | `src/apidacs/security-tiers.ts:206` | `CONFIRMED` |
| `FUNCTION_CALL` | `getStatus()` | `verifyBearerHeader()` | `src/apidacs/security-tiers.ts:206` | `CONFIRMED` |
| `FUNCTION_CALL` | `getStatus()` | `all()` | `src/apidacs/security-tiers.ts:206` | `CONFIRMED` |
| `FUNCTION_CALL` | `getStatus()` | `db.prepare()` | `src/apidacs/security-tiers.ts:206` | `CONFIRMED` |
| `FUNCTION_CALL` | `getStatus()` | `Boolean()` | `src/apidacs/security-tiers.ts:206` | `CONFIRMED` |
| `FUNCTION_CALL` | `getStatus()` | `toISOString()` | `src/apidacs/security-tiers.ts:206` | `CONFIRMED` |
| `FUNCTION_CALL` | `getStatus()` | `recentRows.map()` | `src/apidacs/security-tiers.ts:206` | `CONFIRMED` |
| `FUNCTION_CALL` | `getStatus()` | `String()` | `src/apidacs/security-tiers.ts:206` | `CONFIRMED` |
| `FUNCTION_CALL` | `getStatus()` | `Number()` | `src/apidacs/security-tiers.ts:206` | `CONFIRMED` |
| `FUNCTION_CALL` | `getLockoutState()` | `get()` | `src/apidacs/security-tiers.ts:238` | `CONFIRMED` |
| `FUNCTION_CALL` | `getLockoutState()` | `db.prepare()` | `src/apidacs/security-tiers.ts:238` | `CONFIRMED` |
| `FUNCTION_CALL` | `getLockoutState()` | `Number()` | `src/apidacs/security-tiers.ts:238` | `CONFIRMED` |
| `FUNCTION_CALL` | `enforceNotLockedOut()` | `getLockoutState()` | `src/apidacs/security-tiers.ts:249` | `CONFIRMED` |
| `FUNCTION_CALL` | `enforceNotLockedOut()` | `Date.now()` | `src/apidacs/security-tiers.ts:249` | `CONFIRMED` |
| `FUNCTION_CALL` | `enforceNotLockedOut()` | `Math.ceil()` | `src/apidacs/security-tiers.ts:249` | `CONFIRMED` |
| `FUNCTION_CALL` | `enforceNotLockedOut()` | `recordAudit()` | `src/apidacs/security-tiers.ts:249` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordFailedAttempt()` | `getLockoutState()` | `src/apidacs/security-tiers.ts:259` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordFailedAttempt()` | `Date.now()` | `src/apidacs/security-tiers.ts:259` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordFailedAttempt()` | `run()` | `src/apidacs/security-tiers.ts:259` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordFailedAttempt()` | `db.prepare()` | `src/apidacs/security-tiers.ts:259` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordFailedAttempt()` | `toISOString()` | `src/apidacs/security-tiers.ts:259` | `CONFIRMED` |
| `FUNCTION_CALL` | `clearLockout()` | `run()` | `src/apidacs/security-tiers.ts:280` | `CONFIRMED` |
| `FUNCTION_CALL` | `clearLockout()` | `db.prepare()` | `src/apidacs/security-tiers.ts:280` | `CONFIRMED` |
| `FUNCTION_CALL` | `clearLockout()` | `toISOString()` | `src/apidacs/security-tiers.ts:280` | `CONFIRMED` |
| `FUNCTION_CALL` | `claimInitialPasscode()` | `enforceNotLockedOut()` | `src/apidacs/security-tiers.ts:293` | `CONFIRMED` |
| `FUNCTION_CALL` | `claimInitialPasscode()` | `getEnvPasscode()` | `src/apidacs/security-tiers.ts:293` | `CONFIRMED` |
| `FUNCTION_CALL` | `claimInitialPasscode()` | `get()` | `src/apidacs/security-tiers.ts:293` | `CONFIRMED` |
| `FUNCTION_CALL` | `claimInitialPasscode()` | `db.prepare()` | `src/apidacs/security-tiers.ts:293` | `CONFIRMED` |
| `FUNCTION_CALL` | `claimInitialPasscode()` | `trim()` | `src/apidacs/security-tiers.ts:293` | `CONFIRMED` |
| `FUNCTION_CALL` | `claimInitialPasscode()` | `String()` | `src/apidacs/security-tiers.ts:293` | `CONFIRMED` |
| `FUNCTION_CALL` | `claimInitialPasscode()` | `timingSafeEqualsText()` | `src/apidacs/security-tiers.ts:293` | `CONFIRMED` |
| `FUNCTION_CALL` | `claimInitialPasscode()` | `recordFailedAttempt()` | `src/apidacs/security-tiers.ts:293` | `CONFIRMED` |
| `FUNCTION_CALL` | `claimInitialPasscode()` | `recordAudit()` | `src/apidacs/security-tiers.ts:293` | `CONFIRMED` |
| `FUNCTION_CALL` | `claimInitialPasscode()` | `passcode.trim()` | `src/apidacs/security-tiers.ts:293` | `CONFIRMED` |
| `FUNCTION_CALL` | `claimInitialPasscode()` | `toString()` | `src/apidacs/security-tiers.ts:293` | `CONFIRMED` |
| `FUNCTION_CALL` | `claimInitialPasscode()` | `crypto.randomBytes()` | `src/apidacs/security-tiers.ts:293` | `CONFIRMED` |
| `FUNCTION_CALL` | `claimInitialPasscode()` | `crypto.scryptSync()` | `src/apidacs/security-tiers.ts:293` | `CONFIRMED` |
| `FUNCTION_CALL` | `claimInitialPasscode()` | `toISOString()` | `src/apidacs/security-tiers.ts:293` | `CONFIRMED` |
| `FUNCTION_CALL` | `claimInitialPasscode()` | `db.exec()` | `src/apidacs/security-tiers.ts:293` | `CONFIRMED` |
| `FUNCTION_CALL` | `claimInitialPasscode()` | `run()` | `src/apidacs/security-tiers.ts:293` | `CONFIRMED` |
| `FUNCTION_CALL` | `claimInitialPasscode()` | `clearLockout()` | `src/apidacs/security-tiers.ts:293` | `CONFIRMED` |
| `FUNCTION_CALL` | `claimInitialPasscode()` | `issueToken()` | `src/apidacs/security-tiers.ts:293` | `CONFIRMED` |
| `FUNCTION_CALL` | `unlockWithPasscode()` | `enforceNotLockedOut()` | `src/apidacs/security-tiers.ts:361` | `CONFIRMED` |
| `FUNCTION_CALL` | `unlockWithPasscode()` | `getPasscodeSource()` | `src/apidacs/security-tiers.ts:361` | `CONFIRMED` |
| `FUNCTION_CALL` | `unlockWithPasscode()` | `passcode.trim()` | `src/apidacs/security-tiers.ts:361` | `CONFIRMED` |
| `FUNCTION_CALL` | `unlockWithPasscode()` | `getEnvPasscode()` | `src/apidacs/security-tiers.ts:361` | `CONFIRMED` |
| `FUNCTION_CALL` | `unlockWithPasscode()` | `timingSafeEqualsText()` | `src/apidacs/security-tiers.ts:361` | `CONFIRMED` |
| `FUNCTION_CALL` | `unlockWithPasscode()` | `get()` | `src/apidacs/security-tiers.ts:361` | `CONFIRMED` |
| `FUNCTION_CALL` | `unlockWithPasscode()` | `db.prepare()` | `src/apidacs/security-tiers.ts:361` | `CONFIRMED` |
| `FUNCTION_CALL` | `unlockWithPasscode()` | `Buffer.from()` | `src/apidacs/security-tiers.ts:361` | `CONFIRMED` |
| `FUNCTION_CALL` | `unlockWithPasscode()` | `crypto.scryptSync()` | `src/apidacs/security-tiers.ts:361` | `CONFIRMED` |
| `FUNCTION_CALL` | `unlockWithPasscode()` | `crypto.timingSafeEqual()` | `src/apidacs/security-tiers.ts:361` | `CONFIRMED` |
| `FUNCTION_CALL` | `unlockWithPasscode()` | `recordFailedAttempt()` | `src/apidacs/security-tiers.ts:361` | `CONFIRMED` |
| `FUNCTION_CALL` | `unlockWithPasscode()` | `recordAudit()` | `src/apidacs/security-tiers.ts:361` | `CONFIRMED` |
| `FUNCTION_CALL` | `unlockWithPasscode()` | `clearLockout()` | `src/apidacs/security-tiers.ts:361` | `CONFIRMED` |
| `FUNCTION_CALL` | `unlockWithPasscode()` | `issueToken()` | `src/apidacs/security-tiers.ts:361` | `CONFIRMED` |
| `FUNCTION_CALL` | `revokeBearerHeader()` | `verifyBearerHeader()` | `src/apidacs/security-tiers.ts:402` | `CONFIRMED` |
| `FUNCTION_CALL` | `revokeBearerHeader()` | `revokedTokens.add()` | `src/apidacs/security-tiers.ts:402` | `CONFIRMED` |
| `FUNCTION_CALL` | `revokeBearerHeader()` | `recordAudit()` | `src/apidacs/security-tiers.ts:402` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyBearerHeader()` | `authHeader.startsWith()` | `src/apidacs/security-tiers.ts:410` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyBearerHeader()` | `trim()` | `src/apidacs/security-tiers.ts:410` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyBearerHeader()` | `authHeader.slice()` | `src/apidacs/security-tiers.ts:410` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyBearerHeader()` | `token.split()` | `src/apidacs/security-tiers.ts:410` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyBearerHeader()` | `digest()` | `src/apidacs/security-tiers.ts:410` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyBearerHeader()` | `update()` | `src/apidacs/security-tiers.ts:410` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyBearerHeader()` | `crypto.createHmac()` | `src/apidacs/security-tiers.ts:410` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyBearerHeader()` | `getSessionSecret()` | `src/apidacs/security-tiers.ts:410` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyBearerHeader()` | `Buffer.from()` | `src/apidacs/security-tiers.ts:410` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyBearerHeader()` | `crypto.timingSafeEqual()` | `src/apidacs/security-tiers.ts:410` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyBearerHeader()` | `JSON.parse()` | `src/apidacs/security-tiers.ts:410` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyBearerHeader()` | `base64UrlDecode()` | `src/apidacs/security-tiers.ts:410` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyBearerHeader()` | `Date.now()` | `src/apidacs/security-tiers.ts:410` | `CONFIRMED` |
| `FUNCTION_CALL` | `verifyBearerHeader()` | `revokedTokens.has()` | `src/apidacs/security-tiers.ts:410` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAudit()` | `toISOString()` | `src/apidacs/security-tiers.ts:449` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAudit()` | `stableId()` | `src/apidacs/security-tiers.ts:449` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAudit()` | `String()` | `src/apidacs/security-tiers.ts:449` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAudit()` | `toString()` | `src/apidacs/security-tiers.ts:449` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAudit()` | `Math.random()` | `src/apidacs/security-tiers.ts:449` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAudit()` | `run()` | `src/apidacs/security-tiers.ts:449` | `CONFIRMED` |
| `FUNCTION_CALL` | `recordAudit()` | `db.prepare()` | `src/apidacs/security-tiers.ts:449` | `CONFIRMED` |
| `FUNCTION_CALL` | `issueToken()` | `Date.now()` | `src/apidacs/security-tiers.ts:467` | `CONFIRMED` |
| `FUNCTION_CALL` | `issueToken()` | `toString()` | `src/apidacs/security-tiers.ts:467` | `CONFIRMED` |
| `FUNCTION_CALL` | `issueToken()` | `crypto.randomBytes()` | `src/apidacs/security-tiers.ts:467` | `CONFIRMED` |
| `FUNCTION_CALL` | `issueToken()` | `base64UrlEncode()` | `src/apidacs/security-tiers.ts:467` | `CONFIRMED` |
| `FUNCTION_CALL` | `issueToken()` | `JSON.stringify()` | `src/apidacs/security-tiers.ts:467` | `CONFIRMED` |
| `FUNCTION_CALL` | `issueToken()` | `digest()` | `src/apidacs/security-tiers.ts:467` | `CONFIRMED` |
| `FUNCTION_CALL` | `issueToken()` | `update()` | `src/apidacs/security-tiers.ts:467` | `CONFIRMED` |
| `FUNCTION_CALL` | `issueToken()` | `crypto.createHmac()` | `src/apidacs/security-tiers.ts:467` | `CONFIRMED` |
| `FUNCTION_CALL` | `issueToken()` | `getSessionSecret()` | `src/apidacs/security-tiers.ts:467` | `CONFIRMED` |
| `FUNCTION_CALL` | `issueToken()` | `toISOString()` | `src/apidacs/security-tiers.ts:467` | `CONFIRMED` |
| `FUNCTION_CALL` | `getSecurityDbExists()` | `fs.existsSync()` | `src/apidacs/security-tiers.ts:486` | `CONFIRMED` |
| `FUNCTION_CALL` | `getSecurityDbExists()` | `path.join()` | `src/apidacs/security-tiers.ts:486` | `CONFIRMED` |
| `FUNCTION_CALL` | `getSecurityDbExists()` | `path.resolve()` | `src/apidacs/security-tiers.ts:486` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `fs.mkdtempSync()` | `src/apidacs/selftest.ts:32` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `path.join()` | `src/apidacs/selftest.ts:32` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `os.tmpdir()` | `src/apidacs/selftest.ts:32` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `Object.entries()` | `src/apidacs/selftest.ts:32` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `fs.mkdirSync()` | `src/apidacs/selftest.ts:32` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `path.dirname()` | `src/apidacs/selftest.ts:32` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `fs.writeFileSync()` | `src/apidacs/selftest.ts:32` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `fn()` | `src/apidacs/selftest.ts:32` | `CONFIRMED` |
| `FUNCTION_CALL` | `withTempWorkspace()` | `fs.rmSync()` | `src/apidacs/selftest.ts:32` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `Date.now()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `fn()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `results.push()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `testCase()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `withTempWorkspace()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.runFullScanAndLifecycle()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.getFindingSummaries()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `reg.ensureProject()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `reg.close()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `findings.find()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `fs.readFileSync()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `path.join()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `sourceAfter.includes()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `res.analysis.cycles.join()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `res.analysis.features.find()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `findings.some()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `fs.writeFileSync()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.closeFinding()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.createRemediationPlan()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.approveRemediationPlan()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.verifyFinding()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `find()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `generateAllMarkdownDocs()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `validateDocumentationConsistency()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `check1.driftedFiles.join()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `fs.appendFileSync()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `getDocsDir()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `check2.driftedFiles.includes()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `reg.setEnforcementMode()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `engine.evaluateCompliance()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `reg.transaction()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `run()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `reg.db.prepare()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `mgr1.getBootstrapToken()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `mgr1.claimInitialPasscode()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `mgr1.getStatus()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `mgr1.unlockWithPasscode()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `mgr1.close()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `mgr2.unlockWithPasscode()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `message.includes()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `mgr2.close()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `filter()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `findings.filter()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `unreachable.some()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `unusedVars.some()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `getStatus()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `computeProjectRecommendations()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `computeFindingRecommendations()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `fixEngine.autoRemediateAndClose()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `patched.includes()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `fixEngine.autoCloseFinding()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `results.filter()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSelfTestSuite()` | `toISOString()` | `src/apidacs/selftest.ts:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `testCase()` | `Date.now()` | `src/apidacs/selftest.ts:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `testCase()` | `fn()` | `src/apidacs/selftest.ts:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `testCase()` | `results.push()` | `src/apidacs/selftest.ts:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCatalogPath()` | `path.join()` | `src/apidacs/workspaces.ts:26` | `CONFIRMED` |
| `FUNCTION_CALL` | `getCatalogPath()` | `path.resolve()` | `src/apidacs/workspaces.ts:26` | `CONFIRMED` |
| `FUNCTION_CALL` | `getManagedWorkspacesDir()` | `path.join()` | `src/apidacs/workspaces.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `getManagedWorkspacesDir()` | `path.resolve()` | `src/apidacs/workspaces.ts:30` | `CONFIRMED` |
| `FUNCTION_CALL` | `getDemoWorkspaceRoot()` | `path.join()` | `src/apidacs/workspaces.ts:34` | `CONFIRMED` |
| `FUNCTION_CALL` | `getDemoWorkspaceRoot()` | `path.resolve()` | `src/apidacs/workspaces.ts:34` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureDemoFixture()` | `fs.existsSync()` | `src/apidacs/workspaces.ts:38` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureDemoFixture()` | `ensureDir()` | `src/apidacs/workspaces.ts:38` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureDemoFixture()` | `path.join()` | `src/apidacs/workspaces.ts:38` | `CONFIRMED` |
| `FUNCTION_CALL` | `ensureDemoFixture()` | `fs.writeFileSync()` | `src/apidacs/workspaces.ts:38` | `CONFIRMED` |
| `FUNCTION_CALL` | `defaultCatalog()` | `path.resolve()` | `src/apidacs/workspaces.ts:104` | `CONFIRMED` |
| `FUNCTION_CALL` | `defaultCatalog()` | `ensureDemoFixture()` | `src/apidacs/workspaces.ts:104` | `CONFIRMED` |
| `FUNCTION_CALL` | `defaultCatalog()` | `getDemoWorkspaceRoot()` | `src/apidacs/workspaces.ts:104` | `CONFIRMED` |
| `FUNCTION_CALL` | `defaultCatalog()` | `toISOString()` | `src/apidacs/workspaces.ts:104` | `CONFIRMED` |
| `FUNCTION_CALL` | `defaultCatalog()` | `path.basename()` | `src/apidacs/workspaces.ts:104` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadWorkspaceCatalog()` | `path.resolve()` | `src/apidacs/workspaces.ts:135` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadWorkspaceCatalog()` | `getCatalogPath()` | `src/apidacs/workspaces.ts:135` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadWorkspaceCatalog()` | `fs.existsSync()` | `src/apidacs/workspaces.ts:135` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadWorkspaceCatalog()` | `defaultCatalog()` | `src/apidacs/workspaces.ts:135` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadWorkspaceCatalog()` | `saveWorkspaceCatalog()` | `src/apidacs/workspaces.ts:135` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadWorkspaceCatalog()` | `JSON.parse()` | `src/apidacs/workspaces.ts:135` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadWorkspaceCatalog()` | `fs.readFileSync()` | `src/apidacs/workspaces.ts:135` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadWorkspaceCatalog()` | `Array.isArray()` | `src/apidacs/workspaces.ts:135` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadWorkspaceCatalog()` | `parsedList.filter()` | `src/apidacs/workspaces.ts:135` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadWorkspaceCatalog()` | `workspaces.some()` | `src/apidacs/workspaces.ts:135` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadWorkspaceCatalog()` | `parsedList.find()` | `src/apidacs/workspaces.ts:135` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveWorkspaceCatalog()` | `getCatalogPath()` | `src/apidacs/workspaces.ts:176` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveWorkspaceCatalog()` | `ensureDir()` | `src/apidacs/workspaces.ts:176` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveWorkspaceCatalog()` | `path.dirname()` | `src/apidacs/workspaces.ts:176` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveWorkspaceCatalog()` | `fs.writeFileSync()` | `src/apidacs/workspaces.ts:176` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveWorkspaceCatalog()` | `JSON.stringify()` | `src/apidacs/workspaces.ts:176` | `CONFIRMED` |
| `FUNCTION_CALL` | `getActiveWorkspace()` | `loadWorkspaceCatalog()` | `src/apidacs/workspaces.ts:182` | `CONFIRMED` |
| `FUNCTION_CALL` | `getActiveWorkspace()` | `cat.workspaces.find()` | `src/apidacs/workspaces.ts:182` | `CONFIRMED` |
| `FUNCTION_CALL` | `switchActiveWorkspace()` | `loadWorkspaceCatalog()` | `src/apidacs/workspaces.ts:187` | `CONFIRMED` |
| `FUNCTION_CALL` | `switchActiveWorkspace()` | `cat.workspaces.find()` | `src/apidacs/workspaces.ts:187` | `CONFIRMED` |
| `FUNCTION_CALL` | `switchActiveWorkspace()` | `saveWorkspaceCatalog()` | `src/apidacs/workspaces.ts:187` | `CONFIRMED` |
| `FUNCTION_CALL` | `copyProjectTree()` | `ensureDir()` | `src/apidacs/workspaces.ts:200` | `CONFIRMED` |
| `FUNCTION_CALL` | `copyProjectTree()` | `fs.readdirSync()` | `src/apidacs/workspaces.ts:200` | `CONFIRMED` |
| `FUNCTION_CALL` | `copyProjectTree()` | `entry.isDirectory()` | `src/apidacs/workspaces.ts:200` | `CONFIRMED` |
| `FUNCTION_CALL` | `copyProjectTree()` | `SKIP_COPY_DIRS.has()` | `src/apidacs/workspaces.ts:200` | `CONFIRMED` |
| `FUNCTION_CALL` | `copyProjectTree()` | `path.join()` | `src/apidacs/workspaces.ts:200` | `CONFIRMED` |
| `FUNCTION_CALL` | `copyProjectTree()` | `walk()` | `src/apidacs/workspaces.ts:200` | `CONFIRMED` |
| `FUNCTION_CALL` | `copyProjectTree()` | `entry.isFile()` | `src/apidacs/workspaces.ts:200` | `CONFIRMED` |
| `FUNCTION_CALL` | `copyProjectTree()` | `fs.statSync()` | `src/apidacs/workspaces.ts:200` | `CONFIRMED` |
| `FUNCTION_CALL` | `copyProjectTree()` | `fs.copyFileSync()` | `src/apidacs/workspaces.ts:200` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `ensureDir()` | `src/apidacs/workspaces.ts:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `fs.readdirSync()` | `src/apidacs/workspaces.ts:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `entry.isDirectory()` | `src/apidacs/workspaces.ts:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `SKIP_COPY_DIRS.has()` | `src/apidacs/workspaces.ts:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `path.join()` | `src/apidacs/workspaces.ts:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `walk()` | `src/apidacs/workspaces.ts:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `entry.isFile()` | `src/apidacs/workspaces.ts:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `fs.statSync()` | `src/apidacs/workspaces.ts:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `walk()` | `fs.copyFileSync()` | `src/apidacs/workspaces.ts:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `trim()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `String()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `path.resolve()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `absTarget.startsWith()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `fs.existsSync()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `fs.statSync()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `stat.isFile()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `path.dirname()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `path.basename()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `stableId()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `toString()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `Date.now()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `path.join()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `getManagedWorkspacesDir()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `copyProjectTree()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `saveScanConfig()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `toISOString()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `loadWorkspaceCatalog()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `cat.workspaces.push()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importHostPathAsWorkspace()` | `saveWorkspaceCatalog()` | `src/apidacs/workspaces.ts:226` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `trim()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `String()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `Array.isArray()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `stableId()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `toString()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `Date.now()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `Math.random()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `path.join()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `getManagedWorkspacesDir()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `ensureDir()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `replace()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `file.relativePath.replace()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `sanitizedRel.includes()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `resolveContainedPath()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `path.dirname()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `fs.writeFileSync()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `fs.rmSync()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `toISOString()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `loadWorkspaceCatalog()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `cat.workspaces.push()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `importUploadedFilesAsWorkspace()` | `saveWorkspaceCatalog()` | `src/apidacs/workspaces.ts:288` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateSafeGitHttpsUrl()` | `rawUrl.trim()` | `src/apidacs/workspaces.ts:339` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateSafeGitHttpsUrl()` | `parsed.hostname.toLowerCase()` | `src/apidacs/workspaces.ts:339` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateSafeGitHttpsUrl()` | `ALLOWED_GIT_HOSTS.has()` | `src/apidacs/workspaces.ts:339` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateSafeGitHttpsUrl()` | `filter()` | `src/apidacs/workspaces.ts:339` | `CONFIRMED` |
| `FUNCTION_CALL` | `validateSafeGitHttpsUrl()` | `parsed.pathname.split()` | `src/apidacs/workspaces.ts:339` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `validateSafeGitHttpsUrl()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `filter()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `safeUrl.pathname.split()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `replace()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `stableId()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `safeUrl.toString()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `toString()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `Date.now()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `path.join()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `getManagedWorkspacesDir()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `ensureDir()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `path.dirname()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `safeSpawn()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `fs.existsSync()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `fs.rmSync()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `toISOString()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `loadWorkspaceCatalog()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `cat.workspaces.push()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `importGitRepoAsWorkspace()` | `saveWorkspaceCatalog()` | `src/apidacs/workspaces.ts:362` | `CONFIRMED` |
| `FUNCTION_CALL` | `deleteWorkspaceById()` | `loadWorkspaceCatalog()` | `src/apidacs/workspaces.ts:401` | `CONFIRMED` |
| `FUNCTION_CALL` | `deleteWorkspaceById()` | `cat.workspaces.find()` | `src/apidacs/workspaces.ts:401` | `CONFIRMED` |
| `FUNCTION_CALL` | `deleteWorkspaceById()` | `path.resolve()` | `src/apidacs/workspaces.ts:401` | `CONFIRMED` |
| `FUNCTION_CALL` | `deleteWorkspaceById()` | `getManagedWorkspacesDir()` | `src/apidacs/workspaces.ts:401` | `CONFIRMED` |
| `FUNCTION_CALL` | `deleteWorkspaceById()` | `resolvedTarget.startsWith()` | `src/apidacs/workspaces.ts:401` | `CONFIRMED` |
| `FUNCTION_CALL` | `deleteWorkspaceById()` | `fs.existsSync()` | `src/apidacs/workspaces.ts:401` | `CONFIRMED` |
| `FUNCTION_CALL` | `deleteWorkspaceById()` | `fs.rmSync()` | `src/apidacs/workspaces.ts:401` | `CONFIRMED` |
| `FUNCTION_CALL` | `deleteWorkspaceById()` | `cat.workspaces.filter()` | `src/apidacs/workspaces.ts:401` | `CONFIRMED` |
| `FUNCTION_CALL` | `deleteWorkspaceById()` | `saveWorkspaceCatalog()` | `src/apidacs/workspaces.ts:401` | `CONFIRMED` |
| `FUNCTION_CALL` | `AcceptanceView()` | `useState()` | `src/components/AcceptanceView.tsx:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `AcceptanceView()` | `setRunning()` | `src/components/AcceptanceView.tsx:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `AcceptanceView()` | `fetch()` | `src/components/AcceptanceView.tsx:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `AcceptanceView()` | `res.json()` | `src/components/AcceptanceView.tsx:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `AcceptanceView()` | `setSuite()` | `src/components/AcceptanceView.tsx:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `AcceptanceView()` | `suite.results.map()` | `src/components/AcceptanceView.tsx:5` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSuite()` | `setRunning()` | `src/components/AcceptanceView.tsx:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSuite()` | `fetch()` | `src/components/AcceptanceView.tsx:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSuite()` | `res.json()` | `src/components/AcceptanceView.tsx:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `runSuite()` | `setSuite()` | `src/components/AcceptanceView.tsx:9` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `useState()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `useEffect()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `then()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `Promise.all()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `fetch()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `r.json()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setVariables()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setFunctions()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setFeatures()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setEdges()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `impactTarget.trim()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `JSON.stringify()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `res.json()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setImpactResult()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `filter.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `map()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setSubTab()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setFilter()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `slice()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `variables.filter()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `includes()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `v.name.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `v.file_path.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `functions.filter()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `fn.name.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `fn.file_path.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `features.filter()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `ft.name.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `ft.file_path.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `edges.filter()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `e.source_label.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `e.target_label.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `e.edge_type.toLowerCase()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `setImpactTarget()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `String()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `ArchitectureView()` | `join()` | `src/components/ArchitectureView.tsx:55` | `CONFIRMED` |
| `FUNCTION_CALL` | `runImpact()` | `impactTarget.trim()` | `src/components/ArchitectureView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `runImpact()` | `fetch()` | `src/components/ArchitectureView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `runImpact()` | `JSON.stringify()` | `src/components/ArchitectureView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `runImpact()` | `res.json()` | `src/components/ArchitectureView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `runImpact()` | `setImpactResult()` | `src/components/ArchitectureView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `useState()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `useRef()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `useEffect()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `catch()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `then()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `fetch()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `res.json()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setMeta()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setSelectedModel()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `textToSend.trim()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setErrorMsg()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `Date.now()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `toLocaleTimeString()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `messages.map()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setMessages()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setInput()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setStreaming()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `JSON.stringify()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `response.json()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `response.body.getReader()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `reader.read()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `decoder.decode()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `buffer.split()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `events.pop()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `find()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `evt.split()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `l.startsWith()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `trim()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `line.slice()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `JSON.parse()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `prev.map()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `prev.filter()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `e.preventDefault()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `sendMessage()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setIncludeContext()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `setSelectedRoleId()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `map()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `STARTER_PROMPTS.map()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `ChatView()` | `input.trim()` | `src/components/ChatView.tsx:31` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `textToSend.trim()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `setErrorMsg()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `Date.now()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `toLocaleTimeString()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `messages.map()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `setMessages()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `setInput()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `setStreaming()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `fetch()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `JSON.stringify()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `catch()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `response.json()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `response.body.getReader()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `reader.read()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `decoder.decode()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `buffer.split()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `events.pop()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `find()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `evt.split()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `l.startsWith()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `trim()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `line.slice()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `JSON.parse()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `prev.map()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `sendMessage()` | `prev.filter()` | `src/components/ChatView.tsx:62` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSubmit()` | `e.preventDefault()` | `src/components/ChatView.tsx:150` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSubmit()` | `sendMessage()` | `src/components/ChatView.tsx:150` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `useState()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `fetch()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `res.json()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `setFiles()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `setValidation()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `setSelectedName()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `encodeURIComponent()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `setContent()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `useEffect()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `loadList()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `loadDoc()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `setRegenerating()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `files.map()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `DocsView()` | `toFixed()` | `src/components/DocsView.tsx:10` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadList()` | `fetch()` | `src/components/DocsView.tsx:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadList()` | `res.json()` | `src/components/DocsView.tsx:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadList()` | `setFiles()` | `src/components/DocsView.tsx:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadList()` | `setValidation()` | `src/components/DocsView.tsx:21` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDoc()` | `setSelectedName()` | `src/components/DocsView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDoc()` | `fetch()` | `src/components/DocsView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDoc()` | `encodeURIComponent()` | `src/components/DocsView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDoc()` | `res.json()` | `src/components/DocsView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDoc()` | `setContent()` | `src/components/DocsView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `regenerate()` | `setRegenerating()` | `src/components/DocsView.tsx:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `regenerate()` | `fetch()` | `src/components/DocsView.tsx:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `regenerate()` | `loadList()` | `src/components/DocsView.tsx:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `regenerate()` | `loadDoc()` | `src/components/DocsView.tsx:40` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `useState()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `setBuilding()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `setBuildMsg()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `fetch()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `res.json()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `toFixed()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `onRefresh()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `setBuildingPkg()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `artifacts.targets.map()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `ExecutablesView()` | `CLI_REFERENCE.map()` | `src/components/ExecutablesView.tsx:23` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRebuildCli()` | `setBuilding()` | `src/components/ExecutablesView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRebuildCli()` | `setBuildMsg()` | `src/components/ExecutablesView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRebuildCli()` | `fetch()` | `src/components/ExecutablesView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRebuildCli()` | `res.json()` | `src/components/ExecutablesView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRebuildCli()` | `toFixed()` | `src/components/ExecutablesView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleRebuildCli()` | `onRefresh()` | `src/components/ExecutablesView.tsx:28` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleBuildInstallers()` | `setBuildingPkg()` | `src/components/ExecutablesView.tsx:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleBuildInstallers()` | `setBuildMsg()` | `src/components/ExecutablesView.tsx:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleBuildInstallers()` | `fetch()` | `src/components/ExecutablesView.tsx:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleBuildInstallers()` | `res.json()` | `src/components/ExecutablesView.tsx:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleBuildInstallers()` | `onRefresh()` | `src/components/ExecutablesView.tsx:47` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `useState()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `useEffect()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setSelectedId()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `findings.filter()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `search.trim()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `search.toLowerCase()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `includes()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `f.ruleId.toLowerCase()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `f.filePath.toLowerCase()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `toLowerCase()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `f.message.toLowerCase()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setLoadingDetail()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setActionError()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setPendingConfirmation()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setConfirmChecked()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `fetch()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `encodeURIComponent()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `res.json()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setDetail()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setClassificationChoice()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setDispositionChoice()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `loadDetail()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setActionStatus()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `onRequestLevel3Unlock()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `JSON.stringify()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `onRefresh()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setAutoResult()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setAutoBusy()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `runAction()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setSearch()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `map()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setStateFilter()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `tab.charAt()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `tab.slice()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `filtered.map()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `severityColor()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `Boolean()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `proposals.some()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `executions.some()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `steps.map()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `autoResult.steps.map()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `recPriorityTone()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `triggerFindingMove()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.recommendations.alternatives.map()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.detailedInvestigation.sourceContext.fileSha256.slice()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.detailedInvestigation.sourceContext.lines.map()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.detailedInvestigation.upstreamDependencies.map()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.detailedInvestigation.downstreamDependencies.map()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.detailedInvestigation.possibleCommonCauses.map()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.detailedInvestigation.relatedFindings.slice()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.detailedInvestigation.explanatoryRemediation.recommendedSteps.map()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.evidence.map()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `String()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setRationaleInput()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `runAutoEndpoint()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setProposedChanges()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.plans.map()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `setApproverName()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.verificationResults.map()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `Number()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.closures.map()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `FindingsView()` | `detail.history.map()` | `src/components/FindingsView.tsx:74` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `setLoadingDetail()` | `src/components/FindingsView.tsx:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `setActionError()` | `src/components/FindingsView.tsx:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `setPendingConfirmation()` | `src/components/FindingsView.tsx:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `setConfirmChecked()` | `src/components/FindingsView.tsx:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `fetch()` | `src/components/FindingsView.tsx:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `encodeURIComponent()` | `src/components/FindingsView.tsx:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `res.json()` | `src/components/FindingsView.tsx:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `setDetail()` | `src/components/FindingsView.tsx:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `setClassificationChoice()` | `src/components/FindingsView.tsx:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDetail()` | `setDispositionChoice()` | `src/components/FindingsView.tsx:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `setActionError()` | `src/components/FindingsView.tsx:159` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `setActionStatus()` | `src/components/FindingsView.tsx:159` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `onRequestLevel3Unlock()` | `src/components/FindingsView.tsx:159` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `fetch()` | `src/components/FindingsView.tsx:159` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `JSON.stringify()` | `src/components/FindingsView.tsx:159` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `res.json()` | `src/components/FindingsView.tsx:159` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `setPendingConfirmation()` | `src/components/FindingsView.tsx:159` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `setConfirmChecked()` | `src/components/FindingsView.tsx:159` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `onRefresh()` | `src/components/FindingsView.tsx:159` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAction()` | `loadDetail()` | `src/components/FindingsView.tsx:159` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoEndpoint()` | `setActionError()` | `src/components/FindingsView.tsx:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoEndpoint()` | `setActionStatus()` | `src/components/FindingsView.tsx:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoEndpoint()` | `setAutoResult()` | `src/components/FindingsView.tsx:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoEndpoint()` | `onRequestLevel3Unlock()` | `src/components/FindingsView.tsx:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoEndpoint()` | `setAutoBusy()` | `src/components/FindingsView.tsx:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoEndpoint()` | `fetch()` | `src/components/FindingsView.tsx:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoEndpoint()` | `JSON.stringify()` | `src/components/FindingsView.tsx:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoEndpoint()` | `res.json()` | `src/components/FindingsView.tsx:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoEndpoint()` | `setPendingConfirmation()` | `src/components/FindingsView.tsx:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoEndpoint()` | `setConfirmChecked()` | `src/components/FindingsView.tsx:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoEndpoint()` | `onRefresh()` | `src/components/FindingsView.tsx:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoEndpoint()` | `loadDetail()` | `src/components/FindingsView.tsx:202` | `CONFIRMED` |
| `FUNCTION_CALL` | `triggerFindingMove()` | `setActionError()` | `src/components/FindingsView.tsx:243` | `CONFIRMED` |
| `FUNCTION_CALL` | `triggerFindingMove()` | `setAutoResult()` | `src/components/FindingsView.tsx:243` | `CONFIRMED` |
| `FUNCTION_CALL` | `triggerFindingMove()` | `onRequestLevel3Unlock()` | `src/components/FindingsView.tsx:243` | `CONFIRMED` |
| `FUNCTION_CALL` | `triggerFindingMove()` | `runAction()` | `src/components/FindingsView.tsx:243` | `CONFIRMED` |
| `FUNCTION_CALL` | `triggerFindingMove()` | `encodeURIComponent()` | `src/components/FindingsView.tsx:243` | `CONFIRMED` |
| `FUNCTION_CALL` | `triggerFindingMove()` | `setConfirmChecked()` | `src/components/FindingsView.tsx:243` | `CONFIRMED` |
| `FUNCTION_CALL` | `triggerFindingMove()` | `setPendingConfirmation()` | `src/components/FindingsView.tsx:243` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `useState()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `decisionTone()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `setBatchError()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `setBatchResult()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `setBatchBusy()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `fetch()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `JSON.stringify()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `res.json()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `setBatchConfirmMove()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `setBatchConfirmChecked()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `onRefresh()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `onOpenFinding()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `onNavigate()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `onRunLiveScan()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `onModeChange()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `filter()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `Object.values()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `priorityStyle()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `executeMove()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `runAutoBatch()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `batchResult.results.map()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `recommendations.suggestions.map()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `onSwitchWorkspace()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `workspaces.map()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `map()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `m.charAt()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `toLowerCase()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `m.slice()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `compliance.blockingReasons.map()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `compliance.reviewRequiredReasons.map()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `scanConfig.includedPaths.join()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `metrics.map()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `Object.keys()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `Object.entries()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `OverviewView()` | `recentScans.map()` | `src/components/OverviewView.tsx:80` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoBatch()` | `setBatchError()` | `src/components/OverviewView.tsx:113` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoBatch()` | `setBatchResult()` | `src/components/OverviewView.tsx:113` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoBatch()` | `setBatchBusy()` | `src/components/OverviewView.tsx:113` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoBatch()` | `fetch()` | `src/components/OverviewView.tsx:113` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoBatch()` | `JSON.stringify()` | `src/components/OverviewView.tsx:113` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoBatch()` | `res.json()` | `src/components/OverviewView.tsx:113` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoBatch()` | `setBatchConfirmMove()` | `src/components/OverviewView.tsx:113` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoBatch()` | `setBatchConfirmChecked()` | `src/components/OverviewView.tsx:113` | `CONFIRMED` |
| `FUNCTION_CALL` | `runAutoBatch()` | `onRefresh()` | `src/components/OverviewView.tsx:113` | `CONFIRMED` |
| `FUNCTION_CALL` | `executeMove()` | `setBatchError()` | `src/components/OverviewView.tsx:155` | `CONFIRMED` |
| `FUNCTION_CALL` | `executeMove()` | `onOpenFinding()` | `src/components/OverviewView.tsx:155` | `CONFIRMED` |
| `FUNCTION_CALL` | `executeMove()` | `onNavigate()` | `src/components/OverviewView.tsx:155` | `CONFIRMED` |
| `FUNCTION_CALL` | `executeMove()` | `setBatchConfirmChecked()` | `src/components/OverviewView.tsx:155` | `CONFIRMED` |
| `FUNCTION_CALL` | `executeMove()` | `setBatchConfirmMove()` | `src/components/OverviewView.tsx:155` | `CONFIRMED` |
| `FUNCTION_CALL` | `executeMove()` | `onRunLiveScan()` | `src/components/OverviewView.tsx:155` | `CONFIRMED` |
| `FUNCTION_CALL` | `executeMove()` | `onModeChange()` | `src/components/OverviewView.tsx:155` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `useState()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `useCallback()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `setLoading()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `params.set()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `search.trim()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `fetch()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `params.toString()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `res.json()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `setScans()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `setLogs()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `useEffect()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `loadLogs()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `activeSourceLogs.filter()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `search.toLowerCase()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `includes()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `entry.message.toLowerCase()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `toLowerCase()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `entry.phase.toLowerCase()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `displayedLogs.filter()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `displayedLogs.reduce()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `JSON.stringify()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `join()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `displayedLogs.map()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `URL.createObjectURL()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `document.createElement()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `a.click()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `URL.revokeObjectURL()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `exportLogs()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `onRunLiveScan()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `setSelectedScanId()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `scans.map()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `setPhaseFilter()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `PHASES.map()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `setLevelFilter()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `LEVELS.map()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `setSearch()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `Boolean()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `Object.keys()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `expandedSeqs.has()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `slice()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `entry.timestamp.replace()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `levelClass()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `next.delete()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `next.add()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `ProcessingLogsView()` | `setExpandedSeqs()` | `src/components/ProcessingLogsView.tsx:48` | `CONFIRMED` |
| `FUNCTION_CALL` | `exportLogs()` | `JSON.stringify()` | `src/components/ProcessingLogsView.tsx:110` | `CONFIRMED` |
| `FUNCTION_CALL` | `exportLogs()` | `join()` | `src/components/ProcessingLogsView.tsx:110` | `CONFIRMED` |
| `FUNCTION_CALL` | `exportLogs()` | `displayedLogs.map()` | `src/components/ProcessingLogsView.tsx:110` | `CONFIRMED` |
| `FUNCTION_CALL` | `exportLogs()` | `URL.createObjectURL()` | `src/components/ProcessingLogsView.tsx:110` | `CONFIRMED` |
| `FUNCTION_CALL` | `exportLogs()` | `document.createElement()` | `src/components/ProcessingLogsView.tsx:110` | `CONFIRMED` |
| `FUNCTION_CALL` | `exportLogs()` | `a.click()` | `src/components/ProcessingLogsView.tsx:110` | `CONFIRMED` |
| `FUNCTION_CALL` | `exportLogs()` | `URL.revokeObjectURL()` | `src/components/ProcessingLogsView.tsx:110` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `useState()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `useCallback()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `Promise.all()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `fetch()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `cfgRes.json()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `setConfig()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `setPresets()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `setSupportedExts()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `treeRes.json()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `setTree()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `map()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `slice()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `filter()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `setExpandedDirs()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `setErrorMsg()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `useEffect()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `loadAll()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `setSaving()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `setStatusMsg()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `JSON.stringify()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `res.json()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `onRefresh()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `setRunning()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `saveConfig()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `onRunConfiguredScan()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `newPresetName.trim()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `Date.now()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `toISOString()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `setNewPresetName()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `config.includedPaths.includes()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `config.includedPaths.filter()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `config.extensions.includes()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `config.extensions.filter()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `newExclusion.trim()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `config.excludedPatterns.includes()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `setNewExclusion()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `nodes.map()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `expandedDirs.has()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `next.delete()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `next.add()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `togglePathIncluded()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `renderTreeNodes()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `join()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `handleSaveAndScan()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `presets.map()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `applyBuiltInPreset()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `config.customPresets.map()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `config.customPresets.filter()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `config.includedPaths.join()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `supportedExts.map()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `toggleExtension()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `config.excludedPatterns.map()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `config.excludedPatterns.filter()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `ScanConfigView()` | `Number()` | `src/components/ScanConfigView.tsx:29` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveConfig()` | `setSaving()` | `src/components/ScanConfigView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveConfig()` | `setErrorMsg()` | `src/components/ScanConfigView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveConfig()` | `setStatusMsg()` | `src/components/ScanConfigView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveConfig()` | `fetch()` | `src/components/ScanConfigView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveConfig()` | `JSON.stringify()` | `src/components/ScanConfigView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveConfig()` | `res.json()` | `src/components/ScanConfigView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveConfig()` | `setConfig()` | `src/components/ScanConfigView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveConfig()` | `onRefresh()` | `src/components/ScanConfigView.tsx:79` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSaveAndScan()` | `setRunning()` | `src/components/ScanConfigView.tsx:101` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSaveAndScan()` | `saveConfig()` | `src/components/ScanConfigView.tsx:101` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSaveAndScan()` | `onRunConfiguredScan()` | `src/components/ScanConfigView.tsx:101` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyBuiltInPreset()` | `setConfig()` | `src/components/ScanConfigView.tsx:112` | `CONFIRMED` |
| `FUNCTION_CALL` | `applyBuiltInPreset()` | `setStatusMsg()` | `src/components/ScanConfigView.tsx:112` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveCustomPreset()` | `newPresetName.trim()` | `src/components/ScanConfigView.tsx:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveCustomPreset()` | `Date.now()` | `src/components/ScanConfigView.tsx:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveCustomPreset()` | `toISOString()` | `src/components/ScanConfigView.tsx:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveCustomPreset()` | `setNewPresetName()` | `src/components/ScanConfigView.tsx:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `saveCustomPreset()` | `saveConfig()` | `src/components/ScanConfigView.tsx:127` | `CONFIRMED` |
| `FUNCTION_CALL` | `togglePathIncluded()` | `config.includedPaths.includes()` | `src/components/ScanConfigView.tsx:146` | `CONFIRMED` |
| `FUNCTION_CALL` | `togglePathIncluded()` | `config.includedPaths.filter()` | `src/components/ScanConfigView.tsx:146` | `CONFIRMED` |
| `FUNCTION_CALL` | `togglePathIncluded()` | `setConfig()` | `src/components/ScanConfigView.tsx:146` | `CONFIRMED` |
| `FUNCTION_CALL` | `toggleExtension()` | `config.extensions.includes()` | `src/components/ScanConfigView.tsx:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `toggleExtension()` | `config.extensions.filter()` | `src/components/ScanConfigView.tsx:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `toggleExtension()` | `setConfig()` | `src/components/ScanConfigView.tsx:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `addExclusion()` | `newExclusion.trim()` | `src/components/ScanConfigView.tsx:169` | `CONFIRMED` |
| `FUNCTION_CALL` | `addExclusion()` | `config.excludedPatterns.includes()` | `src/components/ScanConfigView.tsx:169` | `CONFIRMED` |
| `FUNCTION_CALL` | `addExclusion()` | `setConfig()` | `src/components/ScanConfigView.tsx:169` | `CONFIRMED` |
| `FUNCTION_CALL` | `addExclusion()` | `setNewExclusion()` | `src/components/ScanConfigView.tsx:169` | `CONFIRMED` |
| `FUNCTION_CALL` | `renderTreeNodes()` | `nodes.map()` | `src/components/ScanConfigView.tsx:182` | `CONFIRMED` |
| `FUNCTION_CALL` | `renderTreeNodes()` | `config.includedPaths.includes()` | `src/components/ScanConfigView.tsx:182` | `CONFIRMED` |
| `FUNCTION_CALL` | `renderTreeNodes()` | `expandedDirs.has()` | `src/components/ScanConfigView.tsx:182` | `CONFIRMED` |
| `FUNCTION_CALL` | `renderTreeNodes()` | `next.delete()` | `src/components/ScanConfigView.tsx:182` | `CONFIRMED` |
| `FUNCTION_CALL` | `renderTreeNodes()` | `next.add()` | `src/components/ScanConfigView.tsx:182` | `CONFIRMED` |
| `FUNCTION_CALL` | `renderTreeNodes()` | `setExpandedDirs()` | `src/components/ScanConfigView.tsx:182` | `CONFIRMED` |
| `FUNCTION_CALL` | `renderTreeNodes()` | `togglePathIncluded()` | `src/components/ScanConfigView.tsx:182` | `CONFIRMED` |
| `FUNCTION_CALL` | `renderTreeNodes()` | `renderTreeNodes()` | `src/components/ScanConfigView.tsx:182` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `useState()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `e.preventDefault()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `setErrorMsg()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `bootstrapToken.trim()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `passcode.trim()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `setSubmitting()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `fetch()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `JSON.stringify()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `operatorName.trim()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `res.json()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `setPasscode()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `setConfirmPasscode()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `setBootstrapToken()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `onAuthenticated()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `onLocked()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `map()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `tier.name.replace()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `toLocaleTimeString()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `handleLockNow()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `setOperatorName()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `status.recentAudit.map()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `slice()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `SecurityGateModal()` | `evt.createdAt.replace()` | `src/components/SecurityGateModal.tsx:15` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleClaim()` | `e.preventDefault()` | `src/components/SecurityGateModal.tsx:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleClaim()` | `setErrorMsg()` | `src/components/SecurityGateModal.tsx:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleClaim()` | `bootstrapToken.trim()` | `src/components/SecurityGateModal.tsx:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleClaim()` | `passcode.trim()` | `src/components/SecurityGateModal.tsx:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleClaim()` | `setSubmitting()` | `src/components/SecurityGateModal.tsx:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleClaim()` | `fetch()` | `src/components/SecurityGateModal.tsx:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleClaim()` | `JSON.stringify()` | `src/components/SecurityGateModal.tsx:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleClaim()` | `operatorName.trim()` | `src/components/SecurityGateModal.tsx:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleClaim()` | `res.json()` | `src/components/SecurityGateModal.tsx:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleClaim()` | `setPasscode()` | `src/components/SecurityGateModal.tsx:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleClaim()` | `setConfirmPasscode()` | `src/components/SecurityGateModal.tsx:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleClaim()` | `setBootstrapToken()` | `src/components/SecurityGateModal.tsx:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleClaim()` | `onAuthenticated()` | `src/components/SecurityGateModal.tsx:37` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleUnlock()` | `e.preventDefault()` | `src/components/SecurityGateModal.tsx:76` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleUnlock()` | `setErrorMsg()` | `src/components/SecurityGateModal.tsx:76` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleUnlock()` | `passcode.trim()` | `src/components/SecurityGateModal.tsx:76` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleUnlock()` | `setSubmitting()` | `src/components/SecurityGateModal.tsx:76` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleUnlock()` | `fetch()` | `src/components/SecurityGateModal.tsx:76` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleUnlock()` | `JSON.stringify()` | `src/components/SecurityGateModal.tsx:76` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleUnlock()` | `operatorName.trim()` | `src/components/SecurityGateModal.tsx:76` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleUnlock()` | `res.json()` | `src/components/SecurityGateModal.tsx:76` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleUnlock()` | `setPasscode()` | `src/components/SecurityGateModal.tsx:76` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleUnlock()` | `onAuthenticated()` | `src/components/SecurityGateModal.tsx:76` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleLockNow()` | `setSubmitting()` | `src/components/SecurityGateModal.tsx:98` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleLockNow()` | `setErrorMsg()` | `src/components/SecurityGateModal.tsx:98` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleLockNow()` | `fetch()` | `src/components/SecurityGateModal.tsx:98` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleLockNow()` | `res.json()` | `src/components/SecurityGateModal.tsx:98` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleLockNow()` | `onLocked()` | `src/components/SecurityGateModal.tsx:98` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `useState()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `setError()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `setNotice()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `onRequestLevel3Unlock()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `setBusy()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `fetch()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `JSON.stringify()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `res.json()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `setPendingConfirm()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `setConfirmChecked()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `onChanged()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `callFixApi()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `encodeURIComponent()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `pendingConfirm.execution.affectedFiles.join()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `pendingConfirm.proposal.affectedFiles.join()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `proposals.map()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `riskStyle()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `Math.round()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `prop.affectedFiles.join()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `prop.potentialSideEffects.map()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `prop.dependentComponents.join()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `prop.changes.map()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `chg.hunks.map()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `hunk.lines.map()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `prop.validationResult.checks.map()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `setRejectReason()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `executions.map()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `exec.affectedFiles.join()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `exec.verificationReport.newlyIntroducedIssues.map()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `SuggestedFixesPanel()` | `history.map()` | `src/components/SuggestedFixesPanel.tsx:49` | `CONFIRMED` |
| `FUNCTION_CALL` | `callFixApi()` | `setError()` | `src/components/SuggestedFixesPanel.tsx:69` | `CONFIRMED` |
| `FUNCTION_CALL` | `callFixApi()` | `setNotice()` | `src/components/SuggestedFixesPanel.tsx:69` | `CONFIRMED` |
| `FUNCTION_CALL` | `callFixApi()` | `onRequestLevel3Unlock()` | `src/components/SuggestedFixesPanel.tsx:69` | `CONFIRMED` |
| `FUNCTION_CALL` | `callFixApi()` | `setBusy()` | `src/components/SuggestedFixesPanel.tsx:69` | `CONFIRMED` |
| `FUNCTION_CALL` | `callFixApi()` | `fetch()` | `src/components/SuggestedFixesPanel.tsx:69` | `CONFIRMED` |
| `FUNCTION_CALL` | `callFixApi()` | `JSON.stringify()` | `src/components/SuggestedFixesPanel.tsx:69` | `CONFIRMED` |
| `FUNCTION_CALL` | `callFixApi()` | `res.json()` | `src/components/SuggestedFixesPanel.tsx:69` | `CONFIRMED` |
| `FUNCTION_CALL` | `callFixApi()` | `setPendingConfirm()` | `src/components/SuggestedFixesPanel.tsx:69` | `CONFIRMED` |
| `FUNCTION_CALL` | `callFixApi()` | `setConfirmChecked()` | `src/components/SuggestedFixesPanel.tsx:69` | `CONFIRMED` |
| `FUNCTION_CALL` | `callFixApi()` | `onChanged()` | `src/components/SuggestedFixesPanel.tsx:69` | `CONFIRMED` |
| `FUNCTION_CALL` | `formatBytes()` | `Number.isFinite()` | `src/components/WorkspacesView.tsx:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `formatBytes()` | `toFixed()` | `src/components/WorkspacesView.tsx:46` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `useState()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `useRef()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `useCallback()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `fetch()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `res.json()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `setDrives()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `loadDirectory()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `setBrowseError()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `encodeURIComponent()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `setBrowse()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `setManualPath()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `useEffect()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `loadDrives()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `Array.from()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `filter()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `rel.split()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `parts.some()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `SKIP_UPLOAD_SEGMENTS.has()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `file.name.lastIndexOf()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `toLowerCase()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `file.name.slice()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `ALLOWED_UPLOAD_EXTS.has()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `file.text()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `join()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `parts.slice()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `collected.push()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `setPendingFiles()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `uploadName.trim()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `setUploadName()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `setErrorMsg()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `processBrowserFileList()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `e.preventDefault()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `setIsDragging()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `setStatusMsg()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `setBusyMsg()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `JSON.stringify()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `pendingFiles.map()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `onRefresh()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `gitUrl.trim()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `gitName.trim()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `setGitUrl()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `setGitName()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `onRequestLevel3Unlock()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `setPendingDeleteId()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `onNavigate()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `workspaces.map()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `handleSwitchWorkspace()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `handleDeleteWorkspace()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `setImportTab()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `setAutoScanOnImport()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `Boolean()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `handleImportUploadedFiles()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `map()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `pendingFiles.slice()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `formatBytes()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `drives.map()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `handleImportHostPath()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `browse.projectMarkers.join()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `browse.entries.map()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `WorkspacesView()` | `handleImportGitRepo()` | `src/components/WorkspacesView.tsx:54` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDirectory()` | `setBrowseError()` | `src/components/WorkspacesView.tsx:99` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDirectory()` | `fetch()` | `src/components/WorkspacesView.tsx:99` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDirectory()` | `encodeURIComponent()` | `src/components/WorkspacesView.tsx:99` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDirectory()` | `res.json()` | `src/components/WorkspacesView.tsx:99` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDirectory()` | `setBrowse()` | `src/components/WorkspacesView.tsx:99` | `CONFIRMED` |
| `FUNCTION_CALL` | `loadDirectory()` | `setManualPath()` | `src/components/WorkspacesView.tsx:99` | `CONFIRMED` |
| `FUNCTION_CALL` | `processBrowserFileList()` | `Array.from()` | `src/components/WorkspacesView.tsx:119` | `CONFIRMED` |
| `FUNCTION_CALL` | `processBrowserFileList()` | `filter()` | `src/components/WorkspacesView.tsx:119` | `CONFIRMED` |
| `FUNCTION_CALL` | `processBrowserFileList()` | `rel.split()` | `src/components/WorkspacesView.tsx:119` | `CONFIRMED` |
| `FUNCTION_CALL` | `processBrowserFileList()` | `parts.some()` | `src/components/WorkspacesView.tsx:119` | `CONFIRMED` |
| `FUNCTION_CALL` | `processBrowserFileList()` | `SKIP_UPLOAD_SEGMENTS.has()` | `src/components/WorkspacesView.tsx:119` | `CONFIRMED` |
| `FUNCTION_CALL` | `processBrowserFileList()` | `file.name.lastIndexOf()` | `src/components/WorkspacesView.tsx:119` | `CONFIRMED` |
| `FUNCTION_CALL` | `processBrowserFileList()` | `toLowerCase()` | `src/components/WorkspacesView.tsx:119` | `CONFIRMED` |
| `FUNCTION_CALL` | `processBrowserFileList()` | `file.name.slice()` | `src/components/WorkspacesView.tsx:119` | `CONFIRMED` |
| `FUNCTION_CALL` | `processBrowserFileList()` | `ALLOWED_UPLOAD_EXTS.has()` | `src/components/WorkspacesView.tsx:119` | `CONFIRMED` |
| `FUNCTION_CALL` | `processBrowserFileList()` | `file.text()` | `src/components/WorkspacesView.tsx:119` | `CONFIRMED` |
| `FUNCTION_CALL` | `processBrowserFileList()` | `join()` | `src/components/WorkspacesView.tsx:119` | `CONFIRMED` |
| `FUNCTION_CALL` | `processBrowserFileList()` | `parts.slice()` | `src/components/WorkspacesView.tsx:119` | `CONFIRMED` |
| `FUNCTION_CALL` | `processBrowserFileList()` | `collected.push()` | `src/components/WorkspacesView.tsx:119` | `CONFIRMED` |
| `FUNCTION_CALL` | `processBrowserFileList()` | `setPendingFiles()` | `src/components/WorkspacesView.tsx:119` | `CONFIRMED` |
| `FUNCTION_CALL` | `processBrowserFileList()` | `uploadName.trim()` | `src/components/WorkspacesView.tsx:119` | `CONFIRMED` |
| `FUNCTION_CALL` | `processBrowserFileList()` | `setUploadName()` | `src/components/WorkspacesView.tsx:119` | `CONFIRMED` |
| `FUNCTION_CALL` | `processBrowserFileList()` | `setErrorMsg()` | `src/components/WorkspacesView.tsx:119` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleFolderInputChange()` | `processBrowserFileList()` | `src/components/WorkspacesView.tsx:160` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleDrop()` | `e.preventDefault()` | `src/components/WorkspacesView.tsx:166` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleDrop()` | `setIsDragging()` | `src/components/WorkspacesView.tsx:166` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleDrop()` | `processBrowserFileList()` | `src/components/WorkspacesView.tsx:166` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportUploadedFiles()` | `setErrorMsg()` | `src/components/WorkspacesView.tsx:174` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportUploadedFiles()` | `setStatusMsg()` | `src/components/WorkspacesView.tsx:174` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportUploadedFiles()` | `setBusyMsg()` | `src/components/WorkspacesView.tsx:174` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportUploadedFiles()` | `fetch()` | `src/components/WorkspacesView.tsx:174` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportUploadedFiles()` | `JSON.stringify()` | `src/components/WorkspacesView.tsx:174` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportUploadedFiles()` | `uploadName.trim()` | `src/components/WorkspacesView.tsx:174` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportUploadedFiles()` | `pendingFiles.map()` | `src/components/WorkspacesView.tsx:174` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportUploadedFiles()` | `res.json()` | `src/components/WorkspacesView.tsx:174` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportUploadedFiles()` | `setPendingFiles()` | `src/components/WorkspacesView.tsx:174` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportUploadedFiles()` | `setUploadName()` | `src/components/WorkspacesView.tsx:174` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportUploadedFiles()` | `onRefresh()` | `src/components/WorkspacesView.tsx:174` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportHostPath()` | `setErrorMsg()` | `src/components/WorkspacesView.tsx:204` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportHostPath()` | `setStatusMsg()` | `src/components/WorkspacesView.tsx:204` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportHostPath()` | `setBusyMsg()` | `src/components/WorkspacesView.tsx:204` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportHostPath()` | `fetch()` | `src/components/WorkspacesView.tsx:204` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportHostPath()` | `JSON.stringify()` | `src/components/WorkspacesView.tsx:204` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportHostPath()` | `res.json()` | `src/components/WorkspacesView.tsx:204` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportHostPath()` | `onRefresh()` | `src/components/WorkspacesView.tsx:204` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportGitRepo()` | `gitUrl.trim()` | `src/components/WorkspacesView.tsx:232` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportGitRepo()` | `setErrorMsg()` | `src/components/WorkspacesView.tsx:232` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportGitRepo()` | `setStatusMsg()` | `src/components/WorkspacesView.tsx:232` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportGitRepo()` | `setBusyMsg()` | `src/components/WorkspacesView.tsx:232` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportGitRepo()` | `fetch()` | `src/components/WorkspacesView.tsx:232` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportGitRepo()` | `JSON.stringify()` | `src/components/WorkspacesView.tsx:232` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportGitRepo()` | `gitName.trim()` | `src/components/WorkspacesView.tsx:232` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportGitRepo()` | `res.json()` | `src/components/WorkspacesView.tsx:232` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportGitRepo()` | `setGitUrl()` | `src/components/WorkspacesView.tsx:232` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportGitRepo()` | `setGitName()` | `src/components/WorkspacesView.tsx:232` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleImportGitRepo()` | `onRefresh()` | `src/components/WorkspacesView.tsx:232` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSwitchWorkspace()` | `setErrorMsg()` | `src/components/WorkspacesView.tsx:262` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSwitchWorkspace()` | `setBusyMsg()` | `src/components/WorkspacesView.tsx:262` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSwitchWorkspace()` | `fetch()` | `src/components/WorkspacesView.tsx:262` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSwitchWorkspace()` | `JSON.stringify()` | `src/components/WorkspacesView.tsx:262` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSwitchWorkspace()` | `res.json()` | `src/components/WorkspacesView.tsx:262` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleSwitchWorkspace()` | `onRefresh()` | `src/components/WorkspacesView.tsx:262` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleDeleteWorkspace()` | `onRequestLevel3Unlock()` | `src/components/WorkspacesView.tsx:281` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleDeleteWorkspace()` | `setErrorMsg()` | `src/components/WorkspacesView.tsx:281` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleDeleteWorkspace()` | `fetch()` | `src/components/WorkspacesView.tsx:281` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleDeleteWorkspace()` | `encodeURIComponent()` | `src/components/WorkspacesView.tsx:281` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleDeleteWorkspace()` | `JSON.stringify()` | `src/components/WorkspacesView.tsx:281` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleDeleteWorkspace()` | `res.json()` | `src/components/WorkspacesView.tsx:281` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleDeleteWorkspace()` | `setPendingDeleteId()` | `src/components/WorkspacesView.tsx:281` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleDeleteWorkspace()` | `setStatusMsg()` | `src/components/WorkspacesView.tsx:281` | `CONFIRMED` |
| `FUNCTION_CALL` | `handleDeleteWorkspace()` | `onRefresh()` | `src/components/WorkspacesView.tsx:281` | `CONFIRMED` |
| `UI_TO_BACKEND` | `App <button onClick>@296` | `GET /api/security/status` | `src/App.tsx:296` | `CONFIRMED` |
| `UI_TO_BACKEND` | `App <button onClick>@318` | `GET /api/security/status` | `src/App.tsx:318` | `CONFIRMED` |
| `UI_TO_BACKEND` | `App <button onClick>@342` | `GET /api/security/status` | `src/App.tsx:342` | `CONFIRMED` |
| `UI_TO_BACKEND` | `App <select onChange>@363` | `GET /api/security/status` | `src/App.tsx:363` | `CONFIRMED` |
| `UI_TO_BACKEND` | `App <button onClick>@396` | `GET /api/security/status` | `src/App.tsx:396` | `CONFIRMED` |
| `UI_TO_BACKEND` | `App <button onClick>@415` | `GET /api/security/status` | `src/App.tsx:415` | `CONFIRMED` |
| `UI_TO_BACKEND` | `AcceptanceView <button onClick>@31` | `POST /api/selftest` | `src/components/AcceptanceView.tsx:31` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ArchitectureView <button onClick>@105` | `GET /api/variables` | `src/components/ArchitectureView.tsx:105` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ArchitectureView <input onChange>@123` | `GET /api/variables` | `src/components/ArchitectureView.tsx:123` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ArchitectureView <input onChange>@307` | `GET /api/variables` | `src/components/ArchitectureView.tsx:307` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ArchitectureView <button onClick>@314` | `GET /api/variables` | `src/components/ArchitectureView.tsx:314` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <input onChange>@171` | `GET /api/chat/meta` | `src/components/ChatView.tsx:171` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <button onClick>@180` | `GET /api/chat/meta` | `src/components/ChatView.tsx:180` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <select onChange>@200` | `GET /api/chat/meta` | `src/components/ChatView.tsx:200` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <select onChange>@235` | `GET /api/chat/meta` | `src/components/ChatView.tsx:235` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <button onClick>@277` | `GET /api/chat/meta` | `src/components/ChatView.tsx:277` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <form onSubmit>@344` | `GET /api/chat/meta` | `src/components/ChatView.tsx:344` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ChatView <input onChange>@346` | `GET /api/chat/meta` | `src/components/ChatView.tsx:346` | `CONFIRMED` |
| `UI_TO_BACKEND` | `DocsView <button onClick>@70` | `GET /api/docs` | `src/components/DocsView.tsx:70` | `CONFIRMED` |
| `UI_TO_BACKEND` | `DocsView <button onClick>@83` | `GET /api/docs` | `src/components/DocsView.tsx:83` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ExecutablesView <button onClick>@101` | `POST /api/package/build` | `src/components/ExecutablesView.tsx:101` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ExecutablesView <button onClick>@110` | `POST /api/package/build` | `src/components/ExecutablesView.tsx:110` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <button onClick>@254` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:254` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <button onClick>@264` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:264` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <input onChange>@303` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:303` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <button onClick>@311` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:311` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <button onClick>@320` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:320` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <button onClick>@329` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:329` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <button onClick>@400` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:400` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <button onClick>@428` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:428` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <button onClick>@445` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:445` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <button onClick>@464` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:464` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <button onClick>@481` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:481` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <select onChange>@537` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:537` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <button onClick>@549` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:549` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <button onClick>@566` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:566` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <button onClick>@624` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:624` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <button onClick>@631` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:631` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <button onClick>@679` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:679` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <button onClick>@715` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:715` | `CONFIRMED` |
| `UI_TO_BACKEND` | `OverviewView <button onClick>@750` | `POST /api/remediation/auto-batch` | `src/components/OverviewView.tsx:750` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <button onClick>@194` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:194` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <button onClick>@210` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:210` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <button onClick>@270` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:270` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <button onClick>@279` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:279` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <input onChange>@311` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:311` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <button onClick>@318` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:318` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <button onClick>@334` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:334` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <button onClick>@360` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:360` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <button onClick>@371` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:371` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <button onClick>@399` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:399` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <button onClick>@410` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:410` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <button onClick>@443` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:443` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <button onClick>@464` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:464` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <input onChange>@484` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:484` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <button onClick>@491` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:491` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <button onClick>@501` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:501` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <input onChange>@536` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:536` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <input onChange>@555` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:555` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <input onChange>@563` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:563` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <input onChange>@571` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:571` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <input onChange>@579` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:579` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <select onChange>@593` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:593` | `CONFIRMED` |
| `UI_TO_BACKEND` | `ScanConfigView <input onChange>@607` | `POST /api/scan-config` | `src/components/ScanConfigView.tsx:607` | `CONFIRMED` |
| `UI_TO_BACKEND` | `SecurityGateModal <button onClick>@134` | `POST /api/security/claim` | `src/components/SecurityGateModal.tsx:134` | `CONFIRMED` |
| `UI_TO_BACKEND` | `SecurityGateModal <button onClick>@208` | `POST /api/security/claim` | `src/components/SecurityGateModal.tsx:208` | `CONFIRMED` |
| `UI_TO_BACKEND` | `SecurityGateModal <form onSubmit>@219` | `POST /api/security/claim` | `src/components/SecurityGateModal.tsx:219` | `CONFIRMED` |
| `UI_TO_BACKEND` | `SecurityGateModal <input onChange>@230` | `POST /api/security/claim` | `src/components/SecurityGateModal.tsx:230` | `CONFIRMED` |
| `UI_TO_BACKEND` | `SecurityGateModal <input onChange>@237` | `POST /api/security/claim` | `src/components/SecurityGateModal.tsx:237` | `CONFIRMED` |
| `UI_TO_BACKEND` | `SecurityGateModal <input onChange>@245` | `POST /api/security/claim` | `src/components/SecurityGateModal.tsx:245` | `CONFIRMED` |
| `UI_TO_BACKEND` | `SecurityGateModal <input onChange>@253` | `POST /api/security/claim` | `src/components/SecurityGateModal.tsx:253` | `CONFIRMED` |
| `UI_TO_BACKEND` | `SecurityGateModal <form onSubmit>@272` | `POST /api/security/claim` | `src/components/SecurityGateModal.tsx:272` | `CONFIRMED` |
| `UI_TO_BACKEND` | `SecurityGateModal <input onChange>@283` | `POST /api/security/claim` | `src/components/SecurityGateModal.tsx:283` | `CONFIRMED` |
| `UI_TO_BACKEND` | `SecurityGateModal <input onChange>@290` | `POST /api/security/claim` | `src/components/SecurityGateModal.tsx:290` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@347` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:347` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@354` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:354` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@399` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:399` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@408` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:408` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@419` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:419` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@426` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:426` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@435` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:435` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@464` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:464` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@476` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:476` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@488` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:488` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <input onChange>@503` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:503` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <input onChange>@538` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:538` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <input onChange>@546` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:546` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@553` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:553` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@561` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:561` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <input onChange>@579` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:579` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@592` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:592` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@599` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:599` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@639` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:639` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@652` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:652` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <input onChange>@666` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:666` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@673` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:673` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@680` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:680` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@700` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:700` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@719` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:719` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@726` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:726` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@743` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:743` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@767` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:767` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <input onChange>@792` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:792` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <input onChange>@799` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:799` | `CONFIRMED` |
| `UI_TO_BACKEND` | `WorkspacesView <button onClick>@807` | `GET /api/fs/drives` | `src/components/WorkspacesView.tsx:807` | `CONFIRMED` |
