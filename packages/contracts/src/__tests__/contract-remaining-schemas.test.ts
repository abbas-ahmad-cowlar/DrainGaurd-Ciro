import {
  AgentOutputSchema,
  AgentRunSchema,
  AgentTraceEventSchema,
  BaselineComparisonSchema,
  CandidatePlanScoreSchema,
  DashboardViewModelSchema,
  DataQualityStatusSchema,
  DegradedModeEventSchema,
  MobileViewModelSchema,
  ResourceAssignmentSchema,
  ResourceInventorySnapshotSchema,
  ScenarioTimelineEventSchema,
  SimulationResultSchema,
  ZoneRiskProfileSchema,
  ZoneSchema,
  assertNoProhibitedPersonalData,
  hasProhibitedPersonalData,
  validateFixtureSet
} from "../index.js";

const assert = (condition: unknown, message: string): void => {
  if (!condition) {
    throw new Error(message);
  }
};

const assertEqual = <T>(actual: T, expected: T, message: string): void => {
  if (actual !== expected) {
    throw new Error(`${message}: expected ${String(expected)}, received ${String(actual)}`);
  }
};

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

const assertParses = <T>(schema: { readonly parse: (input: unknown) => T }, input: unknown, message: string): T => {
  const parsed = schema.parse(input);
  assert(parsed, message);
  return parsed;
};

const assertRejected = (schema: { readonly safeParse: (input: unknown) => { readonly success: boolean } }, input: unknown, message: string): void => {
  assert(!schema.safeParse(input).success, message);
};

const metricSet = {
  responseTimeMinutes: 28,
  congestionIndex: 78,
  affectedPopulation: 2050,
  affectedRadiusMeters: 1200,
  severityScore: 70,
  resourceUtilizationPct: 88,
  alertSideEffectRiskScore: 72,
  correctionTimeMinutes: 45,
  heatVulnerabilityCoveragePct: 40
};

const simulationResult = {
  id: "sim_after_recovery_001",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_010_simulation_update",
  createdAt: "2026-05-17T09:04:10Z",
  incidentIds: ["inc_g10_water_001", "inc_heat_zone_h_001"],
  inputPlanId: "plan_recovery_001",
  actionLedgerEntryIds: ["act_release_rescue_001", "act_alert_correct_001"],
  modelLabel: "scenario_estimate_v1",
  beforeMetrics: metricSet,
  afterMetrics: { ...metricSet, responseTimeMinutes: 18, congestionIndex: 54, heatVulnerabilityCoveragePct: 84 },
  deltaMetrics: { responseTimeMinutes: -10, congestionIndex: -24, heatVulnerabilityCoveragePct: 44 },
  assumptions: ["Utility crew becomes primary after field verification.", "Heat outreach remains protected."],
  estimated: true,
  synthetic: true,
  baselineComparisonId: "base_rule_vs_dg_001",
  traceEventId: "trace_simulation_001",
  agentOutputId: "out_simulation_001",
  metricComputationProvenance: "antigravity_reviewed_helper_computed"
};

const baselineComparison = {
  id: "base_rule_vs_dg_001",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_011_baseline_compare",
  createdAt: "2026-05-17T09:04:35Z",
  baselineName: "rule_based_threshold_v1",
  sameInputSignalIds: ["sig_g10_social_001", "sig_field_verify_001"],
  sameResourceIds: ["res_rescue_01", "res_utility_01"],
  sameZoneIds: ["zone_g10_service_road", "zone_h_synthetic_heat"],
  agentPlanId: "plan_recovery_001",
  baselinePlanSummary: "Threshold baseline waits for manual review.",
  drainguardPlanSummary: "DrainGuard replans immediately after mobile verification.",
  metricComparison: {
    responseTimeMinutes: { baseline: 28, drainguard: 18 },
    congestionIndex: { baseline: 78, drainguard: 54 },
    resourceUtilizationPct: { baseline: 88, drainguard: 72 },
    heatVulnerabilityCoveragePct: { baseline: 40, drainguard: 84 },
    alertSideEffectRiskScore: { baseline: 72, drainguard: 34 },
    correctionTimeMinutes: { baseline: 45, drainguard: 8 }
  },
  fairnessNotes: [
    "Both systems use the same signals and resources.",
    "Both systems receive the field verification signal at step_008_mobile_verification; DrainGuard replans immediately."
  ],
  synthetic: true,
  simulationResultId: "sim_after_recovery_001",
  traceEventId: "trace_baseline_001",
  agentOutputId: "out_baseline_001"
};

