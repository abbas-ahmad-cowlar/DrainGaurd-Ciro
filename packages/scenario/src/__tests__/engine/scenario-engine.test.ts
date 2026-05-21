import type { AgentRun, Signal } from "@drainguard/contracts";
import { agentRunFixtures, canonicalScenarioStepIds, fullScenarioFixtureSet, signalFixtures } from "../../index.js";
import {
  createScenarioEngineRun,
  mainScenarioStepIds,
  runFullScenarioEngine,
  triggerScenarioEngineRobustness
} from "../../engine/scenario-engine.js";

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

const assertThrows = (action: () => void, message: string): void => {
  try {
    action();
  } catch {
    return;
  }

  throw new Error(message);
};

const expectedMainStepIds = canonicalScenarioStepIds.filter((stepId) => !stepId.startsWith("step_r"));

assertDeepEqual(mainScenarioStepIds, expectedMainStepIds, "engine exports the main scenario step ids only");

const initialRun = createScenarioEngineRun();
assertEqual(initialRun.scenarioRunId, "sr_dg_demo_001", "engine run uses canonical scenario run id");
assertEqual(initialRun.status, "ready", "new engine run starts ready");
assertDeepEqual(initialRun.mainCompletedStepIds, [], "new engine run has no completed main steps");
assertDeepEqual(initialRun.stepResults, [], "new engine run has no step results");
assertEqual(initialRun.scopeGuardrails.antigravityTraceEvidenceCreated, false, "engine does not create Antigravity trace evidence");
assertEqual(initialRun.scopeGuardrails.mobileUiCreated, false, "engine does not create mobile UI");
assertEqual(initialRun.scopeGuardrails.dashboardUiCreated, false, "engine does not create dashboard UI");
assertEqual(initialRun.scopeGuardrails.simulationCalculationCreated, false, "engine does not calculate simulation outcomes");
assertEqual(initialRun.scopeGuardrails.baselineCalculationCreated, false, "engine does not calculate baseline outcomes");

const fullRun = runFullScenarioEngine();
assertEqual(fullRun.status, "completed", "full engine run completes");
assertDeepEqual(fullRun.mainCompletedStepIds, expectedMainStepIds, "full engine run advances through every main step in order");
assertEqual(fullRun.stepResults.length, expectedMainStepIds.length, "full engine run records one result per main step");
assertEqual(fullRun.eventLog.length, expectedMainStepIds.length, "full engine run exposes main event log rows");
assertEqual(fullRun.snapshots.length, expectedMainStepIds.length, "full engine run exposes main snapshots");
assertDeepEqual(
  fullRun.stepResults.map((result) => result.scenarioStepId),
  expectedMainStepIds,
  "step results retain canonical main ordering"
);
assertDeepEqual(
  fullRun.snapshots.map((snapshot) => snapshot.id),
  expectedMainStepIds.map((stepId) => `snapshot_${stepId}`),
  "snapshot ids remain deterministic and step-linked"
);
assert(
  fullRun.stepResults.some(
    (result) =>
      result.scenarioStepId === "step_006_heat_escalation" &&
      result.streamEmissions.map((emission) => emission.streamId).join(",") === "weather,vulnerability_resource"
  ),
  "heat escalation connects weather and vulnerability/resource streams under one step"
);
assert(
  fullRun.stepResults.some(
    (result) =>
      result.scenarioStepId === "step_008_mobile_verification" &&
      result.mobileVerificationProvenance?.provenanceLabel === "controlled_field_responder_fixture" &&
      result.mobileVerificationProvenance.liveDashboardOriginated === false
  ),
  "mobile verification step is fixture-controlled and never dashboard-originated"
);
assertEqual(
  fullRun.degradedModeInjection?.scenarioStepId,
  "step_009_traffic_stale",
  "full engine run connects the stale-traffic degraded injection"
);
assertEqual(fullRun.degradedModeInjection?.supported, true, "stale-traffic degraded injection is fixture-backed");
assert(
  fullRun.agentLinkagePlan.some(
    (projection) =>
      projection.scenarioStepId === "step_008_mobile_verification" &&
      projection.agentResponsibilities.includes("verification_recovery_robustness")
  ),
  "full engine run projects planned future agent linkage for recovery"
);
assertEqual(Object.isFrozen(signalFixtures), true, "public signal fixture array is immutable");
assertEqual(Object.isFrozen(fullScenarioFixtureSet), true, "public aggregate fixture set is immutable");
assertEqual(Object.isFrozen(fullScenarioFixtureSet.signals), true, "aggregate signal fixture array is immutable");
assertEqual(Object.isFrozen(fullScenarioFixtureSet.signals[0]?.payload), true, "nested signal fixture payloads are immutable");
const baselineSnapshotSignalIds =
  fullRun.snapshots.find((snapshot) => snapshot.currentStepId === "step_011_baseline_compare")?.selectorReadyObjectIds.signalIds ??
  [];
assertThrows(
  () => {
    (signalFixtures as unknown as Signal[]).push({
      ...signalFixtures[0],
      id: "sig_mutation_probe_001"
    } as Signal);
  },
  "public signal fixture mutation is rejected"
);
assertThrows(
  () => {
    (fullScenarioFixtureSet.signals as unknown as Signal[]).push({
      ...signalFixtures[0],
      id: "sig_aggregate_mutation_probe_001"
    } as Signal);
  },
  "aggregate fixture mutation is rejected"
);
const rerunSnapshotSignalIds =
  runFullScenarioEngine().snapshots.find((snapshot) => snapshot.currentStepId === "step_011_baseline_compare")
    ?.selectorReadyObjectIds.signalIds ?? [];
assertDeepEqual(rerunSnapshotSignalIds, baselineSnapshotSignalIds, "attempted fixture mutation cannot alter later snapshots");
for (const projection of fullRun.agentLinkagePlan) {
  assertDeepEqual(projection.rawTraceRefs, [], `${projection.scenarioStepId} has no fake raw trace refs`);
  assert(projection.agentRuns.every((run) => run.status === "planned"), `${projection.scenarioStepId} surfaces planned runs only`);
}

let runWithRobustness = fullRun;
for (const robustnessStepId of [
  "step_r01_duplicate_social_downweight",
  "step_r02_low_location_confidence",
  "step_r03_rate_limit_fallback"
] as const) {
  const beforeMainSteps = runWithRobustness.mainCompletedStepIds;
  runWithRobustness = triggerScenarioEngineRobustness(runWithRobustness, robustnessStepId);
  assertDeepEqual(
    runWithRobustness.mainCompletedStepIds,
    beforeMainSteps,
    `${robustnessStepId} does not mutate the completed main timeline`
  );
  const robustnessResult = runWithRobustness.robustnessResults.find((result) => result.scenarioStepId === robustnessStepId);
  assert(robustnessResult, `${robustnessStepId} result is recorded`);
  assertEqual(robustnessResult?.injection.supported, true, `${robustnessStepId} is fixture-backed`);
  assert(robustnessResult?.eventLogRow.snapshotId, `${robustnessStepId} has event-log snapshot linkage`);
}

for (const run of agentRunFixtures as readonly AgentRun[]) {
  assert(run.status !== "succeeded", `${run.id} remains non-succeeded planned evidence`);
  assert(!run.rawTraceRef, `${run.id} has no fake rawTraceRef`);
}
