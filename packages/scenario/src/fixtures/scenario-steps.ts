import type { ObjectRefType, PrefixedId, ScenarioEventType, ScenarioTimelineEvent, SignalSource } from "@drainguard/contracts";

export interface ScenarioStepRegistryEntry {
  readonly id: PrefixedId<"scenarioStep">;
  readonly title: string;
  readonly source: SignalSource;
  readonly expectedObjectTypes: readonly ObjectRefType[];
  readonly expectedStateDelta: string;
  readonly traceEventKind: "observe" | "reason" | "decide" | "act" | "evaluate" | "adapt";
  readonly visibleInDemo: boolean;
  readonly scenarioTimeSeconds?: number;
  readonly evidenceUse: string;
}

const mainSteps = [
  {
    id: "step_001_social_water",
    title: "First G-10 water report",
    source: "citizen_social",
    expectedObjectTypes: ["Signal"],
    expectedStateDelta: "Low-confidence G-10 water accumulation signal is available.",
    traceEventKind: "observe",
    visibleInDemo: true,
    scenarioTimeSeconds: 0,
    evidenceUse: "Opening water signal for the main demo."
  },
  {
    id: "step_002_social_cluster",
    title: "Additional G-10 reports cluster",
    source: "citizen_social",
    expectedObjectTypes: ["Signal", "SignalCluster"],
    expectedStateDelta: "Mention velocity and cluster confidence rise while duplicate handling remains visible.",
    traceEventKind: "observe",
    visibleInDemo: true,
    scenarioTimeSeconds: 20,
    evidenceUse: "Signal fusion context for the G-10 water incident."
  },
  {
    id: "step_003_rainfall_support",
    title: "Rainfall supports flood hypothesis",
    source: "weather_feed",
    expectedObjectTypes: ["Signal", "CrisisClassification"],
    expectedStateDelta: "Urban flood becomes probable while water-main burst remains a competing lower-confidence hypothesis.",
    traceEventKind: "reason",
    visibleInDemo: true,
    scenarioTimeSeconds: 40,
    evidenceUse: "Initial classification and confidence scoring."
  },
  {
    id: "step_004_traffic_spike",
    title: "Traffic congestion spike",
    source: "traffic_feed",
    expectedObjectTypes: ["Signal", "SeverityAssessment"],
    expectedStateDelta: "Road impact and side-effect risk increase for the G-10 water incident.",
    traceEventKind: "reason",
    visibleInDemo: true,
    scenarioTimeSeconds: 60,
    evidenceUse: "Severity and traffic side-effect context."
  },
  {
    id: "step_005_heat_signal",
    title: "Early heat-stress signal",
    source: "citizen_social",
    expectedObjectTypes: ["Signal", "CrisisClassification"],
    expectedStateDelta: "Clinic/call subtype creates possible heat emergency concern.",
    traceEventKind: "observe",
    visibleInDemo: true,
    scenarioTimeSeconds: 80,
    evidenceUse: "False-negative or early low-confidence heat signal."
  },
  {
    id: "step_006_heat_escalation",
    title: "Heat index and vulnerability corroborate",
    source: "weather_feed",
    expectedObjectTypes: ["Signal", "SeverityAssessment", "ResourceInventorySnapshot"],
    expectedStateDelta: "Heat incident becomes a real active resource competitor using separate weather and vulnerability inputs.",
    traceEventKind: "decide",
    visibleInDemo: true,
    scenarioTimeSeconds: 100,
    evidenceUse: "Multi-crisis escalation and fifth-stream resource context."
  },
  {
    id: "step_007_utility_clue",
    title: "Utility clue suggests pipe leakage",
    source: "utility_report",
    expectedObjectTypes: ["Signal", "CrisisClassification"],
    expectedStateDelta: "Water-main burst confidence rises and verification is needed before recovery.",
    traceEventKind: "act",
    visibleInDemo: true,
    scenarioTimeSeconds: 160,
    evidenceUse: "Conflicting-signal hinge before mobile verification."
  },
  {
    id: "step_008_mobile_verification",
    title: "Mobile responder verifies pipe leakage",
    source: "field_responder",
    expectedObjectTypes: ["Signal", "CrisisClassification"],
    expectedStateDelta: "Accepted field evidence shifts G-10 classification toward water-main burst.",
    traceEventKind: "adapt",
    visibleInDemo: true,
    scenarioTimeSeconds: 180,
    evidenceUse: "Mobile-triggered false-positive flood recovery."
  },
  {
    id: "step_009_traffic_stale",
    title: "Traffic feed becomes stale",
    source: "traffic_feed",
    expectedObjectTypes: ["Signal"],
    expectedStateDelta: "Traffic source quality drops and later phases can apply cached traffic fallback.",
    traceEventKind: "evaluate",
    visibleInDemo: true,
    scenarioTimeSeconds: 220,
    evidenceUse: "Main degraded-mode proof anchor."
  },
  {
    id: "step_010_simulation_update",
    title: "Simulation updates after recovery",
    source: "scenario_control",
    expectedObjectTypes: ["Signal"],
    expectedStateDelta: "Static control input reserves the before/after simulation update point.",
    traceEventKind: "evaluate",
    visibleInDemo: true,
    scenarioTimeSeconds: 240,
    evidenceUse: "Future simulation fixture anchor only."
  },
  {
    id: "step_011_baseline_compare",
    title: "Same-input baseline comparison",
    source: "scenario_control",
    expectedObjectTypes: ["Signal"],
    expectedStateDelta: "Static control input reserves the same-input baseline comparison point.",
    traceEventKind: "evaluate",
    visibleInDemo: true,
    scenarioTimeSeconds: 255,
    evidenceUse: "Future baseline fixture anchor only."
  }
] as const satisfies readonly ScenarioStepRegistryEntry[];

