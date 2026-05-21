import { buildPhase6RobustnessOutcomes } from "../results/robustness-outcome-builder.js";

const assert = (condition: unknown, message: string): void => {
  if (!condition) {
    throw new Error(message);
  }
};

const assertEqual = <T>(actual: T, expected: T, message: string): void => {
  if (actual !== expected) {
    throw new Error(`${message}. Expected ${String(expected)}, received ${String(actual)}.`);
  }
};

const robustness = buildPhase6RobustnessOutcomes();

assertEqual(robustness.secondaryProofPair.ready, true, "duplicate plus low-location should be the default evidence-backed pair");
assertEqual(
  robustness.secondaryProofPair.proofIds.join(","),
  "outcome_phase6_duplicate_signal_robustness_001,outcome_phase6_low_location_robustness_001",
  "default secondary pair should use duplicate and low-location proofs"
);

assertEqual(robustness.duplicate.id, "outcome_phase6_duplicate_signal_robustness_001", "duplicate outcome id should be stable");
assertEqual(robustness.duplicate.scenarioStepIds[0], "step_r01_duplicate_social_downweight", "duplicate proof links the robustness step");
assertEqual(robustness.duplicate.dataQualityStatusRef.id, "dqs_r01_duplicate_social_001", "duplicate proof links data-quality row");
assertEqual(robustness.duplicate.confidenceTreatment.duplicateSignalAddsConfidence, false, "duplicate signal must not count as another supporting report");
assertEqual(robustness.duplicate.confidenceTreatment.confidenceInflated, false, "duplicate signal must not inflate confidence");
assertEqual(robustness.duplicate.confidenceTreatment.downweightedContributionScore, 0, "duplicate contribution should be downweighted to zero");
assertEqual(robustness.duplicate.createdIncidentIds.length, 0, "duplicate robustness proof must not create a new incident");
assert(robustness.duplicate.traceRefs.some((ref) => ref.id === "trace_duplicate_downweight_001"), "duplicate proof links trace");

assertEqual(robustness.lowLocation.id, "outcome_phase6_low_location_robustness_001", "low-location outcome id should be stable");
assertEqual(robustness.lowLocation.scenarioStepIds[0], "step_r02_low_location_confidence", "low-location proof links robustness step");
assertEqual(robustness.lowLocation.dataQualityStatusRef.id, "dqs_r02_low_location_001", "low-location proof links data-quality row");
assertEqual(robustness.lowLocation.confidenceTreatment.confidenceCapApplied, true, "low-location proof caps confidence");
assertEqual(robustness.lowLocation.confidenceTreatment.maxClassificationConfidence, 49, "low-location proof caps confidence below probable");
assertEqual(robustness.lowLocation.escalationGuidance.verificationRecommended, true, "low-location proof recommends verification guidance");
assert(robustness.lowLocation.traceRefs.some((ref) => ref.id === "trace_low_location_001"), "low-location proof links trace");

assertEqual(robustness.rateLimit.id, "outcome_phase6_rate_limit_fallback_001", "rate-limit outcome id should be stable");
assertEqual(robustness.rateLimit.supportStatus, "planned_test_only", "rate-limit fallback remains planned/test-only by default");
assertEqual(robustness.rateLimit.realApiFailureClaimed, false, "rate-limit outcome must not pretend a real API failure occurred");
assertEqual(robustness.rateLimit.promotedAsSecondProof, false, "rate-limit should not replace low-location when low-location is evidence-backed");
assert(
  robustness.rateLimit.blockedReason.includes("synthetic fixture") &&
    robustness.rateLimit.actionLedgerRefs.some((ref) => ref.id === "act_rate_limit_fallback_001"),
  "rate-limit outcome should cite fixture support while staying non-final"
);

assertEqual(robustness.duplicate.ownershipReadiness.finalReady, false, "duplicate proof remains non-ready without Antigravity provenance");
assertEqual(robustness.lowLocation.ownershipReadiness.finalReady, false, "low-location proof remains non-ready without Antigravity provenance");