const degradedModeEvent = {
  id: "deg_traffic_stale_001",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_009_traffic_stale",
  createdAt: "2026-05-17T09:03:50Z",
  source: "traffic_feed",
  eventType: "stale_data",
  affectedSignalIds: ["sig_traffic_g10_001"],
  severity: "warning",
  fallbackMode: "conservative_alerting",
  confidenceImpactScore: -12,
  userVisibleMessage: "Traffic feed stale. Using cached traffic plus field reports.",
  traceEventId: "trace_degraded_traffic_001",
  synthetic: true,
  relatedIncidentIds: ["inc_g10_water_001"],
  actionLedgerEntryId: "act_degraded_fallback_001"
};

const dataQualityStatus = {
  id: "dqs_traffic_stale_001",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_009_traffic_stale",
  source: "traffic_feed",
  status: "stale",
  affectedSignalIds: ["sig_traffic_g10_001"],
  confidenceImpactScore: -12,
  sourceDataQualityScore: 88,
  fallbackMode: "conservative_alerting",
  userVisibleMessage: "Traffic source quality reduced.",
  traceEventId: "trace_degraded_traffic_001",
  synthetic: true
};

assertEqual(assertParses(SimulationResultSchema, simulationResult, "simulation parses").estimated, true, "SimulationResultSchema keeps estimated label");
assertRejected(SimulationResultSchema, { ...simulationResult, estimated: false }, "SimulationResultSchema rejects non-estimated outcome claims");
assertRejected(SimulationResultSchema, { ...simulationResult, beforeMetrics: { ...metricSet, severityScore: 101 } }, "SimulationResultSchema rejects invalid metric scores");
assertEqual(assertParses(BaselineComparisonSchema, baselineComparison, "baseline parses").baselineName, "rule_based_threshold_v1", "BaselineComparisonSchema keeps fair baseline name");
assertRejected(BaselineComparisonSchema, { ...baselineComparison, sameInputSignalIds: [] }, "BaselineComparisonSchema requires same-input signal ids");
assertRejected(BaselineComparisonSchema, { ...baselineComparison, metricComparison: { unknownMetric: { baseline: 1, drainguard: 2 } } }, "BaselineComparisonSchema rejects unknown metric names");
assertEqual(assertParses(DegradedModeEventSchema, degradedModeEvent, "degraded event parses").fallbackMode, "conservative_alerting", "DegradedModeEventSchema parses fallback mode");
assertRejected(DegradedModeEventSchema, { ...degradedModeEvent, confidenceImpactScore: 10 }, "DegradedModeEventSchema rejects positive confidence impact");
assertEqual(assertParses(DataQualityStatusSchema, dataQualityStatus, "data quality parses").sourceDataQualityScore, 88, "DataQualityStatusSchema keeps derived source quality score");
assertRejected(DataQualityStatusSchema, { ...dataQualityStatus, sourceDataQualityScore: 89 }, "DataQualityStatusSchema rejects source quality score drift");

const agentRun = {
  id: "run_recovery_001",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepIds: ["step_008_mobile_verification"],
  agentName: "verification_recovery_robustness",
  startedAt: "2026-05-17T09:03:20Z",
  completedAt: "2026-05-17T09:03:24Z",
  status: "succeeded",
  inputObjectRefs: [{ type: "FieldVerificationReport", id: "vr_g10_water_001" }],
  outputObjectRefs: [{ type: "ActionLedgerEntry", id: "act_release_rescue_001" }],
  toolCallRefs: [{ name: "updateIncidentState", id: "tool_recovery_state_001" }],
  rawTraceRef: "evidence/traces/run_recovery_001.json",
  durationMs: 4200,
  agentCallCount: 1,
  optionalApiCallCount: 0,
  estimatedCostUsd: 0.03,
  measurementType: "estimated",
  provenance: "antigravity_generated",
  synthetic: true,
  traceEventIds: ["trace_recovery_001"],
  agentOutputIds: ["out_recovery_001"]
};

const plannedAgentRun = {
  ...agentRun,
  id: "run_signal_fusion_planned_001",
  scenarioStepIds: ["step_002_social_cluster"],
  agentName: "signal_fusion",
  status: "planned",
  outputObjectRefs: [],
  toolCallRefs: [],
  rawTraceRef: undefined,
  durationMs: 0,
  agentCallCount: 0,
  estimatedCostUsd: 0,
  measurementType: "assumed"
};

