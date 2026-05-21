import { renderDegradedModeNotice } from "../components/degraded/DegradedModeNotice.js";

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

const stale = renderDegradedModeNotice({ scenarioStepId: "step_009_traffic_stale" });

assertEqual(stale.relevantToAssignment, true, "stale traffic notice is relevant at the stale traffic step");
assertEqual(stale.scenarioStepId, "step_009_traffic_stale", "stale traffic notice uses the canonical step");
assertEqual(stale.degradedModeEventId, "deg_traffic_stale_001", "stale traffic notice links the degraded-mode event");
assert(stale.message.includes("Traffic feed stale"), "stale traffic notice uses stale fallback copy");
assert(stale.fallbackSource.includes("cached traffic plus field reports"), "stale traffic notice names cached and field-report fallback");
assertEqual(stale.sourceQualityLabel, "source quality", "stale traffic notice labels source quality distinctly");
assertEqual(stale.sourceQualityScore, 80, "stale traffic notice renders source quality score from outcome");
assertEqual(stale.confidenceImpactScore, -20, "stale traffic notice renders confidence impact from outcome");
assert(stale.qualityExplanation.includes("not incident confidence"), "stale traffic notice separates source quality from incident confidence");
assert(stale.traceRefs.includes("trace_degraded_traffic_001"), "stale traffic notice includes trace refs");
assert(stale.actionRefs.includes("act_degraded_fallback_001"), "stale traffic notice includes fallback action refs");
assertEqual(stale.ownershipStatus, "blocked_antigravity_ownership", "stale traffic notice preserves blocked ownership");
assertEqual(stale.finalReady, false, "stale traffic notice is non-final-ready without Antigravity provenance");

const notRelevant = renderDegradedModeNotice({ scenarioStepId: "step_008_mobile_verification" });

assertEqual(notRelevant.relevantToAssignment, false, "non-stale assignment steps do not show stale fallback as active");
assert(!notRelevant.message.includes("Traffic feed stale"), "non-stale assignment steps do not show stale fallback copy");
assertEqual(notRelevant.traceRefs.length, 0, "non-stale notice does not attach stale trace refs");
assertEqual(notRelevant.actionRefs.length, 0, "non-stale notice does not attach stale action refs");
