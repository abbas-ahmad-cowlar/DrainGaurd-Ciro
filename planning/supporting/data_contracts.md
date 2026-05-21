# DrainGuard CIRO Data Contracts

This document defines the shared data contracts for DrainGuard CIRO. It is a planning artifact for schema consistency only. It does not create implementation code, phase plans, or production emergency authority.

Reference note: future phase plans and README sections should prefer schema names over numeric section numbers because this document intentionally contains lettered inserted sections for late-added support contracts.

## 1. Data Contract Thesis

DrainGuard CIRO needs one shared object language across the scenario engine, Antigravity agent layer, mobile responder app, operations dashboard, simulation, baseline comparison, and evidence views.

The contract thesis:

**Every important demo state must be traceable from a synthetic scenario event to normalized signals, agent decisions, operational actions, mobile verification, simulation outcomes, and evidence logs using stable ids and consistent scores.**

Core rules:

- The canonical state is scenario-run centered.
- All demo data is synthetic unless an optional real weather signal is explicitly marked.
- Mobile and dashboard must read the same incident, resource, alert, message, trace, and simulation shapes.
- The G-10 water incident must support competing hypotheses for `urban_flood` and `water_main_burst`.
- The heat emergency must be a separate incident with real allocation and message consequences.
- All public alerts and stakeholder notifications are simulated drafts.
- Scores are decision-support estimates, not scientific probabilities.
- Every object that can affect the demo must link to `scenarioRunId`, `scenarioStepId`, timestamps, and evidence ids where relevant.
- Confidence labels are canonical across data, mobile, dashboard, traces, baseline, simulation, verification, and demo narration: `possible` 0-49, `probable` 50-74, `likely` 75-89, and `confirmed` 90-100.
- Contracts should stay hackathon-doable. Treat fields marked in required tables as MVP-required for the main scenario unless a later note explicitly marks them as evidence/stretch.

MVP tiering rule:

- **MVP required:** fields needed for the 3-5 minute demo, mobile verification loop, core trace evidence, baseline comparison, safety labels, and README schema evidence.
- **Evidence/stretch:** fields useful for richer screenshots, secondary robustness proof, or future implementation polish. They should not block the first prototype if the core demo evidence is complete.

## 2. Naming Conventions

- JSON field names use `lowerCamelCase`.
- Enum values use `snake_case`.
- IDs use stable string prefixes listed in Section 3.
- Boolean fields begin with `is`, `has`, `can`, or `requires`.
- Timestamp fields end with `At`.
- Arrays use plural nouns, such as `signalIds`, `incidentIds`, and `resourceAllocations`.
- Scores are integers from `0` to `100` unless otherwise stated.
- Counts end with `Count`.
- Durations use minutes or seconds and state the unit in the field name, such as `etaMinutes` and `freshnessSeconds`.
- Distances use meters and state the unit, such as `affectedRadiusMeters`.
- Display labels are secondary. Logic must use enum values and ids.
- All user-facing public or stakeholder text fields must be treated as simulated copy.

## 3. ID Conventions

IDs are strings. They must be stable within a scenario run and must not be regenerated on every render.

| Object | Prefix | Example |
| --- | --- | --- |
| Scenario run | `sr_` | `sr_dg_demo_001` |
| Scenario step | `step_` | `step_004_traffic_spike` |
| Scenario timeline event | `evt_` | `evt_004_traffic_spike` |
| Signal | `sig_` | `sig_g10_social_001` |
| Signal cluster | `clu_` | `clu_g10_water_001` |
| Incident | `inc_` | `inc_g10_water_001` |
| Classification | `cls_` | `cls_g10_water_002` |
| Severity assessment | `sev_` | `sev_heat_zone_h_001` |
| Resource | `res_` | `res_rescue_01` |
| Resource allocation | `alloc_` | `alloc_balanced_rescue_01` |
| Allocation plan | `plan_` | `plan_balanced_001` |
| Stakeholder message | `msg_` | `msg_utility_001` |
| Public alert | `alert_` | `alert_g10_stage_001` |
| Field verification task | `task_` | `task_verify_g10_water_001` |
| Field verification report | `vr_` | `vr_g10_water_001` |
| Simulation result | `sim_` | `sim_after_recovery_001` |
| Baseline comparison | `base_` | `base_rule_vs_dg_001` |
| Degraded mode event | `deg_` | `deg_traffic_stale_001` |
| Agent trace event | `trace_` | `trace_alloc_decision_001` |
| Agent run | `run_` | `run_alloc_001` |
| Agent output | `out_` | `out_alloc_001` |
| Action ledger entry | `act_` | `act_release_rescue_001` |
| Responder status update | `rsu_` | `rsu_on_scene_001` |
| Zone risk profile | `zrp_` | `zrp_g10_service_road` |
| Resource inventory snapshot | `ris_` | `ris_step_006` |
| Resource assignment | `ra_` | `ra_rescue_g10_001` |
| Candidate plan score | `cps_` | `cps_balanced_001` |
| Data quality status | `dqs_` | `dqs_traffic_stale_001` |
| Zone | `zone_` | `zone_g10_service_road` |
| Synthetic responder | `resp_` | `resp_field_01` |

Do not encode real personal identifiers in ids.

## 4. Timestamp Conventions

- Store all timestamps as ISO 8601 UTC strings with `Z`, for example `2026-05-17T09:04:20Z`.
- UI may display local time for the demo, but stored contracts remain UTC.
- Use `observedAt` for when a signal claims the event happened.
- Use `receivedAt` for when the system ingested a signal.
- Use `createdAt` for object creation.
- Use `updatedAt` for last meaningful state change.
- Use `resolvedAt`, `submittedAt`, `approvedAt`, or `completedAt` only where the lifecycle needs them.
- Include `scenarioTimeSeconds` on timeline and scenario-driven objects so the demo can replay reliably.
- `scenarioStepId` is required for every object created by a scenario step or agent decision.

## 5. Severity Scale

Severity describes expected operational impact if the incident assessment is true. It is separate from confidence.

| Level | Label | Score range | Meaning |
| --- | --- | --- | --- |
| 1 | `low` | 0-24 | Low operational impact; monitor or routine response. |
| 2 | `guarded` | 25-49 | Meaningful impact; response may be needed. |
| 3 | `high` | 50-74 | Significant impact; active coordination needed. |
| 4 | `critical` | 75-100 | Severe life-safety or infrastructure risk; highest priority. |

Composite severity factor weights:

| Factor | Weight |
| --- | ---: |
| `affectedPopulationScore` | 20 |
| `urgencyScore` | 20 |
| `vulnerabilityScore` | 20 |
| `spreadRiskScore` | 15 |
| `expectedDurationScore` | 10 |
| `criticalInfrastructureScore` | 10 |
| `confidenceAdjustmentScore` | 5 |

`severityScore` is the rounded weighted sum. `confidenceAdjustmentScore` must not hide uncertainty; the UI must still show confidence separately.

## 6. Confidence Scale

Confidence describes how strongly evidence supports a hypothesis or assessment. It is a decision-support estimate, not a ground-truth probability.

| Label | Score range | Use |
| --- | --- | --- |
| `possible` | 0-49 | Evidence exists but should not drive major action without verification. Scores below 40 may display the helper text "weak evidence" in UI. |
| `probable` | 50-74 | Enough evidence to propose cautious action while preserving alternatives. |
| `likely` | 75-89 | Strong evidence; action can proceed with traceable assumptions. |
| `confirmed` | 90-100 | Field or high-credibility evidence confirms the assessment for the demo. |

Weighted evidence confidence model:

| Factor | Weight |
| --- | ---: |
| `sourceCredibilityScore` | 20 |
| `locationConfidenceScore` | 15 |
| `freshnessScore` | 10 |
| `signalVelocityScore` | 10 |
| `crossSourceCorroborationScore` | 20 |
| `scenarioContextSupportScore` | 15 |
| `fieldVerificationStrengthScore` | 10 |

`confidenceScore = clamp(round(weightedSum - contradictionPenaltyScore), 0, 100)`.

`contradictionPenaltyScore` ranges from `0` to `30`. A verified field report can reduce the penalty for one hypothesis while increasing it for another.

All confidence labels in this document, `planning/blueprint.md`, `planning/supporting/architecture.md`, `planning/supporting/visual_design.md`, `planning/supporting/demo_plan.md`, and `planning/supporting/verification_matrix.md` must use this scale. Do not introduce separate confidence enums such as `uncertain` or `strong_evidence`; use those only as user-facing helper copy if needed.

Scenario score examples:

| Scenario step | Assessment | Expected band | Example range | Notes |
| --- | --- | --- | --- | --- |
| `step_003_rainfall_support` | Urban flood hypothesis confidence | `probable` | 68-74 | Rainfall and early social cluster support flood, but cause is not verified. |
| `step_005_heat_signal` | Heat emergency confidence | `possible` | 35-49 | Clinic/call subtype signal creates early concern but should not over-escalate alone. |
| `step_006_heat_escalation` | Heat emergency confidence | `likely` | 75-85 | Heat index plus synthetic vulnerability corroborate the early signal. |
| `step_007_utility_clue` | Water-main burst hypothesis confidence | `probable` | 55-70 | Utility clue raises competing hypothesis while flood remains visible. |
| `step_008_mobile_verification` | Water-main burst confidence | `likely` or `confirmed` | 85-92 | Accepted mobile verification supplies high-credibility field evidence. |
| `step_008_mobile_verification` | Urban flood hypothesis confidence after verification | `possible` or low `probable` | 30-55 | Water accumulation remains real, but wider flood framing is corrected. |
| `step_009_traffic_stale` | Traffic source quality | source-quality score, not incident confidence | 70-90 after impact | Derived from `DataQualityStatus.confidenceImpactScore`; label as source quality. |

Data-quality handling:

- Data quality is represented by `DataQualityStatus.status` plus `confidenceImpactScore`.
- If the UI displays a data-quality score, derive it as `sourceDataQualityScore = clamp(100 + confidenceImpactScore, 0, 100)` and label it source quality, not incident confidence.
- Incident confidence may be adjusted by degraded source quality only when that source affects classification, routing, or alert sequencing.

## 7. Source Credibility Scale

Source credibility is a score from `0` to `100`. It describes trust in the source type and evidence quality, not whether the reported event is true.

| Label | Score range | Typical use |
| --- | --- | --- |
| `low` | 0-39 | Anonymous, vague, duplicate, or unverifiable signals. |
| `moderate` | 40-69 | Plausible citizen/social or clinic/call signal with partial context. |
| `high` | 70-89 | Official feed, utility clue, structured report, or strong sensor/context signal. |
| `verified` | 90-100 | Accepted field verification or trusted scenario fixture. |

Default demo guidance:

- Citizen/social reports: `45-65`.
- Mock weather feed: `80-90`.
- Mock traffic feed: `75-85` when fresh.
- Utility clue: `75-90`.
- Accepted field verification: `90-98`.
- Vulnerability/drain-risk/resource inventory: `75-90`.
- Optional real weather: `80-95`, but it remains auxiliary.

## 8. Crisis Type Enum

Use only these values for the selected DrainGuard scenario:

```json
["urban_flood", "water_main_burst", "heat_emergency", "unknown"]
```

Rules:

- `urban_flood` and `water_main_burst` are competing hypotheses for the same G-10 water accumulation incident.
- `heat_emergency` is a separate incident in the synthetic vulnerable heat zone.
- `unknown` is allowed only for early candidate incidents or low-confidence signals.
- Do not add extra crisis types unless the selected scenario is explicitly reopened.

## 9. Signal Source Enum

```json
[
  "citizen_social",
  "weather_feed",
  "traffic_feed",
  "field_responder",
  "utility_report",
  "vulnerability_profile",
  "drain_risk_map",
  "resource_inventory",
  "scenario_control",
  "optional_real_weather"
]
```

Primary demo streams are `citizen_social`, `weather_feed`, `traffic_feed`, `field_responder` or `utility_report`, and vulnerability/resource context.

The early heat clinic/call fixture does not add a sixth top-level stream. It uses `source: "citizen_social"`, `sourceLabel: "Synthetic clinic/call report"`, and `payload.signalSubtype: "clinic_call"`.

## 10. Resource Type Enum

```json
[
  "rescue_team",
  "medical_outreach",
  "traffic_police",
  "utility_crew",
  "water_tanker"
]
```

Default resource pool:

- 2 rescue teams.
- 2 medical outreach or ambulance units.
- 2 traffic police units.
- 1 utility repair crew.
- 1 water tanker or cooling support unit.

## 11. Stakeholder Type Enum

```json
[
  "public",
  "traffic_police",
  "rescue_team",
  "health_hospital",
  "water_utility",
  "command_center",
  "field_responder",
  "media_summary"
]
```

All stakeholder messages are simulated drafts.

## 12. Action Type Enum

```json
[
  "traffic_reroute",
  "responder_dispatch",
  "hospital_prepare",
  "utility_ticket",
  "public_alert_draft",
  "resource_release",
  "resource_reallocation",
  "verification_task",
  "alert_correction",
  "degraded_mode_fallback"
]
```

No action type represents real-world execution. All actions are simulated or draft actions.

## 13. Incident Status Enum

