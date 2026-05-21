import type { ActionType, ObjectRef } from "@drainguard/contracts";
import type { Phase6BeforeAfterMetricName } from "../helpers/before-after-metrics.js";
import { ref } from "../provenance/metric-provenance.js";
import type { Phase6StaleTrafficDegradedOutcome } from "./degraded-mode-outcome-builder.js";
import type { Phase6HeatOutcome } from "./heat-outcome-builder.js";
import {
  actionLedgerById,
  mustGet
} from "./outcome-fixture-helpers.js";
import type { Phase6PublicAlertOutcome } from "./public-alert-outcome-builder.js";
import type { Phase6RecoveryOutcome } from "./recovery-outcome-builder.js";
import type { Phase6RobustnessOutcomes } from "./robustness-outcome-builder.js";
import type { Phase6BaselineComparisonRecord } from "./baseline-comparison-builder.js";
import type { Phase6SimulationResultRecord } from "./simulation-result-builder.js";

export interface Phase6OutcomeLayerForActionIntegration {
  readonly foundation: {
    readonly simulation: Phase6SimulationResultRecord;
    readonly baseline: Phase6BaselineComparisonRecord;
  };
  readonly recovery: Phase6RecoveryOutcome;
  readonly heat: Phase6HeatOutcome;
  readonly publicAlert: Phase6PublicAlertOutcome;
  readonly degraded: Phase6StaleTrafficDegradedOutcome;
  readonly robustness: Phase6RobustnessOutcomes;
}

export interface Phase6MetricLedgerLink {
  readonly metricName: Phase6BeforeAfterMetricName;
  readonly scenarioStepIds: readonly string[];
  readonly helperMetricRefs: readonly string[];
  readonly actionLedgerRefs: readonly ObjectRef<"ActionLedgerEntry">[];
  readonly traceRefs: readonly ObjectRef<"AgentTraceEvent">[];
}

export interface Phase6ActionLedgerIntegration {
  readonly scenarioRunId: "sr_dg_demo_001";
  readonly requiredActionTypesCovered: readonly ActionType[];
  readonly missingRequiredActionTypes: readonly ActionType[];
  readonly allOutcomeActionLedgerRefs: readonly ObjectRef<"ActionLedgerEntry">[];
  readonly metricLedgerLinks: readonly Phase6MetricLedgerLink[];
}

const REQUIRED_PHASE6_ACTION_TYPES = Object.freeze([
  "traffic_reroute",
  "hospital_prepare",
  "utility_ticket",
  "public_alert_draft",
  "verification_task",
  "alert_correction",
  "resource_release",
  "resource_reallocation",
  "degraded_mode_fallback"
] as const satisfies readonly ActionType[]);

const refsForActions = (ids: readonly string[]): readonly ObjectRef<"ActionLedgerEntry">[] =>
  Object.freeze(ids.map((id) => ref("ActionLedgerEntry", mustGet(actionLedgerById, id, "ActionLedgerEntry").id)));

const traceRefs = (ids: readonly string[]): readonly ObjectRef<"AgentTraceEvent">[] =>
  Object.freeze(ids.map((id) => ref("AgentTraceEvent", id as ObjectRef<"AgentTraceEvent">["id"])));

const actionIdsForMetric = (metricName: Phase6BeforeAfterMetricName): readonly string[] => {
  switch (metricName) {
    case "responseTimeMinutes":
      return ["act_assign_traffic_001", "act_reassign_utility_001", "act_simulation_update_001"];
    case "congestionIndex":
      return ["act_alert_g10_stage_001", "act_alert_correct_001", "act_degraded_fallback_001"];
    case "affectedPopulationEstimate":
      return ["act_assign_medical_001", "act_reassign_utility_001", "act_simulation_update_001"];
    case "affectedRadiusMeters":
      return ["act_reassign_utility_001", "act_alert_correct_001", "act_simulation_update_001"];
    case "waterSeverityScore":
      return ["act_utility_ticket_001", "act_release_rescue_001", "act_reassign_utility_001"];
    case "heatSeverityScore":
      return ["act_assign_medical_001", "act_reassign_utility_001", "act_simulation_update_001"];
    case "resourceUtilizationPct":
      return ["act_release_rescue_001", "act_reassign_utility_001", "act_simulation_update_001"];
    case "heatVulnerabilityCoveragePct":
      return ["act_assign_medical_001", "act_reassign_utility_001", "act_simulation_update_001"];
    case "alertSideEffectRiskScore":
      return ["act_alert_g10_stage_001", "act_alert_correct_001", "act_retract_old_flood_alert_001"];
    case "correctionTimeMinutes":
      return ["act_verify_submit_001", "act_alert_correct_001", "act_release_rescue_001"];
  }
};

