# Phase 2 Scenario Engine Evidence (implemented from phase3.md)

This artifact is scenario engine evidence, not Antigravity trace evidence.

Scenario run: `sr_dg_demo_001`

Narrow readiness labels:

- `scenario_engine_ready`
- `mock_stream_ready`
- `engine_evidence_ready`
- `offline_backbone_ready`

No mobile UI, dashboard UI, simulation calculation, or baseline calculation was created.
No live APIs, public alerts, screenshots, recordings, or Antigravity/Gemini agent runs were created by this phase.

## Main Step Coverage

| Step | Snapshot | Matrix refs | Object refs | Future linkage |
| --- | --- | --- | --- | --- |
| `step_001_social_water` | `snapshot_step_001_social_water` | `VM-004`, `VM-024`, `VM-033` | `Signal:sig_g10_social_001` | `planned_pending_execution`; raw refs: 0 |
| `step_002_social_cluster` | `snapshot_step_002_social_cluster` | `VM-004`, `VM-024`, `VM-033` | `Signal:sig_g10_social_002`, `SignalCluster:clu_g10_water_001`, `Signal:sig_g10_social_003` | `planned_pending_execution`; raw refs: 0 |
| `step_003_rainfall_support` | `snapshot_step_003_rainfall_support` | `VM-004`, `VM-033` | `Signal:sig_weather_rain_001`, `CrisisClassification:cls_g10_water_001` | `planned_pending_execution`; raw refs: 0 |
| `step_004_traffic_spike` | `snapshot_step_004_traffic_spike` | `VM-004`, `VM-033` | `Signal:sig_traffic_g10_001`, `SeverityAssessment:sev_g10_water_001` | `planned_pending_execution`; raw refs: 0 |
| `step_005_heat_signal` | `snapshot_step_005_heat_signal` | `VM-004`, `VM-017`, `VM-024`, `VM-033` | `Signal:sig_heat_clinic_001`, `CrisisClassification:cls_heat_zone_h_001` | `planned_pending_execution`; raw refs: 0 |
| `step_006_heat_escalation` | `snapshot_step_006_heat_escalation` | `VM-004`, `VM-017`, `VM-031`, `VM-033` | `Signal:sig_heat_index_001`, `Signal:sig_heat_vulnerability_001`, `Signal:sig_drain_risk_001`, `Signal:sig_resource_inventory_001`, `ResourceInventorySnapshot:ris_step_006`, `SeverityAssessment:sev_heat_zone_h_001`, `AllocationPlan:plan_balanced_001`, `PublicAlert:alert_heat_stage_001`, zone/resource refs | `planned_pending_execution`; raw refs: 0 |
| `step_007_utility_clue` | `snapshot_step_007_utility_clue` | `VM-004`, `VM-018`, `VM-033` | `Signal:sig_utility_leak_001`, `CrisisClassification:cls_g10_water_002`, `FieldVerificationTask:task_verify_g10_water_001`, `PublicAlert:alert_g10_stage_001`, `ActionLedgerEntry:act_verify_task_001`, `ActionLedgerEntry:act_alert_g10_stage_001` | `planned_pending_execution`; raw refs: 0 |
| `step_008_mobile_verification` | `snapshot_step_008_mobile_verification` | `VM-004`, `VM-018`, `VM-024`, `VM-033` | `Signal:sig_field_verify_001`, `FieldVerificationReport:vr_g10_water_001`, `CrisisClassification:cls_g10_water_003`, `AllocationPlan:plan_recovery_001`, `PublicAlert:alert_g10_corrected_001`, recovery action ledger refs, responder status refs | `planned_pending_execution`; raw refs: 0 |
| `step_009_traffic_stale` | `snapshot_step_009_traffic_stale` | `VM-019`, `VM-022`, `VM-024`, `VM-033` | `Signal:sig_traffic_stale_001`, `DegradedModeEvent:deg_traffic_stale_001`, `DataQualityStatus:dqs_traffic_stale_001`, `ActionLedgerEntry:act_degraded_fallback_001` | `planned_pending_execution`; raw refs: 0 |
| `step_010_simulation_update` | `snapshot_step_010_simulation_update` | `VM-033` | `Signal:sig_sim_control_001`, `SimulationResult:sim_after_recovery_001` | `planned_pending_execution`; raw refs: 0 |
| `step_011_baseline_compare` | `snapshot_step_011_baseline_compare` | `VM-033` | `Signal:sig_baseline_control_001`, `BaselineComparison:base_rule_vs_dg_001` | `planned_pending_execution`; raw refs: 0 |

