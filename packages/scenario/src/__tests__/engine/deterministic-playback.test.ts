import { canonicalScenarioStepIds } from "../../index.js";
import { runFullScenarioEngine } from "../../engine/scenario-engine.js";
import {
  playScenarioEngineRun,
  replayScenarioEngineFromSnapshotStore
} from "../../playback/scenario-playback.js";
import {
  createReplaySnapshotStore,
  hydrateReplaySnapshotStore
} from "../../playback/replay-snapshot-store.js";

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

const expectedMainStepIds = canonicalScenarioStepIds.filter((stepId) => !stepId.startsWith("step_r"));

const sourceRun = runFullScenarioEngine();
const playback = playScenarioEngineRun();
assertEqual(playback.playbackLabel, "deterministic_engine_playback", "live playback is labeled as deterministic engine playback");
assertDeepEqual(playback.replayedStepIds, expectedMainStepIds, "playback reproduces every main scenario step");
assertDeepEqual(
  playback.snapshotIds,
  sourceRun.snapshots.map((snapshot) => snapshot.id),
  "playback snapshot ids match a full engine run"
);
assertDeepEqual(
  playback.streamSequence.find((entry) => entry.scenarioStepId === "step_006_heat_escalation")?.streamIds,
  ["weather", "vulnerability_resource"],
  "playback preserves multi-stream heat escalation"
);

const snapshotStore = createReplaySnapshotStore(sourceRun);
assertEqual(snapshotStore.provenanceLabel, "scenario_engine_snapshot_store", "snapshot store is engine-labeled");
assertDeepEqual(snapshotStore.stepIds, expectedMainStepIds, "snapshot store records the main step order");
assertDeepEqual(
  snapshotStore.snapshotIds,
  expectedMainStepIds.map((stepId) => `snapshot_${stepId}`),
  "snapshot store records deterministic snapshot ids"
);

const hydratedStore = hydrateReplaySnapshotStore(JSON.parse(JSON.stringify(snapshotStore)));
assertDeepEqual(hydratedStore, snapshotStore, "snapshot store can be serialized and hydrated deterministically");

const replay = replayScenarioEngineFromSnapshotStore(hydratedStore);
assertEqual(replay.playbackLabel, "deterministic_snapshot_replay", "snapshot replay is labeled");
assertDeepEqual(replay.replayedStepIds, playback.replayedStepIds, "snapshot replay reproduces the same step sequence");
assertDeepEqual(replay.snapshotIds, snapshotStore.snapshotIds, "snapshot replay reproduces the same snapshot ids");
assertEqual(
  replay.mobileVerificationReplay?.provenanceLabel,
  "captured_mobile_replay_backup",
  "replayed mobile verification is labeled captured/replayed"
);
assertEqual(
  replay.mobileVerificationReplay?.liveDashboardOriginated,
  false,
  "replayed mobile verification is not labeled as a live dashboard action"
);
assert(
  replay.run.stepResults.some(
    (result) =>
      result.scenarioStepId === "step_008_mobile_verification" &&
      result.mobileVerificationProvenance?.provenanceLabel === "captured_mobile_replay_backup"
  ),
  "replay step result carries captured mobile verification provenance"
);