const traceIdsForMetric = (metricName: Phase6BeforeAfterMetricName): readonly string[] => {
  switch (metricName) {
    case "heatSeverityScore":
    case "heatVulnerabilityCoveragePct":
      return ["trace_heat_escalation_001", "trace_allocation_decision_001", "trace_simulation_001"];
    case "alertSideEffectRiskScore":
      return ["trace_alert_sequence_001", "trace_recovery_001", "trace_baseline_001"];
    case "correctionTimeMinutes":
    case "waterSeverityScore":
      return ["trace_report_submit_001", "trace_recovery_001", "trace_simulation_001"];
    case "congestionIndex":
      return ["trace_alert_sequence_001", "trace_degraded_traffic_001", "trace_simulation_001"];
    default:
      return ["trace_allocation_decision_001", "trace_recovery_001", "trace_simulation_001"];
  }
};

const dedupeRefs = <TType extends ObjectRef["type"]>(refs: readonly ObjectRef<TType>[]): readonly ObjectRef<TType>[] => {
  const seen = new Set<string>();
  const deduped: ObjectRef<TType>[] = [];
  for (const item of refs) {
    const key = `${item.type}:${item.id}`;
    if (!seen.has(key)) {
      seen.add(key);
      deduped.push(item);
    }
  }
  return Object.freeze(deduped);
};

export const buildPhase6ActionLedgerIntegration = (
  outcomes: Phase6OutcomeLayerForActionIntegration
): Phase6ActionLedgerIntegration => {
  const allOutcomeActionLedgerRefs = dedupeRefs([
    ...outcomes.recovery.actionLedgerRefs,
    ...outcomes.heat.actionLedgerRefs,
    ...outcomes.publicAlert.actionLedgerRefs,
    ...outcomes.degraded.actionLedgerRefs,
    ...outcomes.robustness.duplicate.actionLedgerRefs,
    ...outcomes.robustness.lowLocation.actionLedgerRefs,
    ...outcomes.robustness.rateLimit.actionLedgerRefs,
    ...refsForActions(outcomes.foundation.simulation.simulationResult.actionLedgerEntryIds),
    ...refsForActions([outcomes.foundation.baseline.baselineComparison.traceEventId === "trace_baseline_001" ? "act_baseline_compare_001" : "act_baseline_compare_001"])
  ]);
  const coveredActionTypes = new Set<ActionType>();
  for (const actionRef of allOutcomeActionLedgerRefs) {
    coveredActionTypes.add(mustGet(actionLedgerById, actionRef.id, "ActionLedgerEntry").actionType);
  }
  const requiredActionTypesCovered = REQUIRED_PHASE6_ACTION_TYPES.filter((actionType) => coveredActionTypes.has(actionType));
  const missingRequiredActionTypes = REQUIRED_PHASE6_ACTION_TYPES.filter((actionType) => !coveredActionTypes.has(actionType));
  const metricLedgerLinks = outcomes.foundation.simulation.metricSet.metrics.map((metric) =>
    Object.freeze({
      metricName: metric.metricName,
      scenarioStepIds: Object.freeze([outcomes.foundation.simulation.metricSet.scenarioStepId, "step_008_mobile_verification"]),
      helperMetricRefs: Object.freeze([metric.before.helperMetricRef, metric.after.helperMetricRef]),
      actionLedgerRefs: refsForActions(actionIdsForMetric(metric.metricName)),
      traceRefs: traceRefs(traceIdsForMetric(metric.metricName))
    })
  );

  return Object.freeze({
    scenarioRunId: "sr_dg_demo_001",
    requiredActionTypesCovered: Object.freeze(requiredActionTypesCovered),
    missingRequiredActionTypes: Object.freeze(missingRequiredActionTypes),
    allOutcomeActionLedgerRefs,
    metricLedgerLinks: Object.freeze(metricLedgerLinks)
  });
};
