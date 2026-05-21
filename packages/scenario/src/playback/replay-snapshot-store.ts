import type { PrefixedId } from "@drainguard/contracts";
import type { ScenarioEngineRun } from "../engine/scenario-engine.js";
import type { ScenarioSnapshot, ScenarioSnapshotId } from "../engine/scenario-snapshots.js";
import { cloneFixture, cloneFixtures } from "../streams/stream-types.js";

export type ReplaySnapshotStoreProvenanceLabel = "scenario_engine_snapshot_store";

export interface ReplaySnapshotStore {
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly provenanceLabel: ReplaySnapshotStoreProvenanceLabel;
  readonly stepIds: readonly PrefixedId<"scenarioStep">[];
  readonly snapshotIds: readonly ScenarioSnapshotId[];
  readonly snapshots: readonly ScenarioSnapshot[];
  readonly capturedFromStatus: "completed";
  readonly replayMobileVerificationLabel: "captured_mobile_replay_backup";
  readonly synthetic: true;
}

const freezeArray = <T>(values: readonly T[]): readonly T[] => Object.freeze([...values]);

const assertReplaySnapshotStore = (input: ReplaySnapshotStore): void => {
  if (input.scenarioRunId !== "sr_dg_demo_001") {
    throw new RangeError(`Replay snapshot store must use sr_dg_demo_001, received ${input.scenarioRunId}.`);
  }
  if (input.provenanceLabel !== "scenario_engine_snapshot_store") {
    throw new RangeError(`Replay snapshot store has invalid provenance label ${input.provenanceLabel}.`);
  }
  if (input.stepIds.length !== input.snapshotIds.length || input.stepIds.length !== input.snapshots.length) {
    throw new RangeError("Replay snapshot store step, snapshot id, and snapshot arrays must have equal length.");
  }

  input.snapshots.forEach((snapshot, index) => {
    const expectedStepId = input.stepIds[index];
    const expectedSnapshotId = input.snapshotIds[index];
    if (snapshot.currentStepId !== expectedStepId || snapshot.id !== expectedSnapshotId) {
      throw new RangeError(`Replay snapshot store mismatch at index ${index}.`);
    }
  });
};

export const createReplaySnapshotStore = (run: ScenarioEngineRun): ReplaySnapshotStore => {
  if (run.status !== "completed") {
    throw new RangeError("Replay snapshot store requires a completed scenario engine run.");
  }

  return Object.freeze({
    scenarioRunId: run.scenarioRunId,
    provenanceLabel: "scenario_engine_snapshot_store" as const,
    stepIds: freezeArray(run.snapshots.map((snapshot) => snapshot.currentStepId)),
    snapshotIds: freezeArray(run.snapshots.map((snapshot) => snapshot.id)),
    snapshots: cloneFixtures(run.snapshots),
    capturedFromStatus: "completed" as const,
    replayMobileVerificationLabel: "captured_mobile_replay_backup" as const,
    synthetic: true as const
  });
};

export const hydrateReplaySnapshotStore = (input: ReplaySnapshotStore): ReplaySnapshotStore => {
  const hydrated = cloneFixture(input);
  assertReplaySnapshotStore(hydrated);

  return Object.freeze({
    ...hydrated,
    stepIds: freezeArray(hydrated.stepIds),
    snapshotIds: freezeArray(hydrated.snapshotIds),
    snapshots: cloneFixtures(hydrated.snapshots)
  });
};
