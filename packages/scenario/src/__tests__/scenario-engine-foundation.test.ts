import type { AgentRun, ObjectRef } from "@drainguard/contracts";
import {
  agentRunFixtures,
  canonicalScenarioStepIds,
  fullScenarioFixtureSet,
  scenarioTimelineEvents
} from "../index.js";
import {
  createScenarioEventLog,
  createScenarioEventLogRow
} from "../engine/scenario-event-log.js";
import {
  createScenarioState,
  recordScenarioStep,
  resetScenarioState
} from "../engine/scenario-state.js";
import {
  createScenarioSnapshot,
  scenarioSnapshotIdForStep
} from "../engine/scenario-snapshots.js";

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

const ids = <T extends { readonly id: string }>(items: readonly T[]): readonly string[] => items.map((item) => item.id);
const byId = <T extends { readonly id: string }>(items: readonly T[], id: string): T | undefined => items.find((item) => item.id === id);

const firstStepId = "step_001_social_water";
const recoveryStepId = "step_008_mobile_verification";
const degradedStepId = "step_009_traffic_stale";

const fixtureJsonBefore = JSON.stringify(fullScenarioFixtureSet);

const initialState = createScenarioState();
assertEqual(initialState.scenarioRunId, "sr_dg_demo_001", "state uses canonical scenario run id");
assertEqual(initialState.currentStepId, undefined, "initial state has no current step");
assertDeepEqual(initialState.completedStepIds, [], "initial state has no completed steps");
assertDeepEqual(initialState.eventHistory, [], "initial state has no event history");
assertDeepEqual(initialState.snapshotHistory, [], "initial state has no snapshot history");
assert(Object.isFrozen(initialState), "initial state is immutable");
assert(Object.isFrozen(initialState.completedStepIds), "initial completed steps array is immutable");

const firstStepState = recordScenarioStep(initialState, firstStepId);
assertEqual(firstStepState.currentStepId, firstStepId, "recording a step updates currentStepId");
assertDeepEqual(firstStepState.completedStepIds, [firstStepId], "recording a step appends the completed step");
assertEqual(firstStepState.eventHistory.length, 1, "recording a step appends one event log row");
assertEqual(firstStepState.snapshotHistory.length, 1, "recording a step appends one snapshot");
assertDeepEqual(initialState.completedStepIds, [], "recordScenarioStep does not mutate the previous state");

const firstRow = firstStepState.eventHistory[0];
assert(firstRow, "first event log row exists");
assertEqual(firstRow.scenarioRunId, "sr_dg_demo_001", "event log row uses canonical run id");
assertEqual(firstRow.scenarioStepId, firstStepId, "event log row uses canonical step id");
assertEqual(firstRow.scenarioTimeSeconds, 0, "event log row preserves scenario time");
assertEqual(firstRow.eventType, "signal_emitted", "event log row preserves timeline event type");
assertEqual(firstRow.source, "citizen_social", "event log row preserves source");
assertEqual(firstRow.provenanceLabel, "static_fixture", "event log row labels fixture provenance");
assertEqual(firstRow.snapshotId, scenarioSnapshotIdForStep(firstStepId), "event log row links to stable snapshot id");
assert(
  firstRow.emittedObjectRefs.some((ref: ObjectRef) => ref.type === "Signal" && ref.id === "sig_g10_social_001"),
  "event log row preserves emitted object refs"
);

const degradedRow = createScenarioEventLogRow(degradedStepId);
assertEqual(degradedRow.scenarioStepId, degradedStepId, "degraded row uses requested canonical step");
assertDeepEqual(ids(degradedRow.dataQualityRefs), ["dqs_traffic_stale_001"], "event log captures data-quality refs supplied by fixtures");
assertDeepEqual(ids(degradedRow.actionLedgerRefs), ["act_degraded_fallback_001"], "event log captures action-ledger refs supplied by fixtures");
assert(
  degradedRow.futureAgentLinkageRefs.agentRunIds.includes("run_verification_recovery_planned_001"),
  "event log preserves planned future agent run refs"
);
assert(
  degradedRow.futureAgentLinkageRefs.agentTraceEventIds.includes("trace_degraded_traffic_001"),
  "event log preserves planned future trace event refs"
);
assertDeepEqual(degradedRow.futureAgentLinkageRefs.rawTraceRefs, [], "event log does not invent raw Antigravity trace refs");
assertEqual(degradedRow.futureAgentLinkageStatus, "planned_pending_execution", "future agent linkage remains pending");

const eventLog = createScenarioEventLog([firstStepId, degradedStepId]);
assertDeepEqual(
  eventLog.map((row: { readonly scenarioStepId: string }) => row.scenarioStepId),
  [firstStepId, degradedStepId],
  "event log factory preserves requested canonical ordering"
);

const recoverySnapshot = createScenarioSnapshot(recoveryStepId);
assertEqual(recoverySnapshot.id, "snapshot_step_008_mobile_verification", "snapshot id is stable and step-linked");
assertEqual(recoverySnapshot.currentStepId, recoveryStepId, "snapshot records current step");
assertDeepEqual(
  recoverySnapshot.completedStepIds,
  canonicalScenarioStepIds.slice(0, canonicalScenarioStepIds.indexOf(recoveryStepId) + 1),
  "snapshot derives canonical completed steps through current step"
);
assert(
  recoverySnapshot.objectRefs.some((ref: ObjectRef) => ref.type === "FieldVerificationReport" && ref.id === "vr_g10_water_001"),
  "snapshot preserves object refs for mobile verification"
);
assert(
  recoverySnapshot.selectorReadyObjectIds.incidentIds.includes("inc_g10_water_001") &&
    recoverySnapshot.selectorReadyObjectIds.incidentIds.includes("inc_heat_zone_h_001"),
  "snapshot keeps selector-ready incident ids"
);
assertDeepEqual(
  recoverySnapshot.selectorReadyObjectIds.publicAlertIds,
  ids(fullScenarioFixtureSet.publicAlerts),
  "snapshot keeps selector-ready public alert ids"
);
assert(Object.isFrozen(recoverySnapshot.selectorReadyObjectIds.publicAlertIds), "selector-ready id arrays are immutable");

const resetState = resetScenarioState(firstStepState);
assertEqual(resetState.currentStepId, undefined, "reset clears current step");
assertDeepEqual(resetState.completedStepIds, [], "reset clears completed steps");
assertDeepEqual(resetState.eventHistory, [], "reset clears event history");
assertDeepEqual(resetState.snapshotHistory, [], "reset clears snapshot history");

try {
  (firstStepState.completedStepIds as string[]).push("step_002_social_cluster");
} catch {
  // Frozen arrays should reject mutation attempts at runtime.
}
assertDeepEqual(firstStepState.completedStepIds, [firstStepId], "state history resists mutation attempts");
assertEqual(JSON.stringify(fullScenarioFixtureSet), fixtureJsonBefore, "engine foundation helpers do not mutate fixture source objects");

for (const runId of degradedRow.futureAgentLinkageRefs.agentRunIds) {
  const run = byId(agentRunFixtures as readonly AgentRun[], runId);
  assert(run, `${runId} exists in planned agent run fixtures`);
  assertEqual(run?.status, "planned", `${runId} remains planned, not succeeded`);
  assert(!run?.rawTraceRef, `${runId} has no fake raw trace ref`);
}

assert(
  scenarioTimelineEvents.some((event) => event.scenarioStepId === recoveryStepId),
  "recovery snapshot is anchored to an existing timeline event"
);
