# Feature Architecture Map

Total tracked feature bindings: 190

| Feature | Component | Status | Backend Operation | Error Handling |
|---|---|---|---|---|
| App: onClick | `App` (`src/App.tsx:320`) | `INTEGRATED` | GET /api/security/status (server.ts:265) | yes |
| App: onClick | `App` (`src/App.tsx:340`) | `INTEGRATED` | GET /api/security/status (server.ts:265) | yes |
| App: onClick | `App` (`src/App.tsx:348`) | `INTEGRATED` | GET /api/security/status (server.ts:265) | yes |
| App: onClick | `App` (`src/App.tsx:360`) | `INTEGRATED` | GET /api/security/status (server.ts:265) | yes |
| App: onClick | `App` (`src/App.tsx:372`) | `INTEGRATED` | GET /api/security/status (server.ts:265) | yes |
| App: onClick | `App` (`src/App.tsx:396`) | `INTEGRATED` | GET /api/security/status (server.ts:265) | yes |
| App: onChange | `App` (`src/App.tsx:432`) | `INTEGRATED` | GET /api/security/status (server.ts:265) | yes |
| App: onClick | `App` (`src/App.tsx:466`) | `INTEGRATED` | GET /api/security/status (server.ts:265) | yes |
| App: onClick | `App` (`src/App.tsx:474`) | `INTEGRATED` | GET /api/security/status (server.ts:265) | yes |
| App: onClick | `App` (`src/App.tsx:482`) | `INTEGRATED` | GET /api/security/status (server.ts:265) | yes |
| App: onClick | `App` (`src/App.tsx:497`) | `INTEGRATED` | GET /api/security/status (server.ts:265) | yes |
| App: onClick | `App` (`src/App.tsx:516`) | `INTEGRATED` | GET /api/security/status (server.ts:265) | yes |
| AcceptanceView: runSuite | `AcceptanceView` (`src/components/AcceptanceView.tsx:31`) | `INTEGRATED` | POST /api/selftest (server.ts:1551) | yes |
| ArchitectureView: onClick | `ArchitectureView` (`src/components/ArchitectureView.tsx:105`) | `INTEGRATED` | GET /api/variables (server.ts:1352) | yes |
| ArchitectureView: onChange | `ArchitectureView` (`src/components/ArchitectureView.tsx:123`) | `INTEGRATED` | GET /api/variables (server.ts:1352) | yes |
| ArchitectureView: onChange | `ArchitectureView` (`src/components/ArchitectureView.tsx:307`) | `INTEGRATED` | GET /api/variables (server.ts:1352) | yes |
| ArchitectureView: runImpact | `ArchitectureView` (`src/components/ArchitectureView.tsx:314`) | `INTEGRATED` | GET /api/variables (server.ts:1352) | yes |
| BillingView: onClick | `BillingView` (`src/components/BillingView.tsx:139`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| BillingView: onClick | `BillingView` (`src/components/BillingView.tsx:150`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| BillingView: onClick | `BillingView` (`src/components/BillingView.tsx:283`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| BillingView: onClick | `BillingView` (`src/components/BillingView.tsx:306`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| BillingView: onClick | `BillingView` (`src/components/BillingView.tsx:319`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| BillingView: onClick | `BillingView` (`src/components/BillingView.tsx:359`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| BillingView: onClick | `BillingView` (`src/components/BillingView.tsx:388`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| BillingView: onClick | `BillingView` (`src/components/BillingView.tsx:409`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| BillingView: onClick | `BillingView` (`src/components/BillingView.tsx:417`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:237`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1687) | yes |
| ChatView: onClick | `ChatView` (`src/components/ChatView.tsx:246`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1687) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:266`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1687) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:301`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1687) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:336`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1687) | yes |
| ChatView: onClick | `ChatView` (`src/components/ChatView.tsx:354`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1687) | yes |
| ChatView: onClick | `ChatView` (`src/components/ChatView.tsx:377`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1687) | yes |
| ChatView: onClick | `ChatView` (`src/components/ChatView.tsx:411`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1687) | yes |
| ChatView: handleSubmit | `ChatView` (`src/components/ChatView.tsx:499`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1687) | yes |
| ChatView: onChange | `ChatView` (`src/components/ChatView.tsx:501`) | `INTEGRATED` | GET /api/chat/meta (server.ts:1687) | yes |
| CopilotEditCard: onClick | `CopilotEditCard` (`src/components/CopilotEditCard.tsx:211`) | `INTEGRATED` | POST /api/chat/remediation/preview (server.ts:1928) | yes |
| CopilotEditCard: onClick | `CopilotEditCard` (`src/components/CopilotEditCard.tsx:222`) | `INTEGRATED` | POST /api/chat/remediation/preview (server.ts:1928) | yes |
| CopilotEditCard: onClick | `CopilotEditCard` (`src/components/CopilotEditCard.tsx:232`) | `INTEGRATED` | POST /api/chat/remediation/preview (server.ts:1928) | yes |
| DocsView: regenerate | `DocsView` (`src/components/DocsView.tsx:70`) | `INTEGRATED` | GET /api/docs (server.ts:1495) | yes |
| DocsView: onClick | `DocsView` (`src/components/DocsView.tsx:83`) | `INTEGRATED` | GET /api/docs (server.ts:1495) | yes |
| ExecutablesView: handleRebuildCli | `ExecutablesView` (`src/components/ExecutablesView.tsx:132`) | `INTEGRATED` | POST /api/package/build (server.ts:1564) | yes |
| ExecutablesView: handleBuildInstallers | `ExecutablesView` (`src/components/ExecutablesView.tsx:141`) | `INTEGRATED` | POST /api/package/build (server.ts:1564) | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:394`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:437`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:448`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:473`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:574`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:668`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:676`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:720`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:883`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:901`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:920`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:937`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:945`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:970`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:1137`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:1157`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:1176`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:1196`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:1320`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:1410`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:1431`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:1445`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:1463`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:1484`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:1507`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:1514`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onChange | `FindingsView` (`src/components/FindingsView.tsx:1540`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| FindingsView: onClick | `FindingsView` (`src/components/FindingsView.tsx:1547`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:244`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:251`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:294`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:312`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onChange | `OverviewView` (`src/components/OverviewView.tsx:368`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:377`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:387`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:396`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:468`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:501`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:510`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:565`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:572`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:579`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:590`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:597`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:604`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:615`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:622`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:650`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:667`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:686`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:703`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onChange | `OverviewView` (`src/components/OverviewView.tsx:759`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:771`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:788`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:846`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:853`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:901`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:937`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| OverviewView: onClick | `OverviewView` (`src/components/OverviewView.tsx:972`) | `INTEGRATED` | POST /api/remediation/auto-batch (server.ts:1310) | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:146`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:155`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:164`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:173`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onChange | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:216`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onChange | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:232`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onChange | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:245`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onChange | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:259`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ProcessingLogsView: onClick | `ProcessingLogsView` (`src/components/ProcessingLogsView.tsx:322`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:194`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:210`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:270`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:279`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:311`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: saveCustomPreset | `ScanConfigView` (`src/components/ScanConfigView.tsx:318`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:334`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:360`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:371`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:399`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:410`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:443`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:464`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:485`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:501`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: addExclusion | `ScanConfigView` (`src/components/ScanConfigView.tsx:508`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onClick | `ScanConfigView` (`src/components/ScanConfigView.tsx:518`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:553`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:572`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:580`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:588`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:596`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:610`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| ScanConfigView: onChange | `ScanConfigView` (`src/components/ScanConfigView.tsx:624`) | `INTEGRATED` | POST /api/scan-config (server.ts:649) | yes |
| SecurityGateModal: onClose | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:171`) | `INTEGRATED` | POST /api/security/claim (server.ts:273) | yes |
| SecurityGateModal: onClick | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:237`) | `INTEGRATED` | POST /api/security/claim (server.ts:273) | yes |
| SecurityGateModal: onClick | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:263`) | `INTEGRATED` | POST /api/security/claim (server.ts:273) | yes |
| SecurityGateModal: onClick | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:300`) | `INTEGRATED` | POST /api/security/claim (server.ts:273) | yes |
| SecurityGateModal: handleClaim | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:311`) | `INTEGRATED` | POST /api/security/claim (server.ts:273) | yes |
| SecurityGateModal: onChange | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:322`) | `INTEGRATED` | POST /api/security/claim (server.ts:273) | yes |
| SecurityGateModal: onChange | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:329`) | `INTEGRATED` | POST /api/security/claim (server.ts:273) | yes |
| SecurityGateModal: onChange | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:337`) | `INTEGRATED` | POST /api/security/claim (server.ts:273) | yes |
| SecurityGateModal: onChange | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:345`) | `INTEGRATED` | POST /api/security/claim (server.ts:273) | yes |
| SecurityGateModal: handleUnlock | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:364`) | `INTEGRATED` | POST /api/security/claim (server.ts:273) | yes |
| SecurityGateModal: onChange | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:375`) | `INTEGRATED` | POST /api/security/claim (server.ts:273) | yes |
| SecurityGateModal: onChange | `SecurityGateModal` (`src/components/SecurityGateModal.tsx:382`) | `INTEGRATED` | POST /api/security/claim (server.ts:273) | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:135`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:189`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onChange | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:248`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:256`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:294`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:489`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:515`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:534`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onChange | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:557`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:564`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:654`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| SuggestedFixesPanel: onClick | `SuggestedFixesPanel` (`src/components/SuggestedFixesPanel.tsx:672`) | `PARTIALLY_IMPLEMENTED` | none | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:369`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:376`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:421`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:430`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:441`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:448`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:457`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:486`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:498`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:510`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:525`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: handleFolderInputChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:560`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: handleFolderInputChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:568`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:575`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:583`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:601`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:614`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:621`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:661`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:674`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:688`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:695`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:702`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:722`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:741`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:748`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:765`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:789`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:814`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onChange | `WorkspacesView` (`src/components/WorkspacesView.tsx:821`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
| WorkspacesView: onClick | `WorkspacesView` (`src/components/WorkspacesView.tsx:829`) | `INTEGRATED` | GET /api/fs/drives (server.ts:607) | yes |