```json
[
  "detected",
  "classified",
  "action_proposed",
  "dispatched",
  "awaiting_verification",
  "verified",
  "reclassified_or_confirmed",
  "recovering",
  "resolved"
]
```

Required status rule:

- The G-10 water incident must pass through `awaiting_verification` before it becomes `reclassified_or_confirmed` in the main demo path.

## 14. Alert Status Enum

```json
[
  "drafted",
  "awaiting_approval",
  "approved_for_simulation",
  "simulated_sent",
  "narrowed",
  "corrected",
  "retracted",
  "superseded"
]
```

Every alert must include `humanApprovalRequired: true` and `simulated: true`.

## 15. Scenario Event Type Enum

```json
[
  "scenario_started",
  "signal_emitted",
  "signals_clustered",
  "incident_detected",
  "classification_updated",
  "severity_assessed",
  "allocation_proposed",
  "allocation_selected",
  "alert_drafted",
  "stakeholder_message_drafted",
  "verification_task_created",
  "responder_status_updated",
  "verification_report_submitted",
  "incident_reclassified",
  "resource_reallocated",
  "degraded_mode_triggered",
  "simulation_updated",
  "baseline_compared",
  "scenario_completed"
]
```

## 16. Core Schema: Signal

### Purpose

Normalized input from a synthetic stream or optional real weather adapter. Signals are the evidence base for fusion, classification, severity, degraded mode, and traces.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `sig_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `source` | enum | Signal Source Enum |
| `sourceLabel` | string | Human-readable source name |
| `observedAt` | ISO timestamp | UTC |
| `receivedAt` | ISO timestamp | UTC |
| `scenarioTimeSeconds` | integer | Seconds from scenario start |
| `zoneId` | string | `zone_` prefix |
| `location` | object | `{ "label": string, "lat": number, "lng": number }` |
| `locationConfidenceScore` | integer | 0-100 |
| `sourceCredibilityScore` | integer | 0-100 |
| `freshnessSeconds` | integer | 0 or greater |
| `urgencyScore` | integer | 0-100 |
| `contradictionLevelScore` | integer | 0-100; `0` means no contradiction |
| `crisisTypeHint` | enum | Crisis Type Enum |
| `payload` | object | Source-specific values |
| `dataQualityFlags` | string[] | See validation rules |
| `expectedTraceEffect` | object | `{ "eventKind": string, "expectedTraceCategory": string }` |
| `synthetic` | boolean | Must be `true` except optional real weather |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `relatedIncidentId` | string | Set after incident linkage |
| `duplicateOfSignalId` | string | Points to original signal |
| `contradictsSignalIds` | string[] | Signals this evidence challenges |
| `supportsHypothesisTypes` | enum[] | Crisis Type Enum values |
| `contradictsHypothesisTypes` | enum[] | Crisis Type Enum values |
| `optionalRealData` | boolean | Only for optional real weather |
| `textExcerpt` | string | Synthetic post or report text |
| `suspicionFlags` | string[] | Example: `duplicate_text`, `rumor_velocity_high`, `vague_location` |
| `misinformationRiskScore` | integer | 0-100; optional lightweight misinformation flag |
| `rumorVelocityPerMinute` | number | Optional velocity indicator for social/citizen streams |

Payload subtype rule:

- For `step_005_heat_signal`, `payload` must include `signalSubtype: "clinic_call"`, `heatSymptomsCount`, and `clinicOrCallCredibilityScore`.
- `clinic_call` is a payload subtype, not a Signal Source Enum value.

### Example object

```json
{
  "id": "sig_g10_social_001",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_001_social_water",
  "source": "citizen_social",
  "sourceLabel": "Synthetic citizen post",
  "observedAt": "2026-05-17T09:00:00Z",
  "receivedAt": "2026-05-17T09:00:08Z",
  "scenarioTimeSeconds": 0,
  "zoneId": "zone_g10_service_road",
  "location": {
    "label": "G-10 service road",
    "lat": 33.6844,
    "lng": 73.0321
  },
  "locationConfidenceScore": 62,
  "sourceCredibilityScore": 55,
  "freshnessSeconds": 8,
  "urgencyScore": 68,
  "contradictionLevelScore": 5,
  "crisisTypeHint": "urban_flood",
  "payload": {
    "waterDepthText": "ankle deep",
    "mentionKeywords": ["water rising", "service road"],
    "reportedRoadImpact": "slow traffic"
  },
  "dataQualityFlags": ["synthetic", "low_location_confidence"],
  "expectedTraceEffect": {
    "eventKind": "observe",
    "expectedTraceCategory": "signal_interpretation"
  },
  "synthetic": true,
  "supportsHypothesisTypes": ["urban_flood"],
  "suspicionFlags": ["vague_location"],
  "misinformationRiskScore": 12,
  "rumorVelocityPerMinute": 1.0,
  "textExcerpt": "Water rising near G-10 service road. Traffic slowing."
}
```

### Module usage notes

- Scenario engine emits it.
- Signal ingestion normalizes it.
- Signal Fusion Agent clusters it.
- Classification, Severity, Resource Allocation, Simulation, and Evidence views reference it by id.
- Coordinates in examples are approximate synthetic demo anchors for zone visualization only. They must not represent homes, patients, exact emergency locations, or operational dispatch instructions.

## 17. Core Schema: SignalCluster

### Purpose

Groups related signals by zone, time, and topic so agents can reason over a cluster instead of raw rows.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `clu_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | Latest step that changed cluster |
| `createdAt` | ISO timestamp | UTC |
| `updatedAt` | ISO timestamp | UTC |
| `primaryZoneId` | string | `zone_` prefix |
| `topic` | string | Example: `g10_water_accumulation` |
| `signalIds` | string[] | One or more `sig_` ids |
| `sourceCounts` | object | Counts by Signal Source Enum |
| `crisisTypeHints` | enum[] | Crisis Type Enum values |
| `firstObservedAt` | ISO timestamp | UTC |
| `lastObservedAt` | ISO timestamp | UTC |
| `mentionVelocityPerMinute` | number | 0 or greater |
| `duplicateCount` | integer | 0 or greater |
| `contradictionLevelScore` | integer | 0-100 |
| `confidenceContributionScore` | integer | 0-100 |
| `synthetic` | boolean | Must be `true` for demo fixtures |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `relatedIncidentId` | string | Incident created or updated from cluster |
| `summary` | string | Judge-readable cluster summary |
| `dataQualityFlags` | string[] | Cluster-level data quality flags |
| `suspicionFlags` | string[] | Cluster-level suspicious or rumor-like indicators |
| `misinformationRiskScore` | integer | 0-100 |

### Example object

```json
{
  "id": "clu_g10_water_001",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_003_rainfall_support",
  "createdAt": "2026-05-17T09:00:12Z",
  "updatedAt": "2026-05-17T09:00:45Z",
  "primaryZoneId": "zone_g10_service_road",
  "topic": "g10_water_accumulation",
  "signalIds": ["sig_g10_social_001", "sig_g10_social_002", "sig_weather_rain_001"],
  "sourceCounts": {
    "citizen_social": 2,
    "weather_feed": 1
  },
  "crisisTypeHints": ["urban_flood"],
  "firstObservedAt": "2026-05-17T09:00:00Z",
  "lastObservedAt": "2026-05-17T09:00:40Z",
  "mentionVelocityPerMinute": 2.4,
  "duplicateCount": 0,
  "contradictionLevelScore": 10,
  "confidenceContributionScore": 66,
  "synthetic": true,
  "summary": "Multiple G-10 water reports now corroborated by heavy rainfall."
}
```

### Module usage notes

- Signal Fusion Agent creates it.
- Classification Agent uses it to create or update Incident and CrisisClassification.
- Dashboard Operations view displays it as the signal cluster.

## 18. Core Schema: Incident

### Purpose

Canonical crisis object shared by mobile, dashboard, agents, simulation, baseline, and evidence. The G-10 water incident must keep multiple classifications over time.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `inc_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `createdAt` | ISO timestamp | UTC |
| `updatedAt` | ISO timestamp | UTC |
| `scenarioStepId` | string | Last step that changed incident |
| `title` | string | Short operational title |
| `status` | enum | Incident Status Enum |
| `primaryCrisisType` | enum | Crisis Type Enum |
| `zoneId` | string | `zone_` prefix |
| `locationLabel` | string | Human-readable |
| `currentClassificationId` | string | `cls_` prefix |
| `classificationHistoryIds` | string[] | All `cls_` ids |
| `currentSeverityAssessmentId` | string | `sev_` prefix |
| `relatedSignalIds` | string[] | Supporting and contradicting signals |
| `affectedPopulationEstimate` | integer | 0 or greater |
| `expectedDurationMinutes` | integer | 0 or greater |
| `peakImpactAt` | ISO timestamp | UTC |
| `assignedResourceIds` | string[] | `res_` ids |
| `actionLedgerEntryIds` | string[] | `act_` ids |
| `traceEventIds` | string[] | `trace_` ids |
| `synthetic` | boolean | Must be `true` |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `resolvedAt` | ISO timestamp | Required only when status is `resolved` |
| `publicAlertIds` | string[] | `alert_` ids |
| `stakeholderMessageIds` | string[] | `msg_` ids |
| `verificationTaskIds` | string[] | `task_` ids |
| `verificationReportIds` | string[] | `vr_` ids |
| `degradedModeEventIds` | string[] | `deg_` ids |
| `latestSimulationResultId` | string | `sim_` id |
| `baselineComparisonId` | string | `base_` id |
| `notes` | string | Internal synthetic scenario note |

### Example object

```json
{
  "id": "inc_g10_water_001",
  "scenarioRunId": "sr_dg_demo_001",
  "createdAt": "2026-05-17T09:00:35Z",
  "updatedAt": "2026-05-17T09:03:25Z",
  "scenarioStepId": "step_008_mobile_verification",
  "title": "G-10 water accumulation",
  "status": "reclassified_or_confirmed",
  "primaryCrisisType": "water_main_burst",
  "zoneId": "zone_g10_service_road",
  "locationLabel": "Islamabad G-10 service road",
  "currentClassificationId": "cls_g10_water_003",
  "classificationHistoryIds": ["cls_g10_water_001", "cls_g10_water_002", "cls_g10_water_003"],
  "currentSeverityAssessmentId": "sev_g10_water_003",
  "relatedSignalIds": ["sig_g10_social_001", "sig_weather_rain_001", "sig_traffic_g10_001", "sig_utility_leak_001", "sig_field_verify_001"],
  "affectedPopulationEstimate": 850,
  "expectedDurationMinutes": 180,
  "peakImpactAt": "2026-05-17T10:15:00Z",
  "assignedResourceIds": ["res_traffic_01", "res_utility_01"],
  "actionLedgerEntryIds": ["act_verify_task_001", "act_alert_correct_001", "act_release_rescue_001"],
  "traceEventIds": ["trace_classify_001", "trace_recovery_001"],
  "synthetic": true,
  "publicAlertIds": ["alert_g10_stage_001", "alert_g10_corrected_001"],
  "stakeholderMessageIds": ["msg_utility_001", "msg_traffic_001"],
  "verificationTaskIds": ["task_verify_g10_water_001"],
  "verificationReportIds": ["vr_g10_water_001"],
  "latestSimulationResultId": "sim_after_recovery_001"
}
```

### Module usage notes

- Incident State Store owns it.
- Mobile incident detail and dashboard Operations view render it.
- Agents update it only through controlled state updates.

## 19. Core Schema: CrisisClassification

### Purpose

Snapshot of classification and hypothesis confidence for an incident at a scenario step.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `cls_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `incidentId` | string | `inc_` prefix |
| `createdAt` | ISO timestamp | UTC |
| `primaryType` | enum | Crisis Type Enum |
| `primaryConfidenceScore` | integer | 0-100 |
| `primaryConfidenceLabel` | enum | Confidence labels from Section 6 |
| `hypotheses` | object[] | See nested shape below |
| `needsVerification` | boolean | True when uncertainty requires field task |
| `supportingSignalIds` | string[] | `sig_` ids |
| `contradictingSignalIds` | string[] | `sig_` ids |
| `rationale` | string | Judge-readable explanation |
| `synthetic` | boolean | Must be `true` |

Nested `hypotheses` object:

| Field | Type | Notes |
| --- | --- | --- |
| `type` | enum | Crisis Type Enum |
| `confidenceScore` | integer | 0-100 |
| `confidenceLabel` | enum | Section 6 labels |
| `supportingSignalIds` | string[] | Evidence for this hypothesis |
| `contradictingSignalIds` | string[] | Evidence against this hypothesis |
| `responseImplication` | string | Operational consequence |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `previousClassificationId` | string | For history |
| `verificationTaskId` | string | `task_` id |
| `agentTraceEventId` | string | `trace_` id |

### Example object

