# UI Controls to Backend Operations Map

| Control | Event Handler | Controller/Hook | Endpoint | Backend Operation | Status |
|---|---|---|---|---|---|
| `<button onClick>@296` | `onClick` | `handleSelectInteractionMode` | `/api/security/status` | `GET /api/security/status (server.ts:199)` | `INTEGRATED` |
| `<button onClick>@318` | `onClick` | `openSecurityGate` | `/api/security/status` | `GET /api/security/status (server.ts:199)` | `INTEGRATED` |
| `<button onClick>@342` | `onClick` | `setSection` | `/api/security/status` | `GET /api/security/status (server.ts:199)` | `INTEGRATED` |
| `<select onChange>@363` | `onChange` | `handleSwitchWorkspace` | `/api/security/status` | `GET /api/security/status (server.ts:199)` | `INTEGRATED` |
| `<button onClick>@396` | `onClick` | `setTheme` | `/api/security/status` | `GET /api/security/status (server.ts:199)` | `INTEGRATED` |
| `<button onClick>@415` | `onClick` | `handleRunLiveScan` | `/api/security/status` | `GET /api/security/status (server.ts:199)` | `INTEGRATED` |
| `<button onClick>@31` | `runSuite` | `runSuite` | `/api/selftest` | `POST /api/selftest (server.ts:1351)` | `INTEGRATED` |
| `<button onClick>@105` | `onClick` | `setSubTab` | `/api/variables` | `GET /api/variables (server.ts:1152)` | `INTEGRATED` |
| `<input onChange>@123` | `onChange` | `setFilter` | `/api/variables` | `GET /api/variables (server.ts:1152)` | `INTEGRATED` |
| `<input onChange>@307` | `onChange` | `setImpactTarget` | `/api/variables` | `GET /api/variables (server.ts:1152)` | `INTEGRATED` |
| `<button onClick>@314` | `runImpact` | `runImpact` | `/api/variables` | `GET /api/variables (server.ts:1152)` | `INTEGRATED` |
| `<input onChange>@171` | `onChange` | `setIncludeContext` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1487)` | `INTEGRATED` |
| `<button onClick>@180` | `onClick` | `setMessages` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1487)` | `INTEGRATED` |
| `<select onChange>@200` | `onChange` | `setSelectedRoleId` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1487)` | `INTEGRATED` |
| `<select onChange>@235` | `onChange` | `setSelectedModel` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1487)` | `INTEGRATED` |
| `<button onClick>@277` | `onClick` | `sendMessage` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1487)` | `INTEGRATED` |
| `<form onSubmit>@344` | `handleSubmit` | `handleSubmit` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1487)` | `INTEGRATED` |
| `<input onChange>@346` | `onChange` | `setInput` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1487)` | `INTEGRATED` |
| `<button onClick>@70` | `regenerate` | `regenerate` | `/api/docs` | `GET /api/docs (server.ts:1295)` | `INTEGRATED` |
| `<button onClick>@83` | `onClick` | `loadDoc` | `/api/docs` | `GET /api/docs (server.ts:1295)` | `INTEGRATED` |
| `<button onClick>@101` | `handleRebuildCli` | `handleRebuildCli` | `/api/package/build` | `POST /api/package/build (server.ts:1364)` | `INTEGRATED` |
| `<button onClick>@110` | `handleBuildInstallers` | `handleBuildInstallers` | `/api/package/build` | `POST /api/package/build (server.ts:1364)` | `INTEGRATED` |
| `<input onChange>@358` | `onChange` | `setSearch` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@369` | `onClick` | `setStateFilter` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@394` | `onClick` | `setSelectedId` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@582` | `onClick` | `triggerFindingMove` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@600` | `onClick` | `triggerFindingMove` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@619` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@636` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@653` | `onClick` | `onRequestLevel3Unlock` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@673` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@862` | `onClick` | `setSelectedId` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@919` | `onChange` | `setClassificationChoice` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@939` | `onChange` | `setDispositionChoice` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@958` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@978` | `onChange` | `setRationaleInput` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@1027` | `onClick` | `onRequestLevel3Unlock` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@1075` | `onChange` | `setConfirmChecked` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@1083` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@1127` | `onClick` | `setPendingConfirmation` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@1142` | `onChange` | `setProposedChanges` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@1149` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@1175` | `onChange` | `setApproverName` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@1182` | `onClick` | `onRequestLevel3Unlock` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@254` | `onClick` | `executeMove` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<button onClick>@264` | `onClick` | `executeMove` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<input onChange>@303` | `onChange` | `setBatchConfirmChecked` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<button onClick>@311` | `onClick` | `runAutoBatch` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<button onClick>@320` | `onClick` | `runAutoBatch` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<button onClick>@329` | `onClick` | `setBatchConfirmMove` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<button onClick>@400` | `onClick` | `executeMove` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<button onClick>@428` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<button onClick>@445` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<button onClick>@464` | `onClick` | `onRunLiveScan` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<button onClick>@481` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<select onChange>@537` | `onChange` | `onSwitchWorkspace` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<button onClick>@549` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<button onClick>@566` | `onClick` | `onModeChange` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<button onClick>@624` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<button onClick>@631` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<button onClick>@679` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<button onClick>@715` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<button onClick>@750` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1110)` | `INTEGRATED` |
| `<button onClick>@146` | `onClick` | `loadLogs` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@155` | `onClick` | `exportLogs` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@164` | `onClick` | `exportLogs` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@173` | `onClick` | `onRunLiveScan` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@216` | `onChange` | `setSelectedScanId` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@232` | `onChange` | `setPhaseFilter` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@245` | `onChange` | `setLevelFilter` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@259` | `onChange` | `setSearch` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@322` | `onClick` | `next.delete` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@194` | `onClick` | `next.delete` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<button onClick>@210` | `onClick` | `togglePathIncluded` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<button onClick>@270` | `onClick` | `saveConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<button onClick>@279` | `onClick` | `handleSaveAndScan` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<input onChange>@311` | `onChange` | `setNewPresetName` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<button onClick>@318` | `saveCustomPreset` | `saveCustomPreset` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<button onClick>@334` | `onClick` | `applyBuiltInPreset` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<button onClick>@360` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<button onClick>@371` | `onClick` | `saveConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<button onClick>@399` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<button onClick>@410` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<button onClick>@443` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<button onClick>@464` | `onClick` | `toggleExtension` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<input onChange>@484` | `onChange` | `setNewExclusion` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<button onClick>@491` | `addExclusion` | `addExclusion` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<button onClick>@501` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<input onChange>@536` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<input onChange>@555` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<input onChange>@563` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<input onChange>@571` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<input onChange>@579` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<select onChange>@593` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<input onChange>@607` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:529)` | `INTEGRATED` |
| `<button onClick>@134` | `onClose` | `onClose` | `/api/security/claim` | `POST /api/security/claim (server.ts:207)` | `INTEGRATED` |
| `<button onClick>@208` | `onClick` | `handleLockNow` | `/api/security/claim` | `POST /api/security/claim (server.ts:207)` | `INTEGRATED` |
| `<form onSubmit>@219` | `handleClaim` | `handleClaim` | `/api/security/claim` | `POST /api/security/claim (server.ts:207)` | `INTEGRATED` |
| `<input onChange>@230` | `onChange` | `setOperatorName` | `/api/security/claim` | `POST /api/security/claim (server.ts:207)` | `INTEGRATED` |
| `<input onChange>@237` | `onChange` | `setBootstrapToken` | `/api/security/claim` | `POST /api/security/claim (server.ts:207)` | `INTEGRATED` |
| `<input onChange>@245` | `onChange` | `setPasscode` | `/api/security/claim` | `POST /api/security/claim (server.ts:207)` | `INTEGRATED` |
| `<input onChange>@253` | `onChange` | `setConfirmPasscode` | `/api/security/claim` | `POST /api/security/claim (server.ts:207)` | `INTEGRATED` |
| `<form onSubmit>@272` | `handleUnlock` | `handleUnlock` | `/api/security/claim` | `POST /api/security/claim (server.ts:207)` | `INTEGRATED` |
| `<input onChange>@283` | `onChange` | `setOperatorName` | `/api/security/claim` | `POST /api/security/claim (server.ts:207)` | `INTEGRATED` |
| `<input onChange>@290` | `onChange` | `setPasscode` | `/api/security/claim` | `POST /api/security/claim (server.ts:207)` | `INTEGRATED` |
| `<button onClick>@159` | `onClick` | `callFixApi` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@218` | `onChange` | `setConfirmChecked` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@226` | `onClick` | `callFixApi` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@264` | `onClick` | `setPendingConfirm` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@450` | `onClick` | `onRequestLevel3Unlock` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@474` | `onClick` | `onRequestLevel3Unlock` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@493` | `onClick` | `onRequestLevel3Unlock` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@513` | `onChange` | `setRejectReason` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@520` | `onClick` | `callFixApi` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@597` | `onClick` | `callFixApi` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@615` | `onClick` | `onRequestLevel3Unlock` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@347` | `onClick` | `onNavigate` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@354` | `onClick` | `onNavigate` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@399` | `onClick` | `onNavigate` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@408` | `onClick` | `handleSwitchWorkspace` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@419` | `onClick` | `handleDeleteWorkspace` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@426` | `onClick` | `setPendingDeleteId` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@435` | `onClick` | `onRequestLevel3Unlock` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@464` | `onClick` | `setImportTab` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@476` | `onClick` | `setImportTab` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@488` | `onClick` | `setImportTab` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<input onChange>@503` | `onChange` | `setAutoScanOnImport` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<input onChange>@538` | `handleFolderInputChange` | `handleFolderInputChange` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<input onChange>@546` | `handleFolderInputChange` | `handleFolderInputChange` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@553` | `onClick` | `onClick` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@561` | `onClick` | `onClick` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<input onChange>@579` | `onChange` | `setUploadName` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@592` | `onClick` | `setPendingFiles` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@599` | `onClick` | `handleImportUploadedFiles` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@639` | `onClick` | `loadDirectory` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@652` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<input onChange>@666` | `onChange` | `setManualPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@673` | `onClick` | `loadDirectory` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@680` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@700` | `onClick` | `loadDirectory` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@719` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@726` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@743` | `onClick` | `loadDirectory` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@767` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<input onChange>@792` | `onChange` | `setGitUrl` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<input onChange>@799` | `onChange` | `setGitName` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
| `<button onClick>@807` | `onClick` | `handleImportGitRepo` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:487)` | `INTEGRATED` |