const signalFusionOutput = {
  id: "out_signal_fusion_001",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_002_social_cluster",
  agentRunId: "run_signal_fusion_001",
  outputType: "signal_fusion",
  summary: "Cluster G-10 reports and record duplicate/downweight data quality.",
  stateDeltaRefs: [
    { type: "Signal", id: "sig_g10_social_001" },
    { type: "SignalCluster", id: "clu_g10_water_001" },
    { type: "DataQualityStatus", id: "dqs_duplicate_social_001" }
  ],
  actionLedgerEntryIds: [],
  traceEventIds: ["trace_signal_fusion_001"],
  provenance: "antigravity_generated",
  synthetic: true,
  toolCallRefs: [{ name: "clusterSignals", id: "tool_signal_cluster_001" }]
};

const agentTraceEvent = {
  id: "trace_signal_fusion_001",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_002_social_cluster",
  agentRunId: "run_signal_fusion_001",
  occurredAt: "2026-05-17T09:00:25Z",
  agentName: "signal_fusion",
  eventKind: "observe",
  inputSignalIds: ["sig_g10_social_001"],
  incidentIds: ["inc_g10_water_001"],
  summary: "Signal Fusion clusters early G-10 water reports.",
  decision: "Create a cluster and record source-quality caveats before classification.",
  provenance: "antigravity_generated",
  outputObjectRefs: signalFusionOutput.stateDeltaRefs,
  agentOutputIds: ["out_signal_fusion_001"],
  exportable: true,
  synthetic: true,
  toolCallRefs: [{ name: "clusterSignals", id: "tool_signal_cluster_001" }]
};

assertEqual(assertParses(AgentRunSchema, agentRun, "agent run parses").provenance, "antigravity_generated", "AgentRunSchema supports live Antigravity provenance");
assertEqual(assertParses(AgentRunSchema, plannedAgentRun, "planned run parses").status, "planned", "AgentRunSchema supports planned no-evidence state without raw trace refs");
assertEqual(
  assertParses(AgentRunSchema, { ...agentRun, id: "run_capture_001", status: "captured_replay", provenance: "captured_replay", rawTraceRef: "evidence/traces/run_capture_001.json" }, "captured replay run parses").status,
  "captured_replay",
  "AgentRunSchema supports captured replay evidence"
);
assertEqual(
  assertParses(
    AgentRunSchema,
    {
      ...plannedAgentRun,
      id: "run_test_executor_001",
      status: "succeeded",
      provenance: "deterministic_helper",
      outputObjectRefs: [{ type: "AgentOutput", id: "out_test_executor_001" }],
      testOnly: true,
      demoEvidenceEligible: false
    },
    "test-only executor run parses"
  ).demoEvidenceEligible,
  false,
  "AgentRunSchema supports test-only executor records that cannot become demo evidence"
);
assertRejected(
  AgentRunSchema,
  { ...plannedAgentRun, id: "run_test_executor_bad_001", status: "succeeded", provenance: "deterministic_helper", testOnly: true, demoEvidenceEligible: true },
  "AgentRunSchema rejects test-only executor records marked demo-eligible"
);
assertEqual(
  assertParses(
    AgentRunSchema,
    { ...plannedAgentRun, id: "run_blocked_no_evidence_001", status: "failed", errorSummary: "Live Antigravity evidence unavailable.", evidenceBlockedReason: "No live or captured replay evidence has been approved." },
    "blocked no-evidence run parses"
  ).status,
  "failed",
  "AgentRunSchema supports blocked/no-evidence records without creating trace evidence"
);
assertEqual(
  assertParses(
    AgentRunSchema,
    {
      ...agentRun,
      id: "run_reason_only_001",
      outputObjectRefs: [],
      toolCallRefs: [],
      rawTraceRef: "evidence/traces/run_reason_only_001.json",
      noToolCallReason: "Reason-only evaluation; no external or state-changing action was performed."
    },
    "reason-only no-tool run parses"
  ).noToolCallReason,
  "Reason-only evaluation; no external or state-changing action was performed.",
  "AgentRunSchema permits noToolCallReason only for non-state-changing evidence"
);
assertRejected(AgentRunSchema, { ...agentRun, toolCallRefs: [], noToolCallReason: undefined }, "AgentRunSchema rejects state-changing succeeded Antigravity run without tool refs");
assertRejected(AgentRunSchema, { ...agentRun, toolCallRefs: [], noToolCallReason: "No tool needed." }, "AgentRunSchema rejects noToolCallReason on state-changing runs");
assertRejected(AgentRunSchema, { ...agentRun, rawTraceRef: "fake/run_recovery_001.json" }, "AgentRunSchema rejects fake raw trace refs");
assertEqual(assertParses(AgentOutputSchema, signalFusionOutput, "signal fusion output parses").outputType, "signal_fusion", "AgentOutputSchema supports signal_fusion output type");
assertEqual(
  assertParses(
    AgentOutputSchema,
    {
      ...signalFusionOutput,
      id: "out_test_executor_001",
      outputType: "classification",
      stateDeltaRefs: [{ type: "CrisisClassification", id: "cls_g10_water_002" }],
      provenance: "deterministic_helper",
      testOnly: true,
      demoEvidenceEligible: false,
      toolCallRefs: []
    },
    "test-only output parses"
  ).demoEvidenceEligible,
  false,
  "AgentOutputSchema supports test-only outputs that cannot become demo evidence"
);
assertRejected(
  AgentOutputSchema,
  { ...signalFusionOutput, id: "out_test_executor_bad_001", provenance: "deterministic_helper", testOnly: true, demoEvidenceEligible: true },
  "AgentOutputSchema rejects test-only outputs marked demo-eligible"
);
assertRejected(AgentOutputSchema, { ...signalFusionOutput, stateDeltaRefs: [{ type: "CrisisClassification", id: "cls_g10_water_001" }] }, "AgentOutputSchema rejects signal_fusion classification state deltas");
assertEqual(assertParses(AgentTraceEventSchema, agentTraceEvent, "agent trace parses").eventKind, "observe", "AgentTraceEventSchema parses judge-readable trace event");
assertRejected(AgentTraceEventSchema, { ...agentTraceEvent, exportable: false }, "AgentTraceEventSchema rejects non-exportable Antigravity demo evidence");