```json
{
  "id": "cls_g10_water_002",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_007_utility_clue",
  "incidentId": "inc_g10_water_001",
  "createdAt": "2026-05-17T09:02:40Z",
  "primaryType": "urban_flood",
  "primaryConfidenceScore": 72,
  "primaryConfidenceLabel": "probable",
  "hypotheses": [
    {
      "type": "urban_flood",
      "confidenceScore": 72,
      "confidenceLabel": "probable",
      "supportingSignalIds": ["sig_g10_social_001", "sig_weather_rain_001", "sig_traffic_g10_001"],
      "contradictingSignalIds": ["sig_utility_leak_001"],
      "responseImplication": "Keep traffic support and limited rescue standby while verifying source."
    },
    {
      "type": "water_main_burst",
      "confidenceScore": 48,
      "confidenceLabel": "possible",
      "supportingSignalIds": ["sig_utility_leak_001"],
      "contradictingSignalIds": ["sig_weather_rain_001"],
      "responseImplication": "Prepare utility crew and request field verification."
    }
  ],
  "needsVerification": true,
  "supportingSignalIds": ["sig_g10_social_001", "sig_weather_rain_001", "sig_traffic_g10_001"],
  "contradictingSignalIds": ["sig_utility_leak_001"],
  "rationale": "Rain and congestion support flooding, but utility evidence raises a water-main hypothesis.",
  "synthetic": true,
  "verificationTaskId": "task_verify_g10_water_001",
  "agentTraceEventId": "trace_classify_002"
}
```

### Module usage notes

- Classification and Confidence Agent creates it.
- Mobile and dashboard show hypotheses from it.
- Resource Allocation and Alert Sequencing use it to avoid overcommitting.

## 20. Core Schema: SeverityAssessment

### Purpose

Decision-support assessment of impact, urgency, vulnerable population risk, and likely evolution.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `sev_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `incidentId` | string | `inc_` prefix |
| `createdAt` | ISO timestamp | UTC |
| `severityScore` | integer | 0-100 |
| `severityLevel` | enum | `low`, `guarded`, `high`, `critical` |
| `factors` | object | Uses Section 5 factor names |
| `affectedRadiusMeters` | integer | 0 or greater |
| `affectedPopulationEstimate` | integer | 0 or greater |
| `expectedDurationMinutes` | integer | 0 or greater |
| `peakImpactAt` | ISO timestamp | UTC |
| `likelyEvolution` | string | Concise scenario estimate |
| `uncertaintyRange` | object | `{ "low": number, "high": number }` |
| `synthetic` | boolean | Must be `true` |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `agentTraceEventId` | string | `trace_` id |
| `previousSeverityAssessmentId` | string | For history |

### Example object

```json
{
  "id": "sev_heat_zone_h_001",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_006_heat_escalation",
  "incidentId": "inc_heat_zone_h_001",
  "createdAt": "2026-05-17T09:01:45Z",
  "severityScore": 67,
  "severityLevel": "high",
  "factors": {
    "affectedPopulationScore": 58,
    "urgencyScore": 74,
    "vulnerabilityScore": 82,
    "spreadRiskScore": 48,
    "expectedDurationScore": 60,
    "criticalInfrastructureScore": 30,
    "confidenceAdjustmentScore": 64
  },
  "affectedRadiusMeters": 900,
  "affectedPopulationEstimate": 1200,
  "expectedDurationMinutes": 240,
  "peakImpactAt": "2026-05-17T11:30:00Z",
  "likelyEvolution": "Heat stress calls may increase over the next two hours without outreach and water support.",
  "uncertaintyRange": {
    "low": 58,
    "high": 75
  },
  "synthetic": true,
  "agentTraceEventId": "trace_severity_heat_001"
}
```

### Module usage notes

- Severity and Evolution Agent creates it.
- Resource Allocation uses it for plan scoring.
- Dashboard and mobile show severity separately from confidence.

## 21. Core Schema: Resource

### Purpose

Represents one constrained response unit in the fixed demo resource pool.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `res_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `resourceType` | enum | Resource Type Enum |
| `label` | string | Human-readable |
| `homeZoneId` | string | `zone_` prefix |
| `currentZoneId` | string | `zone_` prefix |
| `status` | enum | `available`, `proposed`, `assigned`, `en_route`, `on_scene`, `released`, `reassigned`, `blocked`, `unavailable` |
| `capacity` | integer | Usually 1 for a unit |
| `etaMinutes` | integer | 0 or greater |
| `lastStatusAt` | ISO timestamp | UTC |
| `synthetic` | boolean | Must be `true` |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `assignedIncidentId` | string | `inc_` id |
| `assignedAllocationId` | string | `alloc_` id |
| `constraints` | string[] | Example: `limited_access`, `heat_priority` |
| `notes` | string | Demo note |

### Example object

```json
{
  "id": "res_utility_01",
  "scenarioRunId": "sr_dg_demo_001",
  "resourceType": "utility_crew",
  "label": "Utility crew 1",
  "homeZoneId": "zone_utility_depot",
  "currentZoneId": "zone_g10_service_road",
  "status": "assigned",
  "capacity": 1,
  "etaMinutes": 12,
  "lastStatusAt": "2026-05-17T09:03:35Z",
  "synthetic": true,
  "assignedIncidentId": "inc_g10_water_001",
  "assignedAllocationId": "alloc_recovery_utility_01",
  "constraints": ["road_access_partial"]
}
```

### Module usage notes

- Resource inventory fixture owns initial resources.
- Resource Allocation Agent and Action Ledger update statuses.
- Mobile shows responder-relevant assignments; dashboard shows full pool.

## 22. Core Schema: ResourceAllocation

### Purpose

Assigns a resource to an incident and action within a candidate or selected plan.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `alloc_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `planId` | string | `plan_` prefix |
| `resourceId` | string | `res_` prefix |
| `resourceType` | enum | Resource Type Enum |
| `incidentId` | string | `inc_` prefix |
| `actionType` | enum | Action Type Enum |
| `status` | enum | `proposed`, `assigned`, `en_route`, `on_scene`, `released`, `reassigned`, `blocked`, `completed` |
| `etaMinutes` | integer | 0 or greater |
| `travelTimeAssumptionMinutes` | integer | 0 or greater; scenario estimate |
| `roadAccessAssumption` | string | Plain-language route or access assumption |
| `routingEvidenceSignalIds` | string[] | Traffic, field, zone, or degraded-mode evidence supporting ETA/access |
| `expectedEffect` | string | Concise operational effect |
| `reason` | string | Why assigned |
| `synthetic` | boolean | Must be `true` |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `previousAllocationId` | string | For release or reassignment history |
| `actionLedgerEntryId` | string | `act_` id |
| `traceEventId` | string | `trace_` id |

### Example object

```json
{
  "id": "alloc_balanced_medical_01",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_006_heat_escalation",
  "planId": "plan_balanced_001",
  "resourceId": "res_medical_01",
  "resourceType": "medical_outreach",
  "incidentId": "inc_heat_zone_h_001",
  "actionType": "hospital_prepare",
  "status": "assigned",
  "etaMinutes": 18,
  "travelTimeAssumptionMinutes": 18,
  "roadAccessAssumption": "Main corridor remains passable; G-10 congestion does not block Zone H outreach route.",
  "routingEvidenceSignalIds": ["sig_traffic_g10_001"],
  "expectedEffect": "Start outreach before heat peak and reduce vulnerable population exposure.",
  "reason": "Heat vulnerability and time-to-peak outrank sending all units to G-10.",
  "synthetic": true,
  "actionLedgerEntryId": "act_assign_medical_001",
  "traceEventId": "trace_alloc_decision_001"
}
```

### Module usage notes

- Allocation plans contain or reference these.
- Action Ledger records when the allocation is simulated, updated, released, or reassigned.

## 23. Core Schema: AllocationPlan

### Purpose

Candidate response plan used to compare resource trade-offs and select a bounded demo response.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `plan_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `createdAt` | ISO timestamp | UTC |
| `status` | enum | `candidate`, `selected`, `rejected`, `superseded` |
| `strategyLabel` | enum | `flood_heavy`, `balanced`, `verification_aware`, `heat_protective`, `utility_recovery` |
| `incidentIds` | string[] | `inc_` ids |
| `allocationIds` | string[] | `alloc_` ids |
| `totalScore` | integer | 0-100 |
| `scoreFactors` | object | Uses plan weights below |
| `rationale` | string | Judge-readable |
| `tradeOffs` | string[] | Plain language trade-offs |
| `synthetic` | boolean | Must be `true` |

Allocation plan scoring weights:

| Factor | Weight |
| --- | ---: |
| `impactReductionScore` | 25 |
| `responseTimeScore` | 15 |
| `vulnerabilityCoverageScore` | 20 |
| `resourceScarcityFitScore` | 15 |
| `confidenceRiskManagementScore` | 10 |
| `sideEffectRiskReductionScore` | 10 |
| `roadAccessFeasibilityScore` | 5 |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `selectedByAgentRunId` | string | Antigravity run id if available |
| `agentTraceEventId` | string | `trace_` id |
| `supersededByPlanId` | string | For recovery reallocation |

### Example object

```json
{
  "id": "plan_balanced_001",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_006_heat_escalation",
  "createdAt": "2026-05-17T09:02:05Z",
  "status": "selected",
  "strategyLabel": "balanced",
  "incidentIds": ["inc_g10_water_001", "inc_heat_zone_h_001"],
  "allocationIds": ["alloc_balanced_rescue_01", "alloc_balanced_traffic_01", "alloc_balanced_medical_01", "alloc_balanced_water_01"],
  "totalScore": 82,
  "scoreFactors": {
    "impactReductionScore": 78,
    "responseTimeScore": 74,
    "vulnerabilityCoverageScore": 90,
    "resourceScarcityFitScore": 80,
    "confidenceRiskManagementScore": 84,
    "sideEffectRiskReductionScore": 76,
    "roadAccessFeasibilityScore": 70
  },
  "rationale": "Split resources because heat vulnerability is time-sensitive while G-10 cause remains uncertain.",
  "tradeOffs": [
    "Does not send both rescue teams to G-10 before verification.",
    "Protects medical outreach and water support for heat zone.",
    "Keeps traffic police near G-10 for road impact."
  ],
  "synthetic": true,
  "agentTraceEventId": "trace_alloc_decision_001"
}
```

### Module usage notes

- Resource Allocation Agent creates 2-3 candidate plans.
- Dashboard Decisions view compares plans.
- Baseline comparison uses the same score and metric definitions.

## 24. Core Schema: StakeholderMessage

### Purpose

Tailored simulated communication draft for a stakeholder group.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `msg_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `incidentId` | string | `inc_` prefix |
| `stakeholderType` | enum | Stakeholder Type Enum |
| `channel` | enum | `in_app`, `sms_draft`, `radio_note`, `dashboard_note`, `press_summary` |
| `status` | enum | `drafted`, `updated`, `superseded`, `retracted`, `simulated_sent` |
| `title` | string | Short title |
| `body` | string | Simulated message content |
| `createdAt` | ISO timestamp | UTC |
| `audienceZoneIds` | string[] | `zone_` ids |
| `humanApprovalRequired` | boolean | Usually `true` for public-facing drafts |
| `simulated` | boolean | Must be `true` |
| `synthetic` | boolean | Must be `true` |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `relatedAlertId` | string | `alert_` id |
| `supersedesMessageId` | string | Previous message |
| `approvedAt` | ISO timestamp | For simulated approval |
| `actionLedgerEntryId` | string | `act_` id |
| `traceEventId` | string | `trace_` id |

### Example object

```json
{
  "id": "msg_utility_001",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_008_mobile_verification",
  "incidentId": "inc_g10_water_001",
  "stakeholderType": "water_utility",
  "channel": "dashboard_note",
  "status": "drafted",
  "title": "Utility repair escalation for G-10",
  "body": "Simulated draft: Field verification indicates visible pipe leakage and shallow localized water near G-10 service road. Dispatch repair crew and coordinate with traffic police.",
  "createdAt": "2026-05-17T09:03:28Z",
  "audienceZoneIds": ["zone_g10_service_road"],
  "humanApprovalRequired": false,
  "simulated": true,
  "synthetic": true,
  "actionLedgerEntryId": "act_utility_ticket_001",
  "traceEventId": "trace_recovery_001"
}
```

### Module usage notes

- Communication and Alert Sequencing Agent creates it.
- Dashboard Decisions view shows all stakeholder drafts.
- Mobile shows responder-relevant messages only.

## 25. Core Schema: PublicAlert

### Purpose

Zone-based simulated public alert draft. It must never imply real public delivery.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `alert_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `incidentId` | string | `inc_` prefix |
| `status` | enum | Alert Status Enum |
| `createdAt` | ISO timestamp | UTC |
| `audienceZoneIds` | string[] | `zone_` ids |
| `crisisType` | enum | Crisis Type Enum |
| `severityLevel` | enum | Severity labels |
| `messageTitle` | string | Short title |
| `messageBody` | string | Simulated alert text |
| `recommendedSendAt` | ISO timestamp | UTC |
| `sequenceOrder` | integer | 1 or greater for staged alert order |
| `stagingRationale` | string | Why this alert is sent now or later |
| `delayReason` | string | Required when lower-risk guidance is delayed |
| `safetyOverrideApplied` | boolean | True only when imminent life-safety warning overrides staging |
| `approvalStateReason` | string | Human approval or simulated release rationale |
| `sideEffectRiskScore` | integer | 0-100 |
| `humanApprovalRequired` | boolean | Must be `true` |
| `simulated` | boolean | Must be `true` |
| `synthetic` | boolean | Must be `true` |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `approvedAt` | ISO timestamp | Simulated approval only |
| `approvedByRole` | string | Example: `command_coordinator` |
| `supersedesAlertId` | string | Previous alert |
| `correctionOfAlertId` | string | Alert being corrected |
| `actionLedgerEntryId` | string | `act_` id |
| `traceEventId` | string | `trace_` id |

