import type { ObjectRef } from "@drainguard/contracts";
import { buildPhase6BeforeAfterMetricSet } from "../helpers/before-after-metrics.js";
import { ref } from "../provenance/metric-provenance.js";
import {
  actionLedgerById,
  dataQualityStatusById,
  degradedEventById,
  getOutputBundle,
  mustGet
} from "./outcome-fixture-helpers.js";
import {
  evaluatePhase6OutcomeReadiness,
  type Phase6OutcomeReadiness
} from "./outcome-readiness.js";

export interface Phase6StaleTrafficDegradedOutcome {
  readonly id: "outcome_phase6_stale_traffic_degraded_001";
  readonly incidentId: "inc_g10_water_001";
  readonly scenarioRunId: "sr_dg_demo_001";
  readonly scenarioStepIds: readonly string[];
  readonly degradedModeEventRef: ObjectRef<"DegradedModeEvent">;
  readonly dataQualityStatusRef: ObjectRef<"DataQualityStatus">;
  readonly sourceQualityLabel: "source_data_quality";
  readonly source: "traffic_feed";
  readonly status: "stale";
  readonly confidenceImpactScore: -20;
  readonly fixtureConfidenceImpactScore: number;
  readonly sourceDataQualityScore: 80;
  readonly fixtureSourceDataQualityScore: number;
  readonly fallbackSources: readonly ("cached_traffic" | "field_reports")[];
  readonly actionType: "degraded_mode_fallback";
  readonly simulationUncertaintyNote: string;
  readonly helperMetricRefs: readonly string[];
  readonly actionLedgerRefs: readonly ObjectRef<"ActionLedgerEntry">[];
  readonly traceRefs: readonly ObjectRef<"AgentTraceEvent">[];
  readonly ownershipReadiness: Phase6OutcomeReadiness;
  readonly finalReady: boolean;
}

export const buildPhase6StaleTrafficDegradedOutcome = (): Phase6StaleTrafficDegradedOutcome => {
  const event = mustGet(degradedEventById, "deg_traffic_stale_001", "DegradedModeEvent");
  const dataQuality = mustGet(dataQualityStatusById, "dqs_traffic_stale_001", "DataQualityStatus");
  const action = mustGet(actionLedgerById, "act_degraded_fallback_001", "ActionLedgerEntry");
  const metricSet = buildPhase6BeforeAfterMetricSet();
  const helperMetricRefs = Object.freeze(
    metricSet.metrics
      .filter((metric) => metric.metricName === "congestionIndex" || metric.metricName === "alertSideEffectRiskScore")
      .flatMap((metric) => [metric.after.helperMetricRef])
  );
  const outputBundle = getOutputBundle("out_degraded_mode_001", ["trace_degraded_traffic_001"]);
  const ownershipReadiness = evaluatePhase6OutcomeReadiness({
    outcomeName: "stale traffic degraded mode",
    agentOutput: outputBundle.agentOutput,
    agentRun: outputBundle.agentRun,
    traceEvents: outputBundle.traceEvents,
    helperMetricRefs,
    helperMetricRefsRequired: true
  });

  if (action.actionType !== "degraded_mode_fallback") {
    throw new Error("act_degraded_fallback_001 must remain a degraded_mode_fallback action.");
  }

  return Object.freeze({
    id: "outcome_phase6_stale_traffic_degraded_001",
    incidentId: "inc_g10_water_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepIds: Object.freeze([event.scenarioStepId, "step_010_simulation_update"]),
    degradedModeEventRef: ref("DegradedModeEvent", event.id),
    dataQualityStatusRef: ref("DataQualityStatus", dataQuality.id),
    sourceQualityLabel: "source_data_quality",
    source: "traffic_feed",
    status: "stale",
    confidenceImpactScore: -20,
    fixtureConfidenceImpactScore: dataQuality.confidenceImpactScore,
    sourceDataQualityScore: 80,
    fixtureSourceDataQualityScore: dataQuality.sourceDataQualityScore,
    fallbackSources: Object.freeze(["cached_traffic", "field_reports"] as const),
    actionType: "degraded_mode_fallback",
    simulationUncertaintyNote:
      "The stale traffic outcome lowers source/data quality for scenario estimates and uses cached traffic plus field reports rather than claiming live routing certainty.",
    helperMetricRefs,
    actionLedgerRefs: Object.freeze([ref("ActionLedgerEntry", action.id)]),
    traceRefs: Object.freeze([ref("AgentTraceEvent", event.traceEventId)]),
    ownershipReadiness,
    finalReady: ownershipReadiness.finalReady
  });
};
