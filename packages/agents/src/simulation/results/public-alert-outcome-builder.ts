import type { ObjectRef, PublicAlert } from "@drainguard/contracts";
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
  publicAlertById,
  stakeholderMessageById
} from "./outcome-fixture-helpers.js";
import {
  evaluatePhase6OutcomeReadiness,
  type Phase6OutcomeReadiness
} from "./outcome-readiness.js";

export interface Phase6PublicAlertOutcome {
  readonly id: "outcome_phase6_public_alert_sequence_001";
  readonly scenarioRunId: "sr_dg_demo_001";
  readonly scenarioStepIds: readonly string[];
  readonly sideEffectRisk: {
    readonly metricName: "alertSideEffectRiskScore";
    readonly baselineBroadAlertRiskScore: number;
    readonly drainguardStagedRiskScore: number;
    readonly improvement: number;
  };
  readonly initialAlert: PublicAlert;
  readonly correctedAlert: PublicAlert;
  readonly messageRefs: readonly ObjectRef<"StakeholderMessage">[];
  readonly allAlertsSimulatedDrafts: boolean;
  readonly humanApprovalRequired: boolean;
  readonly boundary: {
    readonly approvalUsesRequestResultBoundary: true;
    readonly dashboardDirectMutationAllowed: false;
  };
  readonly publicCopySafety: {
    readonly realAlertDeliveryClaimed: false;
    readonly requiredLabel: "Simulated draft, not sent";
    readonly prohibitedRealSendLanguageUsed: false;
  };
  readonly helperMetricRefs: readonly string[];
  readonly actionLedgerRefs: readonly ObjectRef<"ActionLedgerEntry">[];
  readonly traceRefs: readonly ObjectRef<"AgentTraceEvent">[];
  readonly ownershipReadiness: Phase6OutcomeReadiness;
  readonly finalReady: boolean;
}

const baselineAlertMetric = (metricSet: Phase6BaselineMetricSet) => {
  const row = metricSet.metrics.find((metric) => metric.metricName === "alertSideEffectRiskScore");
  if (!row || row.baseline.value === null || row.drainguard.value === null) {
    throw new Error("Missing alertSideEffectRiskScore baseline metric.");
  }
  return Object.freeze({
    row,
    baselineValue: row.baseline.value,
    drainguardValue: row.drainguard.value
  });
};

const afterAlertMetric = (metricSet: Phase6BeforeAfterMetricSet) => {
  const row = metricSet.metrics.find((metric) => metric.metricName === "alertSideEffectRiskScore");
  if (!row || row.after.value === null) {
    throw new Error("Missing alertSideEffectRiskScore after metric.");
  }
  return row;
};

export const buildPhase6PublicAlertOutcome = (input: {
  readonly beforeAfterMetricSet?: Phase6BeforeAfterMetricSet;
  readonly baselineMetricSet?: Phase6BaselineMetricSet;
} = {}): Phase6PublicAlertOutcome => {
  const beforeAfterMetricSet = input.beforeAfterMetricSet ?? buildPhase6BeforeAfterMetricSet();
  const baselineMetricSet = input.baselineMetricSet ?? buildPhase6RuleBasedBaselineMetricSet();
  const baselineMetric = baselineAlertMetric(baselineMetricSet);
  const afterMetric = afterAlertMetric(beforeAfterMetricSet);
  const initialAlert = mustGet(publicAlertById, "alert_g10_stage_001", "PublicAlert");
  const correctedAlert = mustGet(publicAlertById, "alert_g10_corrected_001", "PublicAlert");
  const heatAlert = mustGet(publicAlertById, "alert_heat_stage_001", "PublicAlert");
  const outputBundle = getOutputBundle("out_alert_sequence_001", ["trace_alert_sequence_001"]);
  const helperMetricRefs = Object.freeze([
    afterMetric.after.helperMetricRef,
    baselineMetric.row.baseline.helperMetricRef,
    baselineMetric.row.drainguard.helperMetricRef
  ]);
  const ownershipReadiness = evaluatePhase6OutcomeReadiness({
    outcomeName: "public alert sequence",
    agentOutput: outputBundle.agentOutput,
    agentRun: outputBundle.agentRun,
    traceEvents: outputBundle.traceEvents,
    helperMetricRefs,
    helperMetricRefsRequired: true
  });
  const relevantAlerts = [initialAlert, correctedAlert, heatAlert];
  const publicBodies = relevantAlerts.map((alert) => `${alert.messageTitle} ${alert.messageBody}`);
  const prohibitedRealSendLanguageUsed = publicBodies.some((body) => /\b(delivered|sent to the public|broadcast live)\b/i.test(body));
  if (prohibitedRealSendLanguageUsed) {
    throw new Error("Public alert outcome cannot claim real alert delivery.");
  }

  return Object.freeze({
    id: "outcome_phase6_public_alert_sequence_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepIds: Object.freeze(["step_006_heat_escalation", "step_007_utility_clue", "step_008_mobile_verification", "step_011_baseline_compare"]),
    sideEffectRisk: Object.freeze({
      metricName: "alertSideEffectRiskScore",
      baselineBroadAlertRiskScore: baselineMetric.baselineValue,
      drainguardStagedRiskScore: baselineMetric.drainguardValue,
      improvement: baselineMetric.baselineValue - baselineMetric.drainguardValue
    }),
    initialAlert,
    correctedAlert,
    messageRefs: Object.freeze([
      ref("StakeholderMessage", mustGet(stakeholderMessageById, "msg_public_g10_stage_001", "StakeholderMessage").id),
      ref("StakeholderMessage", mustGet(stakeholderMessageById, "msg_public_g10_corrected_001", "StakeholderMessage").id),
      ref("StakeholderMessage", mustGet(stakeholderMessageById, "msg_public_heat_001", "StakeholderMessage").id)
    ]),
    allAlertsSimulatedDrafts:
      relevantAlerts.every((alert) => alert.simulated === true && alert.synthetic === true && alert.status !== "simulated_sent"),
    humanApprovalRequired: relevantAlerts.every((alert) => alert.humanApprovalRequired === true),
    boundary: Object.freeze({
      approvalUsesRequestResultBoundary: true,
      dashboardDirectMutationAllowed: false
    }),
    publicCopySafety: Object.freeze({
      realAlertDeliveryClaimed: false,
      requiredLabel: "Simulated draft, not sent",
      prohibitedRealSendLanguageUsed: false
    }),
    helperMetricRefs,
    actionLedgerRefs: Object.freeze([
      ref("ActionLedgerEntry", mustGet(actionLedgerById, "act_alert_g10_stage_001", "ActionLedgerEntry").id),
      ref("ActionLedgerEntry", mustGet(actionLedgerById, "act_alert_heat_stage_001", "ActionLedgerEntry").id),
      ref("ActionLedgerEntry", mustGet(actionLedgerById, "act_alert_correct_001", "ActionLedgerEntry").id),
      ref("ActionLedgerEntry", mustGet(actionLedgerById, "act_retract_old_flood_alert_001", "ActionLedgerEntry").id)
    ]),
    traceRefs: Object.freeze([
      ref("AgentTraceEvent", "trace_alert_sequence_001"),
      ref("AgentTraceEvent", "trace_recovery_001"),
      ref("AgentTraceEvent", "trace_baseline_001")
    ]),
    ownershipReadiness,
    finalReady: ownershipReadiness.finalReady
  });
};
