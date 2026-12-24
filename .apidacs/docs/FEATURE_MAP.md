# Feature Architecture Map

Total tracked feature bindings: 147

| Feature | Component | Status | Backend Operation | Error Handling |
|---|---|---|---|---|
| App: onClick | `App` (`src/App.tsx:296`) | `INTEGRATED` | GET /api/security/status (server.ts:199) | yes |
| App: onClick | `App` (`src/App.tsx:318`) | `INTEGRATED` | GET /api/security/status (server.ts:199) | yes |
| App: onClick | `App` (`src/App.tsx:342`) | `INTEGRATED` | GET /api/security/status (server.ts:199) | yes |
| App: onChange | `App` (`src/App.tsx:363`) | `INTEGRATED` | GET /api/security/status (server.ts:199) | yes |
| App: onClick | `App` (`src/App.tsx:396`) | `INTEGRATED` | GET /api/security/status (server.ts:199) | yes |
| App: onClick | `App` (`src/App.tsx:415`) | `INTEGRATED` | GET /api/security/status (server.ts:199) | yes |
| AcceptanceView: runSuite | `AcceptanceView` (`src/components/AcceptanceView.tsx:31`) | `INTEGRATED` | POST /api/selftest (server.ts:1351) | yes |
| ArchitectureView: onClick | `ArchitectureView` (`src/components/ArchitectureView.tsx:105`) | `INTEGRATED` | GET /api/variables (server.ts:1152) | yes |
| ArchitectureView: onChange | `ArchitectureView` (`src/components/ArchitectureView.tsx:123`) | `INTEGRATED` | GET /api/variables (server.ts:1152) | yes |
| ArchitectureView: onChange | `ArchitectureView` (`src/components/ArchitectureView.tsx:307`) | `INTEGRATED` | GET /api/variables (server.ts:1152) | yes |
| ArchitectureView: runImpact | `ArchitectureView` (`src/components/ArchitectureView.tsx:314`) | `INTEGRATED` | GET /api/variables (server.ts:1152) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:171`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1487) | yes |
| ChatView: onClick | `ChatView` (`src/components/ChatView.tsx:180`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1487) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:200`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1487) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:235`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1487) | yes |
| ChatView: onClick | `ChatView` (`src/components/ChatView.tsx:277`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1487) | yes |
| ChatView: handleSubmit | `ChatView` (`src/components/ChatView.tsx:344`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1487) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:346`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1487) | yes |
| DocsView: regenerate | `DocsView` (`src/components/DocsView.tsx:70`) | `INTEGRATED` | GET /api/docs (server.ts:1295) | yes |
| DocsView: onClick | `DocsView` (`src/components/DocsView.tsx:83`) | `INTEGRATED` | GET /api/docs (server.ts:1295) | yes |
| ExecutablesView: handleRebuildCli | `ExecutablesView` (`src/components/ExecutablesView.tsx:101`) | `INTEGRATED` | POST /api/package/build (server.ts:1364) | yes |
| ExecutablesView: handleBuildInstallers | `ExecutablesView` (`src/components/ExecutablesView.tsx:110`) | `INTEGRATED` | POST /api/package/build (server.ts:1364) | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:358`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:369`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:394`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:582`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:600`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:619`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:636`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:653`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:673`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:862`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:919`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:939`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:958`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:978`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:1027`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:1075`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:1083`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:1127`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:1142`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:1149`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:1175`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:1182`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:254`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:264`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| OverviewView: onChange | `OverviewView` (`src/components/OverviewView.tsx:303`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:311`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:320`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:329`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:400`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:428`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:445`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:464`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:481`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| OverviewView: onChange | `OverviewView` (`src/components/OverviewView.tsx:537`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:549`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:566`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:624`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:631`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:679`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:715`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:750`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1110) | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:146`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:155`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:164`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:173`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onChange | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:216`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onChange | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:232`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onChange | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:245`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onChange | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:259`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:322`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:194`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:210`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:270`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:279`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:311`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: saveCustomPreset | `ScanConfigView` (`src/components/ScanConfigView.tsx:318`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:334`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:360`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:371`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:399`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:410`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:443`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:464`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:484`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: addExclusion | `ScanConfigView` (`src/components/ScanConfigView.tsx:491`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:501`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:536`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:555`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:563`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:571`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:579`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:593`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:607`) | `INTEGRATED` | POST /api/scan-config (server.ts:529) | yes |
| SecurityGateModal: onClose | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:134`) | `INTEGRATED` | POST /api/security/claim (server.ts:207) | yes |
| SecurityGateModal: onClick | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:208`) | `INTEGRATED` | POST /api/security/claim (server.ts:207) | yes |
| SecurityGateModal: handleClaim | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:219`) | `INTEGRATED` | POST /api/security/claim (server.ts:207) | yes |
| SecurityGateModal: onChange | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:230`) | `INTEGRATED` | POST /api/security/claim (server.ts:207) | yes |
| SecurityGateModal: onChange | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:237`) | `INTEGRATED` | POST /api/security/claim (server.ts:207) | yes |
| SecurityGateModal: onChange | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:245`) | `INTEGRATED` | POST /api/security/claim (server.ts:207) | yes |
| SecurityGateModal: onChange | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:253`) | `INTEGRATED` | POST /api/security/claim (server.ts:207) | yes |
| SecurityGateModal: handleUnlock | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:272`) | `INTEGRATED` | POST /api/security/claim (server.ts:207) | yes |
| SecurityGateModal: onChange | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:283`) | `INTEGRATED` | POST /api/security/claim (server.ts:207) | yes |
| SecurityGateModal: onChange | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:290`) | `INTEGRATED` | POST /api/security/claim (server.ts:207) | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:159`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onChange | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:218`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:226`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:264`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:450`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:474`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:493`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onChange | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:513`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:520`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:597`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:615`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:347`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:354`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:399`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:408`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:419`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:426`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:435`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:464`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:476`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:488`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:503`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: handleFolderInputChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:538`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: handleFolderInputChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:546`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:553`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:561`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:579`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:592`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:599`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:639`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:652`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:666`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:673`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:680`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:700`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:719`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:726`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:743`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:767`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:792`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:799`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:807`) | `INTEGRATED` | GET /api/fs/drives (server.ts:487) | yes |