const secondarySteps = [
  {
    id: "step_r01_duplicate_social_downweight",
    title: "Duplicate social signal downweight evidence",
    source: "citizen_social",
    expectedObjectTypes: ["Signal", "SignalCluster", "DataQualityStatus"],
    expectedStateDelta: "Duplicate signal is identified so it cannot inflate confidence.",
    traceEventKind: "evaluate",
    visibleInDemo: false,
    scenarioTimeSeconds: 300,
    evidenceUse: "Secondary robustness fixture for duplicate/downweight behavior."
  },
  {
    id: "step_r02_low_location_confidence",
    title: "Low-location-confidence evidence",
    source: "citizen_social",
    expectedObjectTypes: ["Signal", "DataQualityStatus", "FieldVerificationTask"],
    expectedStateDelta: "Location uncertainty caps confidence or triggers verification guidance.",
    traceEventKind: "evaluate",
    visibleInDemo: false,
    scenarioTimeSeconds: 320,
    evidenceUse: "Secondary robustness fixture for location-confidence handling."
  },
  {
    id: "step_r03_rate_limit_fallback",
    title: "Rate-limit or optional API fallback evidence",
    source: "traffic_feed",
    expectedObjectTypes: ["Signal", "DegradedModeEvent", "DataQualityStatus", "ActionLedgerEntry"],
    expectedStateDelta: "Cached or manual fallback guidance is reserved for later degraded-mode fixtures.",
    traceEventKind: "evaluate",
    visibleInDemo: false,
    scenarioTimeSeconds: 340,
    evidenceUse: "Secondary robustness fixture for unavailable or rate-limited source fallback."
  }
] as const satisfies readonly ScenarioStepRegistryEntry[];

export const scenarioStepRegistry = [...mainSteps, ...secondarySteps] as const satisfies readonly ScenarioStepRegistryEntry[];

export const canonicalScenarioStepIds = scenarioStepRegistry.map((step) => step.id);

const timelineTypeForStep = (stepId: PrefixedId<"scenarioStep">): ScenarioEventType => {
  switch (stepId) {
    case "step_002_social_cluster":
    case "step_r01_duplicate_social_downweight":
      return "signals_clustered";
    case "step_003_rainfall_support":
    case "step_005_heat_signal":
    case "step_007_utility_clue":
      return "classification_updated";
    case "step_004_traffic_spike":
    case "step_006_heat_escalation":
      return "severity_assessed";
    case "step_008_mobile_verification":
      return "incident_reclassified";
    case "step_009_traffic_stale":
    case "step_r03_rate_limit_fallback":
      return "degraded_mode_triggered";
    case "step_010_simulation_update":
      return "simulation_updated";
    case "step_011_baseline_compare":
      return "baseline_compared";
    default:
      return "signal_emitted";
  }
};