### Example object

```json
{
  "id": "alert_g10_corrected_001",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_008_mobile_verification",
  "incidentId": "inc_g10_water_001",
  "status": "corrected",
  "createdAt": "2026-05-17T09:03:30Z",
  "audienceZoneIds": ["zone_g10_service_road"],
  "crisisType": "water_main_burst",
  "severityLevel": "guarded",
  "messageTitle": "G-10 water update",
  "messageBody": "Simulated draft, not sent: Field verification suggests a water-main burst rather than wider urban flooding. Avoid the service road and follow traffic police guidance.",
  "recommendedSendAt": "2026-05-17T09:04:00Z",
  "sequenceOrder": 2,
  "stagingRationale": "Correction targets the affected road first while avoiding a broad flood framing.",
  "delayReason": "Lower-risk travel advisory can wait until field verification is reflected in traffic guidance.",
  "safetyOverrideApplied": false,
  "approvalStateReason": "Command coordinator must approve simulated public correction before release.",
  "sideEffectRiskScore": 32,
  "humanApprovalRequired": true,
  "simulated": true,
  "synthetic": true,
  "correctionOfAlertId": "alert_g10_stage_001",
  "actionLedgerEntryId": "act_alert_correct_001",
  "traceEventId": "trace_recovery_001"
}
```

### Module usage notes

- Alert Sequencing Agent drafts and updates it.
- Dashboard Decisions view handles simulated approval.
- Mobile may show it as responder awareness, not as a public send action.

## 26. Core Schema: FieldVerificationTask

### Purpose

Agent-generated task sent to the responder mobile app when uncertainty or contradiction needs field evidence.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `task_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `incidentId` | string | `inc_` prefix |
| `assignedResourceId` | string | `res_` id |
| `assignedResponderId` | string | `resp_` synthetic id |
| `status` | enum | `assigned`, `en_route`, `on_scene`, `submitted`, `unable_to_verify`, `delayed`, `accepted`, `needs_follow_up` |
| `createdAt` | ISO timestamp | UTC |
| `dueAt` | ISO timestamp | UTC |
| `reason` | string | Why verification is needed |
| `triggeredBySignalIds` | string[] | Contradicting or weak signals |
| `requiredEvidence` | string[] | Evidence fields required |
| `questionSet` | object[] | Mobile form questions |
| `synthetic` | boolean | Must be `true` |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `startedAt` | ISO timestamp | When responder starts |
| `completedAt` | ISO timestamp | When accepted or closed |
| `reportId` | string | `vr_` id |
| `statusUpdateIds` | string[] | `rsu_` ids showing assigned, en route, on scene, submitted, and accepted history |
| `actionLedgerEntryId` | string | `act_` id |
| `traceEventId` | string | `trace_` id |

### Example object

```json
{
  "id": "task_verify_g10_water_001",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_007_utility_clue",
  "incidentId": "inc_g10_water_001",
  "assignedResourceId": "res_rescue_01",
  "assignedResponderId": "resp_field_01",
  "status": "assigned",
  "createdAt": "2026-05-17T09:02:45Z",
  "dueAt": "2026-05-17T09:12:45Z",
  "reason": "Flood signals conflict with a utility clue suggesting pipe leakage.",
  "triggeredBySignalIds": ["sig_utility_leak_001", "sig_weather_rain_001"],
  "requiredEvidence": ["waterDepthCm", "waterSource", "visiblePipeLeakage", "roadBlockageLevel", "locationConfidenceScore", "responderConfidenceScore"],
  "questionSet": [
    {
      "field": "visiblePipeLeakage",
      "label": "Visible pipe leakage?",
      "type": "boolean",
      "required": true
    },
    {
      "field": "waterDepthCm",
      "label": "Estimated water depth in cm",
      "type": "number",
      "required": true
    }
  ],
  "synthetic": true,
  "actionLedgerEntryId": "act_verify_task_001",
  "traceEventId": "trace_verify_request_001"
}
```

### Module usage notes

- Verification, Recovery, and Robustness Agent creates it.
- Mobile app owns responder status changes.
- Submitted task leads to FieldVerificationReport.
- Each operational status change should create a `ResponderStatusUpdate` or be represented in `statusUpdateIds`.

## 27. Core Schema: FieldVerificationReport

### Purpose

Structured field evidence submitted from mobile. Accepted reports become high-credibility signals and trigger replanning.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `vr_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `taskId` | string | `task_` prefix |
| `incidentId` | string | `inc_` prefix |
| `submittedAt` | ISO timestamp | UTC |
| `responderId` | string | `resp_` synthetic id |
| `responderConfidenceScore` | integer | 0-100 |
| `locationConfidenceScore` | integer | 0-100 |
| `completenessScore` | integer | 0-100 |
| `observations` | object | Required observation fields below |
| `acceptedAsEvidence` | boolean | True if report can update classification |
| `resultingSignalId` | string | `sig_` id generated from report |
| `synthetic` | boolean | Must be `true` |

Required `observations` fields:

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `waterDepthCm` | integer | 0 or greater |
| `waterSource` | enum | `rain_runoff`, `drain_overflow`, `pipe_leakage`, `unknown`, `mixed` |
| `visiblePipeLeakage` | boolean | Required |
| `roadBlockageLevel` | enum | `none`, `partial`, `full` |
| `drainOverflowVisible` | boolean | Required |
| `flowDirection` | enum | `toward_drain`, `from_pipe`, `standing`, `unknown` |
| `simulatedPhotoAttached` | boolean | Metadata flag only |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `notes` | string | Synthetic responder note |
| `traceEventId` | string | `trace_` id |
| `actionLedgerEntryId` | string | `act_` id |

### Example object

```json
{
  "id": "vr_g10_water_001",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_008_mobile_verification",
  "taskId": "task_verify_g10_water_001",
  "incidentId": "inc_g10_water_001",
  "submittedAt": "2026-05-17T09:03:18Z",
  "responderId": "resp_field_01",
  "responderConfidenceScore": 92,
  "locationConfidenceScore": 88,
  "completenessScore": 96,
  "observations": {
    "waterDepthCm": 12,
    "waterSource": "pipe_leakage",
    "visiblePipeLeakage": true,
    "roadBlockageLevel": "partial",
    "drainOverflowVisible": false,
    "flowDirection": "from_pipe",
    "simulatedPhotoAttached": true
  },
  "acceptedAsEvidence": true,
  "resultingSignalId": "sig_field_verify_001",
  "synthetic": true,
  "notes": "Shallow localized water with visible pipe leakage.",
  "traceEventId": "trace_report_submit_001",
  "actionLedgerEntryId": "act_verify_submit_001"
}
```

### Module usage notes

- Mobile app creates it.
- Signal ingestion converts accepted report into a field signal.
- Classification, allocation, communication, simulation, and trace layers update after it.

## 27A. Core Schema: ResponderStatusUpdate

### Purpose

Append-only mobile status event proving the responder workflow is operational before verification submission.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `rsu_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `taskId` | string | `task_` prefix |
| `incidentId` | string | `inc_` prefix |
| `responderId` | string | `resp_` prefix |
| `fromStatus` | enum | FieldVerificationTask status enum |
| `toStatus` | enum | FieldVerificationTask status enum |
| `updatedAt` | ISO timestamp | UTC |
| `reason` | string | Short mobile-visible reason or note |
| `locationConfidenceScore` | integer | 0-100 |
| `traceEventId` | string | `trace_` id |
| `synthetic` | boolean | Must be `true` |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `actionLedgerEntryId` | string | `act_` id |
| `notes` | string | Synthetic responder note |

### Example object

```json
{
  "id": "rsu_on_scene_001",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_008_mobile_verification",
  "taskId": "task_verify_g10_water_001",
  "incidentId": "inc_g10_water_001",
  "responderId": "resp_field_01",
  "fromStatus": "en_route",
  "toStatus": "on_scene",
  "updatedAt": "2026-05-17T09:03:05Z",
  "reason": "Responder reached the G-10 service road verification point.",
  "locationConfidenceScore": 86,
  "traceEventId": "trace_mobile_status_001",
  "synthetic": true,
  "actionLedgerEntryId": "act_verify_task_001"
}
```

### Module usage notes

- Mobile app creates it for meaningful task status changes.
- The trace timeline should show at least task creation, on-scene status, verification submission, and report acceptance/adaptation.

## 28. Core Schema: SimulationResult

### Purpose

Scenario-bound before/after estimate for selected actions. It is evidence for action simulation and visible outcomes.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `sim_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `createdAt` | ISO timestamp | UTC |
| `incidentIds` | string[] | `inc_` ids |
| `inputPlanId` | string | `plan_` id |
| `actionLedgerEntryIds` | string[] | `act_` ids |
| `modelLabel` | string | Example: `scenario_estimate_v1` |
| `beforeMetrics` | object | Uses metric names below |
| `afterMetrics` | object | Uses metric names below |
| `deltaMetrics` | object | After minus before or improvement |
| `assumptions` | string[] | Plain language assumptions |
| `estimated` | boolean | Must be `true` |
| `synthetic` | boolean | Must be `true` |

Metric object fields:

| Field | Type | Notes |
| --- | --- | --- |
| `responseTimeMinutes` | number | Estimated |
| `congestionIndex` | integer | 0-100 |
| `affectedPopulation` | integer | 0 or greater |
| `affectedRadiusMeters` | integer | 0 or greater |
| `severityScore` | integer | 0-100 |
| `resourceUtilizationPct` | integer | 0-100 |
| `alertSideEffectRiskScore` | integer | 0-100 |
| `correctionTimeMinutes` | number | 0 or greater |
| `heatVulnerabilityCoveragePct` | integer | 0-100 |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `baselineComparisonId` | string | `base_` id |
| `confidenceRange` | object | `{ "low": number, "high": number }` |
| `traceEventId` | string | `trace_` id |
| `agentOutputId` | string | `out_` id for the Antigravity simulation assumption review |
| `metricComputationProvenance` | enum | `antigravity_reviewed_helper_computed` for the main demo |

### Example object

```json
{
  "id": "sim_after_recovery_001",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_010_simulation_update",
  "createdAt": "2026-05-17T09:04:10Z",
  "incidentIds": ["inc_g10_water_001", "inc_heat_zone_h_001"],
  "inputPlanId": "plan_recovery_001",
  "actionLedgerEntryIds": ["act_release_rescue_001", "act_utility_ticket_001", "act_alert_correct_001"],
  "modelLabel": "scenario_estimate_v1",
  "beforeMetrics": {
    "responseTimeMinutes": 28,
    "congestionIndex": 78,
    "affectedPopulation": 2050,
    "affectedRadiusMeters": 1200,
    "severityScore": 70,
    "resourceUtilizationPct": 88,
    "alertSideEffectRiskScore": 72,
    "correctionTimeMinutes": 45,
    "heatVulnerabilityCoveragePct": 40
  },
  "afterMetrics": {
    "responseTimeMinutes": 18,
    "congestionIndex": 54,
    "affectedPopulation": 2050,
    "affectedRadiusMeters": 850,
    "severityScore": 55,
    "resourceUtilizationPct": 72,
    "alertSideEffectRiskScore": 34,
    "correctionTimeMinutes": 8,
    "heatVulnerabilityCoveragePct": 84
  },
  "deltaMetrics": {
    "responseTimeMinutes": -10,
    "congestionIndex": -24,
    "severityScore": -15,
    "resourceUtilizationPct": -16,
    "alertSideEffectRiskScore": -38,
    "correctionTimeMinutes": -37,
    "heatVulnerabilityCoveragePct": 44
  },
  "assumptions": [
    "Traffic police remain at G-10 because road impact persists.",
    "Utility crew becomes primary after field verification.",
    "Heat outreach remains protected in Zone H."
  ],
  "estimated": true,
  "synthetic": true,
  "baselineComparisonId": "base_rule_vs_dg_001",
  "traceEventId": "trace_simulation_001",
  "agentOutputId": "out_simulation_001",
  "metricComputationProvenance": "antigravity_reviewed_helper_computed"
}
```

### Module usage notes

- Simulation module creates it.
- Dashboard Evidence view renders it.
- BaselineComparison uses the same metric names.
- Antigravity owns the selected action and assumption review; deterministic helpers may compute metric arithmetic only when linked through `agentOutputId` and `traceEventId`.

## 29. Core Schema: BaselineComparison

### Purpose

