# End-to-End Data Flow Map

## Variable Propagation Chains

| Variable | Stage | Passed To Calls | Destinations | Intended Consumer | Actual Consumer |
|---|---|---|---|---|---|
| `PACKAGE_NAME` (`install-linux.py`) | `UNRESOLVED` | none | none | unassigned | none |
| `FULL_NAME` (`install-linux.py`) | `READ` | none | none | unassigned | none |
| `VERSION` (`install-linux.py`) | `READ` | none | none | unassigned | none |
| `MIN_NODE` (`install-linux.py`) | `READ` | none | none | unassigned | none |
| `ICON_PNG` (`install-linux.py`) | `READ` | none | none | unassigned | none |
| `PACKAGE_NAME` (`install-macos.py`) | `UNRESOLVED` | none | none | unassigned | none |
| `FULL_NAME` (`install-macos.py`) | `READ` | none | none | unassigned | none |
| `VERSION` (`install-macos.py`) | `READ` | none | none | unassigned | none |
| `MIN_NODE` (`install-macos.py`) | `READ` | none | none | unassigned | none |
| `ICON_PNG` (`install-macos.py`) | `READ` | none | none | unassigned | none |
| `ICON_ICNS` (`install-macos.py`) | `UNRESOLVED` | none | none | unassigned | none |
| `PACKAGE_NAME` (`install-windows.py`) | `UNRESOLVED` | none | none | unassigned | none |
| `FULL_NAME` (`install-windows.py`) | `READ` | none | none | unassigned | none |
| `VERSION` (`install-windows.py`) | `READ` | none | none | unassigned | none |
| `MIN_NODE` (`install-windows.py`) | `READ` | none | none | unassigned | none |
| `ICON_PNG` (`install-windows.py`) | `READ` | none | none | unassigned | none |
| `ICON_ICO` (`install-windows.py`) | `READ` | none | none | unassigned | none |
| `PACKAGE_NAME` (`installers/linux/install.py`) | `UNRESOLVED` | none | none | unassigned | none |
| `FULL_NAME` (`installers/linux/install.py`) | `READ` | none | none | unassigned | none |
| `VERSION` (`installers/linux/install.py`) | `READ` | none | none | unassigned | none |
| `MIN_NODE` (`installers/linux/install.py`) | `READ` | none | none | unassigned | none |
| `ICON_PNG` (`installers/linux/install.py`) | `READ` | none | none | unassigned | none |
| `PACKAGE_NAME` (`installers/macos/install.py`) | `UNRESOLVED` | none | none | unassigned | none |
| `FULL_NAME` (`installers/macos/install.py`) | `READ` | none | none | unassigned | none |
| `VERSION` (`installers/macos/install.py`) | `READ` | none | none | unassigned | none |
| `MIN_NODE` (`installers/macos/install.py`) | `READ` | none | none | unassigned | none |
| `ICON_PNG` (`installers/macos/install.py`) | `READ` | none | none | unassigned | none |
| `ICON_ICNS` (`installers/macos/install.py`) | `UNRESOLVED` | none | none | unassigned | none |
| `PACKAGE_NAME` (`installers/windows/install.py`) | `UNRESOLVED` | none | none | unassigned | none |
| `FULL_NAME` (`installers/windows/install.py`) | `READ` | none | none | unassigned | none |
| `VERSION` (`installers/windows/install.py`) | `READ` | none | none | unassigned | none |
| `MIN_NODE` (`installers/windows/install.py`) | `READ` | none | none | unassigned | none |
| `ICON_PNG` (`installers/windows/install.py`) | `READ` | none | none | unassigned | none |
| `ICON_ICO` (`installers/windows/install.py`) | `READ` | none | none | unassigned | none |
| `__dirname` (`scripts/build-cli.mjs`) | `CONSUMED` | path.resolve | path.resolve@scripts/build-cli.mjs:8 | unassigned | path.resolve |
| `rootDir` (`scripts/build-cli.mjs`) | `CONSUMED` | path.join, path.join, path.join | path.join@scripts/build-cli.mjs:9, path.join@scripts/build-cli.mjs:62, path.join@scripts/build-cli.mjs:75 | unassigned | path.join |
| `outDir` (`scripts/build-cli.mjs`) | `CONSUMED` | path.join, path.join, path.join, fs.mkdirSync, path.join | path.join@scripts/build-cli.mjs:10, path.join@scripts/build-cli.mjs:11, path.join@scripts/build-cli.mjs:38 | unassigned | path.join |
| `outfile` (`scripts/build-cli.mjs`) | `CONSUMED` | fs.chmodSync, sha256File | fs.chmodSync@scripts/build-cli.mjs:91, sha256File@scripts/build-cli.mjs:95 | unassigned | fs.chmodSync |
| `checksumFile` (`scripts/build-cli.mjs`) | `CONSUMED` | fs.existsSync, fs.readFileSync, fs.writeFileSync | fs.existsSync@scripts/build-cli.mjs:18, fs.readFileSync@scripts/build-cli.mjs:23, fs.writeFileSync@scripts/build-cli.mjs:98 | unassigned | fs.existsSync |
| `lines` (`scripts/build-cli.mjs`) | `READ` | none | none | unassigned | none |
| `line` (`scripts/build-cli.mjs`) | `READ` | none | none | unassigned | none |
| `match` (`scripts/build-cli.mjs`) | `READ` | none | none | unassigned | none |
| `target` (`scripts/build-cli.mjs`) | `CONSUMED` | fs.existsSync, sha256File | fs.existsSync@scripts/build-cli.mjs:39, sha256File@scripts/build-cli.mjs:43 | unassigned | fs.existsSync |
| `actual` (`scripts/build-cli.mjs`) | `READ` | none | none | unassigned | none |
| `serverOutfile` (`scripts/build-cli.mjs`) | `CONSUMED` | fs.chmodSync, sha256File | fs.chmodSync@scripts/build-cli.mjs:92, sha256File@scripts/build-cli.mjs:96 | unassigned | fs.chmodSync |
| `digest` (`scripts/build-cli.mjs`) | `READ` | none | none | unassigned | none |
| `serverDigest` (`scripts/build-cli.mjs`) | `READ` | none | none | unassigned | none |
| `__dirname` (`scripts/build-installers.mjs`) | `CONSUMED` | path.resolve | path.resolve@scripts/build-installers.mjs:8 | unassigned | path.resolve |
| `rootDir` (`scripts/build-installers.mjs`) | `CONSUMED` | path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join | path.join@scripts/build-installers.mjs:9, path.join@scripts/build-installers.mjs:12, path.join@scripts/build-installers.mjs:13 | unassigned | path.join |
| `outDir` (`scripts/build-installers.mjs`) | `CONSUMED` | fs.mkdirSync, path.join | fs.mkdirSync@scripts/build-installers.mjs:10, path.join@scripts/build-installers.mjs:157 | unassigned | fs.mkdirSync |
| `cliBundle` (`scripts/build-installers.mjs`) | `CONSUMED` | fs.existsSync | fs.existsSync@scripts/build-installers.mjs:15 | unassigned | fs.existsSync |
| `serverBundle` (`scripts/build-installers.mjs`) | `CONSUMED` | fs.existsSync | fs.existsSync@scripts/build-installers.mjs:15 | unassigned | fs.existsSync |
| `webDistDir` (`scripts/build-installers.mjs`) | `CONSUMED` | path.join, addDirToZip | path.join@scripts/build-installers.mjs:22, addDirToZip@scripts/build-installers.mjs:117 | unassigned | path.join |
| `hasDpkg` (`scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `hasPkgbuild` (`scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `res` (`scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `hasIscc` (`scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `zip` (`scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `rootPrefix` (`scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `includePaths` (`scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `optionalIcon` (`scripts/build-installers.mjs`) | `CONSUMED` | path.join, includePaths.push | path.join@scripts/build-installers.mjs:90, includePaths.push@scripts/build-installers.mjs:91 | runtime-pipeline (scripts/build-installers.mjs) | path.join |
| `isExec` (`scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `entry` (`scripts/build-installers.mjs`) | `READ` | none | none | unassigned | none |
| `full` (`scripts/build-installers.mjs`) | `CONSUMED` | fs.existsSync, fs.readFileSync, addDirToZip, fs.readFileSync | fs.existsSync@scripts/build-installers.mjs:97, fs.readFileSync@scripts/build-installers.mjs:102, addDirToZip@scripts/build-installers.mjs:111 | unassigned | fs.existsSync |
| `rel` (`scripts/build-installers.mjs`) | `CONSUMED` | path.join, addDirToZip, zip.file | path.join@scripts/build-installers.mjs:96, addDirToZip@scripts/build-installers.mjs:111, zip.file@scripts/build-installers.mjs:113 | unassigned | path.join |
| `reqFile` (`scripts/build-installers.mjs`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@scripts/build-installers.mjs:119, fs.readFileSync@scripts/build-installers.mjs:120 | unassigned | fs.existsSync |
| `zipOut` (`scripts/build-installers.mjs`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@scripts/build-installers.mjs:159 | unassigned | fs.writeFileSync |
| `buf` (`scripts/build-installers.mjs`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@scripts/build-installers.mjs:159 | unassigned | fs.writeFileSync |
| `__dirname` (`scripts/build-release.mjs`) | `CONSUMED` | path.resolve | path.resolve@scripts/build-release.mjs:9 | unassigned | path.resolve |
| `rootDir` (`scripts/build-release.mjs`) | `CONSUMED` | path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join | path.join@scripts/build-release.mjs:10, path.join@scripts/build-release.mjs:11, path.join@scripts/build-release.mjs:14 | unassigned | path.join |
| `releaseDir` (`scripts/build-release.mjs`) | `CONSUMED` | path.join, path.join, fs.rmSync, fs.mkdirSync, path.join, path.join, path.join, path.join, path.join, path.join, path.join, fs.readdirSync, path.join, path.join, path.join | path.join@scripts/build-release.mjs:44, path.join@scripts/build-release.mjs:65, fs.rmSync@scripts/build-release.mjs:129 | unassigned | path.join |
| `cliBundle` (`scripts/build-release.mjs`) | `CONSUMED` | fs.existsSync | fs.existsSync@scripts/build-release.mjs:100 | unassigned | fs.existsSync |
| `cfgPath` (`scripts/build-release.mjs`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@scripts/build-release.mjs:23, fs.readFileSync@scripts/build-release.mjs:25 | unassigned | fs.existsSync |
| `defaults` (`scripts/build-release.mjs`) | `PROPAGATED` | none | return@scripts/build-release.mjs:23, return@scripts/build-release.mjs:27 | unassigned | return@scripts/build-release.mjs:23 |
| `hash` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `tmp` (`scripts/build-release.mjs`) | `CONSUMED` | fs.writeFileSync, fs.renameSync | fs.writeFileSync@scripts/build-release.mjs:39, fs.renameSync@scripts/build-release.mjs:40 | unassigned | fs.writeFileSync |
| `checksumFile` (`scripts/build-release.mjs`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@scripts/build-release.mjs:45, fs.readFileSync@scripts/build-release.mjs:50 | unassigned | fs.existsSync |
| `lines` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `line` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `match` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `target` (`scripts/build-release.mjs`) | `CONSUMED` | fs.existsSync, sha256File | fs.existsSync@scripts/build-release.mjs:66, sha256File@scripts/build-release.mjs:70 | unassigned | fs.existsSync |
| `actual` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `config` (`scripts/build-release.mjs`) | `READ` | none | none | runtime-pipeline (scripts/build-release.mjs) | none |
| `version` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `maintainerName` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `maintainerEmail` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `bundleId` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `childEnv` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `serverBundle` (`scripts/build-release.mjs`) | `CONSUMED` | fs.existsSync | fs.existsSync@scripts/build-release.mjs:100 | unassigned | fs.existsSync |
| `webDistDir` (`scripts/build-release.mjs`) | `CONSUMED` | path.join, collectDirEntries, path.join, fs.cpSync | path.join@scripts/build-release.mjs:108, collectDirEntries@scripts/build-release.mjs:176, path.join@scripts/build-release.mjs:253 | unassigned | path.join |
| `res` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `releaseReadme` (`scripts/build-release.mjs`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@scripts/build-release.mjs:259 | unassigned | fs.writeFileSync |
| `DETERMINISTIC_ZIP_DATE` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `out` (`scripts/build-release.mjs`) | `PROPAGATED` | none | return@scripts/build-release.mjs:163, return@scripts/build-release.mjs:173 | unassigned | return@scripts/build-release.mjs:163 |
| `webEntries` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `reqFilePath` (`scripts/build-release.mjs`) | `CONSUMED` | fs.existsSync, fs.readFileSync, fs.existsSync, fs.copyFileSync | fs.existsSync@scripts/build-release.mjs:179, fs.readFileSync@scripts/build-release.mjs:180, fs.existsSync@scripts/build-release.mjs:256 | unassigned | fs.existsSync |
| `reqEntry` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `zip` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `isExec` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `extra` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `buf` (`scripts/build-release.mjs`) | `CONSUMED` | writeAtomic | writeAtomic@scripts/build-release.mjs:205 | unassigned | writeAtomic |
| `installerDir` (`scripts/build-release.mjs`) | `CONSUMED` | fs.existsSync, fs.readdirSync, path.join, path.join | fs.existsSync@scripts/build-release.mjs:210, fs.readdirSync@scripts/build-release.mjs:211, path.join@scripts/build-release.mjs:214 | unassigned | fs.existsSync |
| `entry` (`scripts/build-release.mjs`) | `CONSUMED` | path.join, path.join, path.join | path.join@scripts/build-release.mjs:214, path.join@scripts/build-release.mjs:216, path.join@scripts/build-release.mjs:216 | unassigned | path.join |
| `targetName` (`scripts/build-release.mjs`) | `CONSUMED` | path.join | path.join@scripts/build-release.mjs:214 | unassigned | path.join |
| `linuxFiles` (`scripts/build-release.mjs`) | `CONSUMED` | addOptionalIcons | addOptionalIcons@scripts/build-release.mjs:235 | unassigned | addOptionalIcons |
| `hasTar` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `stageParent` (`scripts/build-release.mjs`) | `CONSUMED` | path.join, fs.rmSync | path.join@scripts/build-release.mjs:240, fs.rmSync@scripts/build-release.mjs:268 | unassigned | path.join |
| `pkgRoot` (`scripts/build-release.mjs`) | `CONSUMED` | fs.mkdirSync, path.join, path.join, path.join, path.join | fs.mkdirSync@scripts/build-release.mjs:242, path.join@scripts/build-release.mjs:246, path.join@scripts/build-release.mjs:254 | unassigned | fs.mkdirSync |
| `rel` (`scripts/build-release.mjs`) | `CONSUMED` | path.join, list.push, collectDirEntries, path.join, path.join, path.join | path.join@scripts/build-release.mjs:153, list.push@scripts/build-release.mjs:154, collectDirEntries@scripts/build-release.mjs:168 | unassigned | path.join |
| `src` (`scripts/build-release.mjs`) | `CONSUMED` | fs.existsSync, fs.copyFileSync | fs.existsSync@scripts/build-release.mjs:245, fs.copyFileSync@scripts/build-release.mjs:248 | unassigned | fs.existsSync |
| `dest` (`scripts/build-release.mjs`) | `CONSUMED` | path.dirname, fs.copyFileSync, fs.chmodSync | path.dirname@scripts/build-release.mjs:247, fs.copyFileSync@scripts/build-release.mjs:248, fs.chmodSync@scripts/build-release.mjs:250 | unassigned | path.dirname |
| `tarOut` (`scripts/build-release.mjs`) | `CONSUMED` | fs.renameSync | fs.renameSync@scripts/build-release.mjs:266 | unassigned | fs.renameSync |
| `tarTmp` (`scripts/build-release.mjs`) | `CONSUMED` | fs.renameSync | fs.renameSync@scripts/build-release.mjs:266 | unassigned | fs.renameSync |
| `tarRes` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `winFiles` (`scripts/build-release.mjs`) | `CONSUMED` | addOptionalIcons, buildZipArchive | addOptionalIcons@scripts/build-release.mjs:289, buildZipArchive@scripts/build-release.mjs:293 | unassigned | addOptionalIcons |
| `macFiles` (`scripts/build-release.mjs`) | `CONSUMED` | addOptionalIcons, buildZipArchive | addOptionalIcons@scripts/build-release.mjs:311, buildZipArchive@scripts/build-release.mjs:315 | unassigned | addOptionalIcons |
| `macBin` (`scripts/build-release.mjs`) | `CONSUMED` | path.join, macFiles.push | path.join@scripts/build-release.mjs:307, macFiles.push@scripts/build-release.mjs:308 | unassigned | path.join |
| `universalFiles` (`scripts/build-release.mjs`) | `CONSUMED` | buildZipArchive | buildZipArchive@scripts/build-release.mjs:324 | unassigned | buildZipArchive |
| `artifactFiles` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `checksumLines` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `tableRows` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `full` (`scripts/build-release.mjs`) | `CONSUMED` | collectDirEntries, fs.readFileSync, fs.existsSync, fs.readFileSync, sha256File, fs.statSync | collectDirEntries@scripts/build-release.mjs:168, fs.readFileSync@scripts/build-release.mjs:170, fs.existsSync@scripts/build-release.mjs:187 | unassigned | collectDirEntries |
| `digest` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `sizeBytes` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `sizeLabel` (`scripts/build-release.mjs`) | `READ` | none | none | unassigned | none |
| `fname` (`scripts/build-release.mjs`) | `CONSUMED` | path.join, path.join | path.join@scripts/build-release.mjs:65, path.join@scripts/build-release.mjs:337 | unassigned | path.join |
| `__dirname` (`scripts/build-sea.mjs`) | `CONSUMED` | path.resolve | path.resolve@scripts/build-sea.mjs:7 | unassigned | path.resolve |
| `rootDir` (`scripts/build-sea.mjs`) | `CONSUMED` | path.join, path.join, path.join, path.join, path.join, path.join | path.join@scripts/build-sea.mjs:8, path.join@scripts/build-sea.mjs:9, path.join@scripts/build-sea.mjs:13 | unassigned | path.join |
| `distCli` (`scripts/build-sea.mjs`) | `CONSUMED` | fs.existsSync | fs.existsSync@scripts/build-sea.mjs:12 | unassigned | fs.existsSync |
| `distExecDir` (`scripts/build-sea.mjs`) | `CONSUMED` | fs.mkdirSync, path.join | fs.mkdirSync@scripts/build-sea.mjs:10, path.join@scripts/build-sea.mjs:39 | unassigned | fs.mkdirSync |
| `buildRes` (`scripts/build-sea.mjs`) | `READ` | none | none | unassigned | none |
| `seaConfigPath` (`scripts/build-sea.mjs`) | `READ` | none | none | runtime-pipeline (scripts/build-sea.mjs) | none |
| `blobRes` (`scripts/build-sea.mjs`) | `READ` | none | none | unassigned | none |
| `targetName` (`scripts/build-sea.mjs`) | `CONSUMED` | path.join | path.join@scripts/build-sea.mjs:39 | unassigned | path.join |
| `targetBin` (`scripts/build-sea.mjs`) | `CONSUMED` | fs.copyFileSync, fs.chmodSync | fs.copyFileSync@scripts/build-sea.mjs:40, fs.chmodSync@scripts/build-sea.mjs:42 | unassigned | fs.copyFileSync |
| `blobPath` (`scripts/build-sea.mjs`) | `READ` | none | none | unassigned | none |
| `postjectArgs` (`scripts/build-sea.mjs`) | `READ` | none | none | unassigned | none |
| `localPostject` (`scripts/build-sea.mjs`) | `TRANSFORMED` | fs.existsSync | fs.existsSync@scripts/build-sea.mjs:64 | unassigned | fs.existsSync |
| `useLocal` (`scripts/build-sea.mjs`) | `READ` | none | none | unassigned | none |
| `injectCmd` (`scripts/build-sea.mjs`) | `CONSUMED` | spawnSync | spawnSync@scripts/build-sea.mjs:68 | unassigned | spawnSync |
| `injectArgs` (`scripts/build-sea.mjs`) | `CONSUMED` | spawnSync | spawnSync@scripts/build-sea.mjs:68 | unassigned | spawnSync |
| `injectRes` (`scripts/build-sea.mjs`) | `READ` | none | none | unassigned | none |
| `PORT` (`server.ts`) | `CONSUMED` | app.listen | app.listen@server.ts:2173 | runtime-pipeline (server.ts) | app.listen |
| `raw` (`server.ts`) | `TRANSFORMED` | net.isIP | net.isIP@server.ts:86, return@server.ts:86 | unassigned | net.isIP |
| `HOST` (`server.ts`) | `CONSUMED` | app.listen | app.listen@server.ts:2173 | runtime-pipeline (server.ts) | app.listen |
| `WORKSPACE_ROOT` (`server.ts`) | `TRANSFORMED` | getActiveWorkspace, loadWorkspaceCatalog, getCrossPlatformArtifactsInfo, loadWorkspaceCatalog, switchActiveWorkspace, importHostPathAsWorkspace, importUploadedFilesAsWorkspace, importGitRepoAsWorkspace, deleteWorkspaceById, listDrivesAndMounts, loadReleaseConfig, loadReleaseConfig, getCrossPlatformArtifactsInfo, buildCliBundleSync, getCrossPlatformArtifactsInfo, createDistributionZipBuffer, buildInstallersSync, getCrossPlatformArtifactsInfo, path.join, buildInstallersSync, getCrossPlatformArtifactsInfo, path.join, buildReleasePackagesSync, getCrossPlatformArtifactsInfo, path.join, loadReleaseConfig, saveReleaseConfig, getCrossPlatformArtifactsInfo, path.join | getActiveWorkspace@server.ts:224, loadWorkspaceCatalog@server.ts:365, getCrossPlatformArtifactsInfo@server.ts:373 | unassigned | getActiveWorkspace |
| `securityManager` (`server.ts`) | `READ` | none | none | unassigned | none |
| `billingStore` (`server.ts`) | `READ` | none | none | unassigned | none |
| `entitlementManager` (`server.ts`) | `READ` | none | none | unassigned | none |
| `prop` (`server.ts`) | `READ` | none | none | unassigned | none |
| `exec` (`server.ts`) | `READ` | none | none | unassigned | none |
| `owner` (`server.ts`) | `READ` | none | none | unassigned | none |
| `verified` (`server.ts`) | `READ` | none | none | unassigned | none |
| `targetId` (`server.ts`) | `CONSUMED` | securityManager.recordAudit, securityManager.recordAudit, securityManager.recordAudit | securityManager.recordAudit@server.ts:180, securityManager.recordAudit@server.ts:198, securityManager.recordAudit@server.ts:215 | unassigned | securityManager.recordAudit |
| `reg` (`server.ts`) | `CONSUMED` | fn, generateAllMarkdownDocs, validateDocumentationConsistency, validateDocumentationConsistency, generateAllMarkdownDocs, generateAllMarkdownDocs, generateAllMarkdownDocs, generateAllMarkdownDocs, generateAllMarkdownDocs, generateAllMarkdownDocs, buildDetailedInvestigation, buildDetailedInvestigation, assertFindingInProject, buildDetailedInvestigation, assertFindingInProject, assertFindingInProject, assertProposalInProject, assertProposalInProject, assertProposalInProject, assertExecutionInProject, assertExecutionInProject, assertFindingInProject, assertFindingInProject, assertPlanInProject, assertFindingInProject, assertFindingInProject, assertFindingInProject, assertFindingInProject, assertFindingInProject, validateDocumentationConsistency, generateAllMarkdownDocs, generateAllMarkdownDocs, validateDocumentationConsistency | fn@server.ts:236, generateAllMarkdownDocs@server.ts:251, validateDocumentationConsistency@server.ts:375 | unassigned | fn |
| `engine` (`server.ts`) | `CONSUMED` | fn | fn@server.ts:236 | unassigned | fn |
| `app` (`server.ts`) | `READ` | none | none | unassigned | none |
| `headerToken` (`server.ts`) | `READ` | none | none | unassigned | none |
| `bootstrapToken` (`server.ts`) | `CONSUMED` | securityManager.claimInitialPasscode | securityManager.claimInitialPasscode@server.ts:284 | unassigned | securityManager.claimInitialPasscode |
| `passcode` (`server.ts`) | `CONSUMED` | securityManager.claimInitialPasscode, securityManager.unlockWithPasscode | securityManager.claimInitialPasscode@server.ts:284, securityManager.unlockWithPasscode@server.ts:300 | unassigned | securityManager.claimInitialPasscode |
| `issued` (`server.ts`) | `READ` | none | none | unassigned | none |
| `verifiedL3` (`server.ts`) | `READ` | none | none | unassigned | none |
| `rawBody` (`server.ts`) | `READ` | none | none | unassigned | none |
| `sigHeader` (`server.ts`) | `READ` | none | none | unassigned | none |
| `signature` (`server.ts`) | `CONSUMED` | verifyStripeWebhookSignature | verifyStripeWebhookSignature@server.ts:344 | unassigned | verifyStripeWebhookSignature |
| `verify` (`server.ts`) | `READ` | none | none | unassigned | none |
| `outcome` (`server.ts`) | `READ` | none | none | unassigned | none |
| `git` (`server.ts`) | `READ` | none | none | unassigned | none |
| `stateCounts` (`server.ts`) | `READ` | none | none | ui-or-service-consumer (server.ts) | none |
| `classificationCounts` (`server.ts`) | `READ` | none | none | unassigned | none |
| `f` (`server.ts`) | `READ` | none | none | unassigned | none |
| `cls` (`server.ts`) | `READ` | none | none | unassigned | none |
| `hasVendoredApidacsDir` (`server.ts`) | `READ` | none | none | unassigned | none |
| `vendoredApidacsOnly` (`server.ts`) | `READ` | none | none | unassigned | none |
| `allTrackedFiles` (`server.ts`) | `READ` | none | none | unassigned | none |
| `codeFiles` (`server.ts`) | `READ` | none | none | unassigned | none |
| `docsCheck` (`server.ts`) | `READ` | none | none | unassigned | none |
| `catalog` (`server.ts`) | `CONSUMED` | res.json | res.json@server.ts:466 | unassigned | res.json |
| `requestedId` (`server.ts`) | `CONSUMED` | switchActiveWorkspace | switchActiveWorkspace@server.ts:480 | unassigned | switchActiveWorkspace |
| `switched` (`server.ts`) | `READ` | none | none | unassigned | none |
| `scanRes` (`server.ts`) | `READ` | none | none | unassigned | none |
| `repoUrl` (`server.ts`) | `READ` | none | none | unassigned | none |
| `autoScan` (`server.ts`) | `READ` | none | none | unassigned | none |
| `workspace` (`server.ts`) | `READ` | none | none | unassigned | none |
| `scanSummary` (`server.ts`) | `READ` | none | none | unassigned | none |
| `drives` (`server.ts`) | `READ` | none | none | unassigned | none |
| `targetPath` (`server.ts`) | `CONSUMED` | browseDirectory, path.dirname, path.dirname, fs.renameSync | browseDirectory@server.ts:619, path.dirname@server.ts:1919, path.dirname@server.ts:1921 | unassigned | browseDirectory |
| `tree` (`server.ts`) | `CONSUMED` | res.json | res.json@server.ts:629 | unassigned | res.json |
| `scanId` (`server.ts`) | `READ` | none | none | unassigned | none |
| `level` (`server.ts`) | `READ` | none | none | unassigned | none |
| `phase` (`server.ts`) | `READ` | none | none | unassigned | none |
| `search` (`server.ts`) | `READ` | none | none | unassigned | none |
| `data` (`server.ts`) | `CONSUMED` | res.json | res.json@server.ts:676 | ui-or-service-consumer (server.ts) | res.json |
| `ws` (`server.ts`) | `READ` | none | none | unassigned | none |
| `scans` (`server.ts`) | `READ` | none | none | unassigned | none |
| `logs` (`server.ts`) | `READ` | none | none | unassigned | none |
| `scanMode` (`server.ts`) | `READ` | none | none | runtime-pipeline (server.ts) | none |
| `runCompilerCheck` (`server.ts`) | `READ` | none | none | unassigned | none |
| `savedConfig` (`server.ts`) | `TRANSFORMED` | mergeScanConfig, mergeScanConfig | mergeScanConfig@server.ts:687, mergeScanConfig@server.ts:736 | runtime-pipeline (server.ts) | mergeScanConfig |
| `effectiveConfig` (`server.ts`) | `READ` | none | none | runtime-pipeline (server.ts) | none |
| `docStart` (`server.ts`) | `READ` | none | none | unassigned | none |
| `docEntry` (`server.ts`) | `READ` | none | none | unassigned | none |
| `canInvestigate` (`server.ts`) | `READ` | none | none | unassigned | none |
| `canSuggestFixes` (`server.ts`) | `READ` | none | none | unassigned | none |
| `entitlements` (`server.ts`) | `READ` | none | none | unassigned | none |
| `detail` (`server.ts`) | `CONSUMED` | res.json | res.json@server.ts:921 | unassigned | res.json |
| `suggestedFixCount` (`server.ts`) | `READ` | none | none | unassigned | none |
| `investigations` (`server.ts`) | `READ` | none | none | unassigned | none |
| `evidence` (`server.ts`) | `READ` | none | none | unassigned | none |
| `detailedInvestigation` (`server.ts`) | `READ` | none | none | unassigned | none |
| `plans` (`server.ts`) | `READ` | none | none | unassigned | none |
| `approvals` (`server.ts`) | `READ` | none | none | unassigned | none |
| `verifications` (`server.ts`) | `READ` | none | none | unassigned | none |
| `verificationResults` (`server.ts`) | `READ` | none | none | ui-or-service-consumer (server.ts) | none |
| `regressions` (`server.ts`) | `READ` | none | none | unassigned | none |
| `closures` (`server.ts`) | `READ` | none | none | unassigned | none |
| `proposalsForRec` (`server.ts`) | `READ` | none | none | unassigned | none |
| `executionsForRec` (`server.ts`) | `READ` | none | none | unassigned | none |
| `fixes` (`server.ts`) | `READ` | none | none | unassigned | none |
| `recommendations` (`server.ts`) | `CONSUMED` | res.json | res.json@server.ts:457 | unassigned | res.json |
| `payload` (`server.ts`) | `CONSUMED` | res.json | res.json@server.ts:430 | ui-or-service-consumer (server.ts) | res.json |
| `run` (`server.ts`) | `READ` | none | none | unassigned | none |
| `finding` (`server.ts`) | `TRANSFORMED` | buildDetailedInvestigation, buildDetailedInvestigation, buildDetailedInvestigation | buildDetailedInvestigation@server.ts:845, buildDetailedInvestigation@server.ts:934, buildDetailedInvestigation@server.ts:953 | unassigned | buildDetailedInvestigation |
| `detailed` (`server.ts`) | `READ` | none | none | unassigned | none |
| `bundle` (`server.ts`) | `CONSUMED` | res.json, res.json | res.json@server.ts:972, res.json@server.ts:987 | unassigned | res.json |
| `proposal` (`server.ts`) | `READ` | none | none | unassigned | none |
| `forceOverwriteUserEdits` (`server.ts`) | `READ` | none | none | unassigned | none |
| `execution` (`server.ts`) | `READ` | none | none | unassigned | none |
| `confidence` (`server.ts`) | `CONSUMED` | engine.setDisposition | engine.setDisposition@server.ts:1115 | unassigned | engine.setDisposition |
| `proposedChanges` (`server.ts`) | `CONSUMED` | engine.createRemediationPlan | engine.createRemediationPlan@server.ts:1134 | unassigned | engine.createRemediationPlan |
| `plan` (`server.ts`) | `READ` | none | none | unassigned | none |
| `cfg` (`server.ts`) | `READ` | none | none | unassigned | none |
| `approver` (`server.ts`) | `CONSUMED` | engine.approveRemediationPlan, String | engine.approveRemediationPlan@server.ts:1158, String@server.ts:1482 | unassigned | engine.approveRemediationPlan |
| `approvalId` (`server.ts`) | `READ` | none | none | unassigned | none |
| `reason` (`server.ts`) | `CONSUMED` | fixEngine.rejectProposal, engine.reopenFinding, String | fixEngine.rejectProposal@server.ts:1003, engine.reopenFinding@server.ts:1217, String@server.ts:1478 | unassigned | fixEngine.rejectProposal |
| `proposalId` (`server.ts`) | `CONSUMED` | reg.getFixProposal | reg.getFixProposal@server.ts:118 | unassigned | reg.getFixProposal |
| `keepPatchOnFailure` (`server.ts`) | `READ` | none | none | unassigned | none |
| `noChangeDisposition` (`server.ts`) | `READ` | none | none | unassigned | none |
| `noChangeClassification` (`server.ts`) | `READ` | none | none | unassigned | none |
| `mode` (`server.ts`) | `CONSUMED` | includes, reg.setEnforcementMode | includes@server.ts:787, reg.setEnforcementMode@server.ts:795 | runtime-pipeline (server.ts) | includes |
| `rawDisp` (`server.ts`) | `READ` | none | none | unassigned | none |
| `disposition` (`server.ts`) | `CONSUMED` | includes, engine.setDisposition | includes@server.ts:1108, engine.setDisposition@server.ts:1115 | unassigned | includes |
| `rawCls` (`server.ts`) | `READ` | none | none | unassigned | none |
| `classification` (`server.ts`) | `CONSUMED` | includes, engine.setDisposition | includes@server.ts:1108, engine.setDisposition@server.ts:1115 | unassigned | includes |
| `rationale` (`server.ts`) | `CONSUMED` | engine.setDisposition, engine.closeFinding | engine.setDisposition@server.ts:1115, engine.closeFinding@server.ts:1197 | unassigned | engine.setDisposition |
| `code` (`server.ts`) | `CONSUMED` | res.status, res.status, res.status, res.status, res.status, res.status, res.status, res.status, res.status, res.status, res.status, res.status, res.status, res.status, res.status, res.status, res.status, res.status | res.status@server.ts:292, res.status@server.ts:308, res.status@server.ts:959 | unassigned | res.status |
| `closeResolvedOnly` (`server.ts`) | `READ` | none | none | unassigned | none |
| `includePatches` (`server.ts`) | `READ` | none | none | unassigned | none |
| `status` (`server.ts`) | `READ` | none | none | unassigned | none |
| `requiredTier` (`server.ts`) | `READ` | none | none | unassigned | none |
| `authRef` (`server.ts`) | `CONSUMED` | fixEngine.applyProposal, fixEngine.autoRemediateAndClose, fixEngine.autoRemediateBatch | fixEngine.applyProposal@server.ts:1045, fixEngine.autoRemediateAndClose@server.ts:1256, fixEngine.autoRemediateBatch@server.ts:1338 | unassigned | fixEngine.applyProposal |
| `limit` (`server.ts`) | `READ` | none | none | unassigned | none |
| `findingIds` (`server.ts`) | `READ` | none | none | unassigned | none |
| `fixEngine` (`server.ts`) | `READ` | none | none | unassigned | none |
| `variables` (`server.ts`) | `READ` | none | none | unassigned | none |
| `functions` (`server.ts`) | `READ` | none | none | unassigned | none |
| `rows` (`server.ts`) | `READ` | none | none | unassigned | none |
| `features` (`server.ts`) | `READ` | none | none | unassigned | none |
| `graph` (`server.ts`) | `CONSUMED` | res.json | res.json@server.ts:1419 | unassigned | res.json |
| `edges` (`server.ts`) | `READ` | none | none | unassigned | none |
| `impact` (`server.ts`) | `READ` | none | none | unassigned | none |
| `exceptions` (`server.ts`) | `READ` | none | none | unassigned | none |
| `id` (`server.ts`) | `TRANSFORMED` | reg.countFixProposalsForFinding, all, all, all, all, all, all, all, all, all, all, reg.listFixProposalsForFinding, reg.listFixExecutionsForFinding, reg.listFixProposalRevisionsForFinding, reg.listFixHistoryForFinding | reg.countFixProposalsForFinding@server.ts:834, all@server.ts:836, all@server.ts:839 | unassigned | reg.countFixProposalsForFinding |
| `proj` (`server.ts`) | `READ` | none | none | unassigned | none |
| `now` (`server.ts`) | `CONSUMED` | stableId, run | stableId@server.ts:1465, run@server.ts:1483 | unassigned | stableId |
| `exId` (`server.ts`) | `CONSUMED` | run | run@server.ts:1473, return@server.ts:1487 | unassigned | run |
| `result` (`server.ts`) | `CONSUMED` | res.json, res.json | res.json@server.ts:620, res.json@server.ts:1511 | ui-or-service-consumer (server.ts) | res.json |
| `files` (`server.ts`) | `READ` | none | none | unassigned | none |
| `name` (`server.ts`) | `CONSUMED` | path.join, MANDATORY_DOC_FILES.includes, resolveContainedPath | path.join@server.ts:1501, MANDATORY_DOC_FILES.includes@server.ts:1519, resolveContainedPath@server.ts:1526 | unassigned | path.join |
| `docsDir` (`server.ts`) | `CONSUMED` | path.join, resolveContainedPath | path.join@server.ts:1501, resolveContainedPath@server.ts:1526 | unassigned | path.join |
| `docs` (`server.ts`) | `CONSUMED` | Object.keys | Object.keys@server.ts:1543 | unassigned | Object.keys |
| `validation` (`server.ts`) | `READ` | none | none | unassigned | none |
| `suite` (`server.ts`) | `CONSUMED` | res.json | res.json@server.ts:1554 | unassigned | res.json |
| `buffer` (`server.ts`) | `CONSUMED` | res.send | res.send@server.ts:1578 | unassigned | res.send |
| `built` (`server.ts`) | `READ` | none | none | unassigned | none |
| `info` (`server.ts`) | `READ` | none | none | unassigned | none |
| `installerDir` (`server.ts`) | `CONSUMED` | resolveContainedPath, resolveContainedPath | resolveContainedPath@server.ts:1595, resolveContainedPath@server.ts:1615 | unassigned | resolveContainedPath |
| `out` (`server.ts`) | `CONSUMED` | res.json, res.json, res.json, res.json, res.json, res.json, res.json, res.json, res.json | res.json@server.ts:721, res.json@server.ts:956, res.json@server.ts:1094 | unassigned | res.json |
| `filename` (`server.ts`) | `CONSUMED` | resolveContainedPath | resolveContainedPath@server.ts:1638 | unassigned | resolveContainedPath |
| `releaseDir` (`server.ts`) | `CONSUMED` | resolveContainedPath | resolveContainedPath@server.ts:1638 | unassigned | resolveContainedPath |
| `target` (`server.ts`) | `CONSUMED` | engine.analyzeChangeImpact, fs.existsSync, fs.readFileSync, fs.existsSync, res.sendFile, res.sendFile, fs.existsSync, fs.statSync, res.sendFile | engine.analyzeChangeImpact@server.ts:1434, fs.existsSync@server.ts:1527, fs.readFileSync@server.ts:1530 | unassigned | engine.analyzeChangeImpact |
| `config` (`server.ts`) | `READ` | none | none | runtime-pipeline (server.ts) | none |
| `geminiApiKeyConfigured` (`server.ts`) | `READ` | none | none | runtime-pipeline (server.ts) | none |
| `signingHintMap` (`server.ts`) | `READ` | none | none | unassigned | none |
| `updated` (`server.ts`) | `READ` | none | none | unassigned | none |
| `keyVal` (`server.ts`) | `READ` | none | none | unassigned | none |
| `message` (`server.ts`) | `CONSUMED` | anonymous | call@server.ts:105 | unassigned | anonymous |
| `model` (`server.ts`) | `READ` | none | none | runtime-pipeline (server.ts) | none |
| `roleId` (`server.ts`) | `READ` | none | none | unassigned | none |
| `history` (`server.ts`) | `READ` | none | none | unassigned | none |
| `includeWorkspaceContext` (`server.ts`) | `READ` | none | none | unassigned | none |
| `rawAttachedPaths` (`server.ts`) | `READ` | none | none | unassigned | none |
| `workspaceContext` (`server.ts`) | `READ` | none | none | unassigned | none |
| `project` (`server.ts`) | `READ` | none | none | unassigned | none |
| `findings` (`server.ts`) | `READ` | none | none | unassigned | none |
| `artifacts` (`server.ts`) | `READ` | none | none | unassigned | none |
| `scanConfig` (`server.ts`) | `READ` | none | none | runtime-pipeline (server.ts) | none |
| `recentLogs` (`server.ts`) | `READ` | none | none | unassigned | none |
| `topFindings` (`server.ts`) | `READ` | none | none | unassigned | none |
| `remediationSummary` (`server.ts`) | `READ` | none | none | unassigned | none |
| `propRows` (`server.ts`) | `READ` | none | none | unassigned | none |
| `execCountRow` (`server.ts`) | `READ` | none | none | unassigned | none |
| `rolledBackRow` (`server.ts`) | `READ` | none | none | unassigned | none |
| `statusCounts` (`server.ts`) | `CONSUMED` | Object.entries | Object.entries@server.ts:1763 | unassigned | Object.entries |
| `manualCount` (`server.ts`) | `READ` | none | none | unassigned | none |
| `p` (`server.ts`) | `CONSUMED` | fs.existsSync, fs.statSync | fs.existsSync@server.ts:1502, fs.statSync@server.ts:1506 | unassigned | fs.existsSync |
| `statusLine` (`server.ts`) | `READ` | none | none | unassigned | none |
| `recentProposals` (`server.ts`) | `READ` | none | none | unassigned | none |
| `secStatus` (`server.ts`) | `READ` | none | none | unassigned | none |
| `attachedBlocks` (`server.ts`) | `READ` | none | none | unassigned | none |
| `entry` (`server.ts`) | `READ` | none | none | unassigned | none |
| `content` (`server.ts`) | `TRANSFORMED` | JSON.parse, parse, fs.writeFileSync | JSON.parse@server.ts:1897, parse@server.ts:1909, fs.writeFileSync@server.ts:1924 | unassigned | JSON.parse |
| `clipped` (`server.ts`) | `READ` | none | none | unassigned | none |
| `delta` (`server.ts`) | `READ` | none | none | unassigned | none |
| `formatted` (`server.ts`) | `READ` | none | none | unassigned | none |
| `FORBIDDEN_EDIT_SEGMENTS` (`server.ts`) | `READ` | none | none | unassigned | none |
| `MAX_EDIT_BYTES` (`server.ts`) | `READ` | none | none | unassigned | none |
| `copilotEditBackups` (`server.ts`) | `READ` | none | none | unassigned | none |
| `cleaned` (`server.ts`) | `CONSUMED` | test | test@server.ts:1859 | unassigned | test |
| `segments` (`server.ts`) | `READ` | none | none | unassigned | none |
| `seg` (`server.ts`) | `READ` | none | none | unassigned | none |
| `baseName` (`server.ts`) | `READ` | none | none | unassigned | none |
| `normalizedRel` (`server.ts`) | `CONSUMED` | resolveContainedPath, validateEditSyntax, computeLineDiff, validateEditSyntax, computeLineDiff, stableId, securityManager.recordAudit, securityManager.recordAudit | resolveContainedPath@server.ts:1876, validateEditSyntax@server.ts:1951, computeLineDiff@server.ts:1952 | unassigned | resolveContainedPath |
| `absPath` (`server.ts`) | `CONSUMED` | fs.existsSync, fs.statSync, fs.readFileSync, fs.existsSync, fs.statSync, fs.readFileSync, fs.existsSync, fs.statSync, fs.readFileSync, atomicWriteText, fs.existsSync, fs.readFileSync, atomicWriteText, fs.unlinkSync | fs.existsSync@server.ts:1789, fs.statSync@server.ts:1789, fs.readFileSync@server.ts:1790 | unassigned | fs.existsSync |
| `realBase` (`server.ts`) | `READ` | none | none | unassigned | none |
| `checkPath` (`server.ts`) | `TRANSFORMED` | fs.existsSync, path.dirname, fs.existsSync, fs.realpathSync | fs.existsSync@server.ts:1879, path.dirname@server.ts:1880, fs.existsSync@server.ts:1884 | unassigned | fs.existsSync |
| `parent` (`server.ts`) | `READ` | none | none | unassigned | none |
| `realCheck` (`server.ts`) | `READ` | none | none | unassigned | none |
| `ext` (`server.ts`) | `TRANSFORMED` | includes, includes, includes | includes@server.ts:1903, includes@server.ts:1906, includes@server.ts:1907 | unassigned | includes |
| `plugins` (`server.ts`) | `READ` | none | none | unassigned | none |
| `tmpPath` (`server.ts`) | `CONSUMED` | fs.writeFileSync, fs.renameSync | fs.writeFileSync@server.ts:1924, fs.renameSync@server.ts:1925 | unassigned | fs.writeFileSync |
| `action` (`server.ts`) | `READ` | none | none | unassigned | none |
| `filePath` (`server.ts`) | `CONSUMED` | path.extname, resolveEditableWorkspacePath, resolveEditableWorkspacePath | path.extname@server.ts:1894, resolveEditableWorkspacePath@server.ts:1943, resolveEditableWorkspacePath@server.ts:1992 | unassigned | path.extname |
| `proposedContent` (`server.ts`) | `TRANSFORMED` | Buffer.byteLength, validateEditSyntax, computeLineDiff, Buffer.byteLength, validateEditSyntax, computeLineDiff, atomicWriteText, hashNormalizedContent | Buffer.byteLength@server.ts:1937, validateEditSyntax@server.ts:1951, computeLineDiff@server.ts:1952 | unassigned | Buffer.byteLength |
| `expectedOriginalSha256` (`server.ts`) | `READ` | none | none | unassigned | none |
| `summary` (`server.ts`) | `READ` | none | none | unassigned | none |
| `shouldRescan` (`server.ts`) | `READ` | none | none | unassigned | none |
| `syntax` (`server.ts`) | `READ` | none | none | unassigned | none |
| `exists` (`server.ts`) | `READ` | none | none | unassigned | none |
| `originalContent` (`server.ts`) | `CONSUMED` | hashNormalizedContent, computeLineDiff, hashNormalizedContent, computeLineDiff | hashNormalizedContent@server.ts:1950, computeLineDiff@server.ts:1952, hashNormalizedContent@server.ts:2005 | unassigned | hashNormalizedContent |
| `originalSha256` (`server.ts`) | `READ` | none | none | unassigned | none |
| `diff` (`server.ts`) | `READ` | none | none | unassigned | none |
| `appliedSha256` (`server.ts`) | `READ` | none | none | unassigned | none |
| `oldestKey` (`server.ts`) | `CONSUMED` | copilotEditBackups.delete | copilotEditBackups.delete@server.ts:2031 | unassigned | copilotEditBackups.delete |
| `editId` (`server.ts`) | `CONSUMED` | copilotEditBackups.set, copilotEditBackups.get, copilotEditBackups.delete | copilotEditBackups.set@server.ts:2018, copilotEditBackups.get@server.ts:2081, copilotEditBackups.delete@server.ts:2107 | unassigned | copilotEditBackups.set |
| `backup` (`server.ts`) | `READ` | none | none | unassigned | none |
| `wsId` (`server.ts`) | `TRANSFORMED` | entitlementManager.hasCapability, entitlementManager.getStatus, entitlementManager.getStatus, billingStore.getSubscription, billingStore.listAuditEvents, entitlementManager.hasCapability, entitlementManager.hasCapability, entitlementManager.getStatus, stableId | entitlementManager.hasCapability@server.ts:141, entitlementManager.getStatus@server.ts:142, entitlementManager.getStatus@server.ts:326 | unassigned | entitlementManager.hasCapability |
| `root` (`server.ts`) | `CONSUMED` | fn, reg.ensureProject, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, reg.ensureProject, engine.evaluateCompliance, getGitStatus, loadScanConfig, validateDocumentationConsistency, path.join, reg.ensureProject, engine.evaluateCompliance, validateDocumentationConsistency, reg.ensureProject, loadScanConfig, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, reg.ensureProject, loadScanConfig, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, reg.ensureProject, loadScanConfig, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, reg.ensureProject, loadScanConfig, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, loadScanConfig, saveScanConfig, reg.ensureProject, loadScanConfig, loadScanConfig, reg.ensureProject, reg.ensureProject, reg.ensureProject, buildDetailedInvestigation, reg.ensureProject, buildDetailedInvestigation, reg.ensureProject, buildDetailedInvestigation, reg.ensureProject, reg.ensureProject, fixEngine.generateProposalsForFinding, reg.ensureProject, reg.ensureProject, fixEngine.approveProposal, reg.ensureProject, fixEngine.applyProposal, reg.ensureProject, fixEngine.rollbackExecution, reg.ensureProject, fixEngine.verifyExecution, reg.ensureProject, reg.ensureProject, reg.ensureProject, reg.ensureProject, engine.verifyFinding, reg.ensureProject, reg.ensureProject, reg.ensureProject, fixEngine.autoRemediateAndClose, reg.ensureProject, fixEngine.autoCloseFinding, fixEngine.autoRemediateBatch, reg.ensureProject, reg.ensureProject, reg.ensureProject, reg.ensureProject, reg.ensureProject, reg.ensureProject, reg.ensureProject, getDocsDir, validateDocumentationConsistency, getDocsDir, generateAllMarkdownDocs, generateAllMarkdownDocs, validateDocumentationConsistency, reg.ensureProject, engine.evaluateCompliance, loadScanConfig, resolveEditableWorkspacePath, resolveContainedPath, fs.realpathSync, resolveEditableWorkspacePath, resolveEditableWorkspacePath, resolveEditableWorkspacePath | fn@server.ts:236, reg.ensureProject@server.ts:245, engine.runFullScanAndLifecycle@server.ts:250 | unassigned | fn |
| `currentSha` (`server.ts`) | `READ` | none | none | unassigned | none |
| `actor` (`server.ts`) | `CONSUMED` | securityManager.claimInitialPasscode, securityManager.unlockWithPasscode, fixEngine.approveProposal, fixEngine.applyProposal, fixEngine.rollbackExecution, fixEngine.verifyExecution, fixEngine.autoRemediateAndClose, fixEngine.autoCloseFinding, fixEngine.autoRemediateBatch, securityManager.recordAudit, securityManager.recordAudit | securityManager.claimInitialPasscode@server.ts:284, securityManager.unlockWithPasscode@server.ts:300, fixEngine.approveProposal@server.ts:1023 | unassigned | securityManager.claimInitialPasscode |
| `verification` (`server.ts`) | `READ` | none | none | unassigned | none |
| `compliance` (`server.ts`) | `READ` | none | none | unassigned | none |
| `vite` (`server.ts`) | `READ` | none | none | unassigned | none |
| `distDir` (`server.ts`) | `CONSUMED` | express.static, path.join | express.static@server.ts:2156, path.join@server.ts:2158 | unassigned | express.static |
| `bootToken` (`server.ts`) | `READ` | none | none | unassigned | none |
| `NAV_ITEMS` (`src/App.tsx`) | `READ` | none | none | ui-or-service-consumer (src/App.tsx) | none |
| `saved` (`src/App.tsx`) | `TRANSFORMED` | none | return@src/App.tsx:75, return@src/App.tsx:97 | unassigned | return@src/App.tsx:75 |
| `root` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `loadSecurityStatus` (`src/App.tsx`) | `CONSUMED` | loadSecurityStatus, loadSecurityStatus, loadSecurityStatus | loadSecurityStatus@src/App.tsx:168, loadSecurityStatus@src/App.tsx:174, loadSecurityStatus@src/App.tsx:261 | unassigned | loadSecurityStatus |
| `data` (`src/App.tsx`) | `CONSUMED` | setSecurityStatus | setSecurityStatus@src/App.tsx:134 | ui-or-service-consumer (src/App.tsx) | setSecurityStatus |
| `loadData` (`src/App.tsx`) | `CONSUMED` | loadData, loadData, loadData, loadData, loadData, loadData | loadData@src/App.tsx:167, loadData@src/App.tsx:234, loadData@src/App.tsx:260 | ui-or-service-consumer (src/App.tsx) | loadData |
| `activeToken` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `ovHeaders` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `ov` (`src/App.tsx`) | `CONSUMED` | setOverview | setOverview@src/App.tsx:157 | unassigned | setOverview |
| `fnd` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `response` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `errPayload` (`src/App.tsx`) | `READ` | none | none | ui-or-service-consumer (src/App.tsx) | none |
| `reader` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `decoder` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `buffer` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `events` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `evt` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `line` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `payloadStr` (`src/App.tsx`) | `CONSUMED` | JSON.parse | JSON.parse@src/App.tsx:220 | ui-or-service-consumer (src/App.tsx) | JSON.parse |
| `parsed` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `entry` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `res` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `errData` (`src/App.tsx`) | `READ` | none | none | ui-or-service-consumer (src/App.tsx) | none |
| `level3Unlocked` (`src/App.tsx`) | `TRANSFORMED` | none | jsx@src/App.tsx:546, jsx@src/App.tsx:558, jsx@src/App.tsx:595 | unassigned | jsx@src/App.tsx:546 |
| `needsInitialClaim` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `currentNavLabel` (`src/App.tsx`) | `PROPAGATED` | none | jsx@src/App.tsx:461 | unassigned | jsx@src/App.tsx:461 |
| `Icon` (`src/App.tsx`) | `PROPAGATED` | none | jsx@src/App.tsx:407 | unassigned | jsx@src/App.tsx:407 |
| `active` (`src/App.tsx`) | `READ` | none | none | unassigned | none |
| `CODE_EXTENSIONS` (`src/apidacs/analyzer.ts`) | `CONSUMED` | Array.from | Array.from@src/apidacs/analyzer.ts:181 | unassigned | Array.from |
| `astNode` (`src/apidacs/analyzer.ts`) | `CONSUMED` | visitor, Object.keys, walkAst | visitor@src/apidacs/analyzer.ts:82, Object.keys@src/apidacs/analyzer.ts:83, walkAst@src/apidacs/analyzer.ts:87 | unassigned | visitor |
| `key` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `obj` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `prop` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `giPath` (`src/apidacs/analyzer.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@src/apidacs/analyzer.ts:142, fs.readFileSync@src/apidacs/analyzer.ts:145 | unassigned | fs.existsSync |
| `parts` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `part` (`src/apidacs/analyzer.ts`) | `CONSUMED` | excludeSet.has | excludeSet.has@src/apidacs/analyzer.ts:157 | unassigned | excludeSet.has |
| `pat` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `clean` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | parts.includes | parts.includes@src/apidacs/analyzer.ts:162 | unassigned | parts.includes |
| `gitIgnore` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `excludeSet` (`src/apidacs/analyzer.ts`) | `CONSUMED` | isIgnoredByPattern | isIgnoredByPattern@src/apidacs/analyzer.ts:230 | unassigned | isIgnoredByPattern |
| `allowedExts` (`src/apidacs/analyzer.ts`) | `CONSUMED` | Array.from | Array.from@src/apidacs/analyzer.ts:281 | unassigned | Array.from |
| `maxBytes` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `collected` (`src/apidacs/analyzer.ts`) | `PROPAGATED` | none | return@src/apidacs/analyzer.ts:293 | unassigned | return@src/apidacs/analyzer.ts:293 |
| `seen` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `skippedByPattern` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `skippedByExtension` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `skippedBySize` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `entries` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `entry` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fullPath` (`src/apidacs/analyzer.ts`) | `CONSUMED` | seen.has, path.extname, fs.statSync, toCanonicalRelativePath, seen.add, collected.push, toCanonicalRelativePath, recurse, maybeCollectFile | seen.has@src/apidacs/analyzer.ts:191, path.extname@src/apidacs/analyzer.ts:192, fs.statSync@src/apidacs/analyzer.ts:198 | unassigned | seen.has |
| `relTarget` (`src/apidacs/analyzer.ts`) | `CONSUMED` | resolveContainedPath | resolveContainedPath@src/apidacs/analyzer.ts:251 | unassigned | resolveContainedPath |
| `resolved` (`src/apidacs/analyzer.ts`) | `CONSUMED` | fs.existsSync, fs.statSync, recurse, maybeCollectFile | fs.existsSync@src/apidacs/analyzer.ts:252, fs.statSync@src/apidacs/analyzer.ts:261, recurse@src/apidacs/analyzer.ts:263 | unassigned | fs.existsSync |
| `st` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fromDir` (`src/apidacs/analyzer.ts`) | `CONSUMED` | path.posix.join | path.posix.join@src/apidacs/analyzer.ts:304 | unassigned | path.posix.join |
| `cand` (`src/apidacs/analyzer.ts`) | `CONSUMED` | allRelPaths.has | allRelPaths.has@src/apidacs/analyzer.ts:320, return@src/apidacs/analyzer.ts:320 | unassigned | allRelPaths.has |
| `visited` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `stack` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `pathList` (`src/apidacs/analyzer.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/analyzer.ts) | none |
| `seenSignatures` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `neighbors` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `next` (`src/apidacs/analyzer.ts`) | `CONSUMED` | visited.has, dfs, stack.has, pathList.indexOf | visited.has@src/apidacs/analyzer.ts:340, dfs@src/apidacs/analyzer.ts:341, stack.has@src/apidacs/analyzer.ts:342 | unassigned | visited.has |
| `sig` (`src/apidacs/analyzer.ts`) | `CONSUMED` | seenSignatures.has, seenSignatures.add | seenSignatures.has@src/apidacs/analyzer.ts:347, seenSignatures.add@src/apidacs/analyzer.ts:348 | unassigned | seenSignatures.has |
| `node` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | Array.isArray, visited.add, stack.add, pathList.push, adjacency.get, stack.delete, visited.has, dfs | Array.isArray@src/apidacs/analyzer.ts:74, visited.add@src/apidacs/analyzer.ts:333, stack.add@src/apidacs/analyzer.ts:334 | unassigned | Array.isArray |
| `absRoot` (`src/apidacs/analyzer.ts`) | `CONSUMED` | loadGitIgnorePatterns, toCanonicalRelativePath, toCanonicalRelativePath, resolveContainedPath, recurse, discoverSourceFiles, toCanonicalRelativePath, resolveImportTarget, path.join, path.join, safeSpawn, toCanonicalRelativePath, path.resolve | loadGitIgnorePatterns@src/apidacs/analyzer.ts:179, toCanonicalRelativePath@src/apidacs/analyzer.ts:204, toCanonicalRelativePath@src/apidacs/analyzer.ts:229 | unassigned | loadGitIgnorePatterns |
| `cfg` (`src/apidacs/analyzer.ts`) | `CONSUMED` | discoverSourceFiles | discoverSourceFiles@src/apidacs/analyzer.ts:379 | unassigned | discoverSourceFiles |
| `onLog` (`src/apidacs/analyzer.ts`) | `CONSUMED` | discoverSourceFiles | discoverSourceFiles@src/apidacs/analyzer.ts:379 | unassigned | discoverSourceFiles |
| `now` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile | analyzePythonFile@src/apidacs/analyzer.ts:542 | unassigned | analyzePythonFile |
| `absFiles` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `files` (`src/apidacs/analyzer.ts`) | `CONSUMED` | dedupe | dedupe@src/apidacs/analyzer.ts:1705 | unassigned | dedupe |
| `variables` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile, dedupe | analyzePythonFile@src/apidacs/analyzer.ts:543, dedupe@src/apidacs/analyzer.ts:1706 | unassigned | analyzePythonFile |
| `functions` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile, dedupe | analyzePythonFile@src/apidacs/analyzer.ts:544, dedupe@src/apidacs/analyzer.ts:1707 | unassigned | analyzePythonFile |
| `types` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile, dedupe | analyzePythonFile@src/apidacs/analyzer.ts:545, dedupe@src/apidacs/analyzer.ts:1708 | unassigned | analyzePythonFile |
| `features` (`src/apidacs/analyzer.ts`) | `CONSUMED` | dedupe | dedupe@src/apidacs/analyzer.ts:1709 | unassigned | dedupe |
| `edges` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile, dedupe | analyzePythonFile@src/apidacs/analyzer.ts:546, dedupe@src/apidacs/analyzer.ts:1710 | unassigned | analyzePythonFile |
| `tests` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile, dedupe | analyzePythonFile@src/apidacs/analyzer.ts:548, dedupe@src/apidacs/analyzer.ts:1711 | unassigned | analyzePythonFile |
| `diagnostics` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile | analyzePythonFile@src/apidacs/analyzer.ts:547 | unassigned | analyzePythonFile |
| `fileContentMap` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `allRelPaths` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile, resolveImportTarget, resolvePythonImportTarget, resolvePythonImportTarget | analyzePythonFile@src/apidacs/analyzer.ts:549, resolveImportTarget@src/apidacs/analyzer.ts:660, resolvePythonImportTarget@src/apidacs/analyzer.ts:2084 | unassigned | analyzePythonFile |
| `absFile` (`src/apidacs/analyzer.ts`) | `CONSUMED` | toCanonicalRelativePath, fs.readFileSync | toCanonicalRelativePath@src/apidacs/analyzer.ts:394, fs.readFileSync@src/apidacs/analyzer.ts:396 | unassigned | toCanonicalRelativePath |
| `relPath` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | allRelPaths.add, fileContentMap.set, path.extname, path.posix.basename, test, test, test, stableId, detectLanguage | allRelPaths.add@src/apidacs/analyzer.ts:395, fileContentMap.set@src/apidacs/analyzer.ts:397, path.extname@src/apidacs/analyzer.ts:400 | unassigned | allRelPaths.add |
| `sha256` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `lines` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `ext` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | allowedExts.has | allowedExts.has@src/apidacs/analyzer.ts:193 | unassigned | allowedExts.has |
| `baseName` (`src/apidacs/analyzer.ts`) | `CONSUMED` | test, test | test@src/apidacs/analyzer.ts:407, test@src/apidacs/analyzer.ts:408 | unassigned | test |
| `isTest` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `isConfig` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `isGenerated` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `exportedSymbolsByFile` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `importedSymbolsByTargetFile` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile | analyzePythonFile@src/apidacs/analyzer.ts:551 | runtime-pipeline (src/apidacs/analyzer.ts) | analyzePythonFile |
| `backendEndpoints` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `allCallNamesGlobal` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `testCoveredSymbolsGlobal` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile | analyzePythonFile@src/apidacs/analyzer.ts:553 | unassigned | analyzePythonFile |
| `fileAdjacency` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile, findCycles | analyzePythonFile@src/apidacs/analyzer.ts:550, findCycles@src/apidacs/analyzer.ts:1639 | unassigned | analyzePythonFile |
| `fileIsTestByPath` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `pythonAllExportsByFile` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile | analyzePythonFile@src/apidacs/analyzer.ts:554 | runtime-pipeline (src/apidacs/analyzer.ts) | analyzePythonFile |
| `pythonDeclaredFnsByFile` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile | analyzePythonFile@src/apidacs/analyzer.ts:555 | unassigned | analyzePythonFile |
| `pythonCodeLinesByFile` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `pendingPythonUnusedVars` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile | analyzePythonFile@src/apidacs/analyzer.ts:556 | unassigned | analyzePythonFile |
| `fileRec` (`src/apidacs/analyzer.ts`) | `CONSUMED` | analyzePythonFile | analyzePythonFile@src/apidacs/analyzer.ts:539 | unassigned | analyzePythonFile |
| `fileStart` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `content` (`src/apidacs/analyzer.ts`) | `CONSUMED` | fileContentMap.set, hashNormalizedContent, Buffer.byteLength, stripPythonStringsAndComments, analyzePythonFile, parse, extractPythonAllExports | fileContentMap.set@src/apidacs/analyzer.ts:397, hashNormalizedContent@src/apidacs/analyzer.ts:398, Buffer.byteLength@src/apidacs/analyzer.ts:424 | unassigned | fileContentMap.set |
| `lang` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `displayToken` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `isTargetedJustified` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `stripped` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `comment` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `rawCodes` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `ruleCode` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `afterMatch` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `ast` (`src/apidacs/analyzer.ts`) | `CONSUMED` | walkAst, walkAst | walkAst@src/apidacs/analyzer.ts:651, walkAst@src/apidacs/analyzer.ts:1252 | unassigned | walkAst |
| `rawComment` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `baseLine` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `baseCol` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `commentLines` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `match` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `token` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | stableId, emitSuppressionDiagnostic, test, emitSuppressionDiagnostic | stableId@src/apidacs/analyzer.ts:500, emitSuppressionDiagnostic@src/apidacs/analyzer.ts:529, test@src/apidacs/analyzer.ts:620 | unassigned | stableId |
| `trailing` (`src/apidacs/analyzer.ts`) | `CONSUMED` | test | test@src/apidacs/analyzer.ts:622 | unassigned | test |
| `isEslint` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `rulePart` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `hasJustification` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fileExports` (`src/apidacs/analyzer.ts`) | `CONSUMED` | exportedSymbolsByFile.set | exportedSymbolsByFile.set@src/apidacs/analyzer.ts:633 | runtime-pipeline (src/apidacs/analyzer.ts) | exportedSymbolsByFile.set |
| `localVars` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `localFunctions` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `uiBindingsInFile` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fetchEndpointsInFile` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `hasReflectionOrDynamic` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `column` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `source` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `spec` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | resolveImportTarget, stableId | resolveImportTarget@src/apidacs/analyzer.ts:660, stableId@src/apidacs/analyzer.ts:661 | unassigned | resolveImportTarget |
| `isTypeOnlyImport` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `imported` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `decl` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `d` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `specifiers` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `sp` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `exported` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `idNode` (`src/apidacs/analyzer.ts`) | `CONSUMED` | extractTypeAnnotation | extractTypeAnnotation@src/apidacs/analyzer.ts:760 | unassigned | extractTypeAnnotation |
| `kind` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `initNode` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | summarizeAstExpr | summarizeAstExpr@src/apidacs/analyzer.ts:759 | unassigned | summarizeAstExpr |
| `initVal` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `typeAnn` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `isExported` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `rec` (`src/apidacs/analyzer.ts`) | `CONSUMED` | localVars.set | localVars.set@src/apidacs/analyzer.ts:788 | unassigned | localVars.set |
| `fnNode` (`src/apidacs/analyzer.ts`) | `CONSUMED` | extractReturnType | extractReturnType@src/apidacs/analyzer.ts:875 | unassigned | extractReturnType |
| `paramNodes` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `bodyIdentifiers` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `callees` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `hasSideEffects` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `params` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `pName` (`src/apidacs/analyzer.ts`) | `CONSUMED` | bodyIdentifiers.has | bodyIdentifiers.has@src/apidacs/analyzer.ts:844 | unassigned | bodyIdentifiers.has |
| `ignoresConfigParam` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `isAccessor` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `isFrameworkHook` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fnRec` (`src/apidacs/analyzer.ts`) | `CONSUMED` | localFunctions.set, functions.push | localFunctions.set@src/apidacs/analyzer.ts:886, functions.push@src/apidacs/analyzer.ts:887 | unassigned | localFunctions.set |
| `p` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | extractTypeAnnotation | extractTypeAnnotation@src/apidacs/analyzer.ts:843 | unassigned | extractTypeAnnotation |
| `typeName` (`src/apidacs/analyzer.ts`) | `CONSUMED` | stableId, fileExports.has | stableId@src/apidacs/analyzer.ts:963, fileExports.has@src/apidacs/analyzer.ts:969 | unassigned | stableId |
| `kindMap` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `members` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `bodyItems` (`src/apidacs/analyzer.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/analyzer.ts) | none |
| `mName` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `refName` (`src/apidacs/analyzer.ts`) | `CONSUMED` | recordCallSite | recordCallSite@src/apidacs/analyzer.ts:990 | unassigned | recordCallSite |
| `routeArg` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `method` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fnTarget` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `expr` (`src/apidacs/analyzer.ts`) | `CONSUMED` | getCalleeName | getCalleeName@src/apidacs/analyzer.ts:1030 | unassigned | getCalleeName |
| `jsxName` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `val` (`src/apidacs/analyzer.ts`) | `CONSUMED` | getCalleeName | getCalleeName@src/apidacs/analyzer.ts:1048 | unassigned | getCalleeName |
| `arg` (`src/apidacs/analyzer.ts`) | `CONSUMED` | getCalleeName, getCalleeName | getCalleeName@src/apidacs/analyzer.ts:989, getCalleeName@src/apidacs/analyzer.ts:1058 | unassigned | getCalleeName |
| `el` (`src/apidacs/analyzer.ts`) | `CONSUMED` | getCalleeName | getCalleeName@src/apidacs/analyzer.ts:1066 | unassigned | getCalleeName |
| `branch` (`src/apidacs/analyzer.ts`) | `CONSUMED` | getCalleeName | getCalleeName@src/apidacs/analyzer.ts:1075 | unassigned | getCalleeName |
| `tag` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | test | test@src/apidacs/analyzer.ts:1090 | unassigned | test |
| `attrs` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `attr` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `attrName` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | test | test@src/apidacs/analyzer.ts:1095 | unassigned | test |
| `valNode` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `handlerName` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `isNoOp` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `calls` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `cArgs` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `cName` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | callees.push, recordCallSite, recordCallSite, test, localFunctions.get, test, test | callees.push@src/apidacs/analyzer.ts:826, recordCallSite@src/apidacs/analyzer.ts:827, recordCallSite@src/apidacs/analyzer.ts:982 | unassigned | callees.push |
| `isSkipped` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `usesMocks` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `statementCount` (`src/apidacs/analyzer.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/analyzer.ts) | none |
| `body` (`src/apidacs/analyzer.ts`) | `CONSUMED` | walkAst | walkAst@src/apidacs/analyzer.ts:1108 | unassigned | walkAst |
| `isEmpty` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `isCustomTestCase` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `isCustomRunCase` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `testId` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | stableId | stableId@src/apidacs/analyzer.ts:1231 | unassigned | stableId |
| `testDesc` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `testTitle` (`src/apidacs/analyzer.ts`) | `CONSUMED` | stableId, stableId | stableId@src/apidacs/analyzer.ts:1162, stableId@src/apidacs/analyzer.ts:1196 | unassigned | stableId |
| `categoryLabel` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fnArg` (`src/apidacs/analyzer.ts`) | `CONSUMED` | walkAst | walkAst@src/apidacs/analyzer.ts:1222 | unassigned | walkAst |
| `assertionCount` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `covered` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `cn` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | calls.push, test, test, test, covered.push, test, test, covered.push | calls.push@src/apidacs/analyzer.ts:1111, test@src/apidacs/analyzer.ts:1154, test@src/apidacs/analyzer.ts:1155 | unassigned | calls.push |
| `sym` (`src/apidacs/analyzer.ts`) | `CONSUMED` | testCoveredSymbolsGlobal.has, testCoveredSymbolsGlobal.set, testCoveredSymbolsGlobal.get, testCoveredSymbolsGlobal.has, testCoveredSymbolsGlobal.set, testCoveredSymbolsGlobal.get | testCoveredSymbolsGlobal.has@src/apidacs/analyzer.ts:1175, testCoveredSymbolsGlobal.set@src/apidacs/analyzer.ts:1175, testCoveredSymbolsGlobal.get@src/apidacs/analyzer.ts:1176 | unassigned | testCoveredSymbolsGlobal.has |
| `left` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `calleeName` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | isLoggingCall | isLoggingCall@src/apidacs/analyzer.ts:1279 | unassigned | isLoggingCall |
| `isTag` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `locStr` (`src/apidacs/analyzer.ts`) | `CONSUMED` | v.logOnlyReads.push, v.readLocations.push, v.readLocations.push, v.readLocations.push, v.readLocations.push, v.readLocations.push, v.readLocations.push | v.logOnlyReads.push@src/apidacs/analyzer.ts:1280, v.readLocations.push@src/apidacs/analyzer.ts:1285, v.readLocations.push@src/apidacs/analyzer.ts:1291 | unassigned | v.logOnlyReads.push |
| `hasRealReads` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `hasLogsOnly` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `isPropagated` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `callTarget` (`src/apidacs/analyzer.ts`) | `CONSUMED` | stableId, stableId | stableId@src/apidacs/analyzer.ts:1406, stableId@src/apidacs/analyzer.ts:1410 | unassigned | stableId |
| `ui` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `endpoints` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `matchedEndpoint` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `status` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `featId` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `allPythonFnNames` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `names` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `n` (`src/apidacs/analyzer.ts`) | `CONSUMED` | allPythonFnNames.add | allPythonFnNames.add@src/apidacs/analyzer.ts:1504 | unassigned | allPythonFnNames.add |
| `pyIsTest` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `isDefLine` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `ownDefName` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `tokens` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `tok` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | allPythonFnNames.has, allCallNamesGlobal.get, allCallNamesGlobal.set, testCoveredSymbolsGlobal.get, testCoveredSymbolsGlobal.set | allPythonFnNames.has@src/apidacs/analyzer.ts:1519, allCallNamesGlobal.get@src/apidacs/analyzer.ts:1521, allCallNamesGlobal.set@src/apidacs/analyzer.ts:1524 | unassigned | allPythonFnNames.has |
| `loc` (`src/apidacs/analyzer.ts`) | `CONSUMED` | list.push, list.includes, list.push, tList.includes, tList.push | list.push@src/apidacs/analyzer.ts:466, list.includes@src/apidacs/analyzer.ts:1526, list.push@src/apidacs/analyzer.ts:1526 | unassigned | list.push |
| `list` (`src/apidacs/analyzer.ts`) | `CONSUMED` | allCallNamesGlobal.set, allCallNamesGlobal.set | allCallNamesGlobal.set@src/apidacs/analyzer.ts:464, allCallNamesGlobal.set@src/apidacs/analyzer.ts:1524 | ui-or-service-consumer (src/apidacs/analyzer.ts) | allCallNamesGlobal.set |
| `fn` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `callers` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `pyAllExports` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `isImportedElsewhere` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `isInTestFile` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `pv` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fileImports` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `isImported` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `feat` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `ep` (`src/apidacs/analyzer.ts`) | `CONSUMED` | backendEndpoints.has | backendEndpoints.has@src/apidacs/analyzer.ts:1433 | unassigned | backendEndpoints.has |
| `cycles` (`src/apidacs/analyzer.ts`) | `PROPAGATED` | none | return@src/apidacs/analyzer.ts:363 | unassigned | return@src/apidacs/analyzer.ts:363 |
| `cycle` (`src/apidacs/analyzer.ts`) | `CONSUMED` | cycles.push | cycles.push@src/apidacs/analyzer.ts:349 | unassigned | cycles.push |
| `cycleLabel` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `tscBin` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | fs.existsSync, fs.existsSync | fs.existsSync@src/apidacs/analyzer.ts:1670, fs.existsSync@src/apidacs/analyzer.ts:1671 | unassigned | fs.existsSync |
| `cmd` (`src/apidacs/analyzer.ts`) | `CONSUMED` | safeSpawn | safeSpawn@src/apidacs/analyzer.ts:1672 | unassigned | safeSpawn |
| `args` (`src/apidacs/analyzer.ts`) | `CONSUMED` | safeSpawn | safeSpawn@src/apidacs/analyzer.ts:1672 | unassigned | safeSpawn |
| `res` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `output` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `tsLines` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `lineText` (`src/apidacs/analyzer.ts`) | `CONSUMED` | test, pendingCallSiteRegex.exec | test@src/apidacs/analyzer.ts:2183, pendingCallSiteRegex.exec@src/apidacs/analyzer.ts:2240 | unassigned | test |
| `ta` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `inner` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `rt` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `start` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `seenF` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `rawLines` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `codeLines` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `comments` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `tripleQuote` (`src/apidacs/analyzer.ts`) | `CONSUMED` | line.startsWith | line.startsWith@src/apidacs/analyzer.ts:1821 | unassigned | line.startsWith |
| `tripleIsFString` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fExprDepth` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `idx` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | pathList.slice | pathList.slice@src/apidacs/analyzer.ts:345 | unassigned | pathList.slice |
| `singleQuote` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `singleIsFString` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `ch` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `PYTHON_FRAMEWORK_HOOK_NAMES` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `dec` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | test, test | test@src/apidacs/analyzer.ts:1956, test@src/apidacs/analyzer.ts:1958 | unassigned | test |
| `cleanSpec` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `dotMatch` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `upLevels` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `baseDir` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | path.posix.dirname, path.posix.join | path.posix.dirname@src/apidacs/analyzer.ts:1984, path.posix.join@src/apidacs/analyzer.ts:1986 | unassigned | path.posix.dirname |
| `i` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | line.startsWith, line.startsWith, line.startsWith, line.slice, isPythonFStringPrefix, isPythonFStringPrefix, line.slice | line.startsWith@src/apidacs/analyzer.ts:1821, line.startsWith@src/apidacs/analyzer.ts:1882, line.startsWith@src/apidacs/analyzer.ts:1882 | unassigned | line.startsWith |
| `joined` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `candidates` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `c` (`src/apidacs/analyzer.ts`) | `CONSUMED` | allRelPaths.has | allRelPaths.has@src/apidacs/analyzer.ts:1989, return@src/apidacs/analyzer.ts:1989 | unassigned | allRelPaths.has |
| `modPath` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `rel` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | isIgnoredByPattern, stableId | isIgnoredByPattern@src/apidacs/analyzer.ts:230, stableId@src/apidacs/analyzer.ts:1692, return@src/apidacs/analyzer.ts:2003 | unassigned | isIgnoredByPattern |
| `out` (`src/apidacs/analyzer.ts`) | `CONSUMED` | codeLines.push | codeLines.push@src/apidacs/analyzer.ts:1912, return@src/apidacs/analyzer.ts:2012, return@src/apidacs/analyzer.ts:2018 | unassigned | codeLines.push |
| `m` (`src/apidacs/analyzer.ts`) | `CONSUMED` | extractTypeAnnotation | extractTypeAnnotation@src/apidacs/analyzer.ts:956 | unassigned | extractTypeAnnotation |
| `itemRegex` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `item` (`src/apidacs/analyzer.ts`) | `CONSUMED` | walkAst | walkAst@src/apidacs/analyzer.ts:76 | unassigned | walkAst |
| `allExports` (`src/apidacs/analyzer.ts`) | `CONSUMED` | pythonAllExportsByFile.set | pythonAllExportsByFile.set@src/apidacs/analyzer.ts:2048 | runtime-pipeline (src/apidacs/analyzer.ts) | pythonAllExportsByFile.set |
| `declaredFns` (`src/apidacs/analyzer.ts`) | `CONSUMED` | pythonDeclaredFnsByFile.set | pythonDeclaredFnsByFile.set@src/apidacs/analyzer.ts:2051 | unassigned | pythonDeclaredFnsByFile.set |
| `codeOnlyContent` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `pendingDecorators` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `activeFromModule` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | recordFromImports | recordFromImports@src/apidacs/analyzer.ts:2116 | unassigned | recordFromImports |
| `activeImportBuffer` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `activeImportLine` (`src/apidacs/analyzer.ts`) | `CONSUMED` | recordFromImports | recordFromImports@src/apidacs/analyzer.ts:2116 | runtime-pipeline (src/apidacs/analyzer.ts) | recordFromImports |
| `targetId` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `targetLabel` (`src/apidacs/analyzer.ts`) | `CONSUMED` | stableId, stableId | stableId@src/apidacs/analyzer.ts:690, stableId@src/apidacs/analyzer.ts:2068 | unassigned | stableId |
| `symSet` (`src/apidacs/analyzer.ts`) | `CONSUMED` | importedSymbolsByTargetFile.set | importedSymbolsByTargetFile.set@src/apidacs/analyzer.ts:2090 | unassigned | importedSymbolsByTargetFile.set |
| `importedName` (`src/apidacs/analyzer.ts`) | `CONSUMED` | test, symSet.add | test@src/apidacs/analyzer.ts:2100, symSet.add@src/apidacs/analyzer.ts:2101 | runtime-pipeline (src/apidacs/analyzer.ts) | test |
| `pendingCallSiteRegex` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `line` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | String, String, String, String, recordCallSite, recordCallSite, recordCallSite, recordCallSite, recordCallSite, recordCallSite, recordCallSite, recordCallSite, recordCallSite, recordCallSite, recordCallSite, recordCallSite, recordCallSite, recordCallSite, recordCallSite, String, String, isPythonFStringPrefix, isPythonFStringPrefix, recordCallSite, recordFromImports, recordPythonImportEdge, String, String, String, recordCallSite, String | String@src/apidacs/analyzer.ts:690, String@src/apidacs/analyzer.ts:763, String@src/apidacs/analyzer.ts:867 | unassigned | String |
| `trimmed` (`src/apidacs/analyzer.ts`) | `CONSUMED` | exec, test, pendingDecorators.push | exec@src/apidacs/analyzer.ts:1512, test@src/apidacs/analyzer.ts:1514, pendingDecorators.push@src/apidacs/analyzer.ts:2128 | unassigned | exec |
| `closingIdx` (`src/apidacs/analyzer.ts`) | `CONSUMED` | activeImportBuffer.slice | activeImportBuffer.slice@src/apidacs/analyzer.ts:2116 | unassigned | activeImportBuffer.slice |
| `decName` (`src/apidacs/analyzer.ts`) | `CONSUMED` | recordCallSite | recordCallSite@src/apidacs/analyzer.ts:2130 | unassigned | recordCallSite |
| `fromImportMatch` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `rest` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | path.posix.join | path.posix.join@src/apidacs/analyzer.ts:1986 | unassigned | path.posix.join |
| `cleaned` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | recordFromImports | recordFromImports@src/apidacs/analyzer.ts:2146 | unassigned | recordFromImports |
| `importMatch` (`src/apidacs/analyzer.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/analyzer.ts) | none |
| `rawPart` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `modSpec` (`src/apidacs/analyzer.ts`) | `CONSUMED` | recordFromImports, resolvePythonImportTarget, recordPythonImportEdge | recordFromImports@src/apidacs/analyzer.ts:2146, resolvePythonImportTarget@src/apidacs/analyzer.ts:2157, recordPythonImportEdge@src/apidacs/analyzer.ts:2159 | unassigned | recordFromImports |
| `targetFile` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | stableId, importedSymbolsByTargetFile.has, importedSymbolsByTargetFile.set, importedSymbolsByTargetFile.get, importedSymbolsByTargetFile.get, importedSymbolsByTargetFile.get, stableId, recordPythonImportEdge, importedSymbolsByTargetFile.get, importedSymbolsByTargetFile.set, recordPythonImportEdge | stableId@src/apidacs/analyzer.ts:661, importedSymbolsByTargetFile.has@src/apidacs/analyzer.ts:674, importedSymbolsByTargetFile.set@src/apidacs/analyzer.ts:675 | unassigned | stableId |
| `defMatch` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `fnName` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | test, test, stableId, fileExports.has, fileExports.has, localFunctions.set, stableId, PYTHON_FRAMEWORK_HOOK_NAMES.has, test, declaredFns.add, stableId, allExports.has, isPythonFrameworkHook, stableId | test@src/apidacs/analyzer.ts:859, test@src/apidacs/analyzer.ts:861, stableId@src/apidacs/analyzer.ts:867 | unassigned | test |
| `rawParamStr` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `rawParams` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `decorators` (`src/apidacs/analyzer.ts`) | `CONSUMED` | isPythonFrameworkHook | isPythonFrameworkHook@src/apidacs/analyzer.ts:2192 | unassigned | isPythonFrameworkHook |
| `clsMatch` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `callMatch` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `callee` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | stableId, stableId, recordCallSite | stableId@src/apidacs/analyzer.ts:892, stableId@src/apidacs/analyzer.ts:896, recordCallSite@src/apidacs/analyzer.ts:2242 | unassigned | stableId |
| `tail` (`src/apidacs/analyzer.ts`) | `CONSUMED` | recordOne, testCoveredSymbolsGlobal.get, testCoveredSymbolsGlobal.set | recordOne@src/apidacs/analyzer.ts:471, testCoveredSymbolsGlobal.get@src/apidacs/analyzer.ts:2245, testCoveredSymbolsGlobal.set@src/apidacs/analyzer.ts:2248 | unassigned | recordOne |
| `tList` (`src/apidacs/analyzer.ts`) | `CONSUMED` | testCoveredSymbolsGlobal.set, testCoveredSymbolsGlobal.set | testCoveredSymbolsGlobal.set@src/apidacs/analyzer.ts:1531, testCoveredSymbolsGlobal.set@src/apidacs/analyzer.ts:2248 | ui-or-service-consumer (src/apidacs/analyzer.ts) | testCoveredSymbolsGlobal.set |
| `assignMatch` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `varName` (`src/apidacs/analyzer.ts`) | `TRANSFORMED` | fileExports.has, stableId, inferIntendedConsumer, localVars.set, test, test, test, allExports.has, escapeRegexLiteral, stableId | fileExports.has@src/apidacs/analyzer.ts:761, stableId@src/apidacs/analyzer.ts:763, inferIntendedConsumer@src/apidacs/analyzer.ts:781 | unassigned | fileExports.has |
| `wordRegex` (`src/apidacs/analyzer.ts`) | `CONSUMED` | codeOnlyContent.match | codeOnlyContent.match@src/apidacs/analyzer.ts:2269 | unassigned | codeOnlyContent.match |
| `totalRefs` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `isRead` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `stage` (`src/apidacs/analyzer.ts`) | `READ` | none | none | unassigned | none |
| `v` (`src/apidacs/analyzer.ts`) | `CONSUMED` | variables.push, variables.push | variables.push@src/apidacs/analyzer.ts:1425, variables.push@src/apidacs/analyzer.ts:2298 | unassigned | variables.push |
| `PLAN_PRICING_SPECS` (`src/apidacs/billing.ts`) | `PROPAGATED` | none | none | unassigned | module-export |
| `DEFAULT_WEBHOOK_TOLERANCE_SEC` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `timestampStr` (`src/apidacs/billing.ts`) | `CONSUMED` | Number | Number@src/apidacs/billing.ts:120 | unassigned | Number |
| `signatures` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `part` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `idx` (`src/apidacs/billing.ts`) | `TRANSFORMED` | part.slice | part.slice@src/apidacs/billing.ts:114 | unassigned | part.slice |
| `key` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `val` (`src/apidacs/billing.ts`) | `TRANSFORMED` | signatures.push | signatures.push@src/apidacs/billing.ts:117 | unassigned | signatures.push |
| `timestamp` (`src/apidacs/billing.ts`) | `TRANSFORMED` | Number.isFinite | Number.isFinite@src/apidacs/billing.ts:121 | unassigned | Number.isFinite |
| `nowSec` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `toleranceSec` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `bodyText` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `signedPayload` (`src/apidacs/billing.ts`) | `CONSUMED` | update | update@src/apidacs/billing.ts:135 | ui-or-service-consumer (src/apidacs/billing.ts) | update |
| `expectedHex` (`src/apidacs/billing.ts`) | `CONSUMED` | Buffer.from | Buffer.from@src/apidacs/billing.ts:137 | unassigned | Buffer.from |
| `expectedBuf` (`src/apidacs/billing.ts`) | `CONSUMED` | crypto.timingSafeEqual | crypto.timingSafeEqual@src/apidacs/billing.ts:142 | unassigned | crypto.timingSafeEqual |
| `candidate` (`src/apidacs/billing.ts`) | `CONSUMED` | test, Buffer.from | test@src/apidacs/billing.ts:140, Buffer.from@src/apidacs/billing.ts:141 | unassigned | test |
| `candidateBuf` (`src/apidacs/billing.ts`) | `CONSUMED` | crypto.timingSafeEqual | crypto.timingSafeEqual@src/apidacs/billing.ts:142 | unassigned | crypto.timingSafeEqual |
| `endMs` (`src/apidacs/billing.ts`) | `TRANSFORMED` | Number.isFinite | Number.isFinite@src/apidacs/billing.ts:155 | unassigned | Number.isFinite |
| `metaTier` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `priceId` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `items` (`src/apidacs/billing.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/billing.ts) | none |
| `apidacsDir` (`src/apidacs/billing.ts`) | `CONSUMED` | ensureDir, path.join | ensureDir@src/apidacs/billing.ts:224, path.join@src/apidacs/billing.ts:225 | unassigned | ensureDir |
| `row` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `sub` (`src/apidacs/billing.ts`) | `CONSUMED` | isSubscriptionActive | return@src/apidacs/billing.ts:299, isSubscriptionActive@src/apidacs/billing.ts:304 | unassigned | isSubscriptionActive |
| `rows` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `previousTier` (`src/apidacs/billing.ts`) | `CONSUMED` | run | run@src/apidacs/billing.ts:387 | unassigned | run |
| `dup` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `obj` (`src/apidacs/billing.ts`) | `CONSUMED` | mapStripeTierFromMetadataOrPrice, mapStripeInterval, mapStripeTierFromMetadataOrPrice, mapStripeInterval | mapStripeTierFromMetadataOrPrice@src/apidacs/billing.ts:478, mapStripeInterval@src/apidacs/billing.ts:484, mapStripeTierFromMetadataOrPrice@src/apidacs/billing.ts:502 | unassigned | mapStripeTierFromMetadataOrPrice |
| `metadata` (`src/apidacs/billing.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/billing.ts) | none |
| `workspaceId` (`src/apidacs/billing.ts`) | `TRANSFORMED` | get, getSubscription, all, getSubscription, run | get@src/apidacs/billing.ts:272, getSubscription@src/apidacs/billing.ts:303, all@src/apidacs/billing.ts:312 | unassigned | get |
| `subId` (`src/apidacs/billing.ts`) | `CONSUMED` | get | get@src/apidacs/billing.ts:452 | unassigned | get |
| `match` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `now` (`src/apidacs/billing.ts`) | `TRANSFORMED` | run, stableId, run, run | run@src/apidacs/billing.ts:375, stableId@src/apidacs/billing.ts:385, run@src/apidacs/billing.ts:393 | unassigned | run |
| `handled` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `summary` (`src/apidacs/billing.ts`) | `CONSUMED` | run | run@src/apidacs/billing.ts:579 | unassigned | run |
| `existing` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `periodEndSec` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `periodEndIso` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `tier` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `status` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `effectiveTier` (`src/apidacs/billing.ts`) | `READ` | none | none | unassigned | none |
| `originalEmitWarning` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `msg` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `positional` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `flags` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `arg` (`src/apidacs/cli.ts`) | `TRANSFORMED` | positional.push | positional.push@src/apidacs/cli.ts:60 | unassigned | positional.push |
| `eqIdx` (`src/apidacs/cli.ts`) | `TRANSFORMED` | arg.slice | arg.slice@src/apidacs/cli.ts:43 | unassigned | arg.slice |
| `key` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `next` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `asJson` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText | printJsonOrText@src/apidacs/cli.ts:138, printJsonOrText@src/apidacs/cli.ts:151, printJsonOrText@src/apidacs/cli.ts:165 | unassigned | printJsonOrText |
| `projectRoot` (`src/apidacs/cli.ts`) | `TRANSFORMED` | installGitHooks, registry.ensureProject, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, engine.evaluateCompliance, engine.evaluateCompliance, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, engine.runFullScanAndLifecycle, engine.verifyFinding, getGitStatus, engine.evaluateCompliance, validateDocumentationConsistency, generateAllMarkdownDocs, reg.ensureProject, engine.evaluateCompliance, engine.evaluateCompliance | installGitHooks@src/apidacs/cli.ts:164, registry.ensureProject@src/apidacs/cli.ts:190, engine.runFullScanAndLifecycle@src/apidacs/cli.ts:195 | unassigned | installGitHooks |
| `cmd` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `sub` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `arg2` (`src/apidacs/cli.ts`) | `TRANSFORMED` | all, all, all, all, engine.setDisposition, engine.closeFinding, engine.reopenFinding, engine.investigateFinding, all, engine.createRemediationPlan, engine.approveRemediationPlan, get, engine.verifyFinding, includes, includes, engine.analyzeChangeImpact | all@src/apidacs/cli.ts:314, all@src/apidacs/cli.ts:315, all@src/apidacs/cli.ts:318 | unassigned | all |
| `plat` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `lines` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `port` (`src/apidacs/cli.ts`) | `TRANSFORMED` | startStandaloneServe, tester.listen, server.listen | startStandaloneServe@src/apidacs/cli.ts:185, tester.listen@src/apidacs/cli.ts:614, server.listen@src/apidacs/cli.ts:852 | runtime-pipeline (src/apidacs/cli.ts) | startStandaloneServe |
| `isDesktop` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `shouldOpen` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `explicitProject` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `serveRoot` (`src/apidacs/cli.ts`) | `CONSUMED` | fs.existsSync, fs.mkdirSync, startStandaloneServe | fs.existsSync@src/apidacs/cli.ts:182, fs.mkdirSync@src/apidacs/cli.ts:183, startStandaloneServe@src/apidacs/cli.ts:185 | unassigned | fs.existsSync |
| `registry` (`src/apidacs/cli.ts`) | `CONSUMED` | generateAllMarkdownDocs, generateAllMarkdownDocs, generateAllMarkdownDocs, validateDocumentationConsistency, generateAllMarkdownDocs | generateAllMarkdownDocs@src/apidacs/cli.ts:200, generateAllMarkdownDocs@src/apidacs/cli.ts:226, generateAllMarkdownDocs@src/apidacs/cli.ts:270 | unassigned | generateAllMarkdownDocs |
| `project` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `scanRes` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `dest` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `byState` (`src/apidacs/cli.ts`) | `CONSUMED` | Object.entries | Object.entries@src/apidacs/cli.ts:287 | ui-or-service-consumer (src/apidacs/cli.ts) | Object.entries |
| `summary` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText | printJsonOrText@src/apidacs/cli.ts:285 | unassigned | printJsonOrText |
| `inv` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `hist` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText | printJsonOrText@src/apidacs/cli.ts:328 | unassigned | printJsonOrText |
| `cls` (`src/apidacs/cli.ts`) | `CONSUMED` | engine.setDisposition | engine.setDisposition@src/apidacs/cli.ts:338 | unassigned | engine.setDisposition |
| `disp` (`src/apidacs/cli.ts`) | `CONSUMED` | engine.setDisposition | engine.setDisposition@src/apidacs/cli.ts:338 | unassigned | engine.setDisposition |
| `conf` (`src/apidacs/cli.ts`) | `CONSUMED` | engine.setDisposition | engine.setDisposition@src/apidacs/cli.ts:338 | unassigned | engine.setDisposition |
| `rat` (`src/apidacs/cli.ts`) | `CONSUMED` | engine.setDisposition | engine.setDisposition@src/apidacs/cli.ts:338 | unassigned | engine.setDisposition |
| `f` (`src/apidacs/cli.ts`) | `CONSUMED` | engine.analyzeChangeImpact | engine.analyzeChangeImpact@src/apidacs/cli.ts:505 | unassigned | engine.analyzeChangeImpact |
| `reason` (`src/apidacs/cli.ts`) | `CONSUMED` | engine.reopenFinding | engine.reopenFinding@src/apidacs/cli.ts:360 | unassigned | engine.reopenFinding |
| `r` (`src/apidacs/cli.ts`) | `CONSUMED` | setTimeout | setTimeout@src/apidacs/cli.ts:780 | unassigned | setTimeout |
| `ev` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify | printJsonOrText@src/apidacs/cli.ts:396, JSON.stringify@src/apidacs/cli.ts:396 | unassigned | printJsonOrText |
| `apprId` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `plans` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify | printJsonOrText@src/apidacs/cli.ts:425, JSON.stringify@src/apidacs/cli.ts:425 | unassigned | printJsonOrText |
| `plan` (`src/apidacs/cli.ts`) | `TRANSFORMED` | printJsonOrText, printJsonOrText, JSON.stringify | printJsonOrText@src/apidacs/cli.ts:408, printJsonOrText@src/apidacs/cli.ts:430, JSON.stringify@src/apidacs/cli.ts:430 | unassigned | printJsonOrText |
| `res` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText | printJsonOrText@src/apidacs/cli.ts:151, printJsonOrText@src/apidacs/cli.ts:165, printJsonOrText@src/apidacs/cli.ts:355 | unassigned | printJsonOrText |
| `edges` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `cycles` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify | printJsonOrText@src/apidacs/cli.ts:484, JSON.stringify@src/apidacs/cli.ts:485 | unassigned | printJsonOrText |
| `filtered` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText, printJsonOrText | printJsonOrText@src/apidacs/cli.ts:389, printJsonOrText@src/apidacs/cli.ts:446, printJsonOrText@src/apidacs/cli.ts:455 | unassigned | printJsonOrText |
| `imp` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify, printJsonOrText, JSON.stringify | printJsonOrText@src/apidacs/cli.ts:346, JSON.stringify@src/apidacs/cli.ts:346, printJsonOrText@src/apidacs/cli.ts:501 | unassigned | printJsonOrText |
| `git` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `impacts` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify | printJsonOrText@src/apidacs/cli.ts:506, JSON.stringify@src/apidacs/cli.ts:507 | unassigned | printJsonOrText |
| `tests` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify | printJsonOrText@src/apidacs/cli.ts:514, JSON.stringify@src/apidacs/cli.ts:514 | unassigned | printJsonOrText |
| `list` (`src/apidacs/cli.ts`) | `TRANSFORMED` | printJsonOrText, printJsonOrText | printJsonOrText@src/apidacs/cli.ts:294, printJsonOrText@src/apidacs/cli.ts:520 | ui-or-service-consumer (src/apidacs/cli.ts) | printJsonOrText |
| `val` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, printJsonOrText | printJsonOrText@src/apidacs/cli.ts:258, printJsonOrText@src/apidacs/cli.ts:538 | unassigned | printJsonOrText |
| `docs` (`src/apidacs/cli.ts`) | `CONSUMED` | Object.keys, Object.keys | Object.keys@src/apidacs/cli.ts:546, Object.keys@src/apidacs/cli.ts:547 | unassigned | Object.keys |
| `req` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `body` (`src/apidacs/cli.ts`) | `CONSUMED` | JSON.parse | JSON.parse@src/apidacs/cli.ts:584 | unassigned | JSON.parse |
| `parsed` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `tester` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `winCandidates` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `macApps` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `bin` (`src/apidacs/cli.ts`) | `CONSUMED` | fs.existsSync, spawn, fs.existsSync, spawn | fs.existsSync@src/apidacs/cli.ts:630, spawn@src/apidacs/cli.ts:632, fs.existsSync@src/apidacs/cli.ts:658 | unassigned | fs.existsSync |
| `linuxBins` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `pathDirs` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `name` (`src/apidacs/cli.ts`) | `CONSUMED` | path.join, path.join | path.join@src/apidacs/cli.ts:670, path.join@src/apidacs/cli.ts:672 | unassigned | path.join |
| `found` (`src/apidacs/cli.ts`) | `CONSUMED` | path.join | path.join@src/apidacs/cli.ts:672 | unassigned | path.join |
| `candidates` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `baseDir` (`src/apidacs/cli.ts`) | `CONSUMED` | path.join, path.join, path.join, path.resolve, path.join, path.resolve | path.join@src/apidacs/cli.ts:689, path.join@src/apidacs/cli.ts:690, path.join@src/apidacs/cli.ts:694 | unassigned | path.join |
| `c` (`src/apidacs/cli.ts`) | `PROPAGATED` | none | return@src/apidacs/cli.ts:705 | unassigned | return@src/apidacs/cli.ts:705 |
| `openBrowser` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `appMode` (`src/apidacs/cli.ts`) | `TRANSFORMED` | openUrlInBrowser, openUrlInBrowser, openUrlInBrowser, openUrlInBrowser | openUrlInBrowser@src/apidacs/cli.ts:732, openUrlInBrowser@src/apidacs/cli.ts:743, openUrlInBrowser@src/apidacs/cli.ts:776 | runtime-pipeline (src/apidacs/cli.ts) | openUrlInBrowser |
| `guiAssets` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `targetPort` (`src/apidacs/cli.ts`) | `CONSUMED` | checkApidacsHealth, isPortAvailable, String, checkApidacsHealth | checkApidacsHealth@src/apidacs/cli.ts:728, isPortAvailable@src/apidacs/cli.ts:737, String@src/apidacs/cli.ts:764 | runtime-pipeline (src/apidacs/cli.ts) | checkApidacsHealth |
| `initialState` (`src/apidacs/cli.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/cli.ts) | none |
| `candidate` (`src/apidacs/cli.ts`) | `TRANSFORMED` | checkApidacsHealth, isPortAvailable | checkApidacsHealth@src/apidacs/cli.ts:739, isPortAvailable@src/apidacs/cli.ts:746 | unassigned | checkApidacsHealth |
| `state` (`src/apidacs/cli.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/cli.ts) | none |
| `url` (`src/apidacs/cli.ts`) | `CONSUMED` | openUrlInBrowser, openUrlInBrowser, openUrlInBrowser, openUrlInBrowser, openUrlInBrowser | openUrlInBrowser@src/apidacs/cli.ts:732, openUrlInBrowser@src/apidacs/cli.ts:743, openUrlInBrowser@src/apidacs/cli.ts:776 | unassigned | openUrlInBrowser |
| `child` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `opened` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `i` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `server` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `reg` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `engine` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `proj` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `urlPath` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `findings` (`src/apidacs/cli.ts`) | `READ` | none | none | unassigned | none |
| `comp` (`src/apidacs/cli.ts`) | `CONSUMED` | printJsonOrText, JSON.stringify | printJsonOrText@src/apidacs/cli.ts:531, JSON.stringify@src/apidacs/cli.ts:817 | unassigned | printJsonOrText |
| `rows` (`src/apidacs/cli.ts`) | `TRANSFORMED` | printJsonOrText | printJsonOrText@src/apidacs/cli.ts:472 | unassigned | printJsonOrText |
| `MANDATORY_DOC_FILES` (`src/apidacs/docs.ts`) | `PROPAGATED` | none | none | unassigned | module-export |
| `project` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `lastScan` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `scanStamp` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `files` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `vars` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `fns` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `types` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `features` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `edges` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `findings` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `tests` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `exceptions` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `history` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `plans` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `openFindings` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `closedFindings` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `docs` (`src/apidacs/docs.ts`) | `PROPAGATED` | none | return@src/apidacs/docs.ts:316 | unassigned | return@src/apidacs/docs.ts:316 |
| `reads` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `logs` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `members` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `params` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `callers` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `callees` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `calls` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `dests` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `tempExpected` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `driftedFiles` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `missingFiles` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `filePath` (`src/apidacs/docs.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@src/apidacs/docs.ts:330, fs.readFileSync@src/apidacs/docs.ts:334 | unassigned | fs.existsSync |
| `actual` (`src/apidacs/docs.ts`) | `CONSUMED` | hashNormalizedContent | hashNormalizedContent@src/apidacs/docs.ts:335 | unassigned | hashNormalizedContent |
| `docsDir` (`src/apidacs/docs.ts`) | `CONSUMED` | ensureDir, path.join, path.join, path.join, path.join | ensureDir@src/apidacs/docs.ts:36, path.join@src/apidacs/docs.ts:313, path.join@src/apidacs/docs.ts:329 | unassigned | ensureDir |
| `backup` (`src/apidacs/docs.ts`) | `READ` | none | none | unassigned | none |
| `name` (`src/apidacs/docs.ts`) | `CONSUMED` | path.join, path.join, missingFiles.push, driftedFiles.push, path.join, backup.set, path.join | path.join@src/apidacs/docs.ts:313, path.join@src/apidacs/docs.ts:329, missingFiles.push@src/apidacs/docs.ts:331 | unassigned | path.join |
| `generated` (`src/apidacs/docs.ts`) | `PROPAGATED` | none | return@src/apidacs/docs.ts:368 | runtime-pipeline (src/apidacs/docs.ts) | return@src/apidacs/docs.ts:368 |
| `p` (`src/apidacs/docs.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync, fs.existsSync, fs.unlinkSync, fs.writeFileSync | fs.existsSync@src/apidacs/docs.ts:356, fs.readFileSync@src/apidacs/docs.ts:356, fs.existsSync@src/apidacs/docs.ts:363 | unassigned | fs.existsSync |
| `TIER_ORDER` (`src/apidacs/entitlements.ts`) | `PROPAGATED` | none | none | unassigned | module-export |
| `TIER_DEFINITIONS` (`src/apidacs/entitlements.ts`) | `PROPAGATED` | none | none | unassigned | module-export |
| `CAPABILITY_REQUIRED_TIER` (`src/apidacs/entitlements.ts`) | `PROPAGATED` | none | none | unassigned | module-export |
| `trimmed` (`src/apidacs/entitlements.ts`) | `READ` | none | none | unassigned | none |
| `parsed` (`src/apidacs/entitlements.ts`) | `READ` | none | none | unassigned | none |
| `normalized` (`src/apidacs/entitlements.ts`) | `READ` | none | none | unassigned | none |
| `fromEnv` (`src/apidacs/entitlements.ts`) | `READ` | none | none | unassigned | none |
| `subTier` (`src/apidacs/entitlements.ts`) | `READ` | none | none | unassigned | none |
| `def` (`src/apidacs/entitlements.ts`) | `READ` | none | none | unassigned | none |
| `checkoutUrls` (`src/apidacs/entitlements.ts`) | `READ` | none | none | unassigned | none |
| `webhookConfigured` (`src/apidacs/entitlements.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/entitlements.ts) | none |
| `billingConfigured` (`src/apidacs/entitlements.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/entitlements.ts) | none |
| `subscription` (`src/apidacs/entitlements.ts`) | `READ` | none | none | unassigned | none |
| `capabilities` (`src/apidacs/entitlements.ts`) | `READ` | none | none | unassigned | none |
| `reqName` (`src/apidacs/entitlements.ts`) | `READ` | none | none | unassigned | none |
| `normalized` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `lines` (`src/apidacs/fix-engine/diff.ts`) | `PROPAGATED` | none | return@src/apidacs/fix-engine/diff.ts:17 | unassigned | return@src/apidacs/fix-engine/diff.ts:17 |
| `maxPrefix` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `oldEnd` (`src/apidacs/fix-engine/diff.ts`) | `TRANSFORMED` | oldLines.slice | oldLines.slice@src/apidacs/fix-engine/diff.ts:49 | unassigned | oldLines.slice |
| `newEnd` (`src/apidacs/fix-engine/diff.ts`) | `TRANSFORMED` | newLines.slice | newLines.slice@src/apidacs/fix-engine/diff.ts:50 | unassigned | newLines.slice |
| `midOld` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `midNew` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `MAX_LCS_CELLS` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `m` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `n` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `dp` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `j` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `i` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `oldLines` (`src/apidacs/fix-engine/diff.ts`) | `CONSUMED` | diffLineArrays | diffLineArrays@src/apidacs/fix-engine/diff.ts:163 | unassigned | diffLineArrays |
| `newLines` (`src/apidacs/fix-engine/diff.ts`) | `CONSUMED` | diffLineArrays | diffLineArrays@src/apidacs/fix-engine/diff.ts:163 | unassigned | diffLineArrays |
| `edits` (`src/apidacs/fix-engine/diff.ts`) | `PROPAGATED` | none | return@src/apidacs/fix-engine/diff.ts:145 | unassigned | return@src/apidacs/fix-engine/diff.ts:145 |
| `changeIndices` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `additions` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `deletions` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `ranges` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `idx` (`src/apidacs/fix-engine/diff.ts`) | `TRANSFORMED` | changeIndices.push | changeIndices.push@src/apidacs/fix-engine/diff.ts:170 | unassigned | changeIndices.push |
| `start` (`src/apidacs/fix-engine/diff.ts`) | `TRANSFORMED` | edits.slice | edits.slice@src/apidacs/fix-engine/diff.ts:201 | unassigned | edits.slice |
| `end` (`src/apidacs/fix-engine/diff.ts`) | `TRANSFORMED` | Math.max | Math.max@src/apidacs/fix-engine/diff.ts:194 | unassigned | Math.max |
| `last` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `hunks` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `slice` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `firstOld` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `firstNew` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `oldCount` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `newCount` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `unifiedLines` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `hunk` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `line` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `prefix` (`src/apidacs/fix-engine/diff.ts`) | `TRANSFORMED` | oldLines.slice, newLines.slice | oldLines.slice@src/apidacs/fix-engine/diff.ts:49, newLines.slice@src/apidacs/fix-engine/diff.ts:50 | unassigned | oldLines.slice |
| `firstHunk` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `lastHunk` (`src/apidacs/fix-engine/diff.ts`) | `READ` | none | none | unassigned | none |
| `edges` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `deps` (`src/apidacs/fix-engine/engine.ts`) | `CONSUMED` | Array.from | Array.from@src/apidacs/fix-engine/engine.ts:105 | unassigned | Array.from |
| `edge` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `dependentComponents` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `matchingProviders` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `generated` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/fix-engine/engine.ts) | none |
| `provider` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `items` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/fix-engine/engine.ts) | none |
| `existing` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `rejected` (`src/apidacs/fix-engine/engine.ts`) | `CONSUMED` | registry.appendFixProposalRevision | registry.appendFixProposalRevision@src/apidacs/fix-engine/engine.ts:242, return@src/apidacs/fix-engine/engine.ts:251 | unassigned | registry.appendFixProposalRevision |
| `proposal` (`src/apidacs/fix-engine/engine.ts`) | `CONSUMED` | validator.validateProposal, registry.upsertFixProposal, registry.appendFixProposalRevision, validator.validateProposal | validator.validateProposal@src/apidacs/fix-engine/engine.ts:176, registry.upsertFixProposal@src/apidacs/fix-engine/engine.ts:199, registry.appendFixProposalRevision@src/apidacs/fix-engine/engine.ts:201 | unassigned | validator.validateProposal |
| `validation` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `approved` (`src/apidacs/fix-engine/engine.ts`) | `CONSUMED` | registry.appendFixProposalRevision | registry.appendFixProposalRevision@src/apidacs/fix-engine/engine.ts:287, return@src/apidacs/fix-engine/engine.ts:296 | unassigned | registry.appendFixProposalRevision |
| `exec` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `beforeOpenIds` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `scanResult` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/fix-engine/engine.ts) | none |
| `afterFindings` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `original` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `originalFindingResolved` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `openAfter` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `newlyIntroducedIssues` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `verificationRunId` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `lifecycleVerif` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `overallStatus` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `summary` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `report` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/fix-engine/engine.ts) | none |
| `nextProposalStatus` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `updatedProp` (`src/apidacs/fix-engine/engine.ts`) | `CONSUMED` | registry.appendFixProposalRevision | registry.appendFixProposalRevision@src/apidacs/fix-engine/engine.ts:415 | unassigned | registry.appendFixProposalRevision |
| `updated` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `invCount` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `readyStates` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/fix-engine/engine.ts) | none |
| `row` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `state` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/fix-engine/engine.ts) | none |
| `disposition` (`src/apidacs/fix-engine/engine.ts`) | `CONSUMED` | FixEngine.NO_CHANGE_DISPOSITIONS.has, defaultClassificationForDisposition, lifecycle.setDisposition | FixEngine.NO_CHANGE_DISPOSITIONS.has@src/apidacs/fix-engine/engine.ts:599, defaultClassificationForDisposition@src/apidacs/fix-engine/engine.ts:605, lifecycle.setDisposition@src/apidacs/fix-engine/engine.ts:610 | unassigned | FixEngine.NO_CHANGE_DISPOSITIONS.has |
| `currentRow` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `targetClassification` (`src/apidacs/fix-engine/engine.ts`) | `CONSUMED` | lifecycle.setDisposition | lifecycle.setDisposition@src/apidacs/fix-engine/engine.ts:674 | unassigned | lifecycle.setDisposition |
| `refreshedState` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/fix-engine/engine.ts) | none |
| `verify` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `hasApproval` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `now` (`src/apidacs/fix-engine/engine.ts`) | `CONSUMED` | run | run@src/apidacs/fix-engine/engine.ts:766 | unassigned | run |
| `steps` (`src/apidacs/fix-engine/engine.ts`) | `CONSUMED` | ensureReadyForRemediationOrClose, syncDocsQuietly, syncDocsQuietly, ensureReadyForRemediationOrClose, ensureReadyForRemediationOrClose, syncDocsQuietly | ensureReadyForRemediationOrClose@src/apidacs/fix-engine/engine.ts:595, syncDocsQuietly@src/apidacs/fix-engine/engine.ts:633, syncDocsQuietly@src/apidacs/fix-engine/engine.ts:786 | unassigned | ensureReadyForRemediationOrClose |
| `finding` (`src/apidacs/fix-engine/engine.ts`) | `CONSUMED` | getDependentComponents, p.supports | getDependentComponents@src/apidacs/fix-engine/engine.ts:123, p.supports@src/apidacs/fix-engine/engine.ts:124, return@src/apidacs/fix-engine/engine.ts:455 | unassigned | getDependentComponents |
| `existingApplied` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `bundle` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `candidates` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `chosen` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `rank` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `d` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `curRow` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `classification` (`src/apidacs/fix-engine/engine.ts`) | `CONSUMED` | lifecycle.setDisposition, lifecycle.setDisposition | lifecycle.setDisposition@src/apidacs/fix-engine/engine.ts:610, lifecycle.setDisposition@src/apidacs/fix-engine/engine.ts:967 | unassigned | lifecycle.setDisposition |
| `postDispState` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/fix-engine/engine.ts) | none |
| `plan` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `latestPlan` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `approvedProposal` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `execution` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `passed` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `rolledBack` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `curAfterVerify` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `verifyCheck` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `rationale` (`src/apidacs/fix-engine/engine.ts`) | `CONSUMED` | lifecycle.setDisposition, lifecycle.closeFinding, lifecycle.setDisposition, lifecycle.closeFinding, lifecycle.closeFinding | lifecycle.setDisposition@src/apidacs/fix-engine/engine.ts:610, lifecycle.closeFinding@src/apidacs/fix-engine/engine.ts:617, lifecycle.setDisposition@src/apidacs/fix-engine/engine.ts:677 | unassigned | lifecycle.setDisposition |
| `project` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `limit` (`src/apidacs/fix-engine/engine.ts`) | `CONSUMED` | slice | slice@src/apidacs/fix-engine/engine.ts:1171 | unassigned | slice |
| `includePatches` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `targets` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `allowed` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `sevRank` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `results` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/fix-engine/engine.ts) | none |
| `closedCount` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `rolledBackCount` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `manualRequiredCount` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `failedCount` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `f` (`src/apidacs/fix-engine/engine.ts`) | `READ` | none | none | unassigned | none |
| `res` (`src/apidacs/fix-engine/engine.ts`) | `CONSUMED` | results.push | results.push@src/apidacs/fix-engine/engine.ts:1184 | unassigned | results.push |
| `dir` (`src/apidacs/fix-engine/executor.ts`) | `CONSUMED` | path.join | path.join@src/apidacs/fix-engine/executor.ts:12 | unassigned | path.join |
| `tmpName` (`src/apidacs/fix-engine/executor.ts`) | `CONSUMED` | path.join | path.join@src/apidacs/fix-engine/executor.ts:12 | unassigned | path.join |
| `tmpPath` (`src/apidacs/fix-engine/executor.ts`) | `CONSUMED` | fs.writeFileSync, fs.renameSync | fs.writeFileSync@src/apidacs/fix-engine/executor.ts:13, fs.renameSync@src/apidacs/fix-engine/executor.ts:14 | unassigned | fs.writeFileSync |
| `proposal` (`src/apidacs/fix-engine/executor.ts`) | `CONSUMED` | validator.validateProposal | validator.validateProposal@src/apidacs/fix-engine/executor.ts:48 | unassigned | validator.validateProposal |
| `validation` (`src/apidacs/fix-engine/executor.ts`) | `READ` | none | none | unassigned | none |
| `backups` (`src/apidacs/fix-engine/executor.ts`) | `READ` | none | none | unassigned | none |
| `writtenPaths` (`src/apidacs/fix-engine/executor.ts`) | `READ` | none | none | unassigned | none |
| `originalContent` (`src/apidacs/fix-engine/executor.ts`) | `CONSUMED` | hashNormalizedContent | hashNormalizedContent@src/apidacs/fix-engine/executor.ts:72 | unassigned | hashNormalizedContent |
| `originalSha` (`src/apidacs/fix-engine/executor.ts`) | `READ` | none | none | unassigned | none |
| `appliedSha` (`src/apidacs/fix-engine/executor.ts`) | `READ` | none | none | unassigned | none |
| `i` (`src/apidacs/fix-engine/executor.ts`) | `READ` | none | none | unassigned | none |
| `change` (`src/apidacs/fix-engine/executor.ts`) | `READ` | none | none | unassigned | none |
| `written` (`src/apidacs/fix-engine/executor.ts`) | `READ` | none | none | unassigned | none |
| `message` (`src/apidacs/fix-engine/executor.ts`) | `READ` | none | none | unassigned | none |
| `executionId` (`src/apidacs/fix-engine/executor.ts`) | `CONSUMED` | registry.getFixExecution, registry.updateFixExecution, registry.getFixExecution | registry.getFixExecution@src/apidacs/fix-engine/executor.ts:181, registry.updateFixExecution@src/apidacs/fix-engine/executor.ts:239, registry.getFixExecution@src/apidacs/fix-engine/executor.ts:281 | unassigned | registry.getFixExecution |
| `execution` (`src/apidacs/fix-engine/executor.ts`) | `CONSUMED` | registry.insertFixExecution | registry.insertFixExecution@src/apidacs/fix-engine/executor.ts:136, return@src/apidacs/fix-engine/executor.ts:172 | unassigned | registry.insertFixExecution |
| `exec` (`src/apidacs/fix-engine/executor.ts`) | `READ` | none | none | unassigned | none |
| `currentHash` (`src/apidacs/fix-engine/executor.ts`) | `READ` | none | none | unassigned | none |
| `verifiedBackups` (`src/apidacs/fix-engine/executor.ts`) | `READ` | none | none | unassigned | none |
| `backup` (`src/apidacs/fix-engine/executor.ts`) | `READ` | none | none | unassigned | none |
| `resolved` (`src/apidacs/fix-engine/executor.ts`) | `CONSUMED` | fs.readFileSync, atomicWriteFile, fs.existsSync, fs.readFileSync, atomicWriteFile, fs.readFileSync | fs.readFileSync@src/apidacs/fix-engine/executor.ts:71, atomicWriteFile@src/apidacs/fix-engine/executor.ts:90, fs.existsSync@src/apidacs/fix-engine/executor.ts:196 | unassigned | fs.readFileSync |
| `restoredHash` (`src/apidacs/fix-engine/executor.ts`) | `READ` | none | none | unassigned | none |
| `matched` (`src/apidacs/fix-engine/executor.ts`) | `READ` | none | none | unassigned | none |
| `now` (`src/apidacs/fix-engine/executor.ts`) | `CONSUMED` | stableId | stableId@src/apidacs/fix-engine/executor.ts:115 | unassigned | stableId |
| `reason` (`src/apidacs/fix-engine/executor.ts`) | `READ` | none | none | unassigned | none |
| `updatedProp` (`src/apidacs/fix-engine/executor.ts`) | `CONSUMED` | registry.appendFixProposalRevision, registry.appendFixProposalRevision | registry.appendFixProposalRevision@src/apidacs/fix-engine/executor.ts:144, registry.appendFixProposalRevision@src/apidacs/fix-engine/executor.ts:254 | unassigned | registry.appendFixProposalRevision |
| `updated` (`src/apidacs/fix-engine/executor.ts`) | `PROPAGATED` | none | return@src/apidacs/fix-engine/executor.ts:283 | unassigned | return@src/apidacs/fix-engine/executor.ts:283 |
| `resolved` (`src/apidacs/fix-engine/providers.ts`) | `CONSUMED` | fs.existsSync, fs.statSync, fs.readFileSync | fs.existsSync@src/apidacs/fix-engine/providers.ts:32, fs.statSync@src/apidacs/fix-engine/providers.ts:32, fs.readFileSync@src/apidacs/fix-engine/providers.ts:33 | unassigned | fs.existsSync |
| `content` (`src/apidacs/fix-engine/providers.ts`) | `CONSUMED` | hashNormalizedContent | hashNormalizedContent@src/apidacs/fix-engine/providers.ts:34 | unassigned | hashNormalizedContent |
| `diff` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `origLines` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `sliceStart` (`src/apidacs/fix-engine/providers.ts`) | `CONSUMED` | origLines.slice | origLines.slice@src/apidacs/fix-engine/providers.ts:45 | unassigned | origLines.slice |
| `sliceEnd` (`src/apidacs/fix-engine/providers.ts`) | `CONSUMED` | origLines.slice | origLines.slice@src/apidacs/fix-engine/providers.ts:45 | unassigned | origLines.slice |
| `originalContext` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `now` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `id` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `affectedFiles` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `unifiedDiff` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `start` (`src/apidacs/fix-engine/providers.ts`) | `CONSUMED` | lines.slice | lines.slice@src/apidacs/fix-engine/providers.ts:129 | unassigned | lines.slice |
| `end` (`src/apidacs/fix-engine/providers.ts`) | `CONSUMED` | lines.slice | lines.slice@src/apidacs/fix-engine/providers.ts:129 | unassigned | lines.slice |
| `targetLine` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `importMatch` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/fix-engine/providers.ts) | none |
| `specifier` (`src/apidacs/fix-engine/providers.ts`) | `CONSUMED` | test | test@src/apidacs/fix-engine/providers.ts:333 | unassigned | test |
| `hasExt` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `importerDir` (`src/apidacs/fix-engine/providers.ts`) | `CONSUMED` | path.resolve, path.resolve, path.resolve | path.resolve@src/apidacs/fix-engine/providers.ts:336, path.resolve@src/apidacs/fix-engine/providers.ts:337, path.resolve@src/apidacs/fix-engine/providers.ts:338 | runtime-pipeline (src/apidacs/fix-engine/providers.ts) | path.resolve |
| `tsCandidate` (`src/apidacs/fix-engine/providers.ts`) | `CONSUMED` | fs.existsSync | fs.existsSync@src/apidacs/fix-engine/providers.ts:339 | unassigned | fs.existsSync |
| `tsxCandidate` (`src/apidacs/fix-engine/providers.ts`) | `CONSUMED` | fs.existsSync | fs.existsSync@src/apidacs/fix-engine/providers.ts:339 | unassigned | fs.existsSync |
| `jsCandidate` (`src/apidacs/fix-engine/providers.ts`) | `CONSUMED` | fs.existsSync | fs.existsSync@src/apidacs/fix-engine/providers.ts:339 | unassigned | fs.existsSync |
| `fixedSpec` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `contextSnippet` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `depsText` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `lower` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `snippet` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `jsonError` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `lines` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `idx` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `line` (`src/apidacs/fix-engine/providers.ts`) | `CONSUMED` | test, test, declRegex.test | test@src/apidacs/fix-engine/providers.ts:252, test@src/apidacs/fix-engine/providers.ts:496, declRegex.test@src/apidacs/fix-engine/providers.ts:497 | unassigned | test |
| `sym` (`src/apidacs/fix-engine/providers.ts`) | `TRANSFORMED` | test | test@src/apidacs/fix-engine/providers.ts:493 | unassigned | test |
| `proposals` (`src/apidacs/fix-engine/providers.ts`) | `PROPAGATED` | none | return@src/apidacs/fix-engine/providers.ts:556 | unassigned | return@src/apidacs/fix-engine/providers.ts:556 |
| `declRegex` (`src/apidacs/fix-engine/providers.ts`) | `CONSUMED` | line.replace | line.replace@src/apidacs/fix-engine/providers.ts:498 | unassigned | line.replace |
| `isExported` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/fix-engine/providers.ts) | none |
| `updatedLine` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `nextLines` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `proposedContent` (`src/apidacs/fix-engine/providers.ts`) | `CONSUMED` | computeLineDiff, hashNormalizedContent, makeFileChange, makeFileChange, makeFileChange, makeFileChange | computeLineDiff@src/apidacs/fix-engine/providers.ts:41, hashNormalizedContent@src/apidacs/fix-engine/providers.ts:50, makeFileChange@src/apidacs/fix-engine/providers.ts:180 | unassigned | computeLineDiff |
| `change` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `file` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `category` (`src/apidacs/fix-engine/providers.ts`) | `READ` | none | none | unassigned | none |
| `FORBIDDEN_SEGMENTS` (`src/apidacs/fix-engine/validator.ts`) | `READ` | none | none | unassigned | none |
| `realBase` (`src/apidacs/fix-engine/validator.ts`) | `READ` | none | none | unassigned | none |
| `realTarget` (`src/apidacs/fix-engine/validator.ts`) | `READ` | none | none | unassigned | none |
| `parentDir` (`src/apidacs/fix-engine/validator.ts`) | `CONSUMED` | fs.existsSync, fs.realpathSync | fs.existsSync@src/apidacs/fix-engine/validator.ts:16, fs.realpathSync@src/apidacs/fix-engine/validator.ts:17 | unassigned | fs.existsSync |
| `realParent` (`src/apidacs/fix-engine/validator.ts`) | `READ` | none | none | unassigned | none |
| `ext` (`src/apidacs/fix-engine/validator.ts`) | `TRANSFORMED` | includes, includes, includes | includes@src/apidacs/fix-engine/validator.ts:34, includes@src/apidacs/fix-engine/validator.ts:37, includes@src/apidacs/fix-engine/validator.ts:38 | unassigned | includes |
| `plugins` (`src/apidacs/fix-engine/validator.ts`) | `READ` | none | none | unassigned | none |
| `checkedAt` (`src/apidacs/fix-engine/validator.ts`) | `READ` | none | none | unassigned | none |
| `checks` (`src/apidacs/fix-engine/validator.ts`) | `READ` | none | none | unassigned | none |
| `blockingErrors` (`src/apidacs/fix-engine/validator.ts`) | `READ` | none | none | unassigned | none |
| `warnings` (`src/apidacs/fix-engine/validator.ts`) | `READ` | none | none | unassigned | none |
| `staleDetected` (`src/apidacs/fix-engine/validator.ts`) | `READ` | none | none | unassigned | none |
| `invalidDetected` (`src/apidacs/fix-engine/validator.ts`) | `READ` | none | none | unassigned | none |
| `change` (`src/apidacs/fix-engine/validator.ts`) | `READ` | none | none | unassigned | none |
| `normalizedParts` (`src/apidacs/fix-engine/validator.ts`) | `READ` | none | none | unassigned | none |
| `resolved` (`src/apidacs/fix-engine/validator.ts`) | `CONSUMED` | isInsideRealDir, fs.existsSync, fs.statSync, fs.readFileSync | isInsideRealDir@src/apidacs/fix-engine/validator.ts:130, fs.existsSync@src/apidacs/fix-engine/validator.ts:145, fs.statSync@src/apidacs/fix-engine/validator.ts:145 | unassigned | isInsideRealDir |
| `diskContent` (`src/apidacs/fix-engine/validator.ts`) | `CONSUMED` | hashNormalizedContent | hashNormalizedContent@src/apidacs/fix-engine/validator.ts:154 | unassigned | hashNormalizedContent |
| `diskHash` (`src/apidacs/fix-engine/validator.ts`) | `READ` | none | none | unassigned | none |
| `proposedHash` (`src/apidacs/fix-engine/validator.ts`) | `READ` | none | none | unassigned | none |
| `msg` (`src/apidacs/fix-engine/validator.ts`) | `CONSUMED` | blockingErrors.push, blockingErrors.push, blockingErrors.push, blockingErrors.push, blockingErrors.push, blockingErrors.push, blockingErrors.push, blockingErrors.push | blockingErrors.push@src/apidacs/fix-engine/validator.ts:105, blockingErrors.push@src/apidacs/fix-engine/validator.ts:114, blockingErrors.push@src/apidacs/fix-engine/validator.ts:125 | unassigned | blockingErrors.push |
| `syntax` (`src/apidacs/fix-engine/validator.ts`) | `READ` | none | none | unassigned | none |
| `status` (`src/apidacs/fix-engine/validator.ts`) | `READ` | none | none | unassigned | none |
| `RESTRICTED_PREFIXES` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `PROJECT_MARKERS` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `normalized` (`src/apidacs/fs-explorer.ts`) | `TRANSFORMED` | path.basename | path.basename@src/apidacs/fs-explorer.ts:63 | unassigned | path.basename |
| `prefix` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `base` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `stats` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `totalBytes` (`src/apidacs/fs-explorer.ts`) | `TRANSFORMED` | Number.isFinite | Number.isFinite@src/apidacs/fs-explorer.ts:76 | unassigned | Number.isFinite |
| `freeBytes` (`src/apidacs/fs-explorer.ts`) | `TRANSFORMED` | Number.isFinite | Number.isFinite@src/apidacs/fs-explorer.ts:77 | unassigned | Number.isFinite |
| `drives` (`src/apidacs/fs-explorer.ts`) | `PROPAGATED` | none | return@src/apidacs/fs-explorer.ts:180 | unassigned | return@src/apidacs/fs-explorer.ts:180 |
| `seenPaths` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `cap` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `homeDir` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `code` (`src/apidacs/fs-explorer.ts`) | `TRANSFORMED` | String.fromCharCode | String.fromCharCode@src/apidacs/fs-explorer.ts:120 | unassigned | String.fromCharCode |
| `letter` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `drivePath` (`src/apidacs/fs-explorer.ts`) | `CONSUMED` | fs.existsSync | fs.existsSync@src/apidacs/fs-explorer.ts:122 | unassigned | fs.existsSync |
| `dfRes` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `lines` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `line` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `parts` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `fsName` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `totalKb` (`src/apidacs/fs-explorer.ts`) | `TRANSFORMED` | Number.isFinite | Number.isFinite@src/apidacs/fs-explorer.ts:162 | unassigned | Number.isFinite |
| `availKb` (`src/apidacs/fs-explorer.ts`) | `TRANSFORMED` | Number.isFinite | Number.isFinite@src/apidacs/fs-explorer.ts:163 | unassigned | Number.isFinite |
| `mountPoint` (`src/apidacs/fs-explorer.ts`) | `TRANSFORMED` | isRestrictedPath, path.basename | isRestrictedPath@src/apidacs/fs-explorer.ts:150, path.basename@src/apidacs/fs-explorer.ts:158 | unassigned | isRestrictedPath |
| `candidate` (`src/apidacs/fs-explorer.ts`) | `TRANSFORMED` | fs.existsSync | fs.existsSync@src/apidacs/fs-explorer.ts:169 | unassigned | fs.existsSync |
| `found` (`src/apidacs/fs-explorer.ts`) | `PROPAGATED` | none | return@src/apidacs/fs-explorer.ts:194 | unassigned | return@src/apidacs/fs-explorer.ts:194 |
| `marker` (`src/apidacs/fs-explorer.ts`) | `CONSUMED` | path.join, found.push | path.join@src/apidacs/fs-explorer.ts:187, found.push@src/apidacs/fs-explorer.ts:188 | unassigned | path.join |
| `resolved` (`src/apidacs/fs-explorer.ts`) | `TRANSFORMED` | seenPaths.has, fs.existsSync, seenPaths.add, getStatFsCapacity, isRestrictedPath, fs.existsSync, fs.statSync, path.dirname | seenPaths.has@src/apidacs/fs-explorer.ts:90, fs.existsSync@src/apidacs/fs-explorer.ts:90, seenPaths.add@src/apidacs/fs-explorer.ts:91 | unassigned | seenPaths.has |
| `stat` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `targetDir` (`src/apidacs/fs-explorer.ts`) | `TRANSFORMED` | fs.readdirSync, path.join, path.dirname, detectProjectMarkers | fs.readdirSync@src/apidacs/fs-explorer.ts:207, path.join@src/apidacs/fs-explorer.ts:211, path.dirname@src/apidacs/fs-explorer.ts:237 | unassigned | fs.readdirSync |
| `rawEntries` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `st` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `isDir` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `parent` (`src/apidacs/fs-explorer.ts`) | `TRANSFORMED` | isRestrictedPath | isRestrictedPath@src/apidacs/fs-explorer.ts:238 | unassigned | isRestrictedPath |
| `parentPath` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `markers` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `TREE_SKIP_DIRS` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `absRoot` (`src/apidacs/fs-explorer.ts`) | `CONSUMED` | toCanonicalRelativePath, walk | toCanonicalRelativePath@src/apidacs/fs-explorer.ts:287, walk@src/apidacs/fs-explorer.ts:316 | unassigned | toCanonicalRelativePath |
| `totalNodes` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `truncated` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `entries` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `nodes` (`src/apidacs/fs-explorer.ts`) | `PROPAGATED` | none | return@src/apidacs/fs-explorer.ts:313 | unassigned | return@src/apidacs/fs-explorer.ts:313 |
| `entry` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `fullPath` (`src/apidacs/fs-explorer.ts`) | `CONSUMED` | isRestrictedPath, fs.lstatSync, detectProjectMarkers, toCanonicalRelativePath, walk, fs.statSync | isRestrictedPath@src/apidacs/fs-explorer.ts:212, fs.lstatSync@src/apidacs/fs-explorer.ts:214, detectProjectMarkers@src/apidacs/fs-explorer.ts:216 | unassigned | isRestrictedPath |
| `rel` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `sizeBytes` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `tree` (`src/apidacs/fs-explorer.ts`) | `READ` | none | none | unassigned | none |
| `GEMINI_CHAT_MODELS` (`src/apidacs/gemini-chat.ts`) | `PROPAGATED` | none | none | runtime-pipeline (src/apidacs/gemini-chat.ts) | module-export |
| `GEMINI_ROLE_PRESETS` (`src/apidacs/gemini-chat.ts`) | `PROPAGATED` | none | none | unassigned | module-export |
| `ALLOWED_MODELS` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/gemini-chat.ts) | none |
| `ROLE_MAP` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `apiKey` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `preset` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `raw` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `ai` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `systemInstruction` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `sanitizedHistory` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `chat` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `stream` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `chunk` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `c` (`src/apidacs/gemini-chat.ts`) | `READ` | none | none | unassigned | none |
| `revCheck` (`src/apidacs/git.ts`) | `READ` | none | none | unassigned | none |
| `branchRes` (`src/apidacs/git.ts`) | `READ` | none | none | unassigned | none |
| `shaRes` (`src/apidacs/git.ts`) | `READ` | none | none | unassigned | none |
| `statusRes` (`src/apidacs/git.ts`) | `READ` | none | none | unassigned | none |
| `changedFiles` (`src/apidacs/git.ts`) | `READ` | none | none | unassigned | none |
| `absRoot` (`src/apidacs/git.ts`) | `CONSUMED` | safeSpawn, safeSpawn, safeSpawn, safeSpawn, path.join | safeSpawn@src/apidacs/git.ts:15, safeSpawn@src/apidacs/git.ts:26, safeSpawn@src/apidacs/git.ts:27 | unassigned | safeSpawn |
| `gitDir` (`src/apidacs/git.ts`) | `CONSUMED` | fs.existsSync, path.join | fs.existsSync@src/apidacs/git.ts:50, path.join@src/apidacs/git.ts:53 | unassigned | fs.existsSync |
| `hooksDir` (`src/apidacs/git.ts`) | `CONSUMED` | ensureDir, path.join, path.join | ensureDir@src/apidacs/git.ts:54, path.join@src/apidacs/git.ts:56, path.join@src/apidacs/git.ts:57 | unassigned | ensureDir |
| `preCommitPath` (`src/apidacs/git.ts`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@src/apidacs/git.ts:90 | unassigned | fs.writeFileSync |
| `prePushPath` (`src/apidacs/git.ts`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@src/apidacs/git.ts:91 | unassigned | fs.writeFileSync |
| `hookRunner` (`src/apidacs/git.ts`) | `READ` | none | none | unassigned | none |
| `preCommitContent` (`src/apidacs/git.ts`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@src/apidacs/git.ts:90 | unassigned | fs.writeFileSync |
| `prePushContent` (`src/apidacs/git.ts`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@src/apidacs/git.ts:91 | unassigned | fs.writeFileSync |
| `realBase` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `realTarget` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `resolved` (`src/apidacs/investigation-details.ts`) | `CONSUMED` | fs.existsSync, fs.statSync, assertRealPathContained, fs.statSync, fs.readFileSync | fs.existsSync@src/apidacs/investigation-details.ts:34, fs.statSync@src/apidacs/investigation-details.ts:34, assertRealPathContained@src/apidacs/investigation-details.ts:40 | unassigned | fs.existsSync |
| `stat` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `raw` (`src/apidacs/investigation-details.ts`) | `CONSUMED` | hashNormalizedContent | hashNormalizedContent@src/apidacs/investigation-details.ts:54 | unassigned | hashNormalizedContent |
| `fileSha256` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `allLines` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `safeLine` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `startLine` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `endLine` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `lines` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `i` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `loc` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `sym` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `investigations` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `evidenceRows` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `impactRows` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `allEdges` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `fileNorm` (`src/apidacs/investigation-details.ts`) | `TRANSFORMED` | tgt.includes, src.includes | tgt.includes@src/apidacs/investigation-details.ts:263, src.includes@src/apidacs/investigation-details.ts:266 | unassigned | tgt.includes |
| `symNorm` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `upstreamDependencies` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `downstreamDependencies` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `seenEdge` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `edge` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `src` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `tgt` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `eFile` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `eType` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `key` (`src/apidacs/investigation-details.ts`) | `CONSUMED` | seenEdge.has, seenEdge.add, seenEdge.add | seenEdge.has@src/apidacs/investigation-details.ts:260, seenEdge.add@src/apidacs/investigation-details.ts:270, seenEdge.add@src/apidacs/investigation-details.ts:282 | unassigned | seenEdge.has |
| `matchesTarget` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `matchesSource` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `otherRows` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `upstreamFiles` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `downstreamFiles` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `relatedFindings` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `row` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `rFile` (`src/apidacs/investigation-details.ts`) | `TRANSFORMED` | upstreamFiles.has, downstreamFiles.has | upstreamFiles.has@src/apidacs/investigation-details.ts:314, downstreamFiles.has@src/apidacs/investigation-details.ts:314 | unassigned | upstreamFiles.has |
| `rSym` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `rRule` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `relationship` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `guidance` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `latestInv` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `rootCause` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `possibleCommonCauses` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `sameRuleCount` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `sameFileCount` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `severityRationale` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `confLevel` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `confRationale` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `colRow` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `stages` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `investigationStatus` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `affectedModules` (`src/apidacs/investigation-details.ts`) | `READ` | none | none | unassigned | none |
| `scanStartMs` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `git` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `scanMode` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | stableId, run | stableId@src/apidacs/lifecycle.ts:61, run@src/apidacs/lifecycle.ts:146 | runtime-pipeline (src/apidacs/lifecycle.ts) | stableId |
| `actor` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, evaluateEvidenceFreshness, registry.recordAuditEvent, investigateFinding, registry.transitionFindingState, registry.transitionFindingState, run, registry.transitionFindingState, run, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, run, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState | registry.transitionFindingState@src/apidacs/lifecycle.ts:214, registry.transitionFindingState@src/apidacs/lifecycle.ts:222, registry.transitionFindingState@src/apidacs/lifecycle.ts:261 | unassigned | registry.transitionFindingState |
| `scanId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run, run, insertObservation, run, insertObservation, registry.recordAuditEvent, registry.insertScanLogs, stableId, run | run@src/apidacs/lifecycle.ts:144, run@src/apidacs/lifecycle.ts:191, insertObservation@src/apidacs/lifecycle.ts:210 | unassigned | run |
| `logBuffer` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | registry.insertScanLogs | registry.insertScanLogs@src/apidacs/lifecycle.ts:348 | unassigned | registry.insertScanLogs |
| `seq` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `timestamp` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `record` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | logBuffer.push | logBuffer.push@src/apidacs/lifecycle.ts:87 | unassigned | logBuffer.push |
| `analysis` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | evaluateEvidenceFreshness | evaluateEvidenceFreshness@src/apidacs/lifecycle.ts:297 | unassigned | evaluateEvidenceFreshness |
| `isInitialBaseline` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `newFindingsCount` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `reconciledFindingsCount` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `reopenedFindingsCount` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `staleMarkedCount` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `notObservedCount` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `queuedForInvestigation` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `observedFindingIds` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `diag` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | reconcileDiagnostic, insertObservation, insertObservation | reconcileDiagnostic@src/apidacs/lifecycle.ts:160, insertObservation@src/apidacs/lifecycle.ts:210, insertObservation@src/apidacs/lifecycle.ts:252 | unassigned | reconcileDiagnostic |
| `existing` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `findingId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run, stableId, run, insertObservation, registry.transitionFindingState, registry.transitionFindingState, observedFindingIds.add, queuedForInvestigation.push, stableId, run, get, registry.transitionFindingState, get, stableId, all, run, run, run, run, run, run, run, registry.transitionFindingState, get, stableId, run, stableId, run, run, registry.transitionFindingState, registry.transitionFindingState, get, get, get, stableId, registry.transitionFindingState, get, registry.transitionFindingState, registry.transitionFindingState, get, registry.transitionFindingState, get, stableId, stableId, run, run, get, registry.transitionFindingState, get, get, get, get, registry.transitionFindingState, registry.transitionFindingState, registry.transitionFindingState, get, stableId, run, registry.transitionFindingState, run, registry.transitionFindingState, registry.transitionFindingState | run@src/apidacs/lifecycle.ts:172, stableId@src/apidacs/lifecycle.ts:201, run@src/apidacs/lifecycle.ts:202 | unassigned | run |
| `allOpenRows` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `investigatedCount` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `invRes` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `byFp` (`src/apidacs/lifecycle.ts`) | `PROPAGATED` | none | return@src/apidacs/lifecycle.ts:373 | unassigned | return@src/apidacs/lifecycle.ts:373 |
| `byStruct` (`src/apidacs/lifecycle.ts`) | `PROPAGATED` | none | return@src/apidacs/lifecycle.ts:378 | unassigned | return@src/apidacs/lifecycle.ts:378 |
| `obsId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@src/apidacs/lifecycle.ts:390 | unassigned | run |
| `fileHashByPath` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `deps` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `staleSet` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `d` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `latestHash` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `fid` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | investigateFinding, run, get, registry.transitionFindingState | investigateFinding@src/apidacs/lifecycle.ts:324, run@src/apidacs/lifecycle.ts:438, get@src/apidacs/lifecycle.ts:441 | unassigned | investigateFinding |
| `row` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `currentState` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/lifecycle.ts) | none |
| `projectId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | get, get, all, get, get, get, all, all, all, all, all, all, all | get@src/apidacs/lifecycle.ts:372, get@src/apidacs/lifecycle.ts:377, all@src/apidacs/lifecycle.ts:420 | unassigned | get |
| `ruleId` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | all | all@src/apidacs/lifecycle.ts:637 | unassigned | all |
| `prevCount` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `cycleNumber` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | String, run | String@src/apidacs/lifecycle.ts:495, run@src/apidacs/lifecycle.ts:843 | unassigned | String |
| `invId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | stableId, stableId, stableId, stableId, stableId, stableId, stableId, stableId, run, stableId, run, stableId, run, stableId, run, stableId, stableId | stableId@src/apidacs/lifecycle.ts:654, stableId@src/apidacs/lifecycle.ts:672, stableId@src/apidacs/lifecycle.ts:695 | unassigned | stableId |
| `fileRow` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `varRow` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | Boolean | Boolean@src/apidacs/lifecycle.ts:715 | unassigned | Boolean |
| `fnRow` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | Boolean | Boolean@src/apidacs/lifecycle.ts:716 | unassigned | Boolean |
| `relatedEdges` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `directRefs` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | JSON.stringify | JSON.stringify@src/apidacs/lifecycle.ts:849 | unassigned | JSON.stringify |
| `indirectRefs` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | JSON.stringify | JSON.stringify@src/apidacs/lifecycle.ts:850 | unassigned | JSON.stringify |
| `reads` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `assigns` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `logs` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `calls` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `callers` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `callees` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `edge` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `confidence` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run, run, run, run, run | run@src/apidacs/lifecycle.ts:882, run@src/apidacs/lifecycle.ts:917, run@src/apidacs/lifecycle.ts:932 | unassigned | run |
| `impactCategory` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run, run | run@src/apidacs/lifecycle.ts:905, run@src/apidacs/lifecycle.ts:932 | unassigned | run |
| `rationale` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run, run, run, run, registry.transitionFindingState, run, run, registry.transitionFindingState, registry.transitionFindingState | run@src/apidacs/lifecycle.ts:855, run@src/apidacs/lifecycle.ts:908, run@src/apidacs/lifecycle.ts:917 | unassigned | run |
| `actualBehavior` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@src/apidacs/lifecycle.ts:854 | unassigned | run |
| `isExported` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/lifecycle.ts) | none |
| `dataLifecycleSummary` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@src/apidacs/lifecycle.ts:851 | ui-or-service-consumer (src/apidacs/lifecycle.ts) | run |
| `upstreamEdges` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `tgt` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `downstreamEdges` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `affectedModules` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `relatedFindingRows` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `sourceDiscoveryErrors` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `astErrors` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `hasRequiredFailure` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `investigationStatus` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run | run@src/apidacs/lifecycle.ts:844 | unassigned | run |
| `stages` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | registry.insertInvestigationStages | registry.insertInvestigationStages@src/apidacs/lifecycle.ts:859 | unassigned | registry.insertInvestigationStages |
| `evId1` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@src/apidacs/lifecycle.ts:871 | unassigned | run |
| `revCount` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `planId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | get, stableId, run, run | get@src/apidacs/lifecycle.ts:1109, stableId@src/apidacs/lifecycle.ts:1114, run@src/apidacs/lifecycle.ts:1125 | unassigned | get |
| `filePath` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | get, get, get, all, tgt.includes, all, run, stableId, run | get@src/apidacs/lifecycle.ts:500, get@src/apidacs/lifecycle.ts:505, get@src/apidacs/lifecycle.ts:511 | unassigned | get |
| `symbol` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | get, get, run | get@src/apidacs/lifecycle.ts:505, get@src/apidacs/lifecycle.ts:511, run@src/apidacs/lifecycle.ts:892 | unassigned | get |
| `testsList` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/lifecycle.ts) | none |
| `state` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/lifecycle.ts) | none |
| `plan` (`src/apidacs/lifecycle.ts`) | `PROPAGATED` | none | return@src/apidacs/lifecycle.ts:1105 | unassigned | return@src/apidacs/lifecycle.ts:1105 |
| `approvalId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@src/apidacs/lifecycle.ts:1124, return@src/apidacs/lifecycle.ts:1146 | unassigned | run |
| `current` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `scanRes` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `refreshed` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `notObservedNow` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `isNoChangeDisposition` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `staticPassed` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `reopenedCount` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run | run@src/apidacs/lifecycle.ts:1264 | unassigned | run |
| `regressionPassed` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `overallPassed` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `runId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | stableId, run, stableId, run, run | stableId@src/apidacs/lifecycle.ts:1218, run@src/apidacs/lifecycle.ts:1227, stableId@src/apidacs/lifecycle.ts:1241 | unassigned | stableId |
| `regId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@src/apidacs/lifecycle.ts:1260 | unassigned | run |
| `cur` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `f` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `disposition` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run, run, run, run, includes, run | run@src/apidacs/lifecycle.ts:924, run@src/apidacs/lifecycle.ts:932, run@src/apidacs/lifecycle.ts:980 | unassigned | run |
| `classification` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run, run, run, run, run | run@src/apidacs/lifecycle.ts:917, run@src/apidacs/lifecycle.ts:932, run@src/apidacs/lifecycle.ts:973 | unassigned | run |
| `inv` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `isNoChange` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `ver` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `reg` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `appr` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `curState` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/lifecycle.ts) | none |
| `refreshedState` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/lifecycle.ts) | none |
| `closureId` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@src/apidacs/lifecycle.ts:1413 | unassigned | run |
| `finalRationale` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run, registry.transitionFindingState | run@src/apidacs/lifecycle.ts:1418, registry.transitionFindingState@src/apidacs/lifecycle.ts:1435 | unassigned | run |
| `immutableHash` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | run | run@src/apidacs/lifecycle.ts:1427 | unassigned | run |
| `upstream` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `downstream` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `features` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `tests` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `hasUnknown` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `totalRefs` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `severity` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `project` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `mode` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/lifecycle.ts) | none |
| `consistency` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `now` (`src/apidacs/lifecycle.ts`) | `CONSUMED` | stableId, run, run, run, run, run, insertObservation, run, insertObservation, stableId, run, run, run, run, run, run, stableId, run, stableId, run, stableId, stableId, run, stableId, run, run, run, run, stableId, run | stableId@src/apidacs/lifecycle.ts:61, run@src/apidacs/lifecycle.ts:149, run@src/apidacs/lifecycle.ts:150 | unassigned | stableId |
| `totalFiles` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `totalVariables` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `totalFunctions` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `totalTypes` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `totalFeatures` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `totalEdges` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `openFindings` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `newRegressions` (`src/apidacs/lifecycle.ts`) | `TRANSFORMED` | run | run@src/apidacs/lifecycle.ts:1263 | unassigned | run |
| `staleFindings` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `cyclesDetected` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `blockingFindings` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `unresolvedCount` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `blockingReasons` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `warnings` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `reviewRequiredReasons` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `incompleteReasons` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `decision` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `exitCode` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `rows` (`src/apidacs/lifecycle.ts`) | `READ` | none | none | unassigned | none |
| `sumsPath` (`src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@src/apidacs/packager.ts:64, fs.readFileSync@src/apidacs/packager.ts:65 | unassigned | fs.existsSync |
| `map` (`src/apidacs/packager.ts`) | `PROPAGATED` | none | return@src/apidacs/packager.ts:64, return@src/apidacs/packager.ts:72 | unassigned | return@src/apidacs/packager.ts:64 |
| `lines` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `line` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `match` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `cfg` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `cliBundlePath` (`src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.statSync | fs.existsSync@src/apidacs/packager.ts:79, fs.statSync@src/apidacs/packager.ts:80 | unassigned | fs.existsSync |
| `cliExists` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `cliSize` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `seaName` (`src/apidacs/packager.ts`) | `CONSUMED` | path.join | path.join@src/apidacs/packager.ts:88 | unassigned | path.join |
| `nativeSeaBinaryPath` (`src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.statSync | fs.existsSync@src/apidacs/packager.ts:89, fs.statSync@src/apidacs/packager.ts:90 | unassigned | fs.existsSync |
| `seaExists` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `seaSize` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `universalZipPath` (`src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.statSync | fs.existsSync@src/apidacs/packager.ts:93, fs.statSync@src/apidacs/packager.ts:94 | unassigned | fs.existsSync |
| `universalZipExists` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `universalZipSizeBytes` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `installerDir` (`src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.readdirSync, path.join | fs.existsSync@src/apidacs/packager.ts:99, fs.readdirSync@src/apidacs/packager.ts:101, path.join@src/apidacs/packager.ts:107 | unassigned | fs.existsSync |
| `debPackageName` (`src/apidacs/packager.ts`) | `TRANSFORMED` | Boolean | Boolean@src/apidacs/packager.ts:151 | unassigned | Boolean |
| `debPackageSizeBytes` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `debFiles` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `iconsDir` (`src/apidacs/packager.ts`) | `CONSUMED` | path.join, path.join, path.join | path.join@src/apidacs/packager.ts:113, path.join@src/apidacs/packager.ts:114, path.join@src/apidacs/packager.ts:115 | unassigned | path.join |
| `iconsPresent` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `releaseDir` (`src/apidacs/packager.ts`) | `CONSUMED` | path.join, fs.existsSync, readSha256Sums, fs.readdirSync, path.join, path.join, path.join | path.join@src/apidacs/packager.ts:62, fs.existsSync@src/apidacs/packager.ts:119, readSha256Sums@src/apidacs/packager.ts:120 | unassigned | path.join |
| `releaseDirExists` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `shaMap` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `releaseArtifacts` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `filename` (`src/apidacs/packager.ts`) | `TRANSFORMED` | path.join, detectArtifactPlatform | path.join@src/apidacs/packager.ts:125, detectArtifactPlatform@src/apidacs/packager.ts:134 | unassigned | path.join |
| `stat` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `digest` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `outDir` (`src/apidacs/packager.ts`) | `CONSUMED` | ensureDir, path.join | ensureDir@src/apidacs/packager.ts:196, path.join@src/apidacs/packager.ts:197 | unassigned | ensureDir |
| `outFile` (`src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.statSync | fs.existsSync@src/apidacs/packager.ts:209, fs.statSync@src/apidacs/packager.ts:209 | unassigned | fs.existsSync |
| `sizeBytes` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `scriptPath` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `res` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `absRoot` (`src/apidacs/packager.ts`) | `CONSUMED` | loadReleaseConfig, path.join, path.join, path.join, path.join, path.join, path.join, path.join, path.join, safeSpawn, path.join, safeSpawn, path.join, safeSpawn, path.join, buildCliBundleSync, path.join | loadReleaseConfig@src/apidacs/packager.ts:77, path.join@src/apidacs/packager.ts:78, path.join@src/apidacs/packager.ts:88 | unassigned | loadReleaseConfig |
| `cliPath` (`src/apidacs/packager.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync | fs.existsSync@src/apidacs/packager.ts:236, fs.readFileSync@src/apidacs/packager.ts:244 | unassigned | fs.existsSync |
| `built` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `zip` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `filesToInclude` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `rel` (`src/apidacs/packager.ts`) | `CONSUMED` | path.join, zip.file | path.join@src/apidacs/packager.ts:276, zip.file@src/apidacs/packager.ts:282 | unassigned | path.join |
| `full` (`src/apidacs/packager.ts`) | `CONSUMED` | fs.statSync, fs.readFileSync, fs.existsSync, fs.readFileSync | fs.statSync@src/apidacs/packager.ts:126, fs.readFileSync@src/apidacs/packager.ts:130, fs.existsSync@src/apidacs/packager.ts:277 | unassigned | fs.statSync |
| `isExec` (`src/apidacs/packager.ts`) | `READ` | none | none | unassigned | none |
| `platform` (`src/apidacs/platform.ts`) | `READ` | none | none | unassigned | none |
| `absRoot` (`src/apidacs/platform.ts`) | `CONSUMED` | path.relative | path.relative@src/apidacs/platform.ts:39 | unassigned | path.relative |
| `absTarget` (`src/apidacs/platform.ts`) | `CONSUMED` | path.relative | path.relative@src/apidacs/platform.ts:39 | unassigned | path.relative |
| `rel` (`src/apidacs/platform.ts`) | `READ` | none | none | unassigned | none |
| `absBase` (`src/apidacs/platform.ts`) | `TRANSFORMED` | path.resolve | path.resolve@src/apidacs/platform.ts:48 | unassigned | path.resolve |
| `resolved` (`src/apidacs/platform.ts`) | `TRANSFORMED` | none | return@src/apidacs/platform.ts:52 | unassigned | return@src/apidacs/platform.ts:52 |
| `normalized` (`src/apidacs/platform.ts`) | `CONSUMED` | update | update@src/apidacs/platform.ts:61 | unassigned | update |
| `digest` (`src/apidacs/platform.ts`) | `READ` | none | none | unassigned | none |
| `result` (`src/apidacs/platform.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/platform.ts) | none |
| `AUTO_FIX_CANDIDATE_RULES` (`src/apidacs/recommendations.ts`) | `READ` | none | none | unassigned | none |
| `PRIORITY_RANK` (`src/apidacs/recommendations.ts`) | `READ` | none | none | unassigned | none |
| `open` (`src/apidacs/recommendations.ts`) | `READ` | none | none | unassigned | none |
| `blockingOrHigh` (`src/apidacs/recommendations.ts`) | `READ` | none | none | unassigned | none |
| `resolvedReady` (`src/apidacs/recommendations.ts`) | `READ` | none | none | unassigned | none |
| `stale` (`src/apidacs/recommendations.ts`) | `READ` | none | none | unassigned | none |
| `reopened` (`src/apidacs/recommendations.ts`) | `READ` | none | none | unassigned | none |
| `exportedUnreferenced` (`src/apidacs/recommendations.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/recommendations.ts) | none |
| `autoFixCandidates` (`src/apidacs/recommendations.ts`) | `READ` | none | none | unassigned | none |
| `suggestions` (`src/apidacs/recommendations.ts`) | `CONSUMED` | sortByPriority | sortByPriority@src/apidacs/recommendations.ts:378 | unassigned | sortByPriority |
| `top` (`src/apidacs/recommendations.ts`) | `READ` | none | none | unassigned | none |
| `first` (`src/apidacs/recommendations.ts`) | `READ` | none | none | unassigned | none |
| `canTier2` (`src/apidacs/recommendations.ts`) | `READ` | none | none | unassigned | none |
| `validAutoProposal` (`src/apidacs/recommendations.ts`) | `READ` | none | none | unassigned | none |
| `riskRank` (`src/apidacs/recommendations.ts`) | `READ` | none | none | unassigned | none |
| `diff` (`src/apidacs/recommendations.ts`) | `READ` | none | none | unassigned | none |
| `appliedExec` (`src/apidacs/recommendations.ts`) | `READ` | none | none | unassigned | none |
| `regressedExec` (`src/apidacs/recommendations.ts`) | `READ` | none | none | unassigned | none |
| `verifiedResolvedExec` (`src/apidacs/recommendations.ts`) | `READ` | none | none | unassigned | none |
| `candidates` (`src/apidacs/recommendations.ts`) | `CONSUMED` | sortByPriority | sortByPriority@src/apidacs/recommendations.ts:625 | unassigned | sortByPriority |
| `sorted` (`src/apidacs/recommendations.ts`) | `READ` | none | none | unassigned | none |
| `SCHEMA_VERSION` (`src/apidacs/registry.ts`) | `CONSUMED` | get, run | get@src/apidacs/registry.ts:688, run@src/apidacs/registry.ts:692 | unassigned | get |
| `resolvedRoot` (`src/apidacs/registry.ts`) | `CONSUMED` | path.join | path.join@src/apidacs/registry.ts:50 | unassigned | path.join |
| `apidacsDir` (`src/apidacs/registry.ts`) | `CONSUMED` | ensureDir, path.join | ensureDir@src/apidacs/registry.ts:51, path.join@src/apidacs/registry.ts:52 | unassigned | ensureDir |
| `result` (`src/apidacs/registry.ts`) | `PROPAGATED` | none | return@src/apidacs/registry.ts:69 | ui-or-service-consumer (src/apidacs/registry.ts) | return@src/apidacs/registry.ts:69 |
| `dir` (`src/apidacs/registry.ts`) | `CONSUMED` | path.join | path.join@src/apidacs/registry.ts:82 | unassigned | path.join |
| `backupDir` (`src/apidacs/registry.ts`) | `CONSUMED` | ensureDir, path.join | ensureDir@src/apidacs/registry.ts:83, path.join@src/apidacs/registry.ts:87 | unassigned | ensureDir |
| `stamp` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `target` (`src/apidacs/registry.ts`) | `CONSUMED` | fs.copyFileSync | fs.copyFileSync@src/apidacs/registry.ts:89, return@src/apidacs/registry.ts:90 | unassigned | fs.copyFileSync |
| `execCols` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `existing` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `absRoot` (`src/apidacs/registry.ts`) | `CONSUMED` | path.basename, run | path.basename@src/apidacs/registry.ts:711, run@src/apidacs/registry.ts:716 | unassigned | path.basename |
| `projName` (`src/apidacs/registry.ts`) | `CONSUMED` | run | run@src/apidacs/registry.ts:716 | unassigned | run |
| `allowed` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `histId` (`src/apidacs/registry.ts`) | `CONSUMED` | run | run@src/apidacs/registry.ts:781 | unassigned | run |
| `insertFile` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `f` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `insertVar` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `v` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `insertFn` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `fn` (`src/apidacs/registry.ts`) | `CONSUMED` | fn | fn@src/apidacs/registry.ts:67 | unassigned | fn |
| `insertType` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `t` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `insertFeat` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `feat` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `insertEdge` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `e` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `insertTest` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `tst` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `issues` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `fkErrors` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `dupIds` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `closedWithoutRecord` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `missingFiles` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `entry` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `clauses` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `args` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `q` (`src/apidacs/registry.ts`) | `CONSUMED` | args.push, args.push, args.push | args.push@src/apidacs/registry.ts:1100, args.push@src/apidacs/registry.ts:1100, args.push@src/apidacs/registry.ts:1100 | unassigned | args.push |
| `limit` (`src/apidacs/registry.ts`) | `CONSUMED` | args.push | args.push@src/apidacs/registry.ts:1105 | unassigned | args.push |
| `sql` (`src/apidacs/registry.ts`) | `CONSUMED` | db.prepare | db.prepare@src/apidacs/registry.ts:1107 | unassigned | db.prepare |
| `current` (`src/apidacs/registry.ts`) | `TRANSFORMED` | stableId, run | stableId@src/apidacs/registry.ts:774, run@src/apidacs/registry.ts:781 | unassigned | stableId |
| `stmt` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `s` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `latest` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `revision` (`src/apidacs/registry.ts`) | `CONSUMED` | String, run | String@src/apidacs/registry.ts:1537, run@src/apidacs/registry.ts:1555 | unassigned | String |
| `now` (`src/apidacs/registry.ts`) | `CONSUMED` | run, run, run, stableId, run, run, stableId, run, stableId, run | run@src/apidacs/registry.ts:716, run@src/apidacs/registry.ts:716, run@src/apidacs/registry.ts:730 | unassigned | run |
| `id` (`src/apidacs/registry.ts`) | `CONSUMED` | get, run, run, run, run | get@src/apidacs/registry.ts:700, run@src/apidacs/registry.ts:716, run@src/apidacs/registry.ts:747 | unassigned | get |
| `baselineHashes` (`src/apidacs/registry.ts`) | `CONSUMED` | JSON.stringify | JSON.stringify@src/apidacs/registry.ts:1560 | unassigned | JSON.stringify |
| `rows` (`src/apidacs/registry.ts`) | `READ` | none | none | unassigned | none |
| `row` (`src/apidacs/registry.ts`) | `TRANSFORMED` | mapFixProposalRow, mapFixExecutionRow | mapFixProposalRow@src/apidacs/registry.ts:1231, mapFixExecutionRow@src/apidacs/registry.ts:1353 | unassigned | mapFixProposalRow |
| `VALID_SIGNING_PROFILES` (`src/apidacs/release-config.ts`) | `READ` | none | none | unassigned | none |
| `DEFAULT_RELEASE_CONFIG` (`src/apidacs/release-config.ts`) | `CONSUMED` | validateAndNormalizeReleaseConfig | validateAndNormalizeReleaseConfig@src/apidacs/release-config.ts:109 | runtime-pipeline (src/apidacs/release-config.ts) | validateAndNormalizeReleaseConfig |
| `cleaned` (`src/apidacs/release-config.ts`) | `READ` | none | none | unassigned | none |
| `versionRaw` (`src/apidacs/release-config.ts`) | `CONSUMED` | test | test@src/apidacs/release-config.ts:57 | unassigned | test |
| `maintainerName` (`src/apidacs/release-config.ts`) | `READ` | none | none | unassigned | none |
| `maintainerEmail` (`src/apidacs/release-config.ts`) | `CONSUMED` | test | test@src/apidacs/release-config.ts:63 | unassigned | test |
| `bundleId` (`src/apidacs/release-config.ts`) | `CONSUMED` | test | test@src/apidacs/release-config.ts:68 | unassigned | test |
| `repository` (`src/apidacs/release-config.ts`) | `TRANSFORMED` | test | test@src/apidacs/release-config.ts:78 | unassigned | test |
| `defaultOperator` (`src/apidacs/release-config.ts`) | `READ` | none | none | unassigned | none |
| `defaultApprover` (`src/apidacs/release-config.ts`) | `READ` | none | none | unassigned | none |
| `signingProfile` (`src/apidacs/release-config.ts`) | `READ` | none | none | unassigned | none |
| `parsed` (`src/apidacs/release-config.ts`) | `CONSUMED` | validateAndNormalizeReleaseConfig | validateAndNormalizeReleaseConfig@src/apidacs/release-config.ts:109 | unassigned | validateAndNormalizeReleaseConfig |
| `current` (`src/apidacs/release-config.ts`) | `CONSUMED` | validateAndNormalizeReleaseConfig | validateAndNormalizeReleaseConfig@src/apidacs/release-config.ts:120 | unassigned | validateAndNormalizeReleaseConfig |
| `normalized` (`src/apidacs/release-config.ts`) | `CONSUMED` | JSON.stringify | JSON.stringify@src/apidacs/release-config.ts:123, return@src/apidacs/release-config.ts:124 | unassigned | JSON.stringify |
| `filePath` (`src/apidacs/release-config.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync, path.dirname, fs.writeFileSync | fs.existsSync@src/apidacs/release-config.ts:104, fs.readFileSync@src/apidacs/release-config.ts:108, path.dirname@src/apidacs/release-config.ts:122 | unassigned | fs.existsSync |
| `dir` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | path.join, fn, fs.rmSync, lifecycle.runFullScanAndLifecycle, reg.ensureProject, buildDetailedInvestigation, lifecycle.runFullScanAndLifecycle, reg.ensureProject, buildDetailedInvestigation, path.join, lifecycle.runFullScanAndLifecycle, reg.ensureProject, fixEngine.generateProposalsForFinding, lifecycle.runFullScanAndLifecycle, reg.ensureProject, fixEngine.generateProposalsForFinding, path.join, validator.validateProposal, validator.validateProposal, lifecycle.runFullScanAndLifecycle, reg.ensureProject, fixEngine.generateProposalsForFinding, fixEngine.applyProposal, fixEngine.approveProposal, fixEngine.applyProposal, validator.validateProposal, path.join, path.join, lifecycle.runFullScanAndLifecycle, reg.ensureProject, fixEngine.generateProposalsForFinding, fixEngine.approveProposal, fixEngine.applyProposal, path.join, lifecycle.runFullScanAndLifecycle, reg.ensureProject, fixEngine.generateProposalsForFinding, fixEngine.approveProposal, fixEngine.applyProposal, fixEngine.rollbackExecution, fixEngine.rollbackExecution, lifecycle.runFullScanAndLifecycle, reg.ensureProject, fixEngine.generateProposalsForFinding, fixEngine.approveProposal, fixEngine.applyProposal, fixEngine.verifyExecution, lifecycle.runFullScanAndLifecycle, reg.ensureProject, fixEngine.generateProposalsForFinding, fixEngine.approveProposal, fixEngine.applyProposal, fixEngine.verifyExecution, lifecycle.runFullScanAndLifecycle, reg.ensureProject, buildDetailedInvestigation, path.join, lifecycle.runFullScanAndLifecycle, buildDetailedInvestigation, lifecycle.runFullScanAndLifecycle, reg.ensureProject, fixEngine.generateProposalsForFinding, fixEngine.approveProposal, fixEngine.applyProposal, fixEngine.verifyExecution, lifecycle.runFullScanAndLifecycle, reg.ensureProject, fixEngine.generateProposalsForFinding, fixEngine.approveProposal, fixEngine.applyProposal, fixEngine.rollbackExecution, path.join, path.join | path.join@src/apidacs/remediation-selftest.ts:38, fn@src/apidacs/remediation-selftest.ts:42, fs.rmSync@src/apidacs/remediation-selftest.ts:44 | unassigned | path.join |
| `results` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/remediation-selftest.ts) | none |
| `start` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `details` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `detail` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `beforeContent` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `cycle` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | assert | assert@src/apidacs/remediation-selftest.ts:124 | unassigned | assert |
| `cycleBundle` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `origSample` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | hashNormalizedContent | hashNormalizedContent@src/apidacs/remediation-selftest.ts:226 | unassigned | hashNormalizedContent |
| `staleProposal` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | validator.validateProposal | validator.validateProposal@src/apidacs/remediation-selftest.ts:216 | unassigned | validator.validateProposal |
| `badSyntaxProposal` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | validator.validateProposal | validator.validateProposal@src/apidacs/remediation-selftest.ts:231 | unassigned | validator.validateProposal |
| `badSyntaxRes` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `oldText` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | computeLineDiff | computeLineDiff@src/apidacs/remediation-selftest.ts:244 | unassigned | computeLineDiff |
| `newText` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | computeLineDiff | computeLineDiff@src/apidacs/remediation-selftest.ts:244 | unassigned | computeLineDiff |
| `diff` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `threwUnapproved` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | assert | assert@src/apidacs/remediation-selftest.ts:273 | unassigned | assert |
| `threwNoAuth` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | assert | assert@src/apidacs/remediation-selftest.ts:283 | unassigned | assert |
| `sec` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `validator` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `base` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `badPath` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `res` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `targetPath` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | fs.readFileSync, fs.readFileSync | fs.readFileSync@src/apidacs/remediation-selftest.ts:373, fs.readFileSync@src/apidacs/remediation-selftest.ts:388 | unassigned | fs.readFileSync |
| `untouchedPath` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | fs.readFileSync, fs.readFileSync | fs.readFileSync@src/apidacs/remediation-selftest.ts:374, fs.readFileSync@src/apidacs/remediation-selftest.ts:389 | unassigned | fs.readFileSync |
| `origTarget` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `origUntouched` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `hist` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `target` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | path.dirname, fs.writeFileSync, fs.readFileSync, fs.readFileSync, fs.readFileSync, fs.readFileSync, fs.writeFileSync, fs.writeFileSync, fs.readFileSync | path.dirname@src/apidacs/remediation-selftest.ts:39, fs.writeFileSync@src/apidacs/remediation-selftest.ts:40, fs.readFileSync@src/apidacs/remediation-selftest.ts:148 | unassigned | path.dirname |
| `orig` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `patched` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | fs.writeFileSync | fs.writeFileSync@src/apidacs/remediation-selftest.ts:433 | unassigned | fs.writeFileSync |
| `blockedUserEdit` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | assert | assert@src/apidacs/remediation-selftest.ts:430 | unassigned | assert |
| `mid` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `free` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `t1` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `t2` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `complete` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `incomplete` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `stage2` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `stage8` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `gen` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `afterApprove` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `afterApply` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `bundle` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `afterVerify` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `revStatuses` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `proj` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `finding` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | assert, assert, buildDetailedInvestigation, buildDetailedInvestigation | assert@src/apidacs/remediation-selftest.ts:92, assert@src/apidacs/remediation-selftest.ts:458, buildDetailedInvestigation@src/apidacs/remediation-selftest.ts:556 | unassigned | assert |
| `fixEngine` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `prop` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | assert | assert@src/apidacs/remediation-selftest.ts:462 | unassigned | assert |
| `exec` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `rb` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `reg` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | buildDetailedInvestigation, buildDetailedInvestigation, buildDetailedInvestigation, buildDetailedInvestigation | buildDetailedInvestigation@src/apidacs/remediation-selftest.ts:94, buildDetailedInvestigation@src/apidacs/remediation-selftest.ts:126, buildDetailedInvestigation@src/apidacs/remediation-selftest.ts:556 | unassigned | buildDetailedInvestigation |
| `lifecycle` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `dirA` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | reg.ensureProject, lifecycle.runFullScanAndLifecycle | reg.ensureProject@src/apidacs/remediation-selftest.ts:671, lifecycle.runFullScanAndLifecycle@src/apidacs/remediation-selftest.ts:673 | unassigned | reg.ensureProject |
| `dirB` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | reg.ensureProject, lifecycle.runFullScanAndLifecycle | reg.ensureProject@src/apidacs/remediation-selftest.ts:672, lifecycle.runFullScanAndLifecycle@src/apidacs/remediation-selftest.ts:674 | unassigned | reg.ensureProject |
| `projA` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `projB` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `findingA` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `findingB` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `secret` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | crypto.createHmac, verifyStripeWebhookSignature, verifyStripeWebhookSignature, verifyStripeWebhookSignature, crypto.createHmac, verifyStripeWebhookSignature | crypto.createHmac@src/apidacs/remediation-selftest.ts:694, verifyStripeWebhookSignature@src/apidacs/remediation-selftest.ts:696, verifyStripeWebhookSignature@src/apidacs/remediation-selftest.ts:699 | unassigned | crypto.createHmac |
| `rawBody` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | verifyStripeWebhookSignature, verifyStripeWebhookSignature, verifyStripeWebhookSignature | verifyStripeWebhookSignature@src/apidacs/remediation-selftest.ts:696, verifyStripeWebhookSignature@src/apidacs/remediation-selftest.ts:699, verifyStripeWebhookSignature@src/apidacs/remediation-selftest.ts:707 | unassigned | verifyStripeWebhookSignature |
| `nowUnix` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `sig` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `validRes` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `missingRes` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `tamperedRes` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `staleTime` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `staleSig` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `staleRes` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `detailMsg` (`src/apidacs/remediation-selftest.ts`) | `PROPAGATED` | none | return@src/apidacs/remediation-selftest.ts:107, return@src/apidacs/remediation-selftest.ts:136, return@src/apidacs/remediation-selftest.ts:168 | unassigned | return@src/apidacs/remediation-selftest.ts:107 |
| `store` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `ent` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `ws` (`src/apidacs/remediation-selftest.ts`) | `CONSUMED` | ent.getCurrentTier, ent.getCurrentTier, ent.getCurrentTier, ent.getCurrentTier, ent.getCurrentTier, store.getSubscription, store.getSubscription, ent.getCurrentTier, store.getSubscription, ent.getCurrentTier, store.listAuditEvents | ent.getCurrentTier@src/apidacs/remediation-selftest.ts:735, ent.getCurrentTier@src/apidacs/remediation-selftest.ts:736, ent.getCurrentTier@src/apidacs/remediation-selftest.ts:745 | unassigned | ent.getCurrentTier |
| `futureSec` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `r1` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `dup` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `audit` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `passed` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `out` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `r` (`src/apidacs/remediation-selftest.ts`) | `READ` | none | none | unassigned | none |
| `ALL_SUPPORTED_EXTENSIONS` (`src/apidacs/scan-config.ts`) | `PROPAGATED` | none | none | runtime-pipeline (src/apidacs/scan-config.ts) | module-export |
| `DEFAULT_EXCLUDED_PATTERNS` (`src/apidacs/scan-config.ts`) | `PROPAGATED` | none | none | unassigned | module-export |
| `DEFAULT_SCAN_CONFIG` (`src/apidacs/scan-config.ts`) | `CONSUMED` | mergeScanConfig | mergeScanConfig@src/apidacs/scan-config.ts:190 | runtime-pipeline (src/apidacs/scan-config.ts) | mergeScanConfig |
| `BUILT_IN_SCAN_PRESETS` (`src/apidacs/scan-config.ts`) | `PROPAGATED` | none | none | unassigned | module-export |
| `cleaned` (`src/apidacs/scan-config.ts`) | `READ` | none | none | unassigned | none |
| `raw` (`src/apidacs/scan-config.ts`) | `CONSUMED` | mergeScanConfig | mergeScanConfig@src/apidacs/scan-config.ts:190 | unassigned | mergeScanConfig |
| `scopeMode` (`src/apidacs/scan-config.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/scan-config.ts) | none |
| `scanMode` (`src/apidacs/scan-config.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/scan-config.ts) | none |
| `maxFileSizeKb` (`src/apidacs/scan-config.ts`) | `READ` | none | none | unassigned | none |
| `presetId` (`src/apidacs/scan-config.ts`) | `READ` | none | none | unassigned | none |
| `analyzers` (`src/apidacs/scan-config.ts`) | `READ` | none | none | unassigned | none |
| `current` (`src/apidacs/scan-config.ts`) | `CONSUMED` | mergeScanConfig | mergeScanConfig@src/apidacs/scan-config.ts:242 | unassigned | mergeScanConfig |
| `next` (`src/apidacs/scan-config.ts`) | `CONSUMED` | JSON.stringify | JSON.stringify@src/apidacs/scan-config.ts:245, return@src/apidacs/scan-config.ts:246 | unassigned | JSON.stringify |
| `filePath` (`src/apidacs/scan-config.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync, path.dirname, fs.writeFileSync | fs.existsSync@src/apidacs/scan-config.ts:185, fs.readFileSync@src/apidacs/scan-config.ts:189, path.dirname@src/apidacs/scan-config.ts:244 | unassigned | fs.existsSync |
| `SECURITY_TIERS` (`src/apidacs/security-tiers.ts`) | `PROPAGATED` | none | none | unassigned | module-export |
| `IN_MEMORY_SESSION_SECRET` (`src/apidacs/security-tiers.ts`) | `PROPAGATED` | none | return@src/apidacs/security-tiers.ts:111 | unassigned | return@src/apidacs/security-tiers.ts:111 |
| `PLACEHOLDER_PASSCODE` (`src/apidacs/security-tiers.ts`) | `READ` | none | none | unassigned | none |
| `SESSION_TTL_MS` (`src/apidacs/security-tiers.ts`) | `READ` | none | none | unassigned | none |
| `MAX_FAILED_ATTEMPTS` (`src/apidacs/security-tiers.ts`) | `READ` | none | none | unassigned | none |
| `LOCKOUT_MS` (`src/apidacs/security-tiers.ts`) | `READ` | none | none | unassigned | none |
| `MIN_PASSCODE_LENGTH` (`src/apidacs/security-tiers.ts`) | `TRANSFORMED` | none | none | unassigned | module-export |
| `configured` (`src/apidacs/security-tiers.ts`) | `TRANSFORMED` | update | update@src/apidacs/security-tiers.ts:109 | runtime-pipeline (src/apidacs/security-tiers.ts) | update |
| `val` (`src/apidacs/security-tiers.ts`) | `TRANSFORMED` | none | return@src/apidacs/security-tiers.ts:117, return@src/apidacs/security-tiers.ts:123 | unassigned | return@src/apidacs/security-tiers.ts:117 |
| `digestA` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | crypto.timingSafeEqual | crypto.timingSafeEqual@src/apidacs/security-tiers.ts:129 | unassigned | crypto.timingSafeEqual |
| `digestB` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | crypto.timingSafeEqual | crypto.timingSafeEqual@src/apidacs/security-tiers.ts:129 | unassigned | crypto.timingSafeEqual |
| `apidacsDir` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | ensureDir, path.join | ensureDir@src/apidacs/security-tiers.ts:149, path.join@src/apidacs/security-tiers.ts:150 | unassigned | ensureDir |
| `envBoot` (`src/apidacs/security-tiers.ts`) | `TRANSFORMED` | Boolean | Boolean@src/apidacs/security-tiers.ts:182 | unassigned | Boolean |
| `recentRows` (`src/apidacs/security-tiers.ts`) | `READ` | none | none | unassigned | none |
| `waitSec` (`src/apidacs/security-tiers.ts`) | `READ` | none | none | unassigned | none |
| `state` (`src/apidacs/security-tiers.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/security-tiers.ts) | none |
| `nowMs` (`src/apidacs/security-tiers.ts`) | `READ` | none | none | unassigned | none |
| `failedAttempts` (`src/apidacs/security-tiers.ts`) | `TRANSFORMED` | run | run@src/apidacs/security-tiers.ts:277 | unassigned | run |
| `lockedUntilMs` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | run | run@src/apidacs/security-tiers.ts:277 | unassigned | run |
| `existingPre` (`src/apidacs/security-tiers.ts`) | `READ` | none | none | unassigned | none |
| `expectedToken` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | timingSafeEqualsText | timingSafeEqualsText@src/apidacs/security-tiers.ts:311 | unassigned | timingSafeEqualsText |
| `providedToken` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | timingSafeEqualsText | timingSafeEqualsText@src/apidacs/security-tiers.ts:311 | unassigned | timingSafeEqualsText |
| `trimmed` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | crypto.scryptSync | crypto.scryptSync@src/apidacs/security-tiers.ts:330 | unassigned | crypto.scryptSync |
| `salt` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | crypto.scryptSync, run | crypto.scryptSync@src/apidacs/security-tiers.ts:330, run@src/apidacs/security-tiers.ts:343 | unassigned | crypto.scryptSync |
| `derived` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | run | run@src/apidacs/security-tiers.ts:343 | unassigned | run |
| `existing` (`src/apidacs/security-tiers.ts`) | `READ` | none | none | unassigned | none |
| `source` (`src/apidacs/security-tiers.ts`) | `READ` | none | none | unassigned | none |
| `valid` (`src/apidacs/security-tiers.ts`) | `READ` | none | none | unassigned | none |
| `candidate` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | timingSafeEqualsText, crypto.scryptSync | timingSafeEqualsText@src/apidacs/security-tiers.ts:377, crypto.scryptSync@src/apidacs/security-tiers.ts:384 | unassigned | timingSafeEqualsText |
| `envPass` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | timingSafeEqualsText | timingSafeEqualsText@src/apidacs/security-tiers.ts:377 | unassigned | timingSafeEqualsText |
| `row` (`src/apidacs/security-tiers.ts`) | `READ` | none | none | unassigned | none |
| `expected` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | crypto.timingSafeEqual | crypto.timingSafeEqual@src/apidacs/security-tiers.ts:386 | unassigned | crypto.timingSafeEqual |
| `actual` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | crypto.timingSafeEqual | crypto.timingSafeEqual@src/apidacs/security-tiers.ts:386 | unassigned | crypto.timingSafeEqual |
| `verified` (`src/apidacs/security-tiers.ts`) | `TRANSFORMED` | Boolean | Boolean@src/apidacs/security-tiers.ts:220 | unassigned | Boolean |
| `token` (`src/apidacs/security-tiers.ts`) | `READ` | none | none | unassigned | none |
| `parts` (`src/apidacs/security-tiers.ts`) | `READ` | none | none | unassigned | none |
| `expectedSig` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | crypto.timingSafeEqual | crypto.timingSafeEqual@src/apidacs/security-tiers.ts:433 | unassigned | crypto.timingSafeEqual |
| `providedSig` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | crypto.timingSafeEqual | crypto.timingSafeEqual@src/apidacs/security-tiers.ts:433 | unassigned | crypto.timingSafeEqual |
| `parsed` (`src/apidacs/security-tiers.ts`) | `PROPAGATED` | none | return@src/apidacs/security-tiers.ts:443 | unassigned | return@src/apidacs/security-tiers.ts:443 |
| `now` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | run, stableId, run | run@src/apidacs/security-tiers.ts:343, stableId@src/apidacs/security-tiers.ts:458, run@src/apidacs/security-tiers.ts:464 | unassigned | run |
| `id` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | run | run@src/apidacs/security-tiers.ts:464 | unassigned | run |
| `iat` (`src/apidacs/security-tiers.ts`) | `READ` | none | none | unassigned | none |
| `exp` (`src/apidacs/security-tiers.ts`) | `READ` | none | none | unassigned | none |
| `payload` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | JSON.stringify | JSON.stringify@src/apidacs/security-tiers.ts:477 | ui-or-service-consumer (src/apidacs/security-tiers.ts) | JSON.stringify |
| `encodedPayload` (`src/apidacs/security-tiers.ts`) | `CONSUMED` | update, base64UrlDecode, update | update@src/apidacs/security-tiers.ts:423, base64UrlDecode@src/apidacs/security-tiers.ts:436, update@src/apidacs/security-tiers.ts:478 | ui-or-service-consumer (src/apidacs/security-tiers.ts) | update |
| `sig` (`src/apidacs/security-tiers.ts`) | `READ` | none | none | unassigned | none |
| `SELF_TEST_CATALOG` (`src/apidacs/selftest-catalog.ts`) | `PROPAGATED` | none | none | unassigned | module-export |
| `dir` (`src/apidacs/selftest.ts`) | `CONSUMED` | path.join, fn, fs.rmSync, engine.runFullScanAndLifecycle, reg.ensureProject, path.join, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, engine.runFullScanAndLifecycle, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, path.join, engine.runFullScanAndLifecycle, engine.runFullScanAndLifecycle, path.join, engine.verifyFinding, path.join, engine.runFullScanAndLifecycle, engine.runFullScanAndLifecycle, path.join, engine.runFullScanAndLifecycle, path.join, engine.runFullScanAndLifecycle, engine.runFullScanAndLifecycle, generateAllMarkdownDocs, validateDocumentationConsistency, getDocsDir, validateDocumentationConsistency, engine.runFullScanAndLifecycle, path.join, engine.runFullScanAndLifecycle, engine.evaluateCompliance, engine.evaluateCompliance, engine.runFullScanAndLifecycle, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, reg.ensureProject, engine.runFullScanAndLifecycle, engine.evaluateCompliance, engine.runFullScanAndLifecycle, fixEngine.autoRemediateAndClose, path.join, fixEngine.autoCloseFinding, fixEngine.autoRemediateAndClose, engine.runFullScanAndLifecycle, reg.ensureProject | path.join@src/apidacs/selftest.ts:36, fn@src/apidacs/selftest.ts:40, fs.rmSync@src/apidacs/selftest.ts:42 | unassigned | path.join |
| `target` (`src/apidacs/selftest.ts`) | `CONSUMED` | path.dirname, fs.writeFileSync | path.dirname@src/apidacs/selftest.ts:37, fs.writeFileSync@src/apidacs/selftest.ts:38 | unassigned | path.dirname |
| `results` (`src/apidacs/selftest.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/selftest.ts) | none |
| `start` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `details` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `sourceAfter` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `found` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `res` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `broken` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `skipF` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `emptyAssertF` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `dynF` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `first` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `firstFindings` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `second` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `secondFindings` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `blockedWithoutApproval` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `plan` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `ver` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `closure` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `reopened` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `fid` (`src/apidacs/selftest.ts`) | `TRANSFORMED` | engine.closeFinding, engine.createRemediationPlan, engine.verifyFinding, engine.closeFinding | engine.closeFinding@src/apidacs/selftest.ts:343, engine.createRemediationPlan@src/apidacs/selftest.ts:350, engine.verifyFinding@src/apidacs/selftest.ts:357 | unassigned | engine.closeFinding |
| `s2` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `s3` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `after` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `check1` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `check2` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `strictEval` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `auditEval` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `s1` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `beforeCount` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `rolledBack` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `afterCount` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `prevEnvPass` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `prevBoot` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `mgr1` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `bootToken` (`src/apidacs/selftest.ts`) | `CONSUMED` | mgr1.claimInitialPasscode, mgr1.claimInitialPasscode | mgr1.claimInitialPasscode@src/apidacs/selftest.ts:548, mgr1.claimInitialPasscode@src/apidacs/selftest.ts:555 | unassigned | mgr1.claimInitialPasscode |
| `blockedNoToken` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `unauthStatus` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `blockedShort` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `claimed` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `authStatus` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `i` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `mgr2` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `stillLocked` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `compliance` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `ent` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `unclaimedRecs` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `unlockedRecs` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `suppFinding` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `findingRecs` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `fixEngine` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `scan` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `supp` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `autoRes` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `patched` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `suppAfter` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `ext` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `ncRes` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `repeat` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `msg` (`src/apidacs/selftest.ts`) | `PROPAGATED` | none | return@src/apidacs/selftest.ts:93, return@src/apidacs/selftest.ts:119, return@src/apidacs/selftest.ts:143 | unassigned | return@src/apidacs/selftest.ts:93 |
| `reg` (`src/apidacs/selftest.ts`) | `CONSUMED` | generateAllMarkdownDocs, validateDocumentationConsistency, validateDocumentationConsistency | generateAllMarkdownDocs@src/apidacs/selftest.ts:427, validateDocumentationConsistency@src/apidacs/selftest.ts:428, validateDocumentationConsistency@src/apidacs/selftest.ts:433 | unassigned | generateAllMarkdownDocs |
| `engine` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `findings` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `unreachable` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `unusedVars` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `ignoredParams` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `suppressions` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `bad` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `badVar` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `passed` (`src/apidacs/selftest.ts`) | `READ` | none | none | unassigned | none |
| `VALID_STATE_TRANSITIONS` (`src/apidacs/types.ts`) | `PROPAGATED` | none | none | ui-or-service-consumer (src/apidacs/types.ts) | module-export |
| `ALLOWED_GIT_HOSTS` (`src/apidacs/workspaces.ts`) | `READ` | none | none | runtime-pipeline (src/apidacs/workspaces.ts) | none |
| `demoRoot` (`src/apidacs/workspaces.ts`) | `CONSUMED` | fs.existsSync, path.join, path.join, path.join, path.join, path.join, path.join | fs.existsSync@src/apidacs/workspaces.ts:39, path.join@src/apidacs/workspaces.ts:40, path.join@src/apidacs/workspaces.ts:42 | unassigned | fs.existsSync |
| `now` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `absHost` (`src/apidacs/workspaces.ts`) | `CONSUMED` | getDemoWorkspaceRoot, path.basename, getCatalogPath, defaultCatalog, saveWorkspaceCatalog, defaultCatalog, saveWorkspaceCatalog, defaultCatalog, saveWorkspaceCatalog | getDemoWorkspaceRoot@src/apidacs/workspaces.ts:106, path.basename@src/apidacs/workspaces.ts:113, getCatalogPath@src/apidacs/workspaces.ts:137 | runtime-pipeline (src/apidacs/workspaces.ts) | getDemoWorkspaceRoot |
| `initial` (`src/apidacs/workspaces.ts`) | `CONSUMED` | saveWorkspaceCatalog | saveWorkspaceCatalog@src/apidacs/workspaces.ts:140, return@src/apidacs/workspaces.ts:141 | unassigned | saveWorkspaceCatalog |
| `base` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `parsedList` (`src/apidacs/workspaces.ts`) | `READ` | none | none | ui-or-service-consumer (src/apidacs/workspaces.ts) | none |
| `custom` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `workspaces` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `activeValid` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `nextCatalog` (`src/apidacs/workspaces.ts`) | `CONSUMED` | saveWorkspaceCatalog | saveWorkspaceCatalog@src/apidacs/workspaces.ts:166, return@src/apidacs/workspaces.ts:168 | unassigned | saveWorkspaceCatalog |
| `prevWs` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `prevDemo` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `needsPersist` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `fallback` (`src/apidacs/workspaces.ts`) | `CONSUMED` | saveWorkspaceCatalog | saveWorkspaceCatalog@src/apidacs/workspaces.ts:171, return@src/apidacs/workspaces.ts:172 | unassigned | saveWorkspaceCatalog |
| `catalogPath` (`src/apidacs/workspaces.ts`) | `CONSUMED` | fs.existsSync, fs.readFileSync, path.dirname, fs.writeFileSync | fs.existsSync@src/apidacs/workspaces.ts:138, fs.readFileSync@src/apidacs/workspaces.ts:144, path.dirname@src/apidacs/workspaces.ts:178 | unassigned | fs.existsSync |
| `SKIP_COPY_DIRS` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `count` (`src/apidacs/workspaces.ts`) | `TRANSFORMED` | none | return@src/apidacs/workspaces.ts:223 | unassigned | return@src/apidacs/workspaces.ts:223 |
| `entries` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `srcPath` (`src/apidacs/workspaces.ts`) | `CONSUMED` | walk, fs.statSync, fs.copyFileSync | walk@src/apidacs/workspaces.ts:212, fs.statSync@src/apidacs/workspaces.ts:214, fs.copyFileSync@src/apidacs/workspaces.ts:216 | unassigned | walk |
| `destPath` (`src/apidacs/workspaces.ts`) | `CONSUMED` | walk, fs.copyFileSync | walk@src/apidacs/workspaces.ts:212, fs.copyFileSync@src/apidacs/workspaces.ts:216 | unassigned | walk |
| `st` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `rawTarget` (`src/apidacs/workspaces.ts`) | `CONSUMED` | path.resolve | path.resolve@src/apidacs/workspaces.ts:234 | unassigned | path.resolve |
| `absTarget` (`src/apidacs/workspaces.ts`) | `TRANSFORMED` | fs.existsSync, fs.statSync, path.dirname, path.basename, path.basename, stableId, copyProjectTree | fs.existsSync@src/apidacs/workspaces.ts:238, fs.statSync@src/apidacs/workspaces.ts:242, path.dirname@src/apidacs/workspaces.ts:245 | unassigned | fs.existsSync |
| `stat` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `isSingleFile` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `mode` (`src/apidacs/workspaces.ts`) | `TRANSFORMED` | stableId | stableId@src/apidacs/workspaces.ts:252 | runtime-pipeline (src/apidacs/workspaces.ts) | stableId |
| `baseRoot` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `singleFileName` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `finalRoot` (`src/apidacs/workspaces.ts`) | `CONSUMED` | saveScanConfig | saveScanConfig@src/apidacs/workspaces.ts:264 | unassigned | saveScanConfig |
| `isCopiedManaged` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `files` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `writtenCount` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `file` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `sanitizedRel` (`src/apidacs/workspaces.ts`) | `CONSUMED` | resolveContainedPath | resolveContainedPath@src/apidacs/workspaces.ts:310 | unassigned | resolveContainedPath |
| `parsed` (`src/apidacs/workspaces.ts`) | `PROPAGATED` | none | return@src/apidacs/workspaces.ts:359 | unassigned | return@src/apidacs/workspaces.ts:359 |
| `host` (`src/apidacs/workspaces.ts`) | `CONSUMED` | ALLOWED_GIT_HOSTS.has | ALLOWED_GIT_HOSTS.has@src/apidacs/workspaces.ts:353 | runtime-pipeline (src/apidacs/workspaces.ts) | ALLOWED_GIT_HOSTS.has |
| `safeUrl` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `pathParts` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `repoSlug` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `cleanName` (`src/apidacs/workspaces.ts`) | `CONSUMED` | stableId | stableId@src/apidacs/workspaces.ts:301 | unassigned | stableId |
| `id` (`src/apidacs/workspaces.ts`) | `CONSUMED` | path.join, path.join, path.join | path.join@src/apidacs/workspaces.ts:257, path.join@src/apidacs/workspaces.ts:302, path.join@src/apidacs/workspaces.ts:372 | unassigned | path.join |
| `managedDir` (`src/apidacs/workspaces.ts`) | `CONSUMED` | copyProjectTree, ensureDir, resolveContainedPath, fs.rmSync, path.dirname, fs.existsSync, fs.rmSync | copyProjectTree@src/apidacs/workspaces.ts:258, ensureDir@src/apidacs/workspaces.ts:303, resolveContainedPath@src/apidacs/workspaces.ts:310 | unassigned | copyProjectTree |
| `res` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `entry` (`src/apidacs/workspaces.ts`) | `CONSUMED` | cat.workspaces.push, cat.workspaces.push, cat.workspaces.push | cat.workspaces.push@src/apidacs/workspaces.ts:282, return@src/apidacs/workspaces.ts:285, cat.workspaces.push@src/apidacs/workspaces.ts:333 | unassigned | cat.workspaces.push |
| `cat` (`src/apidacs/workspaces.ts`) | `CONSUMED` | saveWorkspaceCatalog, saveWorkspaceCatalog, saveWorkspaceCatalog, saveWorkspaceCatalog, saveWorkspaceCatalog | saveWorkspaceCatalog@src/apidacs/workspaces.ts:194, saveWorkspaceCatalog@src/apidacs/workspaces.ts:284, saveWorkspaceCatalog@src/apidacs/workspaces.ts:335 | unassigned | saveWorkspaceCatalog |
| `target` (`src/apidacs/workspaces.ts`) | `CONSUMED` | path.dirname, fs.writeFileSync | return@src/apidacs/workspaces.ts:195, path.dirname@src/apidacs/workspaces.ts:311, fs.writeFileSync@src/apidacs/workspaces.ts:312 | unassigned | path.dirname |
| `managedBase` (`src/apidacs/workspaces.ts`) | `READ` | none | none | unassigned | none |
| `resolvedTarget` (`src/apidacs/workspaces.ts`) | `CONSUMED` | fs.existsSync, fs.rmSync | fs.existsSync@src/apidacs/workspaces.ts:413, fs.rmSync@src/apidacs/workspaces.ts:414 | unassigned | fs.existsSync |
| `res` (`src/components/AcceptanceView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`src/components/AcceptanceView.tsx`) | `CONSUMED` | setSuite | setSuite@src/components/AcceptanceView.tsx:14 | ui-or-service-consumer (src/components/AcceptanceView.tsx) | setSuite |
| `res` (`src/components/ArchitectureView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`src/components/ArchitectureView.tsx`) | `READ` | none | none | ui-or-service-consumer (src/components/ArchitectureView.tsx) | none |
| `q` (`src/components/ArchitectureView.tsx`) | `CONSUMED` | includes, includes, includes, includes, includes, includes, includes, includes, includes | includes@src/components/ArchitectureView.tsx:150, includes@src/components/ArchitectureView.tsx:150, includes@src/components/ArchitectureView.tsx:193 | unassigned | includes |
| `PLAN_PRICING` (`src/components/BillingView.tsx`) | `READ` | none | none | unassigned | none |
| `TIER_ORDER` (`src/components/BillingView.tsx`) | `READ` | none | none | unassigned | none |
| `MATRIX_ROWS` (`src/components/BillingView.tsx`) | `READ` | none | none | unassigned | none |
| `effectiveEntitlements` (`src/components/BillingView.tsx`) | `READ` | none | none | unassigned | none |
| `currentTier` (`src/components/BillingView.tsx`) | `READ` | none | none | unassigned | none |
| `tiers` (`src/components/BillingView.tsx`) | `READ` | none | none | unassigned | none |
| `checkoutUrls` (`src/components/BillingView.tsx`) | `READ` | none | none | unassigned | none |
| `subscription` (`src/components/BillingView.tsx`) | `READ` | none | none | unassigned | none |
| `webhookConfigured` (`src/components/BillingView.tsx`) | `READ` | none | none | runtime-pipeline (src/components/BillingView.tsx) | none |
| `openFindings` (`src/components/BillingView.tsx`) | `PROPAGATED` | none | jsx@src/components/BillingView.tsx:130, jsx@src/components/BillingView.tsx:422 | unassigned | jsx@src/components/BillingView.tsx:130 |
| `autoPatchCandidates` (`src/components/BillingView.tsx`) | `READ` | none | none | unassigned | none |
| `resolvedCount` (`src/components/BillingView.tsx`) | `READ` | none | none | unassigned | none |
| `fallback` (`src/components/BillingView.tsx`) | `READ` | none | none | unassigned | none |
| `monthlyUsd` (`src/components/BillingView.tsx`) | `TRANSFORMED` | formatUsd | formatUsd@src/components/BillingView.tsx:262 | unassigned | formatUsd |
| `annualMonthlyUsd` (`src/components/BillingView.tsx`) | `READ` | none | none | unassigned | none |
| `annualTotalUsd` (`src/components/BillingView.tsx`) | `CONSUMED` | formatUsd | formatUsd@src/components/BillingView.tsx:262 | unassigned | formatUsd |
| `price` (`src/components/BillingView.tsx`) | `TRANSFORMED` | formatUsd | formatUsd@src/components/BillingView.tsx:254 | unassigned | formatUsd |
| `isCurrent` (`src/components/BillingView.tsx`) | `READ` | none | none | unassigned | none |
| `isUpgrade` (`src/components/BillingView.tsx`) | `READ` | none | none | unassigned | none |
| `isHighlighted` (`src/components/BillingView.tsx`) | `READ` | none | none | unassigned | none |
| `checkoutUrl` (`src/components/BillingView.tsx`) | `TRANSFORMED` | none | jsx@src/components/BillingView.tsx:293 | unassigned | jsx@src/components/BillingView.tsx:293 |
| `segments` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `regex` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `lastIndex` (`src/components/ChatView.tsx`) | `TRANSFORMED` | raw.slice, raw.slice | raw.slice@src/components/ChatView.tsx:40, raw.slice@src/components/ChatView.tsx:65 | unassigned | raw.slice |
| `match` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `before` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `header` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `content` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `pathMatch` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `actionMatch` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `summaryMatch` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `filePath` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `tail` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `DEFAULT_STARTER_PROMPTS` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `ROLE_STARTER_PROMPTS` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `threadEndRef` (`src/components/ChatView.tsx`) | `PROPAGATED` | none | jsx@src/components/ChatView.tsx:490 | unassigned | jsx@src/components/ChatView.tsx:490 |
| `activeRole` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `activeModel` (`src/components/ChatView.tsx`) | `READ` | none | none | runtime-pipeline (src/components/ChatView.tsx) | none |
| `starterPrompts` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `trimmed` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `userTurn` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `assistantId` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `placeholderTurn` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `historyForApi` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `response` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `errPayload` (`src/components/ChatView.tsx`) | `READ` | none | none | ui-or-service-consumer (src/components/ChatView.tsx) | none |
| `reader` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `decoder` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `buffer` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `events` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `evt` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `line` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `payloadStr` (`src/components/ChatView.tsx`) | `CONSUMED` | JSON.parse | JSON.parse@src/components/ChatView.tsx:196 | ui-or-service-consumer (src/components/ChatView.tsx) | JSON.parse |
| `parsed` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `msg` (`src/components/ChatView.tsx`) | `CONSUMED` | setErrorMsg | setErrorMsg@src/components/ChatView.tsx:209 | unassigned | setErrorMsg |
| `nextRole` (`src/components/ChatView.tsx`) | `TRANSFORMED` | setSelectedRoleId | setSelectedRoleId@src/components/ChatView.tsx:271 | unassigned | setSelectedRoleId |
| `roleMeta` (`src/components/ChatView.tsx`) | `READ` | none | none | unassigned | none |
| `cleaned` (`src/components/ChatView.tsx`) | `TRANSFORMED` | attachedFiles.includes, attachedFiles.includes | attachedFiles.includes@src/components/ChatView.tsx:345, attachedFiles.includes@src/components/ChatView.tsx:358 | unassigned | attachedFiles.includes |
| `nextPreview` (`src/components/CopilotEditCard.tsx`) | `CONSUMED` | setPreview | setPreview@src/components/CopilotEditCard.tsx:73, return@src/components/CopilotEditCard.tsx:75 | unassigned | setPreview |
| `currentPreview` (`src/components/CopilotEditCard.tsx`) | `CONSUMED` | setPreview | setPreview@src/components/CopilotEditCard.tsx:109 | unassigned | setPreview |
| `resPrev` (`src/components/CopilotEditCard.tsx`) | `READ` | none | none | unassigned | none |
| `prevData` (`src/components/CopilotEditCard.tsx`) | `READ` | none | none | ui-or-service-consumer (src/components/CopilotEditCard.tsx) | none |
| `res` (`src/components/CopilotEditCard.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`src/components/CopilotEditCard.tsx`) | `READ` | none | none | ui-or-service-consumer (src/components/CopilotEditCard.tsx) | none |
| `effectiveAction` (`src/components/CopilotEditCard.tsx`) | `TRANSFORMED` | none | jsx@src/components/CopilotEditCard.tsx:201 | unassigned | jsx@src/components/CopilotEditCard.tsx:201 |
| `Icon` (`src/components/CopilotEditCard.tsx`) | `PROPAGATED` | none | jsx@src/components/CopilotEditCard.tsx:196 | unassigned | jsx@src/components/CopilotEditCard.tsx:196 |
| `cls` (`src/components/CopilotEditCard.tsx`) | `PROPAGATED` | none | jsx@src/components/CopilotEditCard.tsx:295 | unassigned | jsx@src/components/CopilotEditCard.tsx:295 |
| `res` (`src/components/DocsView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`src/components/DocsView.tsx`) | `READ` | none | none | ui-or-service-consumer (src/components/DocsView.tsx) | none |
| `CLI_REFERENCE` (`src/components/ExecutablesView.tsx`) | `READ` | none | none | unassigned | none |
| `res` (`src/components/ExecutablesView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`src/components/ExecutablesView.tsx`) | `READ` | none | none | ui-or-service-consumer (src/components/ExecutablesView.tsx) | none |
| `DETAIL_TABS` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `filtered` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `q` (`src/components/FindingsView.tsx`) | `CONSUMED` | includes, includes, includes, includes | includes@src/components/FindingsView.tsx:148, includes@src/components/FindingsView.tsx:149, includes@src/components/FindingsView.tsx:150 | unassigned | includes |
| `headers` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `res` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`src/components/FindingsView.tsx`) | `CONSUMED` | setDetail | setDetail@src/components/FindingsView.tsx:174 | ui-or-service-consumer (src/components/FindingsView.tsx) | setDetail |
| `result` (`src/components/FindingsView.tsx`) | `CONSUMED` | setAutoResult | setAutoResult@src/components/FindingsView.tsx:266 | ui-or-service-consumer (src/components/FindingsView.tsx) | setAutoResult |
| `canInv` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `canFix` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `invStatus` (`src/components/FindingsView.tsx`) | `TRANSFORMED` | investigationStatusBadge, investigationStatusBadge | investigationStatusBadge@src/components/FindingsView.tsx:544, jsx@src/components/FindingsView.tsx:546, investigationStatusBadge@src/components/FindingsView.tsx:1060 | unassigned | investigationStatusBadge |
| `upstreamCount` (`src/components/FindingsView.tsx`) | `TRANSFORMED` | none | jsx@src/components/FindingsView.tsx:1224, jsx@src/components/FindingsView.tsx:1258 | unassigned | jsx@src/components/FindingsView.tsx:1224 |
| `downstreamCount` (`src/components/FindingsView.tsx`) | `TRANSFORMED` | none | jsx@src/components/FindingsView.tsx:1224, jsx@src/components/FindingsView.tsx:1281 | unassigned | jsx@src/components/FindingsView.tsx:1224 |
| `affectedModules` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `totalBlastEdges` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `blastLabel` (`src/components/FindingsView.tsx`) | `TRANSFORMED` | none | jsx@src/components/FindingsView.tsx:1221 | unassigned | jsx@src/components/FindingsView.tsx:1221 |
| `blastBarPct` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `isSelected` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `isActive` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `locked` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `proposals` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `executions` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `hasInv` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `hasProposals` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `hasDiff` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `hasApproved` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `hasApplied` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `hasVerified` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `steps` (`src/components/FindingsView.tsx`) | `READ` | none | none | unassigned | none |
| `tone` (`src/components/OverviewView.tsx`) | `READ` | none | none | unassigned | none |
| `res` (`src/components/OverviewView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`src/components/OverviewView.tsx`) | `READ` | none | none | ui-or-service-consumer (src/components/OverviewView.tsx) | none |
| `metrics` (`src/components/OverviewView.tsx`) | `READ` | none | none | unassigned | none |
| `enabledAnalyzersCount` (`src/components/OverviewView.tsx`) | `PROPAGATED` | none | jsx@src/components/OverviewView.tsx:682, jsx@src/components/OverviewView.tsx:842 | unassigned | jsx@src/components/OverviewView.tsx:682 |
| `patchCount` (`src/components/OverviewView.tsx`) | `READ` | none | none | unassigned | none |
| `showBatchBtn` (`src/components/OverviewView.tsx`) | `READ` | none | none | unassigned | none |
| `canPatch` (`src/components/OverviewView.tsx`) | `READ` | none | none | unassigned | none |
| `resolvedCount` (`src/components/OverviewView.tsx`) | `TRANSFORMED` | none | jsx@src/components/OverviewView.tsx:393 | unassigned | jsx@src/components/OverviewView.tsx:393 |
| `isTier3` (`src/components/OverviewView.tsx`) | `READ` | none | none | unassigned | none |
| `statusText` (`src/components/OverviewView.tsx`) | `PROPAGATED` | none | jsx@src/components/OverviewView.tsx:554 | unassigned | jsx@src/components/OverviewView.tsx:554 |
| `PHASES` (`src/components/ProcessingLogsView.tsx`) | `READ` | none | none | unassigned | none |
| `LEVELS` (`src/components/ProcessingLogsView.tsx`) | `READ` | none | none | unassigned | none |
| `loadLogs` (`src/components/ProcessingLogsView.tsx`) | `CONSUMED` | loadLogs, loadLogs | loadLogs@src/components/ProcessingLogsView.tsx:87, loadLogs@src/components/ProcessingLogsView.tsx:148 | unassigned | loadLogs |
| `params` (`src/components/ProcessingLogsView.tsx`) | `READ` | none | none | unassigned | none |
| `res` (`src/components/ProcessingLogsView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`src/components/ProcessingLogsView.tsx`) | `READ` | none | none | ui-or-service-consumer (src/components/ProcessingLogsView.tsx) | none |
| `activeSourceLogs` (`src/components/ProcessingLogsView.tsx`) | `READ` | none | none | unassigned | none |
| `displayedLogs` (`src/components/ProcessingLogsView.tsx`) | `CONSUMED` | JSON.stringify | JSON.stringify@src/components/ProcessingLogsView.tsx:113 | unassigned | JSON.stringify |
| `q` (`src/components/ProcessingLogsView.tsx`) | `CONSUMED` | includes, includes, includes | includes@src/components/ProcessingLogsView.tsx:99, includes@src/components/ProcessingLogsView.tsx:100, includes@src/components/ProcessingLogsView.tsx:101 | unassigned | includes |
| `warnErrorCount` (`src/components/ProcessingLogsView.tsx`) | `PROPAGATED` | none | jsx@src/components/ProcessingLogsView.tsx:196 | unassigned | jsx@src/components/ProcessingLogsView.tsx:196 |
| `maxDuration` (`src/components/ProcessingLogsView.tsx`) | `PROPAGATED` | none | jsx@src/components/ProcessingLogsView.tsx:208 | unassigned | jsx@src/components/ProcessingLogsView.tsx:208 |
| `content` (`src/components/ProcessingLogsView.tsx`) | `READ` | none | none | unassigned | none |
| `blob` (`src/components/ProcessingLogsView.tsx`) | `CONSUMED` | URL.createObjectURL | URL.createObjectURL@src/components/ProcessingLogsView.tsx:121 | unassigned | URL.createObjectURL |
| `url` (`src/components/ProcessingLogsView.tsx`) | `CONSUMED` | URL.revokeObjectURL | URL.revokeObjectURL@src/components/ProcessingLogsView.tsx:126 | unassigned | URL.revokeObjectURL |
| `a` (`src/components/ProcessingLogsView.tsx`) | `READ` | none | none | unassigned | none |
| `rowKey` (`src/components/ProcessingLogsView.tsx`) | `CONSUMED` | expandedSeqs.has, next.delete, next.add | expandedSeqs.has@src/components/ProcessingLogsView.tsx:294, jsx@src/components/ProcessingLogsView.tsx:297, next.delete@src/components/ProcessingLogsView.tsx:326 | unassigned | expandedSeqs.has |
| `hasDetails` (`src/components/ProcessingLogsView.tsx`) | `READ` | none | none | unassigned | none |
| `isExpanded` (`src/components/ProcessingLogsView.tsx`) | `READ` | none | none | unassigned | none |
| `next` (`src/components/ProcessingLogsView.tsx`) | `CONSUMED` | setExpandedSeqs | setExpandedSeqs@src/components/ProcessingLogsView.tsx:328 | unassigned | setExpandedSeqs |
| `loadAll` (`src/components/ScanConfigView.tsx`) | `CONSUMED` | loadAll | loadAll@src/components/ScanConfigView.tsx:76 | unassigned | loadAll |
| `cfgData` (`src/components/ScanConfigView.tsx`) | `READ` | none | none | ui-or-service-consumer (src/components/ScanConfigView.tsx) | none |
| `treeData` (`src/components/ScanConfigView.tsx`) | `READ` | none | none | ui-or-service-consumer (src/components/ScanConfigView.tsx) | none |
| `topDirs` (`src/components/ScanConfigView.tsx`) | `CONSUMED` | setExpandedDirs | setExpandedDirs@src/components/ScanConfigView.tsx:68 | unassigned | setExpandedDirs |
| `res` (`src/components/ScanConfigView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`src/components/ScanConfigView.tsx`) | `READ` | none | none | ui-or-service-consumer (src/components/ScanConfigView.tsx) | none |
| `preset` (`src/components/ScanConfigView.tsx`) | `READ` | none | none | unassigned | none |
| `includedPaths` (`src/components/ScanConfigView.tsx`) | `READ` | none | none | unassigned | none |
| `exists` (`src/components/ScanConfigView.tsx`) | `READ` | none | none | unassigned | none |
| `extensions` (`src/components/ScanConfigView.tsx`) | `READ` | none | none | unassigned | none |
| `clean` (`src/components/ScanConfigView.tsx`) | `CONSUMED` | config.excludedPatterns.includes | config.excludedPatterns.includes@src/components/ScanConfigView.tsx:172 | unassigned | config.excludedPatterns.includes |
| `isChecked` (`src/components/ScanConfigView.tsx`) | `READ` | none | none | unassigned | none |
| `isExpanded` (`src/components/ScanConfigView.tsx`) | `READ` | none | none | unassigned | none |
| `next` (`src/components/ScanConfigView.tsx`) | `CONSUMED` | setConfig, saveConfig, setExpandedDirs | setConfig@src/components/ScanConfigView.tsx:123, saveConfig@src/components/ScanConfigView.tsx:143, setExpandedDirs@src/components/ScanConfigView.tsx:200 | unassigned | setConfig |
| `cliPreview` (`src/components/ScanConfigView.tsx`) | `PROPAGATED` | none | jsx@src/components/ScanConfigView.tsx:641 | unassigned | jsx@src/components/ScanConfigView.tsx:641 |
| `active` (`src/components/ScanConfigView.tsx`) | `READ` | none | none | unassigned | none |
| `TIER_QUICK_LINKS` (`src/components/SecurityGateModal.tsx`) | `READ` | none | none | unassigned | none |
| `needsClaim` (`src/components/SecurityGateModal.tsx`) | `READ` | none | none | unassigned | none |
| `unlocked` (`src/components/SecurityGateModal.tsx`) | `READ` | none | none | unassigned | none |
| `minLength` (`src/components/SecurityGateModal.tsx`) | `TRANSFORMED` | none | jsx@src/components/SecurityGateModal.tsx:318 | unassigned | jsx@src/components/SecurityGateModal.tsx:318 |
| `res` (`src/components/SecurityGateModal.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`src/components/SecurityGateModal.tsx`) | `READ` | none | none | ui-or-service-consumer (src/components/SecurityGateModal.tsx) | none |
| `isTier3` (`src/components/SecurityGateModal.tsx`) | `READ` | none | none | unassigned | none |
| `links` (`src/components/SecurityGateModal.tsx`) | `READ` | none | none | unassigned | none |
| `canGenerate` (`src/components/SuggestedFixesPanel.tsx`) | `READ` | none | none | runtime-pipeline (src/components/SuggestedFixesPanel.tsx) | none |
| `canExecute` (`src/components/SuggestedFixesPanel.tsx`) | `READ` | none | none | unassigned | none |
| `canVerify` (`src/components/SuggestedFixesPanel.tsx`) | `READ` | none | none | unassigned | none |
| `headers` (`src/components/SuggestedFixesPanel.tsx`) | `READ` | none | none | unassigned | none |
| `res` (`src/components/SuggestedFixesPanel.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`src/components/SuggestedFixesPanel.tsx`) | `READ` | none | none | ui-or-service-consumer (src/components/SuggestedFixesPanel.tsx) | none |
| `proposals` (`src/components/SuggestedFixesPanel.tsx`) | `READ` | none | none | unassigned | none |
| `executions` (`src/components/SuggestedFixesPanel.tsx`) | `READ` | none | none | unassigned | none |
| `history` (`src/components/SuggestedFixesPanel.tsx`) | `READ` | none | none | unassigned | none |
| `revisions` (`src/components/SuggestedFixesPanel.tsx`) | `READ` | none | none | unassigned | none |
| `SKIP_UPLOAD_SEGMENTS` (`src/components/WorkspacesView.tsx`) | `READ` | none | none | unassigned | none |
| `ALLOWED_UPLOAD_EXTS` (`src/components/WorkspacesView.tsx`) | `READ` | none | none | unassigned | none |
| `folderInputRef` (`src/components/WorkspacesView.tsx`) | `PROPAGATED` | none | jsx@src/components/WorkspacesView.tsx:561 | unassigned | jsx@src/components/WorkspacesView.tsx:561 |
| `fileInputRef` (`src/components/WorkspacesView.tsx`) | `PROPAGATED` | none | jsx@src/components/WorkspacesView.tsx:569 | unassigned | jsx@src/components/WorkspacesView.tsx:569 |
| `loadDrives` (`src/components/WorkspacesView.tsx`) | `CONSUMED` | loadDrives | loadDrives@src/components/WorkspacesView.tsx:116 | unassigned | loadDrives |
| `arr` (`src/components/WorkspacesView.tsx`) | `READ` | none | none | unassigned | none |
| `collected` (`src/components/WorkspacesView.tsx`) | `CONSUMED` | setPendingFiles | setPendingFiles@src/components/WorkspacesView.tsx:151 | unassigned | setPendingFiles |
| `inferredRootName` (`src/components/WorkspacesView.tsx`) | `TRANSFORMED` | setUploadName | setUploadName@src/components/WorkspacesView.tsx:153 | unassigned | setUploadName |
| `file` (`src/components/WorkspacesView.tsx`) | `READ` | none | none | unassigned | none |
| `rel` (`src/components/WorkspacesView.tsx`) | `READ` | none | none | unassigned | none |
| `parts` (`src/components/WorkspacesView.tsx`) | `READ` | none | none | unassigned | none |
| `dotIdx` (`src/components/WorkspacesView.tsx`) | `TRANSFORMED` | file.name.slice | file.name.slice@src/components/WorkspacesView.tsx:132 | unassigned | file.name.slice |
| `ext` (`src/components/WorkspacesView.tsx`) | `CONSUMED` | ALLOWED_UPLOAD_EXTS.has | ALLOWED_UPLOAD_EXTS.has@src/components/WorkspacesView.tsx:133 | unassigned | ALLOWED_UPLOAD_EXTS.has |
| `content` (`src/components/WorkspacesView.tsx`) | `READ` | none | none | unassigned | none |
| `normalizedRel` (`src/components/WorkspacesView.tsx`) | `READ` | none | none | unassigned | none |
| `res` (`src/components/WorkspacesView.tsx`) | `READ` | none | none | unassigned | none |
| `data` (`src/components/WorkspacesView.tsx`) | `READ` | none | none | ui-or-service-consumer (src/components/WorkspacesView.tsx) | none |
| `isActive` (`src/components/WorkspacesView.tsx`) | `READ` | none | none | unassigned | none |
| `summary` (`tests/run-selftest.ts`) | `READ` | none | none | unassigned | none |
| `rem` (`tests/run-selftest.ts`) | `READ` | none | none | unassigned | none |
| `r` (`tests/run-selftest.ts`) | `READ` | none | none | unassigned | none |
| `badge` (`tests/run-selftest.ts`) | `READ` | none | none | unassigned | none |
| `distDir` (`vite.config.ts`) | `CONSUMED` | path.resolve, fs.existsSync | path.resolve@vite.config.ts:24, fs.existsSync@vite.config.ts:25 | unassigned | path.resolve |
| `srcAssets` (`vite.config.ts`) | `CONSUMED` | fs.existsSync, fs.cpSync | fs.existsSync@vite.config.ts:25, fs.cpSync@vite.config.ts:26 | unassigned | fs.existsSync |
| `distAssets` (`vite.config.ts`) | `CONSUMED` | fs.cpSync | fs.cpSync@vite.config.ts:26 | unassigned | fs.cpSync |
