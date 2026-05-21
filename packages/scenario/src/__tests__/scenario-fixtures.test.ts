import {
  SIGNAL_SOURCES,
  validateFixtureSet,
  type CrisisClassification,
  type ActionLedgerEntry,
  type AgentOutput,
  type AgentRun,
  type AgentTraceEvent,
  type AllocationPlan,
  type BaselineComparison,
  type CandidatePlanScore,
  type DataQualityStatus,
  type DegradedModeEvent,
  type FieldVerificationReport,
  type FieldVerificationTask,
  type Incident,
  type PublicAlert,
  type Resource,
  type ResourceAllocation,
  type ResourceAssignment,
  type ResourceInventorySnapshot,
  type ResponderStatusUpdate,
  type ScenarioTimelineEvent,
  type SeverityAssessment,
  type SimulationResult,
  type Signal,
  type SignalCluster,
  type StakeholderMessage,
  type Zone,
  type ZoneRiskProfile
} from "@drainguard/contracts";
import {
  actionLedgerFixtures,
  agentOutputFixtures,
  agentRunFixtures,
  agentTraceEventFixtures,
  allocationPlanFixtures,
  baselineComparisonFixtures,
  canonicalScenarioRun,
  canonicalScenarioStepIds,
  candidatePlanScoreFixtures,
  classificationFixtures,
  dataQualityStatusFixtures,
  degradedModeEventFixtures,
  fieldVerificationReportFixtures,
  fieldVerificationTaskFixtures,
  fullScenarioFixtureSet,
  incidentFixtures,
  publicAlertFixtures,
  resourceAllocationFixtures,
  resourceAssignmentFixtures,
  resourceInventorySnapshots,
  resourceFixtures,
  responderStatusUpdateFixtures,
  scenarioStepRegistry,
  scenarioTimelineEvents,
  severityFixtures,
  simulationResultFixtures,
  signalClusterFixtures,
  signalFixtures,
  stakeholderMessageFixtures,
  validateFullScenarioFixtureSet,
  waterClassificationHistory,
  zoneRiskProfileFixtures,
  zoneFixtures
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

const assertDeepEqual = (actual: readonly unknown[], expected: readonly unknown[], message: string): void => {
  assertEqual(JSON.stringify(actual), JSON.stringify(expected), message);
};

const ids = <T extends { readonly id: string }>(items: readonly T[]): readonly string[] => items.map((item) => item.id);
const asRecords = <T>(items: readonly T[]): readonly Record<string, unknown>[] => items as readonly unknown[] as readonly Record<string, unknown>[];
const byId = <T extends { readonly id: string }>(items: readonly T[], id: string): T | undefined => items.find((item) => item.id === id);

const requiredMainStepIds = [
  "step_001_social_water",
  "step_002_social_cluster",
  "step_003_rainfall_support",
  "step_004_traffic_spike",
  "step_005_heat_signal",
  "step_006_heat_escalation",
  "step_007_utility_clue",
  "step_008_mobile_verification",
  "step_009_traffic_stale",
  "step_010_simulation_update",
  "step_011_baseline_compare"
] as const;

const requiredSecondaryStepIds = [
  "step_r01_duplicate_social_downweight",
  "step_r02_low_location_confidence",
  "step_r03_rate_limit_fallback"
] as const;

const allRequiredStepIds = [...requiredMainStepIds, ...requiredSecondaryStepIds] as const;

assertEqual(canonicalScenarioRun.id, "sr_dg_demo_001", "canonical scenario run id is fixed");
assert(canonicalScenarioRun.synthetic, "canonical scenario run is synthetic");
assertDeepEqual(canonicalScenarioStepIds, allRequiredStepIds, "canonical scenario step ids include all main and secondary ids in order");
assertDeepEqual(
  scenarioStepRegistry.map((step) => step.id),
  allRequiredStepIds,
  "step registry contains exactly the approved ids"
);
assertEqual(new Set(canonicalScenarioStepIds).size, canonicalScenarioStepIds.length, "scenario step ids are unique");

const timelineStepIds = scenarioTimelineEvents.map((event: ScenarioTimelineEvent) => event.scenarioStepId);
assertDeepEqual(timelineStepIds, allRequiredStepIds, "timeline events cover all main and secondary fixture step ids");
for (const event of scenarioTimelineEvents) {
  assertEqual(event.scenarioRunId, "sr_dg_demo_001", `${event.scenarioStepId} uses canonical scenario run`);
  assert(event.objectRefs.length > 0, `${event.scenarioStepId} records expected object refs`);
}
for (const stepId of requiredMainStepIds) {
  const event = scenarioTimelineEvents.find((candidate) => candidate.scenarioStepId === stepId);
  assert(event?.visibleInDemo, `${stepId} is visible in the demo timeline`);
}

const heatEscalationTimelineEvent = scenarioTimelineEvents.find((event) => event.scenarioStepId === "step_006_heat_escalation");
assert(heatEscalationTimelineEvent, "step_006_heat_escalation timeline event exists");
assertEqual(heatEscalationTimelineEvent?.source, "weather_feed", "step_006_heat_escalation uses one ScenarioTimelineEvent source");

const secondarySteps = scenarioStepRegistry.filter((step) => requiredSecondaryStepIds.includes(step.id as (typeof requiredSecondaryStepIds)[number]));
assertEqual(secondarySteps.length, requiredSecondaryStepIds.length, "secondary robustness registry entries exist");
for (const step of secondarySteps) {
  assertEqual(step.visibleInDemo, false, `${step.id} is evidence-only`);
  assert(step.evidenceUse.length > 0, `${step.id} describes evidence use`);
}

const fixtureValidation = validateFixtureSet({
  scenarioTimelineEvents: asRecords(scenarioTimelineEvents),
  signals: asRecords(signalFixtures),
  signalClusters: asRecords(signalClusterFixtures),
  incidents: asRecords(incidentFixtures),
  classifications: asRecords(classificationFixtures),
  severityAssessments: asRecords(severityFixtures),
  resources: asRecords(resourceFixtures),
  resourceInventorySnapshots: asRecords(resourceInventorySnapshots),
  zones: asRecords(zoneFixtures),
  zoneRiskProfiles: asRecords(zoneRiskProfileFixtures)
});
assert(fixtureValidation.success, `created scenario fixture subset validates: ${JSON.stringify(fixtureValidation)}`);

const completeFixtureValidation = validateFullScenarioFixtureSet();
assert(completeFixtureValidation.success, `complete scenario fixture set validates: ${JSON.stringify(completeFixtureValidation)}`);
assert(fullScenarioFixtureSet.scenarioRun.id === canonicalScenarioRun.id, "full fixture set includes canonical run");
assertDeepEqual(ids(fullScenarioFixtureSet.allocationPlans), ids(allocationPlanFixtures), "full fixture set exports allocation plans");
assertDeepEqual(ids(fullScenarioFixtureSet.agentTraceEvents), ids(agentTraceEventFixtures), "full fixture set exports planned trace events");

assertDeepEqual(
  ids(zoneFixtures),
  [
    "zone_g10_service_road",
    "zone_h_synthetic_heat",
    "zone_utility_depot",
    "zone_command_center",
    "zone_g10_corridor",
    "zone_g10_low_risk"
  ],
  "zone fixtures cover required scenario geography"
);
for (const zone of zoneFixtures as readonly Zone[]) {
  assert(zone.synthetic, `${zone.id} is synthetic`);
  assert(!/house|home|flat|apartment/i.test(zone.approximateLocation.label), `${zone.id} avoids exact private location labels`);
}
for (const risk of zoneRiskProfileFixtures as readonly ZoneRiskProfile[]) {
  assert(zoneFixtures.some((zone) => zone.id === risk.zoneId), `${risk.id} references a known zone`);
}

assertDeepEqual(
  ids(resourceFixtures),
  ["res_rescue_01", "res_rescue_02", "res_medical_01", "res_medical_02", "res_traffic_01", "res_traffic_02", "res_utility_01", "res_water_01"],
  "resource inventory uses only the approved fixed pool"
);
for (const resource of resourceFixtures as readonly Resource[]) {
  assert(["rescue_team", "medical_outreach", "traffic_police", "utility_crew", "water_tanker"].includes(resource.resourceType), `${resource.id} uses an approved resource type`);
  assert(resource.synthetic, `${resource.id} is synthetic`);
}
const inventory = resourceInventorySnapshots[0] as ResourceInventorySnapshot | undefined;
assert(inventory, "resource inventory snapshot exists");
assertEqual(inventory?.scenarioStepId, "step_006_heat_escalation", "resource inventory snapshot is tied to the allocation-ready heat escalation step");
assertDeepEqual(inventory?.resourceIds ?? [], ids(resourceFixtures), "resource inventory snapshot covers every fixed resource");

const representedSources = new Set((signalFixtures as readonly Signal[]).map((signal) => signal.source));
for (const source of ["citizen_social", "weather_feed", "traffic_feed", "utility_report", "field_responder", "vulnerability_profile", "drain_risk_map", "resource_inventory", "scenario_control"] as const) {
  assert(representedSources.has(source), `${source} provenance is represented`);
}
assert(!representedSources.has("optional_real_weather"), "fixture subset does not depend on optional real weather");
assert(SIGNAL_SOURCES.includes("citizen_social"), "contract signal sources are imported from @drainguard/contracts");

const heatClinicSignal = (signalFixtures as readonly Signal[]).find((signal) => signal.scenarioStepId === "step_005_heat_signal");
assert(heatClinicSignal, "step_005_heat_signal exists");
assertEqual(heatClinicSignal?.source, "citizen_social", "step_005_heat_signal uses citizen_social source");
assertEqual(heatClinicSignal?.sourceLabel, "Synthetic clinic/call report", "step_005_heat_signal uses required source label");
assertEqual(heatClinicSignal?.payload.signalSubtype, "clinic_call", "clinic_call stays in payload subtype");

const heatEscalationSignals = (signalFixtures as readonly Signal[]).filter((signal) => signal.scenarioStepId === "step_006_heat_escalation");
assert(heatEscalationSignals.some((signal) => signal.source === "weather_feed"), "step_006_heat_escalation includes separate weather signal");
assert(heatEscalationSignals.some((signal) => signal.source === "vulnerability_profile"), "step_006_heat_escalation includes separate vulnerability signal");
assert(heatEscalationSignals.some((signal) => signal.source === "resource_inventory"), "step_006_heat_escalation preserves resource-inventory stream provenance");

for (const signal of signalFixtures as readonly Signal[]) {
  assert(signal.synthetic, `${signal.id} is synthetic`);
  assert(!/@[A-Za-z0-9_]{3,}|\+?\d[\d\s-]{9,}/.test(signal.textExcerpt ?? ""), `${signal.id} avoids handles and phone numbers`);
}

const g10Cluster = (signalClusterFixtures as readonly SignalCluster[]).find((cluster) => cluster.id === "clu_g10_water_001");
assert(g10Cluster, "G-10 water signal cluster exists");
assert(g10Cluster?.signalIds.includes("sig_g10_social_001"), "G-10 cluster includes first social water report");
assert(g10Cluster?.signalIds.includes("sig_weather_rain_001"), "G-10 cluster includes rainfall support");
const duplicateCluster = (signalClusterFixtures as readonly SignalCluster[]).find((cluster) => cluster.id === "clu_g10_duplicate_001");
assertEqual(duplicateCluster?.duplicateCount, 1, "duplicate/downweight cluster records duplicate count");

const g10Incident = (incidentFixtures as readonly Incident[]).find((incident) => incident.id === "inc_g10_water_001");
const heatIncident = (incidentFixtures as readonly Incident[]).find((incident) => incident.id === "inc_heat_zone_h_001");
assert(g10Incident, "G-10 water incident exists");
assert(heatIncident, "heat emergency incident exists");
assertEqual(g10Incident?.primaryCrisisType, "water_main_burst", "G-10 current primary type reflects post-verification water-main recovery");
assertEqual(heatIncident?.primaryCrisisType, "heat_emergency", "heat incident remains separate");
assertEqual(
  incidentFixtures.filter((incident) => incident.id === "inc_g10_water_001").length,
  1,
  "G-10 water issue is modeled as one incident"
);

const beforeVerification = (waterClassificationHistory as readonly CrisisClassification[]).find((classification) => classification.id === "cls_g10_water_002");
const afterVerification = (waterClassificationHistory as readonly CrisisClassification[]).find((classification) => classification.id === "cls_g10_water_003");
assert(beforeVerification, "pre-verification classification exists");
assert(afterVerification, "post-verification classification exists");
assertEqual(beforeVerification?.scenarioStepId, "step_007_utility_clue", "utility clue raises competing water-main hypothesis before verification");
assertEqual(afterVerification?.scenarioStepId, "step_008_mobile_verification", "reclassification occurs at mobile verification step");

const beforeFlood = beforeVerification?.hypotheses.find((hypothesis) => hypothesis.type === "urban_flood");
const beforeWaterMain = beforeVerification?.hypotheses.find((hypothesis) => hypothesis.type === "water_main_burst");
assert(beforeFlood, "pre-verification flood hypothesis remains visible");
assert(beforeWaterMain, "pre-verification water-main hypothesis remains visible");
assertEqual(beforeFlood?.confidenceLabel, "probable", "pre-verification flood hypothesis is probable");
assert(["possible", "probable"].includes(beforeWaterMain?.confidenceLabel ?? ""), "pre-verification water-main hypothesis is not over-confirmed");

const afterFlood = afterVerification?.hypotheses.find((hypothesis) => hypothesis.type === "urban_flood");
const afterWaterMain = afterVerification?.hypotheses.find((hypothesis) => hypothesis.type === "water_main_burst");
assert(afterFlood, "post-verification flood hypothesis remains in history");
assert(afterWaterMain, "post-verification water-main hypothesis remains in history");
assert((afterFlood?.confidenceScore ?? 100) <= 55, "post-verification flood confidence drops to possible or low-probable range");
assert(["likely", "confirmed"].includes(afterWaterMain?.confidenceLabel ?? ""), "post-verification water-main confidence is likely or confirmed");

const g10Severity = (severityFixtures as readonly SeverityAssessment[]).find((severity) => severity.id === g10Incident?.currentSeverityAssessmentId);
const heatSeverity = (severityFixtures as readonly SeverityAssessment[]).find((severity) => severity.incidentId === "inc_heat_zone_h_001");
assert(g10Severity, "G-10 current severity assessment exists");
assert(heatSeverity, "heat severity assessment exists");
assert((heatSeverity?.affectedPopulationEstimate ?? 0) > 0, "heat emergency has affected population");
assert((heatSeverity?.expectedDurationMinutes ?? 0) > 0, "heat emergency has expected duration");
assert(heatSeverity?.likelyEvolution.includes("Heat"), "heat emergency includes likely evolution text");

const allocationPlans = allocationPlanFixtures as readonly AllocationPlan[];
assertDeepEqual(
  ids(allocationPlans),
  ["plan_flood_heavy_001", "plan_balanced_001", "plan_recovery_001"],
  "allocation fixtures include flood-heavy candidate, balanced selected, and recovery plan"
);
const balancedPlan = byId(allocationPlans, "plan_balanced_001");
const recoveryPlan = byId(allocationPlans, "plan_recovery_001");
assertEqual(balancedPlan?.status, "selected", "balanced plan is selected before verification");
assertEqual(recoveryPlan?.strategyLabel, "utility_recovery", "recovery plan is utility focused after verification");
assertEqual(balancedPlan?.supersededByPlanId, "plan_recovery_001", "balanced plan links to the recovery plan");
for (const plan of allocationPlans) {
  assert(Object.keys(plan.scoreFactors).length === 7, `${plan.id} has all allocation score factors`);
}

const candidateScores = candidatePlanScoreFixtures as readonly CandidatePlanScore[];
assertEqual(candidateScores.length, allocationPlans.length, "candidate plan score fixtures cover every allocation plan");
for (const score of candidateScores) {
  assert(score.sameInputBasis, `${score.id} records same-input basis`);
  assert(allocationPlans.some((plan) => plan.id === score.planId), `${score.id} references an allocation plan`);
}

const resourceAllocations = resourceAllocationFixtures as readonly ResourceAllocation[];
for (const allocation of resourceAllocations) {
  assert((allocation.routingEvidenceSignalIds.length > 0), `${allocation.id} cites routing or scenario evidence`);
  assert(resourceFixtures.some((resource) => resource.id === allocation.resourceId), `${allocation.id} references a known resource`);
}
assert(resourceAllocations.some((allocation) => allocation.status === "released" && allocation.previousAllocationId), "released allocation references previous allocation");
assert(resourceAllocations.some((allocation) => allocation.status === "reassigned" && allocation.previousAllocationId), "reassigned allocation references previous allocation");

const resourceAssignments = resourceAssignmentFixtures as readonly ResourceAssignment[];
for (const assignment of resourceAssignments) {
  const allocation = byId(resourceAllocations, assignment.resourceAllocationId);
  assert(allocation, `${assignment.id} references an existing resource allocation`);
  assertEqual(assignment.resourceId, allocation?.resourceId, `${assignment.id} derives resourceId from allocation`);
  assertEqual(assignment.incidentId, allocation?.incidentId, `${assignment.id} derives incidentId from allocation`);
  assertEqual(assignment.status, allocation?.status, `${assignment.id} derives status from allocation`);
}

const messages = stakeholderMessageFixtures as readonly StakeholderMessage[];
for (const stakeholderType of ["public", "traffic_police", "rescue_team", "health_hospital", "water_utility", "command_center", "field_responder", "media_summary"] as const) {
  assert(messages.some((message) => message.stakeholderType === stakeholderType), `stakeholder message coverage includes ${stakeholderType}`);
}
for (const message of messages) {
  assert(message.simulated, `${message.id} is simulated`);
  assert(message.synthetic, `${message.id} is synthetic`);
}

const alerts = publicAlertFixtures as readonly PublicAlert[];
assert(alerts.some((alert) => alert.id === "alert_g10_stage_001" && alert.status === "awaiting_approval"), "G-10 staged alert awaits approval");
assert(alerts.some((alert) => alert.id === "alert_g10_corrected_001" && alert.correctionOfAlertId === "alert_g10_stage_001"), "corrected alert links to prior G-10 alert");
assert(alerts.some((alert) => alert.id === "alert_heat_stage_001" && alert.crisisType === "heat_emergency"), "heat public alert draft exists");
for (const alert of alerts) {
  assert(alert.simulated, `${alert.id} is simulated`);
  assert(alert.humanApprovalRequired, `${alert.id} requires human approval`);
  assert(alert.messageBody.includes("Simulated draft, not sent"), `${alert.id} labels simulated public copy`);
}

const actions = actionLedgerFixtures as readonly ActionLedgerEntry[];
for (const actionType of [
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
] as const) {
  assert(actions.some((entry) => entry.actionType === actionType), `action ledger coverage includes ${actionType}`);
}
assert(actions.some((entry) => entry.relatedSimulationResultId === "sim_after_recovery_001"), "action ledger links to simulation result where applicable");
for (const entry of actions) {
  assert(entry.simulated, `${entry.id} is simulated`);
  assert((entry.relatedTraceEventIds?.length ?? 0) > 0, `${entry.id} links to planned trace evidence`);
}

const verificationTasks = fieldVerificationTaskFixtures as readonly FieldVerificationTask[];
const verificationReports = fieldVerificationReportFixtures as readonly FieldVerificationReport[];
const responderUpdates = responderStatusUpdateFixtures as readonly ResponderStatusUpdate[];
const verificationTask = byId(verificationTasks, "task_verify_g10_water_001");
const verificationReport = byId(verificationReports, "vr_g10_water_001");
assertEqual(verificationTask?.scenarioStepId, "step_007_utility_clue", "verification task is created at utility clue step");
for (const requiredField of ["waterDepthCm", "waterSource", "visiblePipeLeakage", "roadBlockageLevel", "locationConfidenceScore", "responderConfidenceScore"] as const) {
  assert(verificationTask?.requiredEvidence.includes(requiredField), `verification task requires ${requiredField}`);
}
assertDeepEqual(
  responderUpdates.map((update) => update.toStatus),
  ["en_route", "on_scene", "submitted"],
  "responder status history follows mobile verification handoff"
);
assertEqual(verificationReport?.scenarioStepId, "step_008_mobile_verification", "verification report is submitted at mobile verification step");
assertEqual(verificationReport?.acceptedAsEvidence, true, "verification report is accepted as evidence");
assertEqual(verificationReport?.resultingSignalId, "sig_field_verify_001", "verification report links resulting field_responder signal");
assertEqual(verificationReport?.observations.waterSource, "pipe_leakage", "verification report confirms pipe leakage source");
assertEqual(verificationReport?.observations.visiblePipeLeakage, true, "verification report includes visible pipe leakage");

const degradedEvents = degradedModeEventFixtures as readonly DegradedModeEvent[];
const dataQualityStatuses = dataQualityStatusFixtures as readonly DataQualityStatus[];
assert(degradedEvents.some((event) => event.id === "deg_traffic_stale_001" && event.fallbackMode === "conservative_alerting"), "stale traffic degraded event uses conservative alerting");
assert(degradedEvents.some((event) => event.id === "deg_r03_rate_limit_001" && event.fallbackMode === "manual_escalation"), "rate-limit degraded event uses manual escalation");
for (const status of dataQualityStatuses) {
  assertEqual(status.sourceDataQualityScore, Math.max(0, Math.min(100, 100 + status.confidenceImpactScore)), `${status.id} derives source quality score`);
}
assert(dataQualityStatuses.some((status) => status.status === "duplicate" && status.fallbackMode === "downweight_duplicates"), "duplicate data-quality status downweights duplicates");
assert(dataQualityStatuses.some((status) => status.status === "low_confidence_location"), "low-location data-quality status exists");
assert(dataQualityStatuses.some((status) => status.status === "stale"), "stale traffic data-quality status exists");
assert(dataQualityStatuses.some((status) => status.status === "rate_limited"), "rate-limit data-quality status exists");

const simulations = simulationResultFixtures as readonly SimulationResult[];
const baselines = baselineComparisonFixtures as readonly BaselineComparison[];
const simulation = byId(simulations, "sim_after_recovery_001");
const baseline = byId(baselines, "base_rule_vs_dg_001");
assertEqual(simulation?.estimated, true, "simulation result is explicitly estimated");
for (const metricName of [
  "responseTimeMinutes",
  "congestionIndex",
  "affectedPopulation",
  "affectedRadiusMeters",
  "severityScore",
  "resourceUtilizationPct",
  "alertSideEffectRiskScore",
  "correctionTimeMinutes",
  "heatVulnerabilityCoveragePct"
] as const) {
  assert(metricName in (simulation?.beforeMetrics ?? {}), `simulation before metrics include ${metricName}`);
  assert(metricName in (simulation?.afterMetrics ?? {}), `simulation after metrics include ${metricName}`);
}
assertEqual(baseline?.baselineName, "rule_based_threshold_v1", "baseline uses approved rule-based label");
assert(baseline?.fairnessNotes.some((note) => note.includes("step_008_mobile_verification")), "baseline fairness notes mention shared mobile verification input");
assert(baseline?.sameInputSignalIds.includes("sig_field_verify_001"), "baseline uses same field verification signal");
assert(baseline?.sameResourceIds.includes("res_utility_01"), "baseline uses same resource pool");
assert(baseline?.sameZoneIds.includes("zone_h_synthetic_heat"), "baseline uses same heat zone");

const agentRuns = agentRunFixtures as readonly AgentRun[];
const agentOutputs = agentOutputFixtures as readonly AgentOutput[];
const traceEvents = agentTraceEventFixtures as readonly AgentTraceEvent[];
assert(agentRuns.length > 0, "planned agent runs exist");
assert(agentOutputs.length > 0, "planned agent outputs exist");
assert(traceEvents.length > 0, "planned trace events exist");
assert(agentRuns.every((run) => run.status !== "succeeded"), "planned agent runs never claim succeeded status");
assert(agentRuns.every((run) => !run.rawTraceRef), "planned agent runs do not reference raw trace exports");
assert(traceEvents.every((trace) => !trace.rawTraceRef), "planned trace events do not reference raw trace exports");
for (const agentName of ["signal_fusion", "classification_confidence", "severity_evolution", "resource_allocation", "communication_alerting", "verification_recovery_robustness"] as const) {
  assert(agentRuns.some((run) => run.agentName === agentName), `planned evidence covers agent ${agentName}`);
}
for (const eventKind of ["observe", "reason", "decide", "act", "evaluate", "adapt"] as const) {
  assert(traceEvents.some((trace) => trace.eventKind === eventKind), `planned traces cover ${eventKind}`);
}
for (const outputType of ["signal_fusion", "classification", "severity", "allocation", "alert_sequence", "verification_task", "recovery", "degraded_mode", "simulation", "baseline"] as const) {
  assert(agentOutputs.some((output) => output.outputType === outputType), `planned outputs cover ${outputType}`);
}
assert(
  agentOutputs.some(
    (output) =>
      output.outputType === "signal_fusion" &&
      output.stateDeltaRefs.some((ref) => ref.type === "DataQualityStatus" && ref.id === "dqs_r01_duplicate_social_001") &&
      output.stateDeltaRefs.some((ref) => ref.type === "DataQualityStatus" && ref.id === "dqs_r02_low_location_001")
  ),
  "signal fusion planned output links duplicate and low-location data-quality evidence"
);
assert(
  agentOutputs.some((output) => output.outputType === "simulation" && (output.assumptionRefs?.length ?? 0) > 0 && (output.metricComputationRefs?.length ?? 0) > 0),
  "simulation planned output links assumptions and metric refs"
);
assert(
  agentOutputs.some((output) => output.outputType === "baseline" && (output.assumptionRefs?.length ?? 0) > 0 && (output.metricComputationRefs?.length ?? 0) > 0),
  "baseline planned output links assumptions and metric refs"
);