Compares DrainGuard CIRO against a fair rule-based baseline using the same scenario inputs, resources, zones, and metrics.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `base_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `createdAt` | ISO timestamp | UTC |
| `baselineName` | string | Use `rule_based_threshold_v1` |
| `sameInputSignalIds` | string[] | Signals used by both systems |
| `sameResourceIds` | string[] | Resources available to both systems |
| `sameZoneIds` | string[] | Zones available to both systems |
| `agentPlanId` | string | DrainGuard `plan_` id |
| `baselinePlanSummary` | string | Rule-based behavior |
| `drainguardPlanSummary` | string | Agentic behavior |
| `metricComparison` | object | Same metric names as SimulationResult |
| `fairnessNotes` | string[] | Why comparison is fair |
| `synthetic` | boolean | Must be `true` |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `simulationResultId` | string | `sim_` id |
| `traceEventId` | string | `trace_` id |
| `agentOutputId` | string | `out_` id for the Antigravity baseline fairness review |

### Example object

```json
{
  "id": "base_rule_vs_dg_001",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_011_baseline_compare",
  "createdAt": "2026-05-17T09:04:35Z",
  "baselineName": "rule_based_threshold_v1",
  "sameInputSignalIds": ["sig_g10_social_001", "sig_weather_rain_001", "sig_traffic_g10_001", "sig_heat_clinic_001", "sig_field_verify_001"],
  "sameResourceIds": ["res_rescue_01", "res_rescue_02", "res_medical_01", "res_medical_02", "res_traffic_01", "res_traffic_02", "res_utility_01", "res_water_01"],
  "sameZoneIds": ["zone_g10_service_road", "zone_h_synthetic_heat"],
  "agentPlanId": "plan_recovery_001",
  "baselinePlanSummary": "Threshold baseline classifies flood, broadcasts broadly, sends most flood resources to G-10, and delays heat response.",
  "drainguardPlanSummary": "DrainGuard preserves competing hypotheses, splits resources, stages alerts, and reallocates after mobile verification.",
  "metricComparison": {
    "responseTimeMinutes": {
      "baseline": 28,
      "drainguard": 18
    },
    "congestionIndex": {
      "baseline": 78,
      "drainguard": 54
    },
    "resourceUtilizationPct": {
      "baseline": 88,
      "drainguard": 72
    },
    "heatVulnerabilityCoveragePct": {
      "baseline": 40,
      "drainguard": 84
    },
    "alertSideEffectRiskScore": {
      "baseline": 72,
      "drainguard": 34
    },
    "correctionTimeMinutes": {
      "baseline": 45,
      "drainguard": 8
    }
  },
  "fairnessNotes": [
    "Both systems use the same signals and resources.",
    "Both systems receive the field verification signal at step_008_mobile_verification; DrainGuard replans immediately while the baseline waits for simulated manual review.",
    "Baseline is simple but plausible for a threshold-based workflow.",
    "Same-input means same data availability, not the same automation capability.",
    "The 45-minute baseline correction time is an assumed scenario delay, not a measured real-world claim.",
    "Metrics are scenario estimates, not real-world measurements."
  ],
  "synthetic": true,
  "simulationResultId": "sim_after_recovery_001",
  "traceEventId": "trace_baseline_001",
  "agentOutputId": "out_baseline_001"
}
```

### Module usage notes

- Baseline comparison module creates it.
- Dashboard Evidence view and README evidence package use it.
- Antigravity owns the baseline fairness interpretation; deterministic helpers may compute the comparison table only when linked to an `AgentOutput` and trace event.

## 30. Core Schema: DegradedModeEvent

### Purpose

Records stale, unavailable, duplicate, missing, or low-quality data behavior and the fallback response.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `deg_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `createdAt` | ISO timestamp | UTC |
| `source` | enum | Signal Source Enum |
| `eventType` | enum | `stale_data`, `source_unavailable`, `rate_limited`, `missing_location`, `duplicate_burst`, `conflicting_report` |
| `affectedSignalIds` | string[] | `sig_` ids |
| `severity` | enum | `info`, `warning`, `critical` for data quality only |
| `fallbackMode` | enum | `cached_data`, `field_reports`, `manual_escalation`, `conservative_alerting`, `downweight_duplicates` |
| `confidenceImpactScore` | integer | Negative or zero, usually `-5` to `-30` |
| `userVisibleMessage` | string | Shown in UI |
| `traceEventId` | string | `trace_` id |
| `synthetic` | boolean | Must be `true` |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `resolvedAt` | ISO timestamp | When data quality returns |
| `relatedIncidentIds` | string[] | `inc_` ids |
| `actionLedgerEntryId` | string | `act_` id |

### Example object

```json
{
  "id": "deg_traffic_stale_001",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_009_traffic_stale",
  "createdAt": "2026-05-17T09:03:50Z",
  "source": "traffic_feed",
  "eventType": "stale_data",
  "affectedSignalIds": ["sig_traffic_g10_001"],
  "severity": "warning",
  "fallbackMode": "conservative_alerting",
  "confidenceImpactScore": -12,
  "userVisibleMessage": "Traffic feed stale. Using cached traffic plus field reports.",
  "traceEventId": "trace_degraded_traffic_001",
  "synthetic": true,
  "relatedIncidentIds": ["inc_g10_water_001"],
  "actionLedgerEntryId": "act_degraded_fallback_001"
}
```

### Module usage notes

- Signal ingestion and Robustness Agent create it.
- Mobile and dashboard render degraded-mode banners.
- Evidence view logs it as robustness proof.

## 31. Core Schema: AgentTraceEvent

### Purpose

Judge-readable structured Antigravity trace event showing observe, reason, decide, act, evaluate, or adapt behavior.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `trace_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `agentRunId` | string | `run_` prefix for Antigravity or captured run summary |
| `occurredAt` | ISO timestamp | UTC |
| `agentName` | enum | `signal_fusion`, `classification_confidence`, `severity_evolution`, `resource_allocation`, `communication_alerting`, `verification_recovery_robustness` |
| `eventKind` | enum | `observe`, `reason`, `decide`, `act`, `evaluate`, `adapt` |
| `inputSignalIds` | string[] | `sig_` ids |
| `incidentIds` | string[] | `inc_` ids |
| `summary` | string | One-line trace row |
| `decision` | string | What the agent decided or observed |
| `provenance` | enum | `antigravity_generated`, `deterministic_helper`, `static_fixture`, `human_demo_control` |
| `outputObjectRefs` | object[] | `{ "type": string, "id": string }` |
| `agentOutputIds` | string[] | `out_` ids produced by this run |
| `exportable` | boolean | Must be true for demo evidence |
| `synthetic` | boolean | True for scenario data |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `actionLedgerEntryIds` | string[] | `act_` ids |
| `confidenceDelta` | object | Example: `{ "urban_flood": -35 }` |
| `severityDelta` | object | By incident id |
| `resourceTradeOff` | string | Plain language |
| `parentTraceEventId` | string | Trace chain |
| `rawTraceRef` | string | Reference to exported Antigravity log |
| `toolCallRefs` | object[] | References to Antigravity tool/action calls when available; required for state-changing Antigravity runs unless a linked AgentRun has `noToolCallReason` |

### Example object

```json
{
  "id": "trace_recovery_001",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_008_mobile_verification",
  "agentRunId": "run_recovery_001",
  "occurredAt": "2026-05-17T09:03:24Z",
  "agentName": "verification_recovery_robustness",
  "eventKind": "adapt",
  "inputSignalIds": ["sig_field_verify_001", "sig_utility_leak_001"],
  "incidentIds": ["inc_g10_water_001"],
  "summary": "Field verification shifts G-10 from probable flood to likely water-main burst.",
  "decision": "Reclassify cause, correct flood alert, notify utility, release one rescue unit, and keep traffic support.",
  "provenance": "antigravity_generated",
  "outputObjectRefs": [
    {
      "type": "CrisisClassification",
      "id": "cls_g10_water_003"
    },
    {
      "type": "PublicAlert",
      "id": "alert_g10_corrected_001"
    },
    {
      "type": "ActionLedgerEntry",
      "id": "act_release_rescue_001"
    }
  ],
  "agentOutputIds": ["out_recovery_001"],
  "exportable": true,
  "synthetic": true,
  "actionLedgerEntryIds": ["act_alert_correct_001", "act_release_rescue_001"],
  "confidenceDelta": {
    "urban_flood": -34,
    "water_main_burst": 31
  },
  "resourceTradeOff": "Release rescue capacity because life-safety flood risk dropped; keep traffic and utility response."
}
```

### Module usage notes

- Antigravity agent orchestration creates it.
- Dashboard Evidence view and README use it as primary judging evidence.
- Every major state change should link to at least one trace event.
- Summary trace rows must link to `AgentRun` and `AgentOutput` records so judges can trace polished UI evidence back to raw or captured Antigravity evidence.

## 31A. Core Schema: AgentRun

### Purpose

Run-level evidence for an Antigravity agent or captured replay of an Antigravity-generated scenario step. It links workplan/task-plan evidence, tool calls, latency/cost notes, raw logs, and summary trace rows.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `run_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepIds` | string[] | One or more `step_` ids |
| `agentName` | enum | Same values as AgentTraceEvent |
| `startedAt` | ISO timestamp | UTC |
| `completedAt` | ISO timestamp | UTC |
| `status` | enum | `planned`, `running`, `succeeded`, `failed`, `captured_replay` |
| `inputObjectRefs` | object[] | Signals, incidents, resources, tasks, or prior outputs |
| `outputObjectRefs` | object[] | Objects created or updated by the run |
| `toolCallRefs` | object[] | Tool/API/action references from Antigravity trace when available |
| `rawTraceRef` | string | Path or export reference for raw Antigravity log |
| `durationMs` | integer | Measured, estimated, or assumed run duration |
| `agentCallCount` | integer | Count of Antigravity/model calls for README evidence |
| `optionalApiCallCount` | integer | Count of optional external API calls |
| `estimatedCostUsd` | number | Estimated cost for this run or step |
| `measurementType` | enum | `measured`, `estimated`, `assumed` |
| `provenance` | enum | `antigravity_generated`, `captured_replay`, `deterministic_helper` |
| `synthetic` | boolean | True for scenario data |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `notes` | string | README-ready cost/latency caveat |
| `errorSummary` | string | Required when status is `failed` |
| `traceEventIds` | string[] | `trace_` ids generated from the run |
| `agentOutputIds` | string[] | `out_` ids |
| `noToolCallReason` | string | Required when `provenance` is `antigravity_generated`, `status` is `succeeded`, and no tool/action refs exist |

### Example object

```json
{
  "id": "run_recovery_001",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepIds": ["step_008_mobile_verification"],
  "agentName": "verification_recovery_robustness",
  "startedAt": "2026-05-17T09:03:20Z",
  "completedAt": "2026-05-17T09:03:24Z",
  "status": "succeeded",
  "inputObjectRefs": [
    { "type": "FieldVerificationReport", "id": "vr_g10_water_001" },
    { "type": "Signal", "id": "sig_utility_leak_001" }
  ],
  "outputObjectRefs": [
    { "type": "CrisisClassification", "id": "cls_g10_water_003" },
    { "type": "PublicAlert", "id": "alert_g10_corrected_001" },
    { "type": "ActionLedgerEntry", "id": "act_release_rescue_001" }
  ],
  "toolCallRefs": [
    { "name": "updateIncidentState", "id": "tool_recovery_state_001" },
    { "name": "draftStakeholderMessages", "id": "tool_recovery_msg_001" }
  ],
  "rawTraceRef": "evidence/traces/run_recovery_001.json",
  "durationMs": 4200,
  "agentCallCount": 1,
  "optionalApiCallCount": 0,
  "estimatedCostUsd": 0.03,
  "measurementType": "estimated",
  "provenance": "antigravity_generated",
  "synthetic": true,
  "traceEventIds": ["trace_recovery_001"],
  "agentOutputIds": ["out_recovery_001"]
}
```

### Module usage notes

- Use it for README cost/latency/scalability evidence.
- Use `captured_replay` only when the demo is replaying previously exported Antigravity evidence, and label that clearly in the UI or narration.
- For `provenance: antigravity_generated` and `status: succeeded`, `toolCallRefs` should contain at least one tool/API/action reference unless `noToolCallReason` explains why the run produced reasoning or evaluation without a tool/action call.

## 31B. Core Schema: AgentOutput

### Purpose

Structured output emitted by an AgentRun before it is converted into canonical state deltas, trace rows, action ledger entries, messages, alerts, allocations, or simulation updates.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `out_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `agentRunId` | string | `run_` prefix |
| `outputType` | enum | `signal_fusion`, `classification`, `severity`, `allocation`, `alert_sequence`, `verification_task`, `recovery`, `degraded_mode`, `simulation`, `baseline` |
| `summary` | string | Judge-readable output summary |
| `stateDeltaRefs` | object[] | Objects the output changes or creates |
| `actionLedgerEntryIds` | string[] | `act_` ids |
| `traceEventIds` | string[] | `trace_` ids |
| `provenance` | enum | `antigravity_generated`, `captured_replay`, `deterministic_helper` |
| `synthetic` | boolean | True for scenario data |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `confidenceDelta` | object | By crisis type or incident |
| `severityDelta` | object | By incident |
| `resourceTradeOff` | string | Allocation explanation |
| `toolCallRefs` | object[] | Tool/API/action references |
| `noToolCallReason` | string | Required when an Antigravity-generated output has no tool/action refs |
| `assumptionRefs` | object[] | Assumptions reviewed by the agent, especially for `simulation` and `baseline` |
| `metricComputationRefs` | object[] | Deterministic helper metric outputs reviewed by the agent |

### Signal Fusion output scope

