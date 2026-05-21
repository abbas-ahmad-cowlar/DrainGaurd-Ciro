import type { ObjectRef } from "@drainguard/contracts";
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

export interface Phase6DuplicateRobustnessOutcome {
  readonly id: "outcome_phase6_duplicate_signal_robustness_001";
  readonly scenarioRunId: "sr_dg_demo_001";
  readonly scenarioStepIds: readonly string[];
  readonly dataQualityStatusRef: ObjectRef<"DataQualityStatus">;
  readonly confidenceTreatment: {
    readonly duplicateSignalAddsConfidence: false;
    readonly confidenceInflated: false;
    readonly downweightedContributionScore: 0;
    readonly sourceDataQualityScore: number;
  };
  readonly createdIncidentIds: readonly string[];
  readonly actionLedgerRefs: readonly ObjectRef<"ActionLedgerEntry">[];
  readonly traceRefs: readonly ObjectRef<"AgentTraceEvent">[];
  readonly ownershipReadiness: Phase6OutcomeReadiness;
  readonly finalReady: boolean;
}

export interface Phase6LowLocationRobustnessOutcome {
  readonly id: "outcome_phase6_low_location_robustness_001";
  readonly scenarioRunId: "sr_dg_demo_001";
  readonly scenarioStepIds: readonly string[];
  readonly dataQualityStatusRef: ObjectRef<"DataQualityStatus">;
  readonly confidenceTreatment: {
    readonly confidenceCapApplied: true;
    readonly maxClassificationConfidence: 49;
    readonly sourceDataQualityScore: number;
  };
  readonly escalationGuidance: {
    readonly verificationRecommended: true;
    readonly fallbackMode: "field_reports";
    readonly verificationTaskRef: ObjectRef<"FieldVerificationTask">;
  };
  readonly actionLedgerRefs: readonly ObjectRef<"ActionLedgerEntry">[];
  readonly traceRefs: readonly ObjectRef<"AgentTraceEvent">[];
  readonly ownershipReadiness: Phase6OutcomeReadiness;
  readonly finalReady: boolean;
}

export interface Phase6RateLimitFallbackOutcome {
  readonly id: "outcome_phase6_rate_limit_fallback_001";
  readonly scenarioRunId: "sr_dg_demo_001";
  readonly scenarioStepIds: readonly string[];
  readonly supportStatus: "planned_test_only";
  readonly realApiFailureClaimed: false;
  readonly promotedAsSecondProof: false;
  readonly blockedReason: string;
  readonly degradedModeEventRef: ObjectRef<"DegradedModeEvent">;
  readonly dataQualityStatusRef: ObjectRef<"DataQualityStatus">;
  readonly actionLedgerRefs: readonly ObjectRef<"ActionLedgerEntry">[];
  readonly traceRefs: readonly ObjectRef<"AgentTraceEvent">[];
  readonly ownershipReadiness: Phase6OutcomeReadiness;
  readonly finalReady: boolean;
}

export interface Phase6RobustnessOutcomes {
  readonly duplicate: Phase6DuplicateRobustnessOutcome;
  readonly lowLocation: Phase6LowLocationRobustnessOutcome;
  readonly rateLimit: Phase6RateLimitFallbackOutcome;
  readonly secondaryProofPair: {
    readonly ready: true;
    readonly proofIds: readonly [
      "outcome_phase6_duplicate_signal_robustness_001",
      "outcome_phase6_low_location_robustness_001"
    ];
    readonly rateLimitFallbackPromoted: false;
  };
}

