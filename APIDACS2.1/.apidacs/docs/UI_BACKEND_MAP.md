# UI Controls to Backend Operations Map

| Control | Event Handler | Controller/Hook | Endpoint | Backend Operation | Status |
|---|---|---|---|---|---|
| `<button onClick>@320` | `onClick` | `handleSelectInteractionMode` | `/api/security/status` | `GET /api/security/status (server.ts:265)` | `INTEGRATED` |
| `<button onClick>@340` | `onClick` | `openSecurityGate` | `/api/security/status` | `GET /api/security/status (server.ts:265)` | `INTEGRATED` |
| `<button onClick>@348` | `onClick` | `setSection` | `/api/security/status` | `GET /api/security/status (server.ts:265)` | `INTEGRATED` |
| `<button onClick>@360` | `onClick` | `setSection` | `/api/security/status` | `GET /api/security/status (server.ts:265)` | `INTEGRATED` |
| `<button onClick>@372` | `onClick` | `openSecurityGate` | `/api/security/status` | `GET /api/security/status (server.ts:265)` | `INTEGRATED` |
| `<button onClick>@396` | `onClick` | `setSection` | `/api/security/status` | `GET /api/security/status (server.ts:265)` | `INTEGRATED` |
| `<select onChange>@432` | `onChange` | `handleSwitchWorkspace` | `/api/security/status` | `GET /api/security/status (server.ts:265)` | `INTEGRATED` |
| `<button onClick>@466` | `onClick` | `setSection` | `/api/security/status` | `GET /api/security/status (server.ts:265)` | `INTEGRATED` |
| `<button onClick>@474` | `onClick` | `setSection` | `/api/security/status` | `GET /api/security/status (server.ts:265)` | `INTEGRATED` |
| `<button onClick>@482` | `onClick` | `openSecurityGate` | `/api/security/status` | `GET /api/security/status (server.ts:265)` | `INTEGRATED` |
| `<button onClick>@497` | `onClick` | `setTheme` | `/api/security/status` | `GET /api/security/status (server.ts:265)` | `INTEGRATED` |
| `<button onClick>@516` | `onClick` | `handleRunLiveScan` | `/api/security/status` | `GET /api/security/status (server.ts:265)` | `INTEGRATED` |
| `<button onClick>@31` | `runSuite` | `runSuite` | `/api/selftest` | `POST /api/selftest (server.ts:1551)` | `INTEGRATED` |
| `<button onClick>@105` | `onClick` | `setSubTab` | `/api/variables` | `GET /api/variables (server.ts:1352)` | `INTEGRATED` |
| `<input onChange>@123` | `onChange` | `setFilter` | `/api/variables` | `GET /api/variables (server.ts:1352)` | `INTEGRATED` |
| `<input onChange>@307` | `onChange` | `setImpactTarget` | `/api/variables` | `GET /api/variables (server.ts:1352)` | `INTEGRATED` |
| `<button onClick>@314` | `runImpact` | `runImpact` | `/api/variables` | `GET /api/variables (server.ts:1352)` | `INTEGRATED` |
| `<button onClick>@139` | `onClick` | `setAnnual` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@150` | `onClick` | `setAnnual` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@283` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@306` | `onClick` | `setSelectedUpgrade` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@319` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@359` | `onClick` | `copySnippet` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@388` | `onClick` | `copySnippet` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@409` | `onClick` | `onOpenSecurityGate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@417` | `onClick` | `onNavigate` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@237` | `onChange` | `setIncludeContext` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1687)` | `INTEGRATED` |
| `<button onClick>@246` | `onClick` | `setMessages` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1687)` | `INTEGRATED` |
| `<select onChange>@266` | `onChange` | `setSelectedRoleId` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1687)` | `INTEGRATED` |
| `<select onChange>@301` | `onChange` | `setSelectedModel` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1687)` | `INTEGRATED` |
| `<input onChange>@336` | `onChange` | `setAttachedFileInput` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1687)` | `INTEGRATED` |
| `<button onClick>@354` | `onClick` | `attachedFileInput.trim` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1687)` | `INTEGRATED` |
| `<button onClick>@377` | `onClick` | `setAttachedFiles` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1687)` | `INTEGRATED` |
| `<button onClick>@411` | `onClick` | `sendMessage` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1687)` | `INTEGRATED` |
| `<form onSubmit>@499` | `handleSubmit` | `handleSubmit` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1687)` | `INTEGRATED` |
| `<input onChange>@501` | `onChange` | `setInput` | `/api/chat/meta` | `GET /api/chat/meta (server.ts:1687)` | `INTEGRATED` |
| `<button onClick>@211` | `onClick` | `setShowDiff` | `/api/chat/remediation/preview` | `POST /api/chat/remediation/preview (server.ts:1928)` | `INTEGRATED` |
| `<button onClick>@222` | `onClick` | `handleApply` | `/api/chat/remediation/preview` | `POST /api/chat/remediation/preview (server.ts:1928)` | `INTEGRATED` |
| `<button onClick>@232` | `onClick` | `handleRevert` | `/api/chat/remediation/preview` | `POST /api/chat/remediation/preview (server.ts:1928)` | `INTEGRATED` |
| `<button onClick>@70` | `regenerate` | `regenerate` | `/api/docs` | `GET /api/docs (server.ts:1495)` | `INTEGRATED` |
| `<button onClick>@83` | `onClick` | `loadDoc` | `/api/docs` | `GET /api/docs (server.ts:1495)` | `INTEGRATED` |
| `<button onClick>@132` | `handleRebuildCli` | `handleRebuildCli` | `/api/package/build` | `POST /api/package/build (server.ts:1564)` | `INTEGRATED` |
| `<button onClick>@141` | `handleBuildInstallers` | `handleBuildInstallers` | `/api/package/build` | `POST /api/package/build (server.ts:1564)` | `INTEGRATED` |
| `<button onClick>@394` | `onClick` | `onOpenBilling` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@437` | `onChange` | `setSearch` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@448` | `onClick` | `setStateFilter` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@473` | `onClick` | `setSelectedId` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@574` | `onClick` | `setActiveTab` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@668` | `onChange` | `setConfirmChecked` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@676` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@720` | `onClick` | `setPendingConfirmation` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@883` | `onClick` | `triggerFindingMove` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@901` | `onClick` | `triggerFindingMove` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@920` | `onClick` | `setActiveTab` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@937` | `onClick` | `setActiveTab` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@945` | `onClick` | `setActiveTab` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@970` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@1137` | `onChange` | `setClassificationChoice` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@1157` | `onChange` | `setDispositionChoice` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@1176` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@1196` | `onChange` | `setRationaleInput` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@1320` | `onClick` | `setSelectedId` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@1410` | `onClick` | `onRequestLevel3Unlock` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@1431` | `onClick` | `onOpenBilling` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@1445` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@1463` | `onClick` | `onRequestLevel3Unlock` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@1484` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@1507` | `onChange` | `setProposedChanges` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@1514` | `onClick` | `runAction` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@1540` | `onChange` | `setApproverName` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@1547` | `onClick` | `onRequestLevel3Unlock` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@244` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@251` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@294` | `onClick` | `executeMove` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@312` | `onClick` | `executeMove` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<input onChange>@368` | `onChange` | `setBatchConfirmChecked` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@377` | `onClick` | `runAutoBatch` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@387` | `onClick` | `runAutoBatch` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@396` | `onClick` | `setBatchConfirmMove` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@468` | `onClick` | `executeMove` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@501` | `onClick` | `onOpenBilling` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@510` | `onClick` | `onClick` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@565` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@572` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@579` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@590` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@597` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@604` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@615` | `onClick` | `onClick` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@622` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@650` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@667` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@686` | `onClick` | `onRunLiveScan` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@703` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<select onChange>@759` | `onChange` | `onSwitchWorkspace` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@771` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@788` | `onClick` | `onModeChange` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@846` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@853` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@901` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@937` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@972` | `onClick` | `onNavigate` | `/api/remediation/auto-batch` | `POST /api/remediation/auto-batch (server.ts:1310)` | `INTEGRATED` |
| `<button onClick>@146` | `onClick` | `loadLogs` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@155` | `onClick` | `exportLogs` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@164` | `onClick` | `exportLogs` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@173` | `onClick` | `onRunLiveScan` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@216` | `onChange` | `setSelectedScanId` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@232` | `onChange` | `setPhaseFilter` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<select onChange>@245` | `onChange` | `setLevelFilter` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@259` | `onChange` | `setSearch` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@322` | `onClick` | `next.delete` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@194` | `onClick` | `next.delete` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<button onClick>@210` | `onClick` | `togglePathIncluded` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<button onClick>@270` | `onClick` | `saveConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<button onClick>@279` | `onClick` | `handleSaveAndScan` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<input onChange>@311` | `onChange` | `setNewPresetName` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<button onClick>@318` | `saveCustomPreset` | `saveCustomPreset` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<button onClick>@334` | `onClick` | `applyBuiltInPreset` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<button onClick>@360` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<button onClick>@371` | `onClick` | `saveConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<button onClick>@399` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<button onClick>@410` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<button onClick>@443` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<button onClick>@464` | `onClick` | `toggleExtension` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<button onClick>@485` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<input onChange>@501` | `onChange` | `setNewExclusion` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<button onClick>@508` | `addExclusion` | `addExclusion` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<button onClick>@518` | `onClick` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<input onChange>@553` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<input onChange>@572` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<input onChange>@580` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<input onChange>@588` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<input onChange>@596` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<select onChange>@610` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<input onChange>@624` | `onChange` | `setConfig` | `/api/scan-config` | `POST /api/scan-config (server.ts:649)` | `INTEGRATED` |
| `<button onClick>@171` | `onClose` | `onClose` | `/api/security/claim` | `POST /api/security/claim (server.ts:273)` | `INTEGRATED` |
| `<button onClick>@237` | `onClick` | `onNavigate` | `/api/security/claim` | `POST /api/security/claim (server.ts:273)` | `INTEGRATED` |
| `<button onClick>@263` | `onClick` | `onOpenBilling` | `/api/security/claim` | `POST /api/security/claim (server.ts:273)` | `INTEGRATED` |
| `<button onClick>@300` | `onClick` | `handleLockNow` | `/api/security/claim` | `POST /api/security/claim (server.ts:273)` | `INTEGRATED` |
| `<form onSubmit>@311` | `handleClaim` | `handleClaim` | `/api/security/claim` | `POST /api/security/claim (server.ts:273)` | `INTEGRATED` |
| `<input onChange>@322` | `onChange` | `setOperatorName` | `/api/security/claim` | `POST /api/security/claim (server.ts:273)` | `INTEGRATED` |
| `<input onChange>@329` | `onChange` | `setBootstrapToken` | `/api/security/claim` | `POST /api/security/claim (server.ts:273)` | `INTEGRATED` |
| `<input onChange>@337` | `onChange` | `setPasscode` | `/api/security/claim` | `POST /api/security/claim (server.ts:273)` | `INTEGRATED` |
| `<input onChange>@345` | `onChange` | `setConfirmPasscode` | `/api/security/claim` | `POST /api/security/claim (server.ts:273)` | `INTEGRATED` |
| `<form onSubmit>@364` | `handleUnlock` | `handleUnlock` | `/api/security/claim` | `POST /api/security/claim (server.ts:273)` | `INTEGRATED` |
| `<input onChange>@375` | `onChange` | `setOperatorName` | `/api/security/claim` | `POST /api/security/claim (server.ts:273)` | `INTEGRATED` |
| `<input onChange>@382` | `onChange` | `setPasscode` | `/api/security/claim` | `POST /api/security/claim (server.ts:273)` | `INTEGRATED` |
| `<button onClick>@135` | `onClick` | `onOpenBilling` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@189` | `onClick` | `callFixApi` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@248` | `onChange` | `setConfirmChecked` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@256` | `onClick` | `callFixApi` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@294` | `onClick` | `setPendingConfirm` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@489` | `onClick` | `onRequestLevel3Unlock` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@515` | `onClick` | `onRequestLevel3Unlock` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@534` | `onClick` | `onRequestLevel3Unlock` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<input onChange>@557` | `onChange` | `setRejectReason` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@564` | `onClick` | `callFixApi` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@654` | `onClick` | `callFixApi` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@672` | `onClick` | `onRequestLevel3Unlock` | `none` | `disconnected` | `PARTIALLY_IMPLEMENTED` |
| `<button onClick>@369` | `onClick` | `onNavigate` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@376` | `onClick` | `onNavigate` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@421` | `onClick` | `onNavigate` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@430` | `onClick` | `handleSwitchWorkspace` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@441` | `onClick` | `handleDeleteWorkspace` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@448` | `onClick` | `setPendingDeleteId` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@457` | `onClick` | `onRequestLevel3Unlock` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@486` | `onClick` | `setImportTab` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@498` | `onClick` | `setImportTab` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@510` | `onClick` | `setImportTab` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<input onChange>@525` | `onChange` | `setAutoScanOnImport` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<input onChange>@560` | `handleFolderInputChange` | `handleFolderInputChange` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<input onChange>@568` | `handleFolderInputChange` | `handleFolderInputChange` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@575` | `onClick` | `onClick` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@583` | `onClick` | `onClick` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<input onChange>@601` | `onChange` | `setUploadName` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@614` | `onClick` | `setPendingFiles` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@621` | `onClick` | `handleImportUploadedFiles` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@661` | `onClick` | `loadDirectory` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@674` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<input onChange>@688` | `onChange` | `setManualPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@695` | `onClick` | `loadDirectory` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@702` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@722` | `onClick` | `loadDirectory` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@741` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@748` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@765` | `onClick` | `loadDirectory` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@789` | `onClick` | `handleImportHostPath` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<input onChange>@814` | `onChange` | `setGitUrl` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<input onChange>@821` | `onChange` | `setGitName` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
| `<button onClick>@829` | `onClick` | `handleImportGitRepo` | `/api/fs/drives` | `GET /api/fs/drives (server.ts:607)` | `INTEGRATED` |