`signal_fusion` is owned only by the Signal Fusion Agent (`agentName: "signal_fusion"`). It records the agent output for signal clustering, incident-candidate creation, duplicate/downweight decisions, low-location-confidence reasoning, and data-quality handling before downstream classification, severity, allocation, or recovery agents act.

Allowed `stateDeltaRefs` for `signal_fusion` are narrowly limited to:

- `Signal`
- `SignalCluster`
- `Incident` rows used as detected/candidate incidents, including early `unknown` or `detected` incidents
- `DataQualityStatus`

Signal Fusion duplicate/downweight decisions must be represented through existing `Signal`, `SignalCluster`, and `DataQualityStatus` fields such as `duplicateOfSignalId`, `duplicateCount`, `suspicionFlags`, `status: "duplicate"`, or `fallbackMode: "downweight_duplicates"`. Low-location-confidence reasoning must link to the relevant `Signal` and `DataQualityStatus` records, such as `status: "low_confidence_location"`. Do not create a new incident-candidate schema; use an `Incident` ref for the candidate and preserve its status/history through the existing Incident contract.

`signal_fusion` must not be used for crisis classification, severity scoring, allocation, alert sequencing, recovery, simulation, or baseline fairness interpretation. Those responsibilities keep their existing output types. A `signal_fusion` output may have an empty `actionLedgerEntryIds` array only when it is an observe/evaluate output with no simulated operational action; it must still include non-empty `traceEventIds` and concrete object refs.

### Example object: Signal Fusion

```json
{
  "id": "out_signal_fusion_001",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_002_social_cluster",
  "agentRunId": "run_signal_fusion_001",
  "outputType": "signal_fusion",
  "summary": "Cluster G-10 water reports, downweight one duplicate post, and open the G-10 water incident candidate.",
  "stateDeltaRefs": [
    { "type": "Signal", "id": "sig_g10_social_002" },
    { "type": "SignalCluster", "id": "clu_g10_water_001" },
    { "type": "Incident", "id": "inc_g10_water_001" },
    { "type": "DataQualityStatus", "id": "dqs_duplicate_social_001" }
  ],
  "actionLedgerEntryIds": [],
  "traceEventIds": ["trace_signal_fusion_001"],
  "provenance": "antigravity_generated",
  "synthetic": true,
  "toolCallRefs": [
    { "name": "clusterSignals", "id": "tool_signal_cluster_001" },
    { "name": "recordDataQuality", "id": "tool_signal_quality_001" }
  ]
}
```

### Example object: Recovery

```json
{
  "id": "out_recovery_001",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_008_mobile_verification",
  "agentRunId": "run_recovery_001",
  "outputType": "recovery",
  "summary": "Reclassify G-10 as likely water-main burst, correct public draft, notify utility, and release one rescue unit.",
  "stateDeltaRefs": [
    { "type": "Incident", "id": "inc_g10_water_001" },
    { "type": "CrisisClassification", "id": "cls_g10_water_003" },
    { "type": "PublicAlert", "id": "alert_g10_corrected_001" }
  ],
  "actionLedgerEntryIds": ["act_alert_correct_001", "act_release_rescue_001"],
  "traceEventIds": ["trace_recovery_001"],
  "provenance": "antigravity_generated",
  "synthetic": true,
  "confidenceDelta": {
    "urban_flood": -34,
    "water_main_burst": 31
  },
  "resourceTradeOff": "Release rescue capacity while retaining traffic and utility response."
}
```

### Module usage notes

- Agent outputs are not a second state store. They document what the agent produced before controlled state-update logic applies it.
- `signal_fusion` lets `AgentTraceEvent.agentOutputIds` for Signal Fusion rows point to a contract-valid `AgentOutput` without masquerading as classification, severity, allocation, or recovery output.
- `outputType` values `simulation` and `baseline` must include `agentRunId`, `traceEventIds`, `provenance`, assumption refs, and links to deterministic helper metrics where those helpers computed the arithmetic.

## 32. Core Schema: ActionLedgerEntry

### Purpose

Operational memory of proposed, approved, simulated, updated, retracted, and released actions.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `act_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `incidentId` | string | `inc_` prefix |
| `actionType` | enum | Action Type Enum |
| `status` | enum | `proposed`, `pending_approval`, `approved_for_simulation`, `simulated`, `updated`, `retracted`, `released`, `archived` |
| `createdAt` | ISO timestamp | UTC |
| `createdByAgent` | enum | Agent names from AgentTraceEvent |
| `triggerRef` | object | `{ "type": string, "id": string }` |
| `targetRef` | object | `{ "type": string, "id": string }` |
| `summary` | string | Judge-readable |
| `simulated` | boolean | Must be `true` |
| `synthetic` | boolean | Must be `true` |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `updatedAt` | ISO timestamp | When action changes |
| `approvedAt` | ISO timestamp | Simulated approval only |
| `stakeholderType` | enum | Stakeholder Type Enum |
| `relatedResourceAllocationIds` | string[] | `alloc_` ids |
| `relatedMessageId` | string | `msg_` id |
| `relatedAlertId` | string | `alert_` id |
| `relatedSimulationResultId` | string | `sim_` id |
| `relatedTraceEventIds` | string[] | `trace_` ids |

### Example object

```json
{
  "id": "act_release_rescue_001",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_008_mobile_verification",
  "incidentId": "inc_g10_water_001",
  "actionType": "resource_release",
  "status": "released",
  "createdAt": "2026-05-17T09:03:29Z",
  "createdByAgent": "resource_allocation",
  "triggerRef": {
    "type": "FieldVerificationReport",
    "id": "vr_g10_water_001"
  },
  "targetRef": {
    "type": "Resource",
    "id": "res_rescue_02"
  },
  "summary": "Release one rescue team from G-10 after field evidence lowers flood life-safety risk.",
  "simulated": true,
  "synthetic": true,
  "updatedAt": "2026-05-17T09:03:29Z",
  "relatedResourceAllocationIds": ["alloc_release_rescue_02"],
  "relatedSimulationResultId": "sim_after_recovery_001",
  "relatedTraceEventIds": ["trace_recovery_001"]
}
```

### Module usage notes

- Resource Allocation, Alert Sequencing, Recovery, and Degraded Mode workflows write it.
- Dashboard Decisions and Evidence views show it.
- Mobile shows only responder-relevant entries.

## 33. Core Schema: ScenarioTimelineEvent

### Purpose

Ordered scenario event used by manual demo controls, replay, trace alignment, and evidence capture.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `evt_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `type` | enum | Scenario Event Type Enum |
| `occurredAt` | ISO timestamp | UTC |
| `scenarioTimeSeconds` | integer | Seconds from scenario start |
| `title` | string | Short event title |
| `description` | string | What changed |
| `source` | enum | Signal Source Enum or `scenario_control` |
| `objectRefs` | object[] | References to created/updated objects |
| `stateDeltaSummary` | string | Human-readable change |
| `visibleInDemo` | boolean | True for main demo events |
| `synthetic` | boolean | Must be `true` |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `manualControlLabel` | string | Button label if triggered manually |
| `traceEventIds` | string[] | Related `trace_` ids |

### Example object

```json
{
  "id": "evt_008_mobile_verification",
  "scenarioRunId": "sr_dg_demo_001",
  "scenarioStepId": "step_008_mobile_verification",
  "type": "verification_report_submitted",
  "occurredAt": "2026-05-17T09:03:18Z",
  "scenarioTimeSeconds": 180,
  "title": "Responder verifies pipe leakage",
  "description": "Mobile report confirms shallow localized water and visible pipe leakage.",
  "source": "field_responder",
  "objectRefs": [
    {
      "type": "FieldVerificationReport",
      "id": "vr_g10_water_001"
    },
    {
      "type": "Signal",
      "id": "sig_field_verify_001"
    }
  ],
  "stateDeltaSummary": "Water-main confidence rises and recovery workflow begins.",
  "visibleInDemo": true,
  "synthetic": true,
  "manualControlLabel": "Submit mobile verification",
  "traceEventIds": ["trace_report_submit_001", "trace_recovery_001"]
}
```

### Module usage notes

- Scenario engine owns timeline order.
- Dashboard demo controls advance it.
- Evidence logger uses it to align screenshots, traces, and demo narration.

## 34. Core Schema: DashboardViewModel

### Purpose

Derived read model for the bounded operations dashboard. It should not become a second canonical state store.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `scenarioRunId` | string | `sr_` prefix |
| `generatedAt` | ISO timestamp | UTC |
| `currentStepId` | string | `step_` prefix |
| `syntheticDataLabel` | string | Must be visible in UI |
| `operations` | object | Current incidents, zones, resources, banners |
| `decisions` | object | Plans, alerts, messages, ledger |
| `evidence` | object | Simulation, baseline, trace timeline |
| `banners` | object[] | Data quality and safety labels |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `demoControls` | object[] | Scenario controls, not production controls |
| `exportRefs` | object[] | Evidence export references |

### Example object

```json
{
  "scenarioRunId": "sr_dg_demo_001",
  "generatedAt": "2026-05-17T09:04:45Z",
  "currentStepId": "step_011_baseline_compare",
  "syntheticDataLabel": "Synthetic demo data",
  "operations": {
    "incidentIds": ["inc_g10_water_001", "inc_heat_zone_h_001"],
    "activeZoneIds": ["zone_g10_service_road", "zone_h_synthetic_heat"],
    "resourceIds": ["res_rescue_01", "res_medical_01", "res_traffic_01", "res_utility_01", "res_water_01"],
    "degradedModeEventIds": ["deg_traffic_stale_001"]
  },
  "decisions": {
    "selectedPlanId": "plan_recovery_001",
    "candidatePlanIds": ["plan_flood_heavy_001", "plan_balanced_001", "plan_recovery_001"],
    "publicAlertIds": ["alert_g10_corrected_001"],
    "stakeholderMessageIds": ["msg_utility_001", "msg_traffic_001", "msg_health_001"],
    "actionLedgerEntryIds": ["act_release_rescue_001", "act_alert_correct_001"]
  },
  "evidence": {
    "simulationResultId": "sim_after_recovery_001",
    "baselineComparisonId": "base_rule_vs_dg_001",
    "traceEventIds": ["trace_classify_001", "trace_alloc_decision_001", "trace_recovery_001", "trace_degraded_traffic_001"]
  },
  "banners": [
    {
      "type": "synthetic_data",
      "message": "Synthetic demo data only."
    },
    {
      "type": "simulated_alerts",
      "message": "Public alerts are simulated drafts, not sent."
    }
  ],
  "demoControls": [
    {
      "label": "Show baseline comparison",
      "eventType": "baseline_compared"
    }
  ]
}
```

### Module usage notes

- Dashboard derives it from canonical state.
- It groups the dashboard into Operations, Decisions, and Evidence.
- It must not contain citywide production controls.
- View model objects may remain ID-heavy, but UI planners must use shared selectors instead of inventing divergent shapes:
  - `getDashboardOperationsSummary` for incident, zone, resource, and degraded banners.
  - `getCandidatePlanSummaries` for candidate plan rows and selected rationale.
  - `getAlertSequenceItems` for staged alert rows with sequence order, rationale, approval state, and side-effect risk.
  - `getEvidenceMetricCards` for before/after, baseline, and trace proof.
  - `getTraceRowSummaries` for judge-readable trace rows linked to `AgentRun` and `AgentOutput`.

## 35. Core Schema: MobileViewModel

### Purpose

Derived read model for the responder mobile app. It keeps the mobile app assignment-centered and avoids dashboard sprawl.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `scenarioRunId` | string | `sr_` prefix |
| `generatedAt` | ISO timestamp | UTC |
| `responderId` | string | `resp_` synthetic id |
| `syntheticDataLabel` | string | Must be visible in UI |
| `assignmentFeed` | object[] | Active tasks and assignments |
| `activeTask` | object or null | Current FieldVerificationTask summary |
| `incidentDetail` | object or null | Current incident summary |
| `messagePreview` | object[] | Responder-relevant drafts |
| `degradedNotices` | object[] | Data quality notices |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `postSubmitResult` | object | Replan result after report submission |
| `localSyncStatus` | enum | `synced`, `pending_sync`, `sync_failed` |

### Example object

```json
{
  "scenarioRunId": "sr_dg_demo_001",
  "generatedAt": "2026-05-17T09:03:35Z",
  "responderId": "resp_field_01",
  "syntheticDataLabel": "Synthetic demo data",
  "assignmentFeed": [
    {
      "taskId": "task_verify_g10_water_001",
      "incidentId": "inc_g10_water_001",
      "title": "Verify G-10 water source",
      "status": "submitted",
      "severityLevel": "high",
      "etaMinutes": 6
    }
  ],
  "activeTask": {
    "taskId": "task_verify_g10_water_001",
    "requiredEvidence": ["waterDepthCm", "waterSource", "visiblePipeLeakage", "roadBlockageLevel"]
  },
  "incidentDetail": {
    "incidentId": "inc_g10_water_001",
    "primaryCrisisType": "water_main_burst",
    "status": "reclassified_or_confirmed",
    "classificationId": "cls_g10_water_003",
    "severityAssessmentId": "sev_g10_water_003"
  },
  "messagePreview": [
    {
      "messageId": "msg_utility_001",
      "stakeholderType": "water_utility",
      "title": "Utility repair escalation for G-10"
    }
  ],
  "degradedNotices": [
    {
      "degradedModeEventId": "deg_traffic_stale_001",
      "message": "Traffic feed stale. Routing confidence reduced."
    }
  ],
  "postSubmitResult": {
    "summary": "Report accepted. Incident reclassified and response plan updated.",
    "traceEventId": "trace_recovery_001"
  },
  "localSyncStatus": "synced"
}
```