export const buildPhase6RobustnessOutcomes = (): Phase6RobustnessOutcomes => {
  const duplicateStatus = mustGet(dataQualityStatusById, "dqs_r01_duplicate_social_001", "DataQualityStatus");
  const lowLocationStatus = mustGet(dataQualityStatusById, "dqs_r02_low_location_001", "DataQualityStatus");
  const rateLimitStatus = mustGet(dataQualityStatusById, "dqs_r03_rate_limit_001", "DataQualityStatus");
  const rateLimitEvent = mustGet(degradedEventById, "deg_r03_rate_limit_001", "DegradedModeEvent");
  const verificationAction = mustGet(actionLedgerById, "act_verify_task_001", "ActionLedgerEntry");
  const rateLimitAction = mustGet(actionLedgerById, "act_rate_limit_fallback_001", "ActionLedgerEntry");
  const signalQualityOutput = getOutputBundle("out_signal_quality_001", ["trace_duplicate_downweight_001", "trace_low_location_001"]);
  const degradedOutput = getOutputBundle("out_degraded_mode_001", ["trace_rate_limit_fallback_001"]);
  const duplicateReadiness = evaluatePhase6OutcomeReadiness({
    outcomeName: "duplicate signal robustness",
    agentOutput: signalQualityOutput.agentOutput,
    agentRun: signalQualityOutput.agentRun,
    traceEvents: [signalQualityOutput.traceEvents[0]],
    helperMetricRefsRequired: false
  });
  const lowLocationReadiness = evaluatePhase6OutcomeReadiness({
    outcomeName: "low-location robustness",
    agentOutput: signalQualityOutput.agentOutput,
    agentRun: signalQualityOutput.agentRun,
    traceEvents: [signalQualityOutput.traceEvents[1]],
    helperMetricRefsRequired: false
  });
  const rateLimitReadiness = evaluatePhase6OutcomeReadiness({
    outcomeName: "rate-limit fallback",
    agentOutput: degradedOutput.agentOutput,
    agentRun: degradedOutput.agentRun,
    traceEvents: degradedOutput.traceEvents,
    helperMetricRefsRequired: false
  });

  return Object.freeze({
    duplicate: Object.freeze({
      id: "outcome_phase6_duplicate_signal_robustness_001",
      scenarioRunId: "sr_dg_demo_001",
      scenarioStepIds: Object.freeze([duplicateStatus.scenarioStepId]),
      dataQualityStatusRef: ref("DataQualityStatus", duplicateStatus.id),
      confidenceTreatment: Object.freeze({
        duplicateSignalAddsConfidence: false,
        confidenceInflated: false,
        downweightedContributionScore: 0,
        sourceDataQualityScore: duplicateStatus.sourceDataQualityScore
      }),
      createdIncidentIds: Object.freeze([]),
      actionLedgerRefs: Object.freeze([ref("ActionLedgerEntry", verificationAction.id)]),
      traceRefs: Object.freeze([ref("AgentTraceEvent", duplicateStatus.traceEventId)]),
      ownershipReadiness: duplicateReadiness,
      finalReady: duplicateReadiness.finalReady
    }),
    lowLocation: Object.freeze({
      id: "outcome_phase6_low_location_robustness_001",
      scenarioRunId: "sr_dg_demo_001",
      scenarioStepIds: Object.freeze([lowLocationStatus.scenarioStepId]),
      dataQualityStatusRef: ref("DataQualityStatus", lowLocationStatus.id),
      confidenceTreatment: Object.freeze({
        confidenceCapApplied: true,
        maxClassificationConfidence: 49,
        sourceDataQualityScore: lowLocationStatus.sourceDataQualityScore
      }),
      escalationGuidance: Object.freeze({
        verificationRecommended: true,
        fallbackMode: "field_reports",
        verificationTaskRef: ref("FieldVerificationTask", "task_verify_g10_water_001")
      }),
      actionLedgerRefs: Object.freeze([ref("ActionLedgerEntry", verificationAction.id)]),
      traceRefs: Object.freeze([ref("AgentTraceEvent", lowLocationStatus.traceEventId)]),
      ownershipReadiness: lowLocationReadiness,
      finalReady: lowLocationReadiness.finalReady
    }),
    rateLimit: Object.freeze({
      id: "outcome_phase6_rate_limit_fallback_001",
      scenarioRunId: "sr_dg_demo_001",
      scenarioStepIds: Object.freeze([rateLimitStatus.scenarioStepId]),
      supportStatus: "planned_test_only",
      realApiFailureClaimed: false,
      promotedAsSecondProof: false,
      blockedReason:
        "Rate-limit fallback has synthetic fixture and archived action-ledger support only; no real API failure or captured Antigravity execution is available.",
      degradedModeEventRef: ref("DegradedModeEvent", rateLimitEvent.id),
      dataQualityStatusRef: ref("DataQualityStatus", rateLimitStatus.id),
      actionLedgerRefs: Object.freeze([ref("ActionLedgerEntry", rateLimitAction.id)]),
      traceRefs: Object.freeze([ref("AgentTraceEvent", rateLimitStatus.traceEventId)]),
      ownershipReadiness: rateLimitReadiness,
      finalReady: false
    }),
    secondaryProofPair: Object.freeze({
      ready: true,
      proofIds: Object.freeze([
        "outcome_phase6_duplicate_signal_robustness_001",
        "outcome_phase6_low_location_robustness_001"
      ] as const),
      rateLimitFallbackPromoted: false
    })
  });
};
