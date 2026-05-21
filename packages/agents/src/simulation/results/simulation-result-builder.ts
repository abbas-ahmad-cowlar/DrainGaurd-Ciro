import {
  SimulationResultSchema,
  type AgentOutput,
  type AgentRun,
  type AgentTraceEvent,
  type ObjectRef,
  type SimulationMetrics,
  type SimulationResult
} from "@drainguard/contracts";
import {
  buildPhase6BeforeAfterMetricSet,
  type Phase6BeforeAfterMetricName,
  type Phase6BeforeAfterMetricSet
} from "../helpers/before-after-metrics.js";
import {
  evaluateSimulationOwnershipReadiness,
  type SimulationOwnershipReadiness
} from "../provenance/agent-output-readiness.js";
import { ref } from "../provenance/metric-provenance.js";

export interface Phase6SimulationResultRecord {
  readonly simulationResult: SimulationResult;
  readonly metricSet: Phase6BeforeAfterMetricSet;
  readonly helperMetricRefs: readonly string[];
  readonly metricComputationRefs: readonly ObjectRef[];
  readonly readiness: SimulationOwnershipReadiness;
  readonly finalReady: boolean;
}

const metricValue = (metricSet: Phase6BeforeAfterMetricSet, metricName: Phase6BeforeAfterMetricName, phase: "before" | "after"): number => {
  const row = metricSet.metrics.find((metric) => metric.metricName === metricName);
  const point = row?.[phase];
  if (!point || point.value === null) {
    throw new Error(`Metric ${metricName} ${phase} value is not available for contract projection.`);
  }
  return point.value;
};

const contractMetricsForPhase = (metricSet: Phase6BeforeAfterMetricSet, phase: "before" | "after"): SimulationMetrics => {
  const waterSeverity = metricValue(metricSet, "waterSeverityScore", phase);
  const heatSeverity = metricValue(metricSet, "heatSeverityScore", phase);

  return {
    responseTimeMinutes: metricValue(metricSet, "responseTimeMinutes", phase),
    congestionIndex: metricValue(metricSet, "congestionIndex", phase),
    affectedPopulation: metricValue(metricSet, "affectedPopulationEstimate", phase),
    affectedRadiusMeters: metricValue(metricSet, "affectedRadiusMeters", phase),
    severityScore: Math.max(waterSeverity, heatSeverity),
    resourceUtilizationPct: metricValue(metricSet, "resourceUtilizationPct", phase),
    alertSideEffectRiskScore: metricValue(metricSet, "alertSideEffectRiskScore", phase),
    correctionTimeMinutes: phase === "before" ? 0 : metricValue(metricSet, "correctionTimeMinutes", phase),
    heatVulnerabilityCoveragePct: metricValue(metricSet, "heatVulnerabilityCoveragePct", phase)
  };
};

const deltaMetrics = (beforeMetrics: SimulationMetrics, afterMetrics: SimulationMetrics): Partial<SimulationMetrics> => ({
  responseTimeMinutes: afterMetrics.responseTimeMinutes - beforeMetrics.responseTimeMinutes,
  congestionIndex: afterMetrics.congestionIndex - beforeMetrics.congestionIndex,
  affectedPopulation: afterMetrics.affectedPopulation - beforeMetrics.affectedPopulation,
  affectedRadiusMeters: afterMetrics.affectedRadiusMeters - beforeMetrics.affectedRadiusMeters,
  severityScore: afterMetrics.severityScore - beforeMetrics.severityScore,
  resourceUtilizationPct: afterMetrics.resourceUtilizationPct - beforeMetrics.resourceUtilizationPct,
  alertSideEffectRiskScore: afterMetrics.alertSideEffectRiskScore - beforeMetrics.alertSideEffectRiskScore,
  correctionTimeMinutes: afterMetrics.correctionTimeMinutes - beforeMetrics.correctionTimeMinutes,
  heatVulnerabilityCoveragePct: afterMetrics.heatVulnerabilityCoveragePct - beforeMetrics.heatVulnerabilityCoveragePct
});

export const buildPhase6SimulationResultRecord = (input: {
  readonly agentOutput: AgentOutput;
  readonly agentRun: AgentRun;
  readonly traceEvent: AgentTraceEvent;
  readonly metricSet?: Phase6BeforeAfterMetricSet;
}): Phase6SimulationResultRecord => {
  const metricSet = input.metricSet ?? buildPhase6BeforeAfterMetricSet();
  const beforeMetrics = contractMetricsForPhase(metricSet, "before");
  const afterMetrics = contractMetricsForPhase(metricSet, "after");
  const readiness = evaluateSimulationOwnershipReadiness({
    expectedOutputType: "simulation",
    agentOutput: input.agentOutput,
    agentRun: input.agentRun,
    traceEvent: input.traceEvent
  });
  const helperMetricRefs = metricSet.metrics.flatMap((metric) => [metric.before.helperMetricRef, metric.after.helperMetricRef]);
  const metricComputationRefs = Object.freeze([
    ref("SimulationResult", "sim_phase6_after_recovery_001"),
    ...(input.agentOutput.metricComputationRefs ?? [])
  ]);

  const simulationResult: SimulationResult = {
    id: "sim_phase6_after_recovery_001",
    scenarioRunId: metricSet.scenarioRunId,
    scenarioStepId: metricSet.scenarioStepId,
    createdAt: "2026-05-17T09:04:10Z",
    incidentIds: ["inc_g10_water_001", "inc_heat_zone_h_001"],
    inputPlanId: "plan_recovery_001",
    actionLedgerEntryIds: ["act_release_rescue_001", "act_reassign_utility_001", "act_alert_correct_001", "act_simulation_update_001"],
    modelLabel: "phase6_deterministic_helper_estimate_v1",
    beforeMetrics,
    afterMetrics,
    deltaMetrics: deltaMetrics(beforeMetrics, afterMetrics),
    assumptions: [
      "Scenario estimates only; no hydrology, traffic, or dispatch prediction model is used.",
      "Accepted mobile verification vr_g10_water_001 is the recovery trigger.",
      "Water-main correction keeps traffic support narrow and makes utility repair primary.",
      "Heat medical outreach and water/cooling support remain protected while G-10 resources are corrected.",
      "Before correctionTimeMinutes is represented as not applicable in canonical helper provenance; the contract projection uses numeric 0 because the existing SimulationResult contract is numeric-only."
    ],
    estimated: true,
    synthetic: true,
    baselineComparisonId: "base_phase6_rule_vs_dg_001",
    confidenceRange: { low: 62, high: 78 },
    traceEventId: input.traceEvent.id,
    agentOutputId: input.agentOutput.id,
    metricComputationProvenance: "antigravity_reviewed_helper_computed"
  };

  const validation = SimulationResultSchema.safeParse(simulationResult);
  if (!validation.success) {
    throw new Error(`Phase 6 SimulationResult validation failed: ${validation.issues[0]?.message ?? "unknown issue"}`);
  }

  return Object.freeze({
    simulationResult,
    metricSet,
    helperMetricRefs: Object.freeze(helperMetricRefs),
    metricComputationRefs,
    readiness,
    finalReady: readiness.finalReady
  });
};