const scenarioTimelineEvent = {
  id: "evt_008_mobile_verification",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_008_mobile_verification",
  type: "verification_report_submitted",
  occurredAt: "2026-05-17T09:03:18Z",
  scenarioTimeSeconds: 180,
  title: "Responder verifies pipe leakage",
  description: "Mobile report confirms shallow localized water and visible pipe leakage.",
  source: "field_responder",
  objectRefs: [{ type: "FieldVerificationReport", id: "vr_g10_water_001" }],
  stateDeltaSummary: "Water-main confidence rises and recovery workflow begins.",
  visibleInDemo: true,
  synthetic: true,
  manualControlLabel: "Submit mobile verification",
  traceEventIds: ["trace_report_submit_001", "trace_recovery_001"]
};

const zone = {
  id: "zone_g10_service_road",
  scenarioRunId: "sr_dg_demo_001",
  label: "G-10 service road",
  zoneType: "water_incident",
  adjacentZoneIds: ["zone_g10_corridor"],
  approximateLocation: { label: "Synthetic G-10 demo anchor", lat: 33.6844, lng: 73.0321 },
  synthetic: true,
  riskProfileId: "zrp_g10_service_road"
};

const zoneRiskProfile = {
  id: "zrp_g10_service_road",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_004_traffic_spike",
  zoneId: "zone_g10_service_road",
  riskLevel: "high",
  roadCapacityScore: 48,
  affectedPopulationEstimate: 850,
  alertPriority: 1,
  corridorCriticalityScore: 72,
  vulnerabilityScore: 54,
  riskFactors: ["Synthetic road capacity reduced by water accumulation."],
  synthetic: true
};

const resourceInventorySnapshot = {
  id: "ris_step_006",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_006_heat_escalation",
  createdAt: "2026-05-17T09:02:00Z",
  resourceIds: ["res_rescue_01", "res_utility_01"],
  availableCountsByType: { rescue_team: 1, utility_crew: 1 },
  assignedCountsByType: { rescue_team: 0, utility_crew: 0 },
  constrainedResourceTypes: ["rescue_team", "utility_crew"],
  synthetic: true
};

const resourceAssignment = {
  id: "ra_utility_g10_001",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_008_mobile_verification",
  resourceAllocationId: "alloc_recovery_utility_01",
  resourceId: "res_utility_01",
  incidentId: "inc_g10_water_001",
  assignmentSummary: "Utility crew primary for suspected water-main burst.",
  etaMinutes: 12,
  status: "assigned",
  traceEventId: "trace_recovery_001",
  synthetic: true
};

