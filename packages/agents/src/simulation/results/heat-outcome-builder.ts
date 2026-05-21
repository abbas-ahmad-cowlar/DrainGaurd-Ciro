import type { ObjectRef } from "@drainguard/contracts";
import {
  buildPhase6RuleBasedBaselineMetricSet,
  type Phase6BaselineMetricSet
} from "../helpers/baseline-rule-metrics.js";
import {
  buildPhase6BeforeAfterMetricSet,
  type Phase6BeforeAfterMetricSet
} from "../helpers/before-after-metrics.js";
import { ref } from "../provenance/metric-provenance.js";
import {
  actionLedgerById,
  getOutputBundle,
  mustGet,
  resourceAllocationById,
  stakeholderMessageById
} from "./outcome-fixture-helpers.js";
import {
  evaluatePhase6OutcomeReadiness,
  type Phase6OutcomeReadiness
} from "./outcome-readiness.js";

export interface Phase6HeatOutcome {
  readonly id: "outcome_phase6_heat_emergency_001";
  readonly incidentId: "inc_heat_zone_h_001";
  readonly scenarioRunId: "sr_dg_demo_001";
  readonly scenarioStepIds: readonly string[];
  readonly heatMetric: {
    readonly metricName: "heatVulnerabilityCoveragePct";
    readonly beforeCoveragePct: number;
    readonly afterCoveragePct: number;
    readonly baselineCoveragePct: number;
    readonly drainguardCoveragePct: number;
    readonly heatSeverityBeforeScore: number;
    readonly heatSeverityAfterScore: number;
  };
  readonly protectedResourceAllocationRefs: readonly ObjectRef<"ResourceAllocation">[];
  readonly stakeholderMessageRefs: readonly ObjectRef<"StakeholderMessage">[];
  readonly publicAlertRefs: readonly ObjectRef<"PublicAlert">[];
  readonly helperMetricRefs: readonly string[];
  readonly actionLedgerRefs: readonly ObjectRef<"ActionLedgerEntry">[];
  readonly traceRefs: readonly ObjectRef<"AgentTraceEvent">[];
  readonly ownershipReadiness: Phase6OutcomeReadiness;
  readonly finalReady: boolean;
}

const beforeAfterMetric = (metricSet: Phase6BeforeAfterMetricSet, metricName: "heatVulnerabilityCoveragePct" | "heatSeverityScore") => {
  const row = metricSet.metrics.find((metric) => metric.metricName === metricName);
  if (!row) {
    throw new Error(`Missing ${metricName} before/after metric.`);
  }
  const beforeValue = row.before.value;
  const afterValue = row.after.value;
  if (beforeValue === null || afterValue === null) {
    throw new Error(`${metricName} heat outcome metric cannot be null.`);
  }
  return Object.freeze({ row, beforeValue, afterValue });
};

const baselineMetric = (metricSet: Phase6BaselineMetricSet) => {
  const row = metricSet.metrics.find((metric) => metric.metricName === "heatVulnerabilityCoveragePct");
  if (!row || row.baseline.value === null || row.drainguard.value === null) {
    throw new Error("Missing heatVulnerabilityCoveragePct baseline metric.");
  }
  return Object.freeze({
    row,
    baselineValue: row.baseline.value,
    drainguardValue: row.drainguard.value
  });
};

export const buildPhase6HeatOutcome = (input: {
  readonly beforeAfterMetricSet?: Phase6BeforeAfterMetricSet;
  readonly baselineMetricSet?: Phase6BaselineMetricSet;
} = {}): Phase6HeatOutcome => {
  const beforeAfterMetricSet = input.beforeAfterMetricSet ?? buildPhase6BeforeAfterMetricSet();
  const baselineMetricSet = input.baselineMetricSet ?? buildPhase6RuleBasedBaselineMetricSet();
  const heatCoverage = beforeAfterMetric(beforeAfterMetricSet, "heatVulnerabilityCoveragePct");
  const heatSeverity = beforeAfterMetric(beforeAfterMetricSet, "heatSeverityScore");
  const baselineCoverage = baselineMetric(baselineMetricSet);
  const helperMetricRefs = Object.freeze([
    heatCoverage.row.before.helperMetricRef,
    heatCoverage.row.after.helperMetricRef,
    heatSeverity.row.before.helperMetricRef,
    heatSeverity.row.after.helperMetricRef,
    baselineCoverage.row.baseline.helperMetricRef,
    baselineCoverage.row.drainguard.helperMetricRef
  ]);
  const outputBundle = getOutputBundle("out_classification_initial_001", ["trace_heat_escalation_001"]);
  const ownershipReadiness = evaluatePhase6OutcomeReadiness({
    outcomeName: "heat emergency",
    agentOutput: outputBundle.agentOutput,
    agentRun: outputBundle.agentRun,
    traceEvents: outputBundle.traceEvents,
    helperMetricRefs,
    helperMetricRefsRequired: true
  });

  return Object.freeze({
    id: "outcome_phase6_heat_emergency_001",
    incidentId: "inc_heat_zone_h_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepIds: Object.freeze(["step_006_heat_escalation", "step_010_simulation_update", "step_011_baseline_compare"]),
    heatMetric: Object.freeze({
      metricName: "heatVulnerabilityCoveragePct",
      beforeCoveragePct: heatCoverage.beforeValue,
      afterCoveragePct: heatCoverage.afterValue,
      baselineCoveragePct: baselineCoverage.baselineValue,
      drainguardCoveragePct: baselineCoverage.drainguardValue,
      heatSeverityBeforeScore: heatSeverity.beforeValue,
      heatSeverityAfterScore: heatSeverity.afterValue
    }),
    protectedResourceAllocationRefs: Object.freeze([
      ref("ResourceAllocation", mustGet(resourceAllocationById, "alloc_recovery_medical_01", "ResourceAllocation").id),
      ref("ResourceAllocation", mustGet(resourceAllocationById, "alloc_recovery_water_01", "ResourceAllocation").id)
    ]),
    stakeholderMessageRefs: Object.freeze([
      ref("StakeholderMessage", mustGet(stakeholderMessageById, "msg_health_001", "StakeholderMessage").id),
      ref("StakeholderMessage", mustGet(stakeholderMessageById, "msg_public_heat_001", "StakeholderMessage").id),
      ref("StakeholderMessage", mustGet(stakeholderMessageById, "msg_command_001", "StakeholderMessage").id)
    ]),
    publicAlertRefs: Object.freeze([ref("PublicAlert", "alert_heat_stage_001")]),
    helperMetricRefs,
    actionLedgerRefs: Object.freeze([
      ref("ActionLedgerEntry", mustGet(actionLedgerById, "act_assign_medical_001", "ActionLedgerEntry").id),
      ref("ActionLedgerEntry", mustGet(actionLedgerById, "act_alert_heat_stage_001", "ActionLedgerEntry").id),
      ref("ActionLedgerEntry", mustGet(actionLedgerById, "act_reassign_utility_001", "ActionLedgerEntry").id)
    ]),
    traceRefs: Object.freeze([
      ref("AgentTraceEvent", "trace_heat_escalation_001"),
      ref("AgentTraceEvent", "trace_allocation_decision_001"),
      ref("AgentTraceEvent", "trace_simulation_001"),
      ref("AgentTraceEvent", "trace_baseline_001")
    ]),
    ownershipReadiness,
    finalReady: ownershipReadiness.finalReady
  });
};
