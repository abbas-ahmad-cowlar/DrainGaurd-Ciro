import {
  BaselineComparisonSchema,
  type AgentOutput,
  type AgentRun,
  type AgentTraceEvent,
  type BaselineComparison,
  type BaselineMetricComparison,
  type ObjectRef
} from "@drainguard/contracts";
import { baselineComparisonFixtures } from "@drainguard/scenario";
import {
  PHASE6_REQUIRED_BASELINE_METRIC_NAMES,
  buildPhase6RuleBasedBaselineMetricSet,
  type Phase6BaselineMetricSet
} from "../helpers/baseline-rule-metrics.js";
import {
  evaluateSimulationOwnershipReadiness,
  type SimulationOwnershipReadiness
} from "../provenance/agent-output-readiness.js";
import { ref } from "../provenance/metric-provenance.js";

export { PHASE6_REQUIRED_BASELINE_METRIC_NAMES };

export interface Phase6SameInputRule {
  readonly sameScenarioInputs: true;
  readonly sameResources: true;
  readonly sameZones: true;
  readonly sameMetricDefinitions: true;
  readonly sameFieldVerificationSignal: true;
  readonly fieldVerificationScenarioStepId: "step_008_mobile_verification";
  readonly fieldVerificationSignalId: "sig_field_verify_001";
  readonly staleTrafficScenarioStepId: "step_009_traffic_stale";
}

export interface Phase6ManualReviewDelay {
  readonly minutes: 45;
  readonly assumptionSummary: string;
  readonly sensitivityNote: string;
  readonly measuredRealWorldFact: false;
}

export interface Phase6BaselineComparisonRecord {
  readonly baselineComparison: BaselineComparison;
  readonly metricSet: Phase6BaselineMetricSet;
  readonly sameInputRule: Phase6SameInputRule;
  readonly manualReviewDelay: Phase6ManualReviewDelay;
  readonly baselineBehaviorSummary: string;
  readonly fairnessInterpretationRef: ObjectRef<"AgentOutput">;
  readonly helperMetricRefs: readonly string[];
  readonly readiness: SimulationOwnershipReadiness;
  readonly finalReady: boolean;
}

const sourceComparison = baselineComparisonFixtures[0];

const buildMetricComparison = (metricSet: Phase6BaselineMetricSet): BaselineMetricComparison => {
  const comparison: BaselineMetricComparison = {};
  for (const metric of metricSet.metrics) {
    comparison[metric.metricName] = {
      baseline: metric.baseline.value ?? 0,
      drainguard: metric.drainguard.value ?? 0
    };
  }
  return comparison;
};

export const buildPhase6BaselineComparisonRecord = (input: {
  readonly agentOutput: AgentOutput;
  readonly agentRun: AgentRun;
  readonly traceEvent: AgentTraceEvent;
  readonly metricSet?: Phase6BaselineMetricSet;
}): Phase6BaselineComparisonRecord => {
  const metricSet = input.metricSet ?? buildPhase6RuleBasedBaselineMetricSet();
  const readiness = evaluateSimulationOwnershipReadiness({
    expectedOutputType: "baseline",
    agentOutput: input.agentOutput,
    agentRun: input.agentRun,
    traceEvent: input.traceEvent
  });
  const manualReviewDelay: Phase6ManualReviewDelay = Object.freeze({
    minutes: 45,
    assumptionSummary:
      "The 45-minute baseline manual-review delay is an assumed scenario delay for a simple rule system, not measured real-world performance.",
    sensitivityNote:
      "If manual review were 30 minutes instead of 45, DrainGuard still corrects faster at 8 minutes; if manual review were 60 minutes, the baseline gap widens.",
    measuredRealWorldFact: false
  });
  const sameInputRule: Phase6SameInputRule = Object.freeze({
    sameScenarioInputs: true,
    sameResources: true,
    sameZones: true,
    sameMetricDefinitions: true,
    sameFieldVerificationSignal: true,
    fieldVerificationScenarioStepId: "step_008_mobile_verification",
    fieldVerificationSignalId: "sig_field_verify_001",
    staleTrafficScenarioStepId: "step_009_traffic_stale"
  });
  const baselineComparison: BaselineComparison = {
    id: "base_phase6_rule_vs_dg_001",
    scenarioRunId: metricSet.scenarioRunId,
    scenarioStepId: metricSet.scenarioStepId,
    createdAt: "2026-05-17T09:04:35Z",
    baselineName: "rule_based_threshold_v1",
    sameInputSignalIds: sourceComparison.sameInputSignalIds,
    sameResourceIds: sourceComparison.sameResourceIds,
    sameZoneIds: sourceComparison.sameZoneIds,
    agentPlanId: "plan_recovery_001",
    baselinePlanSummary:
      "Rule-based baseline thresholds classify G-10 as flood, send most flood-oriented resources to G-10, issue broad simulated alert drafts, assign limited heat support after heat is likely, and log field verification for manual review.",
    drainguardPlanSummary:
      "DrainGuard preserves competing hypotheses, protects heat response, stages alerts, accepts mobile verification, narrows the alert, releases rescue capacity, and makes utility repair primary.",
    metricComparison: buildMetricComparison(metricSet),
    fairnessNotes: [
      "Both columns use the same synthetic signals, zones, resources, and metric definitions.",
      "Both systems receive the field verification signal at step_008_mobile_verification; DrainGuard replans immediately, while the baseline waits for simulated manual review. Same-input means same data availability, not same automation capability.",
      manualReviewDelay.assumptionSummary,
      manualReviewDelay.sensitivityNote
    ],
    synthetic: true,
    simulationResultId: "sim_phase6_after_recovery_001",
    traceEventId: input.traceEvent.id,
    agentOutputId: input.agentOutput.id
  };

  const validation = BaselineComparisonSchema.safeParse(baselineComparison);
  if (!validation.success) {
    throw new Error(`Phase 6 BaselineComparison validation failed: ${validation.issues[0]?.message ?? "unknown issue"}`);
  }

  return Object.freeze({
    baselineComparison,
    metricSet,
    sameInputRule,
    manualReviewDelay,
    baselineBehaviorSummary:
      "Simple rule baseline is fair but less adaptive: it receives the same inputs and verification signal, assigns limited heat support after likely heat confidence, and waits on assumed manual review instead of automatic replanning.",
    fairnessInterpretationRef: ref("AgentOutput", input.agentOutput.id),
    helperMetricRefs: Object.freeze(metricSet.metrics.flatMap((metric) => [metric.baseline.helperMetricRef, metric.drainguard.helperMetricRef])),
    readiness,
    finalReady: readiness.finalReady
  });
};