const objectRefsForStep = (stepId: PrefixedId<"scenarioStep">): ScenarioTimelineEvent["objectRefs"] => {
  switch (stepId) {
    case "step_001_social_water":
      return [{ type: "Signal", id: "sig_g10_social_001" }];
    case "step_002_social_cluster":
      return [
        { type: "Signal", id: "sig_g10_social_002" },
        { type: "SignalCluster", id: "clu_g10_water_001" }
      ];
    case "step_003_rainfall_support":
      return [
        { type: "Signal", id: "sig_weather_rain_001" },
        { type: "CrisisClassification", id: "cls_g10_water_001" }
      ];
    case "step_004_traffic_spike":
      return [
        { type: "Signal", id: "sig_traffic_g10_001" },
        { type: "SeverityAssessment", id: "sev_g10_water_001" }
      ];
    case "step_005_heat_signal":
      return [
        { type: "Signal", id: "sig_heat_clinic_001" },
        { type: "CrisisClassification", id: "cls_heat_zone_h_001" }
      ];
    case "step_006_heat_escalation":
      return [
        { type: "Signal", id: "sig_heat_index_001" },
        { type: "Signal", id: "sig_heat_vulnerability_001" },
        { type: "ResourceInventorySnapshot", id: "ris_step_006" },
        { type: "SeverityAssessment", id: "sev_heat_zone_h_001" },
        { type: "AllocationPlan", id: "plan_balanced_001" },
        { type: "PublicAlert", id: "alert_heat_stage_001" }
      ];
    case "step_007_utility_clue":
      return [
        { type: "Signal", id: "sig_utility_leak_001" },
        { type: "CrisisClassification", id: "cls_g10_water_002" },
        { type: "FieldVerificationTask", id: "task_verify_g10_water_001" },
        { type: "PublicAlert", id: "alert_g10_stage_001" }
      ];
    case "step_008_mobile_verification":
      return [
        { type: "Signal", id: "sig_field_verify_001" },
        { type: "FieldVerificationReport", id: "vr_g10_water_001" },
        { type: "CrisisClassification", id: "cls_g10_water_003" },
        { type: "AllocationPlan", id: "plan_recovery_001" },
        { type: "PublicAlert", id: "alert_g10_corrected_001" }
      ];
    case "step_009_traffic_stale":
      return [
        { type: "Signal", id: "sig_traffic_stale_001" },
        { type: "DegradedModeEvent", id: "deg_traffic_stale_001" },
        { type: "DataQualityStatus", id: "dqs_traffic_stale_001" }
      ];
    case "step_010_simulation_update":
      return [
        { type: "Signal", id: "sig_sim_control_001" },
        { type: "SimulationResult", id: "sim_after_recovery_001" }
      ];
    case "step_011_baseline_compare":
      return [
        { type: "Signal", id: "sig_baseline_control_001" },
        { type: "BaselineComparison", id: "base_rule_vs_dg_001" }
      ];
    case "step_r01_duplicate_social_downweight":
      return [
        { type: "Signal", id: "sig_r01_social_duplicate_001" },
        { type: "SignalCluster", id: "clu_g10_duplicate_001" },
        { type: "DataQualityStatus", id: "dqs_r01_duplicate_social_001" }
      ];
    case "step_r02_low_location_confidence":
      return [
        { type: "Signal", id: "sig_r02_low_location_001" },
        { type: "DataQualityStatus", id: "dqs_r02_low_location_001" }
      ];
    case "step_r03_rate_limit_fallback":
      return [
        { type: "Signal", id: "sig_r03_traffic_rate_limit_001" },
        { type: "DegradedModeEvent", id: "deg_r03_rate_limit_001" },
        { type: "DataQualityStatus", id: "dqs_r03_rate_limit_001" }
      ];
    default:
      return [];
  }
};

const eventIdForStep = (stepId: PrefixedId<"scenarioStep">): PrefixedId<"scenarioTimelineEvent"> =>
  `evt_${stepId.replace("step_", "")}` as PrefixedId<"scenarioTimelineEvent">;

const occurredAtForSeconds = (scenarioTimeSeconds: number): string => {
  const date = new Date(Date.UTC(2026, 4, 17, 9, 0, scenarioTimeSeconds));
  return date.toISOString().replace(".000Z", "Z");
};

const traceEventIdsForStep = (stepId: PrefixedId<"scenarioStep">): ScenarioTimelineEvent["traceEventIds"] => {
  switch (stepId) {
    case "step_002_social_cluster":
      return ["trace_signal_fusion_001"];
    case "step_003_rainfall_support":
      return ["trace_classification_initial_001"];
    case "step_004_traffic_spike":
      return ["trace_severity_water_001"];
    case "step_006_heat_escalation":
      return ["trace_heat_escalation_001", "trace_severity_heat_001", "trace_allocation_decision_001"];
    case "step_007_utility_clue":
      return ["trace_alert_sequence_001", "trace_verify_request_001"];
    case "step_008_mobile_verification":
      return ["trace_mobile_status_001", "trace_report_submit_001", "trace_recovery_001"];
    case "step_009_traffic_stale":
      return ["trace_degraded_traffic_001"];
    case "step_010_simulation_update":
      return ["trace_simulation_001"];
    case "step_011_baseline_compare":
      return ["trace_baseline_001"];
    case "step_r01_duplicate_social_downweight":
      return ["trace_duplicate_downweight_001"];
    case "step_r02_low_location_confidence":
      return ["trace_low_location_001"];
    case "step_r03_rate_limit_fallback":
      return ["trace_rate_limit_fallback_001"];
    default:
      return undefined;
  }
};

export const scenarioTimelineEvents = scenarioStepRegistry.map((step) => {
  const traceEventIds = traceEventIdsForStep(step.id);

  return {
    id: eventIdForStep(step.id),
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: step.id,
    type: timelineTypeForStep(step.id),
    occurredAt: occurredAtForSeconds(step.scenarioTimeSeconds ?? 0),
    scenarioTimeSeconds: step.scenarioTimeSeconds ?? 0,
    title: step.title,
    description: step.expectedStateDelta,
    source: step.source,
    objectRefs: objectRefsForStep(step.id),
    stateDeltaSummary: step.expectedStateDelta,
    visibleInDemo: step.visibleInDemo,
    synthetic: true,
    manualControlLabel: step.visibleInDemo ? `Advance: ${step.title}` : `Evidence only: ${step.title}`,
    ...(traceEventIds ? { traceEventIds } : {})
  };
}) as readonly ScenarioTimelineEvent[];
