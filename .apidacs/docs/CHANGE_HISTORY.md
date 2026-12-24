# Integrity Lifecycle & State-Transition History

Recent events: 176

| Timestamp | Finding | Action | Transition | Actor | Reason |
|---|---|---|---|---|---|
| 2026-12-24T09:48:53.353Z | `fnd_ec158a8978378ce9` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | Function is exported and may satisfy an external or cross-module contract. |
| 2026-12-24T09:48:53.350Z | `fnd_ec158a8978378ce9` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-24T09:48:53.348Z | `fnd_84130794ecd9cccb` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.348Z | `fnd_bd03a097589130cd` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.348Z | `fnd_228141bab96721ff` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.348Z | `fnd_d6ade14b88713d14` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.348Z | `fnd_8bad8de15764f0bf` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.348Z | `fnd_492724936390e3fc` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.348Z | `fnd_00695630db4a864c` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.348Z | `fnd_4f6b344b3579286b` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.347Z | `fnd_14aeb2a2368645d6` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.347Z | `fnd_30dd37792f3d6b37` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.347Z | `fnd_8c482608683954d1` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.347Z | `fnd_935eea52870420c8` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.347Z | `fnd_94a8ac40ceb6a6c5` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.347Z | `fnd_c17af58135b54989` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.347Z | `fnd_9d5ad3c20d44ec78` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.346Z | `fnd_1c722ec22c23fc94` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.346Z | `fnd_9600e5429c6ae1f9` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.346Z | `fnd_db41257347488ff5` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.346Z | `fnd_166417d2547e0b41` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.346Z | `fnd_ad2bf3495f53b460` | `MARK_EVIDENCE_STALE` | `INVESTIGATED` -> `STALE` | apidacs-orchestrator | Dependent source file modified since prior investigation/closure. |
| 2026-12-24T09:48:53.345Z | `fnd_ec158a8978378ce9` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-24T09:48:53.345Z | `fnd_ec158a8978378ce9` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.472Z | `fnd_228141bab96721ff` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.470Z | `fnd_228141bab96721ff` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.470Z | `fnd_8bad8de15764f0bf` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.458Z | `fnd_8bad8de15764f0bf` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.457Z | `fnd_1e8fb44207161ac3` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.454Z | `fnd_1e8fb44207161ac3` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.454Z | `fnd_90d8862ede61f6e3` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.451Z | `fnd_90d8862ede61f6e3` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.450Z | `fnd_8dfd7131ad9c033f` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.447Z | `fnd_1a8486752ac66051` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.447Z | `fnd_8dfd7131ad9c033f` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.445Z | `fnd_1a8486752ac66051` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.444Z | `fnd_f86f326776233e88` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.442Z | `fnd_3337ac0402af6f58` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.442Z | `fnd_f86f326776233e88` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.440Z | `fnd_3337ac0402af6f58` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.439Z | `fnd_5068b04bb47d7b91` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.437Z | `fnd_5068b04bb47d7b91` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.436Z | `fnd_63f07ddf2720b76d` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.434Z | `fnd_63f07ddf2720b76d` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.433Z | `fnd_492724936390e3fc` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.431Z | `fnd_00695630db4a864c` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.431Z | `fnd_492724936390e3fc` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.428Z | `fnd_d6ade14b88713d14` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.428Z | `fnd_00695630db4a864c` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.425Z | `fnd_d6ade14b88713d14` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.424Z | `fnd_4f6b344b3579286b` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.421Z | `fnd_4f6b344b3579286b` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.421Z | `fnd_bd03a097589130cd` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.417Z | `fnd_bd03a097589130cd` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.417Z | `fnd_84130794ecd9cccb` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.414Z | `fnd_84130794ecd9cccb` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.413Z | `fnd_935eea52870420c8` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.409Z | `fnd_14aeb2a2368645d6` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.409Z | `fnd_935eea52870420c8` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.406Z | `fnd_14aeb2a2368645d6` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.405Z | `fnd_c17af58135b54989` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.402Z | `fnd_c17af58135b54989` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.392Z | `fnd_8c482608683954d1` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.390Z | `fnd_8c482608683954d1` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.389Z | `fnd_8a8709570561cd73` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.386Z | `fnd_8a8709570561cd73` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.385Z | `fnd_f11e5c4932edc61e` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.382Z | `fnd_f11e5c4932edc61e` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.382Z | `fnd_a058e73d5e1de9a2` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.379Z | `fnd_a058e73d5e1de9a2` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.378Z | `fnd_40a1305a9b07865d` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.375Z | `fnd_40a1305a9b07865d` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.374Z | `fnd_164e0116b153f5be` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.367Z | `fnd_164e0116b153f5be` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.366Z | `fnd_2aa9dbc3130b3787` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.364Z | `fnd_2aa9dbc3130b3787` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.363Z | `fnd_7044d5b6a1a79235` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.360Z | `fnd_7044d5b6a1a79235` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.359Z | `fnd_b8d37c05f7c3645d` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.356Z | `fnd_de2c05e8bb7c7f69` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.356Z | `fnd_b8d37c05f7c3645d` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.352Z | `fnd_a2e4eb45f33d091b` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.352Z | `fnd_de2c05e8bb7c7f69` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.348Z | `fnd_a2e4eb45f33d091b` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.345Z | `fnd_9d5ad3c20d44ec78` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.338Z | `fnd_9d5ad3c20d44ec78` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.337Z | `fnd_30dd37792f3d6b37` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.334Z | `fnd_94a8ac40ceb6a6c5` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.334Z | `fnd_30dd37792f3d6b37` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.330Z | `fnd_94a8ac40ceb6a6c5` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.330Z | `fnd_9600e5429c6ae1f9` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-11-25T23:42:44.327Z | `fnd_9600e5429c6ae1f9` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.326Z | `fnd_ad2bf3495f53b460` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No direct or indirect references detected in module scope; confirm intended purpose before removal. |
| 2026-11-25T23:42:44.323Z | `fnd_ad2bf3495f53b460` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.320Z | `fnd_166417d2547e0b41` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | Diagnostic suppression or weakened/empty test undermines verification integrity. |
| 2026-11-25T23:42:44.318Z | `fnd_166417d2547e0b41` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.310Z | `fnd_db41257347488ff5` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No direct or indirect references detected in module scope; confirm intended purpose before removal. |
| 2026-11-25T23:42:44.306Z | `fnd_db41257347488ff5` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.300Z | `fnd_1c722ec22c23fc94` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | Diagnostic suppression or weakened/empty test undermines verification integrity. |
| 2026-11-25T23:42:44.296Z | `fnd_1c722ec22c23fc94` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-11-25T23:42:44.294Z | `fnd_8bad8de15764f0bf` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.294Z | `fnd_228141bab96721ff` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.294Z | `fnd_8bad8de15764f0bf` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.294Z | `fnd_228141bab96721ff` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.294Z | `fnd_1e8fb44207161ac3` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.293Z | `fnd_1e8fb44207161ac3` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.292Z | `fnd_8dfd7131ad9c033f` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.292Z | `fnd_8dfd7131ad9c033f` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.292Z | `fnd_90d8862ede61f6e3` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.292Z | `fnd_90d8862ede61f6e3` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.291Z | `fnd_f86f326776233e88` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.291Z | `fnd_3337ac0402af6f58` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.291Z | `fnd_5068b04bb47d7b91` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.291Z | `fnd_f86f326776233e88` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.291Z | `fnd_1a8486752ac66051` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.291Z | `fnd_1a8486752ac66051` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.291Z | `fnd_5068b04bb47d7b91` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.291Z | `fnd_3337ac0402af6f58` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.290Z | `fnd_d6ade14b88713d14` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.290Z | `fnd_63f07ddf2720b76d` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.290Z | `fnd_492724936390e3fc` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.290Z | `fnd_00695630db4a864c` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.290Z | `fnd_00695630db4a864c` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.290Z | `fnd_4f6b344b3579286b` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.290Z | `fnd_492724936390e3fc` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.290Z | `fnd_63f07ddf2720b76d` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.290Z | `fnd_d6ade14b88713d14` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.289Z | `fnd_bd03a097589130cd` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.289Z | `fnd_84130794ecd9cccb` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.289Z | `fnd_bd03a097589130cd` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.289Z | `fnd_4f6b344b3579286b` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.289Z | `fnd_14aeb2a2368645d6` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.289Z | `fnd_14aeb2a2368645d6` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.289Z | `fnd_84130794ecd9cccb` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.289Z | `fnd_935eea52870420c8` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.289Z | `fnd_935eea52870420c8` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.288Z | `fnd_8c482608683954d1` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.288Z | `fnd_f11e5c4932edc61e` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.288Z | `fnd_8a8709570561cd73` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.288Z | `fnd_8c482608683954d1` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.288Z | `fnd_c17af58135b54989` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.288Z | `fnd_f11e5c4932edc61e` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.288Z | `fnd_c17af58135b54989` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.288Z | `fnd_8a8709570561cd73` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.287Z | `fnd_a058e73d5e1de9a2` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.287Z | `fnd_a058e73d5e1de9a2` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.287Z | `fnd_164e0116b153f5be` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.287Z | `fnd_40a1305a9b07865d` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.287Z | `fnd_2aa9dbc3130b3787` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.287Z | `fnd_40a1305a9b07865d` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.287Z | `fnd_164e0116b153f5be` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.287Z | `fnd_2aa9dbc3130b3787` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.286Z | `fnd_7044d5b6a1a79235` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.286Z | `fnd_b8d37c05f7c3645d` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.286Z | `fnd_de2c05e8bb7c7f69` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.286Z | `fnd_b8d37c05f7c3645d` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.286Z | `fnd_7044d5b6a1a79235` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.286Z | `fnd_de2c05e8bb7c7f69` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.285Z | `fnd_30dd37792f3d6b37` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.285Z | `fnd_a2e4eb45f33d091b` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.285Z | `fnd_9d5ad3c20d44ec78` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.285Z | `fnd_a2e4eb45f33d091b` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.285Z | `fnd_9d5ad3c20d44ec78` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.285Z | `fnd_30dd37792f3d6b37` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.284Z | `fnd_94a8ac40ceb6a6c5` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.284Z | `fnd_94a8ac40ceb6a6c5` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.284Z | `fnd_9600e5429c6ae1f9` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.284Z | `fnd_ad2bf3495f53b460` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.284Z | `fnd_9600e5429c6ae1f9` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-11-25T23:42:44.284Z | `fnd_166417d2547e0b41` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.284Z | `fnd_166417d2547e0b41` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (DIAGNOSTIC_SUPPRESSION) |
| 2026-11-25T23:42:44.284Z | `fnd_ad2bf3495f53b460` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-dataflow (UNUSED_VARIABLE_DECLARATION) |
| 2026-11-25T23:42:44.283Z | `fnd_db41257347488ff5` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-dataflow (UNUSED_VARIABLE_DECLARATION) |
| 2026-11-25T23:42:44.283Z | `fnd_db41257347488ff5` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-11-25T23:42:44.283Z | `fnd_1c722ec22c23fc94` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (DIAGNOSTIC_SUPPRESSION) |
| 2026-11-25T23:42:44.283Z | `fnd_1c722ec22c23fc94` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
