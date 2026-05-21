import type { AgentRun, PrefixedId } from "@drainguard/contracts";
import { agentRunFixtures } from "../../fixtures/agent-evidence-plan.js";
import {
  advanceNextScenarioControl,
  advanceScenarioControlToStep,
  exportCurrentScenarioControlState,
  replayCapturedMobileVerification,
  resetScenarioControls,
  startScenarioControls,
  triggerDegradedTrafficControl,
  triggerSecondaryRobustnessControl
} from "../../engine/scenario-controls.js";
import { injectDegradedTrafficFallback } from "../../engine/degraded-mode-injection.js";
import { projectAgentLinkageForStep, projectAgentLinkagePlan } from "../../engine/agent-linkage-plan.js";
import { injectSecondaryRobustnessStep } from "../../engine/robustness-injection.js";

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

const assertDeepEqual = (actual: unknown, expected: unknown, message: string): void => {
  const actualJson = JSON.stringify(actual);
  const expectedJson = JSON.stringify(expected);
  if (actualJson !== expectedJson) {
    throw new Error(`${message}: expected ${expectedJson}, received ${actualJson}`);
  }
};

const expectRangeError = (action: () => unknown, messageIncludes: string, label: string): void => {
  let rejected = false;
  try {
    action();
  } catch (error) {
    rejected = error instanceof RangeError && String(error.message).includes(messageIncludes);
  }
  assert(rejected, label);
};

const advanceThrough = (
  targetStepId: PrefixedId<"scenarioStep">
): ReturnType<typeof startScenarioControls> => {
  let controlState = startScenarioControls();
  while (controlState.scenarioState.currentStepId !== targetStepId) {
    controlState = advanceNextScenarioControl(controlState);
  }
  return controlState;
};

let controlState = startScenarioControls();
assertEqual(controlState.status, "started", "scenario controls start in started status");
assertEqual(controlState.scenarioState.currentStepId, undefined, "started controls do not advance a step by themselves");
assertDeepEqual(controlState.mainCompletedStepIds, [], "started controls have no completed main steps");

controlState = advanceNextScenarioControl(controlState);
assertEqual(controlState.scenarioState.currentStepId, "step_001_social_water", "advance next records first main step");
assertDeepEqual(controlState.mainCompletedStepIds, ["step_001_social_water"], "first main step is tracked");

expectRangeError(
  () => advanceScenarioControlToStep(controlState, "step_003_rainfall_support"),
  "requires prior main step",
  "controls reject skipped canonical main steps"
);

controlState = advanceScenarioControlToStep(controlState, "step_002_social_cluster");
assertEqual(controlState.scenarioState.currentStepId, "step_002_social_cluster", "advance to next valid canonical step succeeds");

expectRangeError(
  () => advanceScenarioControlToStep(controlState, "step_002_social_cluster"),
  "already completed",
  "controls reject repeated canonical steps"
);
expectRangeError(
  () => advanceScenarioControlToStep(controlState, "step_r01_duplicate_social_downweight"),
  "Use triggerSecondaryRobustnessControl",
  "main controls reject secondary robustness as primary timeline"
);
expectRangeError(
  () => advanceScenarioControlToStep(controlState, "step_999_unknown"),
  "Unknown DrainGuard scenario step id",
  "controls reject unknown step ids"
);

const beforeSecondary = controlState;
const afterSecondary = triggerSecondaryRobustnessControl(controlState, "step_r01_duplicate_social_downweight");
assertEqual(
  afterSecondary.scenarioState.currentStepId,
  beforeSecondary.scenarioState.currentStepId,
  "secondary robustness trigger does not mutate main timeline step"
);
assertDeepEqual(
  afterSecondary.secondaryTriggeredStepIds,
  ["step_r01_duplicate_social_downweight"],
  "secondary robustness trigger records evidence-only step"
);
assert(
  afterSecondary.secondaryEventHistory.some((row) => row.scenarioStepId === "step_r01_duplicate_social_downweight"),
  "secondary robustness trigger appends event-log refs"
);

expectRangeError(
  () => triggerDegradedTrafficControl(startScenarioControls()),
  "requires completed dependency step_008_mobile_verification",
  "degraded traffic trigger rejects premature injection"
);

const beforeMobileReplay = advanceThrough("step_007_utility_clue");
const replayedMobile = replayCapturedMobileVerification(beforeMobileReplay);
assertEqual(replayedMobile.scenarioState.currentStepId, "step_008_mobile_verification", "captured mobile replay advances only to mobile verification step");
assertEqual(
  replayedMobile.mobileVerificationReplay?.provenanceLabel,
  "captured_mobile_replay_backup",
  "mobile replay is labeled as backup provenance"
);
assertEqual(
  replayedMobile.mobileVerificationReplay?.liveDashboardOriginated,
  false,
  "mobile replay cannot look dashboard-originated"
);
assertEqual(
  replayedMobile.mobileVerificationReplay?.origin,
  "mobile_captured_replay",
  "mobile replay origin remains captured mobile replay"
);

const beforeDegraded = advanceThrough("step_008_mobile_verification");
const afterDegraded = triggerDegradedTrafficControl(beforeDegraded);
assertEqual(afterDegraded.scenarioState.currentStepId, "step_009_traffic_stale", "degraded trigger advances to stale traffic step");
assertEqual(afterDegraded.degradedModeInjection?.scenarioStepId, "step_009_traffic_stale", "degraded trigger stores injection result");
assert(
  afterDegraded.degradedModeInjection?.fallbackRefs.some(
    (ref) => ref.type === "ActionLedgerEntry" && ref.id === "act_degraded_fallback_001"
  ),
  "degraded trigger links fallback action ref"
);