`step_010_simulation_update` and `step_011_baseline_compare` expose static fixture references only. This phase did not implement simulation or baseline calculations and does not mark related matrix rows complete.

## Degraded And Robustness Support

- `step_009_traffic_stale`: supported=true; source label=`source_quality`; data-quality ref=`dqs_traffic_stale_001`; degraded-mode ref=`deg_traffic_stale_001`; fallback refs=`Signal:sig_traffic_g10_001`, `Signal:sig_field_verify_001`, `ActionLedgerEntry:act_degraded_fallback_001`; matrix refs=`VM-019`, `VM-022`, `VM-024`, `VM-033`.
- `step_r01_duplicate_social_downweight`: supported=true; object refs=`Signal:sig_r01_social_duplicate_001`, `SignalCluster:clu_g10_duplicate_001`, `DataQualityStatus:dqs_r01_duplicate_social_001`; matrix refs=`VM-020`, `VM-024`.
- `step_r02_low_location_confidence`: supported=true; object refs=`Signal:sig_r02_low_location_001`, `DataQualityStatus:dqs_r02_low_location_001`; matrix refs=`VM-021`, `VM-024`.
- `step_r03_rate_limit_fallback`: supported=true; object refs=`Signal:sig_r03_traffic_rate_limit_001`, `DegradedModeEvent:deg_r03_rate_limit_001`, `DataQualityStatus:dqs_r03_rate_limit_001`, `ActionLedgerEntry:act_rate_limit_fallback_001`; matrix refs=`VM-022`, `VM-024`.

## Replay Provenance

The replay helper labels replayed `step_008_mobile_verification` as `captured_mobile_replay_backup` with `liveDashboardOriginated: false`. Default full engine playback uses `controlled_field_responder_fixture` for this step and also sets `liveDashboardOriginated: false`.

## Public API Surface

Future phases can import scenario engine helpers from `@drainguard/scenario`, including:

- `runFullScenarioEngine`
- `triggerScenarioEngineRobustness`
- `playScenarioEngineRun`
- `createReplaySnapshotStore`
- `replayScenarioEngineFromSnapshotStore`
- `createScenarioEngineEvidenceExport`
- `renderScenarioEngineEvidenceMarkdown`

## Limitations

- Scenario engine evidence is not Antigravity evidence.
- Future `AgentRun`, `AgentOutput`, and `AgentTraceEvent` refs are planned linkage only.
- No `AgentRun` status was changed to `succeeded`.
- No raw or captured Antigravity trace ref was invented.
- Mobile verification is represented by controlled field-responder fixture data or captured/replayed mobile backup provenance, not by a live mobile UI in this phase.
- Simulation and baseline objects are static fixture refs only; this phase did not implement calculations.
- No screenshots, recordings, mobile UI, dashboard UI, public alert sending, live API calls, or Phase 4 work were created.

## Verification Commands Run During Implementation

- `git status --short`
- `npm run contracts:test`
- `npm run scenario:test` before script fix: passed 3 top-level tests and skipped nested engine tests.
- `node --test "packages/scenario/dist/__tests__/engine/*.test.js"` before script fix: passed 5 nested engine tests.
- `node --test "packages/scenario/dist/__tests__/**/*.test.js"` dry run: passed all 8 scenario tests.
- `npm run scenario:test` after script fix: passed all 8 scenario tests, including nested engine tests.
- Evidence export dry run through `createScenarioEngineEvidenceExport()` and `renderScenarioEngineEvidenceMarkdown()`.

Final verification results are summarized in the execution agent's final response.