const candidatePlanScore = {
  id: "cps_recovery_001",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_011_baseline_compare",
  planId: "plan_recovery_001",
  totalScore: 84,
  scoreFactors: {
    impactReductionScore: 82,
    responseTimeScore: 78,
    vulnerabilityCoverageScore: 88,
    resourceScarcityFitScore: 85,
    confidenceRiskManagementScore: 90,
    sideEffectRiskReductionScore: 80,
    roadAccessFeasibilityScore: 75
  },
  factorRationales: {
    impactReductionScore: "Targets utility repair and keeps heat coverage.",
    responseTimeScore: "Uses nearby utility crew and traffic support.",
    vulnerabilityCoverageScore: "Protects the heat-zone outreach unit.",
    resourceScarcityFitScore: "Avoids overcommitting rescue capacity.",
    confidenceRiskManagementScore: "Uses accepted field verification.",
    sideEffectRiskReductionScore: "Narrows public alert scope.",
    roadAccessFeasibilityScore: "Keeps traffic police on the impacted corridor."
  },
  sameInputBasis: true,
  traceEventId: "trace_baseline_001",
  synthetic: true
};

const dashboardViewModel = {
  scenarioRunId: "sr_dg_demo_001",
  generatedAt: "2026-05-17T09:04:45Z",
  currentStepId: "step_011_baseline_compare",
  syntheticDataLabel: "Synthetic demo data",
  operations: {
    incidentIds: ["inc_g10_water_001"],
    activeZoneIds: ["zone_g10_service_road"],
    resourceIds: ["res_utility_01"],
    degradedModeEventIds: ["deg_traffic_stale_001"]
  },
  decisions: {
    selectedPlanId: "plan_recovery_001",
    candidatePlanIds: ["plan_recovery_001"],
    publicAlertIds: ["alert_g10_corrected_001"],
    stakeholderMessageIds: ["msg_utility_001"],
    actionLedgerEntryIds: ["act_release_rescue_001"]
  },
  evidence: {
    simulationResultId: "sim_after_recovery_001",
    baselineComparisonId: "base_rule_vs_dg_001",
    traceEventIds: ["trace_recovery_001"]
  },
  banners: [{ type: "synthetic_data", message: "Synthetic demo data only." }],
  demoControls: [{ label: "Show baseline comparison", eventType: "baseline_compared" }]
};

const mobileViewModel = {
  scenarioRunId: "sr_dg_demo_001",
  generatedAt: "2026-05-17T09:03:35Z",
  responderId: "resp_field_01",
  syntheticDataLabel: "Synthetic demo data",
  assignmentFeed: [
    {
      taskId: "task_verify_g10_water_001",
      incidentId: "inc_g10_water_001",
      resourceAssignmentId: "ra_utility_g10_001",
      title: "Verify G-10 water source",
      status: "submitted",
      severityLevel: "high",
      etaMinutes: 6
    }
  ],
  activeTask: { taskId: "task_verify_g10_water_001", requiredEvidence: ["waterDepthCm", "waterSource"] },
  incidentDetail: {
    incidentId: "inc_g10_water_001",
    primaryCrisisType: "water_main_burst",
    status: "reclassified_or_confirmed",
    classificationId: "cls_g10_water_003",
    severityAssessmentId: "sev_g10_water_003"
  },
  messagePreview: [{ messageId: "msg_utility_001", stakeholderType: "water_utility", title: "Utility repair escalation for G-10" }],
  degradedNotices: [{ degradedModeEventId: "deg_traffic_stale_001", message: "Traffic feed stale." }],
  postSubmitResult: { summary: "Report accepted. Incident reclassified and response plan updated.", traceEventId: "trace_recovery_001" },
  localSyncStatus: "synced"
};