const exportedState = exportCurrentScenarioControlState(afterDegraded);
assertEqual(exportedState.status, "started", "export current state preserves control status");
assertDeepEqual(
  exportedState.mainCompletedStepIds,
  [
    "step_001_social_water",
    "step_002_social_cluster",
    "step_003_rainfall_support",
    "step_004_traffic_spike",
    "step_005_heat_signal",
    "step_006_heat_escalation",
    "step_007_utility_clue",
    "step_008_mobile_verification",
    "step_009_traffic_stale"
  ],
  "export current state preserves completed main timeline"
);

const resetState = resetScenarioControls(afterDegraded);
assertEqual(resetState.scenarioState.currentStepId, undefined, "reset clears current step");
assertDeepEqual(resetState.mainCompletedStepIds, [], "reset clears main completed steps");
assertDeepEqual(resetState.secondaryTriggeredStepIds, [], "reset clears secondary trigger state");

const degradedA = injectDegradedTrafficFallback();
const degradedB = injectDegradedTrafficFallback();
assertDeepEqual(degradedA, degradedB, "degraded traffic injection is deterministic");
assertEqual(degradedA.scenarioStepId, "step_009_traffic_stale", "degraded injection uses canonical stale traffic step");
assertEqual(degradedA.dataQualityStatuses[0]?.status, "stale", "degraded injection exposes stale status");
assertEqual(degradedA.dataQualityStatuses[0]?.confidenceImpactScore, -12, "degraded injection exposes confidence impact");
assertEqual(degradedA.dataQualityStatuses[0]?.sourceDataQualityScore, 88, "degraded injection exposes derived source quality score");
assertEqual(degradedA.sourceQualityLabel, "source_quality", "degraded injection labels source quality distinctly");
assertEqual(degradedA.degradedModeEvents[0]?.eventType, "stale_data", "degraded injection exposes degraded event type");
assert(
  degradedA.cachedTrafficRefs.some((ref) => ref.type === "Signal" && ref.id === "sig_traffic_g10_001") &&
    degradedA.fieldReportFallbackRefs.some((ref) => ref.type === "Signal" && ref.id === "sig_field_verify_001") &&
    degradedA.fallbackActionRefs.some((ref) => ref.type === "ActionLedgerEntry" && ref.id === "act_degraded_fallback_001"),
  "degraded injection exposes cached traffic, field report fallback, and fallback action refs"
);

for (const robustnessStepId of [
  "step_r01_duplicate_social_downweight",
  "step_r02_low_location_confidence",
  "step_r03_rate_limit_fallback"
] as const) {
  const robustnessA = injectSecondaryRobustnessStep(robustnessStepId);
  const robustnessB = injectSecondaryRobustnessStep(robustnessStepId);
  assertDeepEqual(robustnessA, robustnessB, `${robustnessStepId} robustness injection is deterministic`);
  assertEqual(robustnessA.scenarioStepId, robustnessStepId, `${robustnessStepId} uses canonical robustness step`);
  assertEqual(robustnessA.mainTimelineMutation, false, `${robustnessStepId} stays outside the main timeline`);
  assertEqual(robustnessA.supported, true, `${robustnessStepId} emits fixture-backed support`);
  assert(robustnessA.objectRefs.length > 0, `${robustnessStepId} exposes fixture object refs`);
}
expectRangeError(
  () => injectSecondaryRobustnessStep("step_005_heat_signal"),
  "not a secondary robustness step",
  "secondary robustness injection rejects main timeline steps"
);

const linkagePlan = projectAgentLinkagePlan();
assert(
  linkagePlan.some((projection) => projection.scenarioStepId === "step_006_heat_escalation"),
  "agent linkage projection includes heat escalation"
);
for (const projection of linkagePlan) {
  assertEqual(projection.linkageStatus, projection.agentRunIds.length > 0 ? "planned_pending_execution" : "not_applicable", `${projection.scenarioStepId} linkage status is derived`);
  assertDeepEqual(projection.rawTraceRefs, [], `${projection.scenarioStepId} has no raw trace refs`);
  assert(projection.agentRuns.every((run) => run.status === "planned"), `${projection.scenarioStepId} only surfaces planned runs`);
  assert(projection.agentRuns.every((run) => !run.rawTraceRef), `${projection.scenarioStepId} planned runs have no rawTraceRef`);
  assert(projection.agentRuns.every((run) => run.toolCallRefs.length === 0), `${projection.scenarioStepId} has no fake tool-call refs`);
}

const heatLinkage = projectAgentLinkageForStep("step_006_heat_escalation");
assert(
  heatLinkage.agentResponsibilities.includes("severity_evolution") &&
    heatLinkage.agentResponsibilities.includes("resource_allocation") &&
    heatLinkage.agentResponsibilities.includes("communication_alerting"),
  "heat escalation linkage surfaces future planned responsibilities"
);
assert(
  heatLinkage.objectRefs.some((ref) => ref.type === "Signal" && ref.id === "sig_heat_index_001") &&
    heatLinkage.objectRefs.some((ref) => ref.type === "ResourceInventorySnapshot" && ref.id === "ris_step_006"),
  "heat escalation linkage preserves object refs"
);
expectRangeError(
  () => projectAgentLinkageForStep("step_999_unknown"),
  "Unknown DrainGuard scenario step id",
  "agent linkage projection rejects unknown step ids"
);

for (const run of agentRunFixtures as readonly AgentRun[]) {
  assert(run.status !== "succeeded", `${run.id} fixture remains non-succeeded`);
  assert(!run.rawTraceRef, `${run.id} fixture has no rawTraceRef`);
}
