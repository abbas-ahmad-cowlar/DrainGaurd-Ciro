# DrainGuard CIRO Data Schema Summary

This is the judge-facing data schema summary for Phase 8 Agent A. The source of truth is `planning/supporting/data_contracts.md`; this summary does not introduce new fields, enums, ids, or score bands.

## Schema Thesis

DrainGuard CIRO uses one shared object language across scenario playback, agent outputs, mobile, dashboard, simulation, baseline, and evidence. Every important state change should be traceable from a synthetic scenario step to a signal, agent decision, action, UI state, and evidence artifact.

## Canonical Scenario IDs

- Scenario run: `sr_dg_demo_001`
- Water incident: `inc_g10_water_001`
- Heat incident: `inc_heat_zone_h_001`
- Accepted mobile verification report: `vr_g10_water_001`
- Main steps: `step_001_social_water` through `step_011_baseline_compare`
- Secondary robustness: `step_r01_duplicate_social_downweight`, `step_r02_low_location_confidence`, `step_r03_rate_limit_fallback`

## Core Schema Groups

| Group | Schemas | Purpose |
| --- | --- | --- |
| Signals | `Signal`, `SignalCluster`, `ScenarioTimelineEvent` | Normalize and group synthetic scenario inputs |
| Incidents | `Incident`, `CrisisClassification`, `SeverityAssessment` | Track crisis state, hypotheses, confidence, severity, and evolution |
| Resources | `Resource`, `ResourceInventorySnapshot`, `ResourceAllocation`, `AllocationPlan`, `CandidatePlanScore`, `ResourceAssignment` | Compare and assign constrained response resources |
| Communications | `StakeholderMessage`, `PublicAlert` | Draft simulated stakeholder/public messages with human approval state |
| Mobile verification | `FieldVerificationTask`, `ResponderStatusUpdate`, `FieldVerificationReport`, `MobileViewModel` | Keep mobile verification causal and write-bounded |
| Dashboard | `DashboardViewModel` | Project canonical state into bounded Operations, Decisions, and Evidence views |
| Outcomes | `SimulationResult`, `BaselineComparison` | Store scenario-estimate outcome metrics and same-input baseline comparison |
| Robustness | `DataQualityStatus`, `DegradedModeEvent` | Record stale, duplicate, low-confidence, or fallback behavior |
| Agent evidence | `AgentRun`, `AgentOutput`, `AgentTraceEvent`, `ActionLedgerEntry` | Link observe/reason/decide/act/evaluate/adapt evidence to state changes |

## Enums And Safety Values

Approved crisis types are `urban_flood`, `water_main_burst`, `heat_emergency`, and `unknown`.

Approved signal sources include `citizen_social`, `weather_feed`, `traffic_feed`, `field_responder`, `utility_report`, `vulnerability_profile`, `drain_risk_map`, `resource_inventory`, `scenario_control`, and `optional_real_weather`.

All public alerts must include simulated/human-approval state. There is no schema value for real public alert delivery or real emergency dispatch.

## Confidence And Severity

Confidence is separate from severity:

| Confidence label | Score range |
| --- | ---: |
| `possible` | 0-49 |
| `probable` | 50-74 |
| `likely` | 75-89 |
| `confirmed` | 90-100 |

Severity uses a separate operational-impact scale: `low`, `guarded`, `high`, and `critical`.

All scores are decision-support estimates for the synthetic scenario, not scientific probabilities or real-world predictions.

## Evidence Linkage

Important relationships:

1. `ScenarioTimelineEvent` emits `Signal` objects.
2. `Signal` objects become `SignalCluster` evidence.
3. Clusters update `Incident`, `CrisisClassification`, and `SeverityAssessment`.
4. Agent outputs link to state deltas, action ledger entries, trace events, and canonical object refs.
5. Accepted `FieldVerificationReport` creates high-credibility field evidence and unlocks recovery.
6. `SimulationResult` and `BaselineComparison` use the same inputs, resources, zones, and metric definitions.
7. `DashboardViewModel` and `MobileViewModel` are derived views over canonical state.

## Required Evidence Objects

Final evidence should preserve or clearly explain:

- `AgentRun` ids and provenance.
- `AgentOutput` ids such as `out_simulation_001`, `out_baseline_001`, `out_recovery_001`, and `out_degraded_mode_001` where package refs are used.
- `AgentTraceEvent` ids such as `trace_simulation_001`, `trace_baseline_001`, `trace_recovery_001`, and `trace_degraded_traffic_001`.
- `ActionLedgerEntry` ids such as `act_alert_correct_001`, `act_release_rescue_001`, and `act_degraded_fallback_001`.

These ids are package/canonical refs unless a final trace export maps them to live/captured full-run Antigravity provenance.

## Synthetic Data Rules

All primary scenario data is synthetic. Optional real weather may be auxiliary only. No object may contain real names, phone numbers, exact homes, patient data, real social handles, or real emergency dispatch details.

## Current Schema Evidence Status

- Shared schemas and validators exist in `@drainguard/contracts`.
- Static fixtures, scenario playback, and selectors exist in `@drainguard/scenario`.
- Phase 6 outcome builders and evidence-feed selectors exist in `@drainguard/agents`.
- Final full trace export and final recording evidence remain pending.