assertEqual(assertParses(ScenarioTimelineEventSchema, scenarioTimelineEvent, "scenario timeline parses").manualControlLabel, "Submit mobile verification", "ScenarioTimelineEventSchema supports manual control labels");
assertRejected(ScenarioTimelineEventSchema, { ...scenarioTimelineEvent, objectRefs: [{ type: "Signal", id: "inc_wrong" }] }, "ScenarioTimelineEventSchema rejects object ref id drift");
assertEqual(assertParses(ZoneSchema, zone, "zone parses").zoneType, "water_incident", "ZoneSchema parses scenario-bounded zone");
assertRejected(ZoneSchema, { ...zone, zoneType: "citywide" }, "ZoneSchema rejects citywide zone model");
assertEqual(assertParses(ZoneRiskProfileSchema, zoneRiskProfile, "zone risk parses").riskLevel, "high", "ZoneRiskProfileSchema parses severity-style risk level");
assertEqual(assertParses(ResourceInventorySnapshotSchema, resourceInventorySnapshot, "resource inventory parses").resourceIds.length, 2, "ResourceInventorySnapshotSchema parses resource pool snapshot");
assertRejected(ResourceInventorySnapshotSchema, { ...resourceInventorySnapshot, availableCountsByType: { drone: 1 } }, "ResourceInventorySnapshotSchema rejects unapproved resource type counts");
assertEqual(assertParses(ResourceAssignmentSchema, resourceAssignment, "resource assignment parses").status, "assigned", "ResourceAssignmentSchema parses compact assignment row");
assertEqual(assertParses(CandidatePlanScoreSchema, candidatePlanScore, "candidate plan score parses").sameInputBasis, true, "CandidatePlanScoreSchema requires same-input basis");
assertEqual(assertParses(DashboardViewModelSchema, dashboardViewModel, "dashboard view model parses").currentStepId, "step_011_baseline_compare", "DashboardViewModelSchema keeps ID-heavy evidence refs");
assertRejected(DashboardViewModelSchema, { ...dashboardViewModel, citywideSearch: true }, "DashboardViewModelSchema rejects production dashboard fields");
assertEqual(assertParses(MobileViewModelSchema, mobileViewModel, "mobile view model parses").responderId, "resp_field_01", "MobileViewModelSchema keeps responder-centered view");
assertRejected(MobileViewModelSchema, { ...mobileViewModel, assignmentFeed: [{ incidentId: "inc_g10_water_001", title: "Missing task" }] }, "MobileViewModelSchema rejects assignment rows without task refs");

assert(!hasProhibitedPersonalData("Synthetic report near G-10 service road."), "synthetic operational label is allowed");
assert(hasProhibitedPersonalData("Call Ali at +92 300 1234567 or @real_handle."), "obvious personal data patterns are detected");
assertNoProhibitedPersonalData("Synthetic clinic/call report for aggregate heat symptoms.", "safeText");

const fixtureValidation = validateFixtureSet({
  scenarioTimelineEvents: [
    {
      ...scenarioTimelineEvent,
      id: "evt_002_social_cluster",
      scenarioStepId: "step_002_social_cluster",
      type: "signals_clustered",
      source: "citizen_social",
      objectRefs: [
        { type: "Signal", id: "sig_g10_social_001" },
        { type: "SignalCluster", id: "clu_g10_water_001" },
        { type: "DataQualityStatus", id: "dqs_duplicate_social_001" }
      ],
      traceEventIds: ["trace_signal_fusion_001"]
    }
  ],
  agentRuns: [
    {
      ...plannedAgentRun,
      id: "run_signal_fusion_001",
      traceEventIds: ["trace_signal_fusion_001"],
      agentOutputIds: ["out_signal_fusion_001"]
    }
  ],
  agentOutputs: [signalFusionOutput],
  agentTraceEvents: [agentTraceEvent],
  dataQualityStatuses: [
    {
      ...dataQualityStatus,
      id: "dqs_duplicate_social_001",
      scenarioStepId: "step_002_social_cluster",
      status: "duplicate",
      fallbackMode: "downweight_duplicates",
      traceEventId: "trace_signal_fusion_001"
    }
  ]
});

assert(fixtureValidation.success, `validateFixtureSet accepts linked planned contract collections: ${JSON.stringify(fixtureValidation)}`);

const invalidFixtureSet = validateFixtureSet({
  scenarioTimelineEvents: [scenarioTimelineEvent],
  agentRuns: [{ ...plannedAgentRun, id: "run_signal_fusion_001" }],
  agentOutputs: [{ ...signalFusionOutput, stateDeltaRefs: [{ type: "DataQualityStatus", id: "dqs_missing_001" }] }],
  agentTraceEvents: [agentTraceEvent],
  dataQualityStatuses: []
});

assert(!invalidFixtureSet.success, "validateFixtureSet rejects dangling object refs");

const unsafeFixtureSet = validateFixtureSet({
  scenarioTimelineEvents: [{ ...scenarioTimelineEvent, description: "Contact +92 300 1234567 for private household details." }]
});

assert(!unsafeFixtureSet.success, "validateFixtureSet applies synthetic safety checks to fixture text");

const fakeTraceRefFixtureSet = validateFixtureSet({
  agentRuns: [{ ...plannedAgentRun, rawTraceRef: "evidence/traces/not_real_yet.json" }]
});

assert(!fakeTraceRefFixtureSet.success, "validateFixtureSet rejects planned evidence records with raw trace refs");