### Module usage notes

- Mobile app derives it from canonical state.
- Mobile writes only status updates and FieldVerificationReport data.
- Mobile does not directly mutate classification, resources, or alerts.
- Mobile UI planners must use shared selectors instead of creating a dashboard-like mobile model:
  - `getAssignmentFeedItems` for task cards with status, severity, confidence, ETA, and degraded notices.
  - `getMobileHypothesisSummary` for primary and competing hypotheses.
  - `getVerificationQuestionSet` for targeted evidence fields.
  - `getResponderStatusHistory` for assigned, en route, on scene, submitted, and accepted events.
  - `getPostSubmitReplanResult` for reclassification, resource, message, metric, and trace changes after mobile submission.

## 35A. Core Schema: Zone

### Purpose

Synthetic geography used for map/zone context, alert sequencing, baseline comparison, routing assumptions, and privacy-safe vulnerability modeling.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `zone_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `label` | string | Human-readable demo label |
| `zoneType` | enum | `water_incident`, `heat_zone`, `corridor`, `utility_origin`, `command_context`, `low_risk` |
| `adjacentZoneIds` | string[] | Neighboring synthetic zones |
| `approximateLocation` | object | Approximate demo anchor or shape, not an exact private location |
| `synthetic` | boolean | Must be `true` |

### Optional fields

| Field | Type | Notes |
| --- | --- | --- |
| `riskProfileId` | string | `zrp_` id |
| `notes` | string | Synthetic map note |

## 35B. Core Schema: ZoneRiskProfile

### Purpose

Risk and capacity profile used by alert sequencing, heat vulnerability, baseline fairness, and side-effect simulation.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `zrp_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `zoneId` | string | `zone_` prefix |
| `riskLevel` | enum | `low`, `guarded`, `high`, `critical` |
| `roadCapacityScore` | integer | 0-100 |
| `affectedPopulationEstimate` | integer | Synthetic aggregate count |
| `alertPriority` | integer | 1 is highest priority |
| `corridorCriticalityScore` | integer | 0-100 |
| `vulnerabilityScore` | integer | 0-100 |
| `riskFactors` | string[] | Plain-language synthetic factors |
| `synthetic` | boolean | Must be `true` |

## 35C. Core Schema: ResourceInventorySnapshot

### Purpose

Point-in-time resource pool for fair allocation, baseline comparison, and evidence screenshots.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `ris_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `createdAt` | ISO timestamp | UTC |
| `resourceIds` | string[] | `res_` ids |
| `availableCountsByType` | object | Counts by Resource Type Enum |
| `assignedCountsByType` | object | Counts by Resource Type Enum |
| `constrainedResourceTypes` | enum[] | Resource Type Enum values |
| `synthetic` | boolean | Must be `true` |

## 35D. Core Schema: ResourceAssignment

### Purpose

Responder- and dashboard-readable assignment summary derived from ResourceAllocation, used when a UI needs a compact assignment row without mutating canonical allocation state.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `ra_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `resourceAllocationId` | string | `alloc_` id |
| `resourceId` | string | `res_` id |
| `incidentId` | string | `inc_` id |
| `assignmentSummary` | string | Human-readable assignment |
| `etaMinutes` | integer | 0 or greater |
| `status` | enum | ResourceAllocation status enum |
| `traceEventId` | string | `trace_` id |
| `synthetic` | boolean | Must be `true` |

## 35E. Core Schema: CandidatePlanScore

### Purpose

First-class score breakdown for allocation comparison and baseline fairness. It mirrors `AllocationPlan.scoreFactors` but gives UI and README evidence a stable object id.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `cps_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `planId` | string | `plan_` id |
| `totalScore` | integer | 0-100 |
| `scoreFactors` | object | Uses AllocationPlan factor names |
| `factorRationales` | object | Plain-language rationale by factor |
| `sameInputBasis` | boolean | Must be `true` when used in baseline comparison |
| `traceEventId` | string | `trace_` id |
| `synthetic` | boolean | Must be `true` |

## 35F. Core Schema: DataQualityStatus

### Purpose

Current data-quality state for sources or incidents, separate from incident severity. Supports stale, missing, duplicate, low-confidence, suspicious, and rate-limited inputs.

### Required fields

| Field | Type | Allowed values / notes |
| --- | --- | --- |
| `id` | string | `dqs_` prefix |
| `scenarioRunId` | string | `sr_` prefix |
| `scenarioStepId` | string | `step_` prefix |
| `source` | enum | Signal Source Enum |
| `status` | enum | `fresh`, `stale`, `missing`, `duplicate`, `low_confidence_location`, `suspicious`, `rate_limited`, `unavailable` |
| `affectedSignalIds` | string[] | `sig_` ids |
| `confidenceImpactScore` | integer | Negative, zero, or positive adjustment |
| `sourceDataQualityScore` | integer | 0-100 derived as `clamp(100 + confidenceImpactScore, 0, 100)` when displayed |
| `fallbackMode` | enum | Same fallback modes as DegradedModeEvent |
| `userVisibleMessage` | string | Short UI message |
| `traceEventId` | string | `trace_` id |
| `synthetic` | boolean | Must be `true` unless optional real weather status |

## 35G. Canonical Scenario Step Table

This table is the canonical step-id source for demo fixtures, traces, screenshots, verification rows, and scenario controls. `planning/supporting/demo_plan.md` may use T+ narration, but it should reference these stable ids.

| `scenarioStepId` | Demo time | Event title | Source | Created or updated objects | Expected state delta | Required trace event kind | Visible in main demo |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `step_001_social_water` | T+00:00 | First G-10 water report | `citizen_social` | `Signal` | Low-confidence water accumulation signal | `observe` | yes |
| `step_002_social_cluster` | T+00:20 | Additional G-10 reports cluster | `citizen_social` | `Signal`, `SignalCluster` | Mention velocity and location confidence rise | `observe` | yes |
| `step_003_rainfall_support` | T+00:40 | Rainfall supports flood hypothesis | `weather_feed` | `Signal`, `CrisisClassification` | Flood hypothesis becomes probable | `reason` | yes |
| `step_004_traffic_spike` | T+01:00 | Traffic congestion spike | `traffic_feed` | `Signal`, `SeverityAssessment` | Severity and side-effect risk rise | `reason` | yes |
| `step_005_heat_signal` | T+01:20 | Early heat-stress signal | `citizen_social` with `payload.signalSubtype = clinic_call` | `Signal`, `Incident` | Possible heat incident created | `observe` | yes |
| `step_006_heat_escalation` | T+01:40 | Heat index and vulnerability corroborate | `weather_feed`, `vulnerability_profile` | `SeverityAssessment`, `AllocationPlan` | Heat incident becomes active resource competitor | `decide` | yes |
| `step_007_utility_clue` | T+02:40 | Utility clue suggests pipe leakage | `utility_report` | `Signal`, `CrisisClassification`, `FieldVerificationTask` | Water-main hypothesis rises and mobile task is created | `act` | yes |
| `step_008_mobile_verification` | T+03:00 | Mobile responder verifies pipe leakage | `field_responder` | `ResponderStatusUpdate`, `FieldVerificationReport`, `CrisisClassification`, `PublicAlert`, `ResourceAllocation`, `ActionLedgerEntry` | False-positive flood classification recovery begins | `adapt` | yes |
| `step_009_traffic_stale` | T+03:40 | Traffic feed becomes stale | `traffic_feed` | `DegradedModeEvent`, `DataQualityStatus`, `ActionLedgerEntry` | Cached traffic plus field-report fallback | `evaluate` | yes |
| `step_010_simulation_update` | T+04:00 | Simulation updates after recovery | `scenario_control` | `SimulationResult` | Before/after estimates update | `evaluate` | yes |
| `step_011_baseline_compare` | T+04:15 | Same-input baseline comparison | `scenario_control` | `BaselineComparison`, `CandidatePlanScore` | Baseline and DrainGuard metrics compared | `evaluate` | yes |

Secondary robustness fixture ids:

| `scenarioStepId` | Evidence use | Source | Created or updated objects | Expected state delta | Required trace event kind | Visible in main demo |
| --- | --- | --- | --- | --- | --- | --- |
| `step_r01_duplicate_social_downweight` | Duplicate or rumor-like social signal downweight evidence | `citizen_social` | `Signal`, `SignalCluster`, `DataQualityStatus` | Duplicate signal is downweighted and does not inflate confidence | `evaluate` | no |
| `step_r02_low_location_confidence` | Low-location-confidence evidence | `citizen_social` | `Signal`, `DataQualityStatus`, `FieldVerificationTask` | Location uncertainty caps confidence or triggers escalation guidance | `evaluate` | no |
| `step_r03_rate_limit_fallback` | Rate-limit or optional API fallback evidence | `optional_real_weather` or `traffic_feed` | `DegradedModeEvent`, `DataQualityStatus`, `ActionLedgerEntry` | Cached/manual fallback guidance is recorded | `evaluate` | no |

## 36. Relationships Between Schemas

Primary relationship chain:

1. `ScenarioTimelineEvent` emits one or more `Signal` objects.
2. `Signal` objects are grouped into `SignalCluster`.
3. `SignalCluster` creates or updates `Incident`.
4. `Incident` references `CrisisClassification` and `SeverityAssessment`.
5. `Zone` and `ZoneRiskProfile` support alert sequencing, baseline fairness, and side-effect simulation.
6. `ResourceInventorySnapshot` records the resource pool available to candidate plans and baseline comparison.
7. `AllocationPlan`, `CandidatePlanScore`, and `ResourceAllocation` compare and assign constrained resources for one or more `Incident` objects.
8. `ResourceAssignment` provides compact responder/dashboard assignment rows derived from `ResourceAllocation`.
9. `StakeholderMessage` and `PublicAlert` are drafted from classification, severity, allocation, zone risk, and alert sequencing decisions.
10. `FieldVerificationTask` is created when classification confidence is possible/probable but contradictory or when evidence is missing.
11. `ResponderStatusUpdate` records assigned, en route, on scene, submitted, accepted, unable, or delayed mobile status changes.
12. `FieldVerificationReport` creates a high-credibility `Signal` when accepted.
13. Accepted verification updates `CrisisClassification`, `SeverityAssessment`, `AllocationPlan`, `ResourceAllocation`, `StakeholderMessage`, `PublicAlert`, `SimulationResult`, and `ActionLedgerEntry`.
14. `DegradedModeEvent` and `DataQualityStatus` update data quality banners, confidence handling, alert sequencing, and trace evidence.
15. `SimulationResult` and `BaselineComparison` use the same incidents, resources, zones, signals, and metric names.
16. `AgentRun` records run-level Antigravity evidence; `AgentOutput` records structured output; `AgentTraceEvent` gives judge-readable trace rows linked back to the run and output.
17. `AgentOutput` with `outputType: "signal_fusion"` records Signal Fusion Agent outputs for `Signal`, `SignalCluster`, detected/candidate `Incident`, and `DataQualityStatus` refs before downstream agents classify, allocate, message, recover, simulate, or compare baseline behavior.
18. `DashboardViewModel` and `MobileViewModel` are derived views over the same canonical objects.

Referential integrity rules:

- Every `incidentId` must refer to an existing Incident.
- Every `signalId` must refer to an existing Signal.
- Every `scenarioStepId` must refer to a scenario step represented by a ScenarioTimelineEvent or scenario fixture.
- Every action that changes visible state should link to an AgentTraceEvent.
- Every Antigravity-generated trace row should link to an AgentRun and at least one AgentOutput.
- Every Signal Fusion Agent trace row that uses `agentOutputIds` must reference an `AgentOutput` with `outputType: "signal_fusion"` and `agentRunId` belonging to an `AgentRun` with `agentName: "signal_fusion"`.
- `signal_fusion` outputs must link only to existing `Signal`, `SignalCluster`, `Incident`, and `DataQualityStatus` object refs, and must not use classification, severity, allocation, alert, recovery, simulation, or baseline output types as a workaround.
- Every public alert correction or retraction should link to the previous PublicAlert.
- Reclassification must preserve classification history instead of overwriting previous state.

## 37. Required Mock Data Fixtures

Minimum fixtures required for the deterministic demo:

Zones:

- `zone_g10_service_road`: Islamabad G-10 service road water incident zone.
- `zone_h_synthetic_heat`: anonymized synthetic vulnerable heat zone.
- `zone_utility_depot`: origin for utility crew.
- `zone_command_center`: command dashboard context.
- 1-2 low-risk or corridor zones for staged alert sequencing, such as `zone_g10_corridor` and `zone_g10_low_risk`.

Zone risk profiles:

- G-10 water incident zone risk and road-capacity profile.
- Synthetic heat zone vulnerability profile.
- Emergency corridor capacity profile.
- Low-risk zone profile for delayed/softer advisory sequencing.

Resources:

- `res_rescue_01`, `res_rescue_02`.
- `res_medical_01`, `res_medical_02`.
- `res_traffic_01`, `res_traffic_02`.
- `res_utility_01`.
- `res_water_01`.

Core scenario signals:

- Citizen/social water report 1.
- Citizen/social water reports 2 and 3 with mention velocity.
- Rainfall support signal.
- Traffic congestion signal.
- Early heat clinic/call signal encoded as `citizen_social` with `payload.signalSubtype = clinic_call`.
- Heat index plus vulnerability signal.
- Utility clue suggesting pipe leakage.
- Mobile field verification signal.
- Stale traffic or unavailable traffic signal.

Required incidents:

- `inc_g10_water_001`.
- `inc_heat_zone_h_001`.

Required plans:

- Flood-heavy candidate plan.
- Balanced selected plan before verification.
- Recovery or utility-focused plan after verification.
- Rule-based baseline plan summary.

Required messages and alerts:

- Public staged alert draft for G-10.
- Public correction or narrowed alert after verification.
- Utility repair message.
- Traffic police message.
- Health or hospital message for heat emergency.
- Command center or media summary.

Required trace events:

- Signal fusion.
- Initial classification.
- Heat escalation.
- Severity assessment.
- Allocation decision.
- Alert sequencing.
- Verification task creation.
- Mobile report submission.
- Recovery and reclassification.
- Degraded traffic fallback.
- Simulation update.
- Baseline comparison.

Required run/output evidence:

- `AgentRun` and `AgentOutput` for signal fusion, classification, allocation, alert sequencing, recovery, degraded-mode fallback, simulation, and baseline comparison.
- Signal Fusion `AgentOutput` records must cover clustering, incident-candidate refs, duplicate/downweight decisions when present, low-location-confidence reasoning when present, and data-quality refs needed by trace rows.
- `AgentOutput` for `simulation` and `baseline` must link assumption review, deterministic helper metric refs, and trace events so the evidence does not look like standalone dashboard math.
- Run summary fields for README cost, latency, optional API call count, and measurement labels.

Required data-quality evidence:

- Stale traffic `DegradedModeEvent` and `DataQualityStatus`.
- `step_r01_duplicate_social_downweight`: duplicate or rumor-like social signal downweight example.
- `step_r02_low_location_confidence`: low-location-confidence example that caps or limits overconfident classification.
- `step_r03_rate_limit_fallback`: optional rate-limit/manual escalation example if time allows.

## 38. Validation Rules

General validation:

- Required fields must exist and must not be `null` unless explicitly allowed.
- Enum fields must use the exact enum values in this document.
- Scores must be integers from `0` to `100`.
- Timestamps must be valid ISO 8601 UTC strings with `Z`.
- All synthetic scenario objects must have `synthetic: true`.
- Optional real weather signals must have `synthetic: false`, `optionalRealData: true`, and must not drive the primary demo path.
- `step_005_heat_signal` must use `source: "citizen_social"` with `payload.signalSubtype: "clinic_call"`; `clinic_call` must not be treated as a top-level Signal Source Enum value.
- Public alerts must have `simulated: true` and `humanApprovalRequired: true`.
- No object may contain real personal names, phone numbers, exact homes, or real social handles.
- Approximate coordinates may be used only as synthetic zone anchors; no fixture may include exact private addresses or personally identifying locations.

Status transition validation:

- Incident transitions should follow: `detected` -> `classified` -> `action_proposed` -> `dispatched` -> `awaiting_verification` -> `verified` -> `reclassified_or_confirmed` -> `recovering` -> `resolved`.
- The heat incident may skip `awaiting_verification` if its corroboration comes from heat index and vulnerability fixtures.
- The G-10 water incident must not become `reclassified_or_confirmed` as water-main burst before an accepted FieldVerificationReport in the main demo path.
- PublicAlert `simulated_sent` requires `approved_for_simulation` first.
- A retracted or corrected PublicAlert must reference the alert it changes.
- A ResourceAllocation with status `released` or `reassigned` must reference a previous allocation where possible.
- PublicAlert sequencing must include `sequenceOrder`, `stagingRationale`, `safetyOverrideApplied`, and an approval rationale.
- Any ResourceAllocation with travel or ETA claims must cite traffic, zone, field, or degraded-mode evidence through `routingEvidenceSignalIds` or a clearly labeled scenario assumption.

Scoring validation:

- `severityLevel` must match `severityScore` thresholds in Section 5.
- `primaryConfidenceLabel` and hypothesis `confidenceLabel` must match thresholds in Section 6.
- `confidenceScore` should include contradiction penalties when `contradictingSignalIds` is non-empty.
- Signals that contradict an incident or hypothesis must include either `contradictionLevelScore > 0`, `contradictsSignalIds`, or `contradictsHypothesisTypes`.
- Suspicious or rumor-like signals should include `suspicionFlags` and may include `misinformationRiskScore` or `rumorVelocityPerMinute`.
- Accepted FieldVerificationReport should raise `fieldVerificationStrengthScore`.
- Stale traffic degraded mode should apply a confidence impact where routing or alert sequencing depends on traffic.
- Any degraded-mode UI score must state whether it is incident confidence, source quality, or confidence impact.
- If source quality is displayed as a score, derive it from `sourceDataQualityScore = clamp(100 + confidenceImpactScore, 0, 100)` and label it as source quality.

Relationship validation:

- Every visible state change in Incident, AllocationPlan, PublicAlert, StakeholderMessage, DegradedModeEvent, SimulationResult, and BaselineComparison should have a related AgentTraceEvent.
- DashboardViewModel and MobileViewModel must contain references to canonical objects, not divergent copies of business state.
- BaselineComparison must use the same input signals, resources, zones, and metric names as the DrainGuard plan.
- Antigravity-generated AgentTraceEvent rows must reference an AgentRun and AgentOutput. Deterministic helper trace rows should explain their provenance.
- `AgentRun.measurementType` must label cost and latency numbers as `measured`, `estimated`, or `assumed`.
- For `AgentRun.provenance = antigravity_generated` and `status = succeeded`, `toolCallRefs` must include at least one tool/API/action reference unless `noToolCallReason` is present.
- `noToolCallReason` is allowed only when the run produced reasoning or evaluation but no external or state-changing action.
- `AgentOutput.outputType = "signal_fusion"` requires the linked `AgentRun.agentName` to be `signal_fusion`.
- Exportable Signal Fusion `AgentTraceEvent` rows must include `agentOutputIds` that point to valid `signal_fusion` AgentOutput records, so Signal Fusion evidence is not represented as decorative trace text or as another agent's output type.
- `signal_fusion` outputs must include at least one `Signal` or `SignalCluster` in `stateDeltaRefs`.
- `signal_fusion` outputs that claim duplicate/downweight handling must link to the affected `Signal` or `SignalCluster` and a `DataQualityStatus` record with duplicate, suspicious, or downweighting context.
- `signal_fusion` outputs that claim low-location-confidence reasoning must link to the affected `Signal` and a `DataQualityStatus` record with `status: "low_confidence_location"`.
- `signal_fusion` incident-candidate refs must use existing `Incident` records in early candidate states; do not validate a separate `IncidentCandidate` object type.
- `AgentOutput.outputType` values `simulation` and `baseline` must include `agentRunId`, `traceEventIds`, `provenance`, assumption refs, and deterministic helper metric refs where helper calculations produced the table values.
- Simulation and baseline metric tables must be linked to Antigravity assumption review or fairness interpretation, not presented as standalone dashboard calculations.
- BaselineComparison fairness notes must state that both systems receive the same field verification signal at `step_008_mobile_verification`, while only DrainGuard performs automatic replanning.

## 39. Privacy And Synthetic-Data Rules

- Use synthetic data only for citizen/social posts, field responders, vulnerabilities, traffic, resource inventory, and utility reports.
- Optional real weather may be used only as auxiliary context and must be explicitly marked.
- Do not scrape real social media.
- Do not store real names, phone numbers, exact addresses, household data, patient data, or real user identities.
- Vulnerability data must be aggregate and synthetic at zone level.
- Public alerts and stakeholder messages are simulated drafts only.
- UI must label scenario data as `Synthetic demo data`.
- Public alert UI must label messages as `Simulated draft, not sent`.
- Field verification photo fields are metadata flags only; do not require or store real photos in the contract.
- Recovery language should frame reclassification as adaptation to better evidence, not blame.
- The water accumulation incident is real in the scenario; the corrected item is the initial flood hypothesis and any associated alert/resource plan.
- Coordinates in examples and fixtures are approximate synthetic demo anchors only.

## 40. What Must Be Logged For Evidence

Evidence logging must capture:

- Scenario run start, step advances, and completion.
- Every emitted signal with source, credibility, location confidence, freshness, contradiction level, expected trace effect, and data quality flags.
- Signal clusters and deduplication decisions.
- Suspicious or rumor-like signal handling when used for secondary robustness evidence.
- Signal Fusion AgentOutput records for clustering, incident-candidate refs, duplicate/downweight decisions, low-location-confidence reasoning, and linked data-quality statuses.
- Every CrisisClassification, including confidence deltas and competing hypotheses.
- Every SeverityAssessment, including factor scores.
- All candidate AllocationPlan objects, not only the selected plan.
- All ResourceAllocation updates, including release and reassignment after verification.
- All StakeholderMessage and PublicAlert drafts, corrections, retractions, and simulated approvals.
- FieldVerificationTask creation, responder status updates, and FieldVerificationReport submission.
- DegradedModeEvent detection, fallback decision, and confidence impact.
- SimulationResult before/after metrics, assumptions, deterministic helper provenance, and Antigravity simulation assumption review.
- BaselineComparison with same-input evidence, baseline fairness interpretation, and assumed manual-review delay where correction timing differs.
- ActionLedgerEntry objects for proposed, pending approval, simulated, updated, retracted, released, and archived actions.
- AgentRun, AgentOutput, and AgentTraceEvent rows for observe, reason, decide, act, evaluate, and adapt moments.
- Tool/action references or explicit no-tool-call reasons for state-changing Antigravity-generated runs.
- Run-level cost, latency, agent-call count, optional API call count, and measurement labels for README evidence.
- Export references for `evidence/traces/`, screenshots, and demo recording notes when those artifacts exist later.

Minimum trace categories:

- Signal interpretation.
- Signal fusion and incident-candidate creation.
- Duplicate/downweight and low-location-confidence reasoning when those fixtures are used.
- Confidence scoring.
- Crisis classification.
- Severity assessment.
- Resource trade-off.
- Alert sequencing.
- Mobile verification task.
- Field report adaptation.
- False-positive flood classification recovery.
- Degraded-mode fallback.
- Simulation assumption review and outcome.
- Baseline fairness review and comparison.

## 41. Data Contract Risks And Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Mobile, dashboard, and agents invent different object shapes | High | Treat this document as the shared contract source and derive UI read models from canonical objects. |
| Confidence and severity collapse into one vague risk score | High | Keep separate `confidenceScore`, `confidenceLabel`, `severityScore`, and `severityLevel` fields. |
| Water-main burst becomes a separate unrelated incident | High | Model it as a competing hypothesis inside the G-10 water incident until verification. |
| Heat emergency becomes cosmetic | High | Require heat incident, severity, allocation, message, and simulation fields. |
| Public alerts appear real | High | Require `simulated: true`, `humanApprovalRequired: true`, and clear labels on every PublicAlert. |
| Baseline comparison becomes unfair | Medium | Require same input signals, resources, zones, and metric names. |
| Trace logs are too verbose or unlinked | Medium | Use concise AgentTraceEvent rows linked to AgentRun, AgentOutput, object refs, and action ledger entries. |
| Optional real weather disrupts deterministic demo | Medium | Mark optional real weather auxiliary and keep synthetic weather as the demo backbone. |
| Degraded mode is only a banner | Medium | Require DegradedModeEvent, confidence impact, fallback mode, action ledger entry, and trace event. |
| Synthetic data feels unrealistic | Medium | Use realistic but clearly synthetic zone, resource, and signal fixtures. |

## 42. Data Contract Definition Of Done

This data contract is done when future planners and implementation agents can:

- Use one shared object language for mobile, dashboard, scenario engine, agents, simulation, baseline, and evidence.
- Represent G-10 water accumulation with competing `urban_flood` and `water_main_burst` hypotheses.
- Represent the heat emergency as a separate active incident.
- Use exact enums for crisis type, signal source, resource type, stakeholder type, action type, incident status, alert status, and scenario event type.
- Apply consistent severity, confidence, and source credibility scales.
- Build deterministic synthetic mock fixtures without inventing new data shapes.
- Link every major decision and state change to scenario step ids, action ledger entries, AgentRun, AgentOutput, and Antigravity trace events.
- Represent zone risk, data quality, candidate plan scores, resource snapshots, responder status history, and mobile/dashboard view selectors without inventing new shapes during phase planning.
- Keep public alerts and stakeholder messages simulated and human-approved.
- Validate score ranges, timestamps, ids, enum values, synthetic-data labels, and referential integrity.
- Produce evidence logs for signal fusion, classification, severity, allocation, alert sequencing, mobile verification, recovery, degraded mode, simulation, and baseline comparison.
- Avoid implementation code, phase files, production emergency claims, and personal data.
