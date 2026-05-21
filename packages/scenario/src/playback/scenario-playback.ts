import type { PrefixedId, SignalSource } from "@drainguard/contracts";
import {
  runFullScenarioEngine,
  type RunFullScenarioEngineOptions,
  type ScenarioEngineRun
} from "../engine/scenario-engine.js";
import type { ScenarioSnapshotId } from "../engine/scenario-snapshots.js";
import { cloneFixture, cloneFixtures, type MockStreamEmitterId } from "../streams/stream-types.js";
import type { ReplaySnapshotStore } from "./replay-snapshot-store.js";
import { hydrateReplaySnapshotStore } from "./replay-snapshot-store.js";

export type ScenarioPlaybackLabel =
  | "deterministic_engine_playback"
  | "deterministic_snapshot_replay";

export interface ScenarioPlaybackStreamSequenceEntry {
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly streamIds: readonly MockStreamEmitterId[];
  readonly sources: readonly SignalSource[];
}

export interface ScenarioPlaybackResult {
  readonly playbackLabel: ScenarioPlaybackLabel;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly replayedStepIds: readonly PrefixedId<"scenarioStep">[];
  readonly snapshotIds: readonly ScenarioSnapshotId[];
  readonly eventLogRowIds: readonly `engine_event_${string}`[];
  readonly streamSequence: readonly ScenarioPlaybackStreamSequenceEntry[];
  readonly mobileVerificationReplay?: ScenarioEngineRun["mobileVerificationReplay"];
  readonly run: ScenarioEngineRun;
  readonly synthetic: true;
}

const freezeArray = <T>(values: readonly T[]): readonly T[] => Object.freeze([...values]);

const unique = <T>(values: readonly T[]): readonly T[] => {
  const seen = new Set<T>();
  const output: T[] = [];

  for (const value of values) {
    if (!seen.has(value)) {
      seen.add(value);
      output.push(value);
    }
  }

  return freezeArray(output);
};

const createPlaybackResult = (
  run: ScenarioEngineRun,
  playbackLabel: ScenarioPlaybackLabel
): ScenarioPlaybackResult =>
  Object.freeze({
    playbackLabel,
    scenarioRunId: run.scenarioRunId,
    replayedStepIds: cloneFixtures(run.mainCompletedStepIds),
    snapshotIds: cloneFixtures(run.snapshots.map((snapshot) => snapshot.id)),
    eventLogRowIds: cloneFixtures(run.eventLog.map((row) => row.id)),
    streamSequence: cloneFixtures(
      run.stepResults.map((result) => ({
        scenarioStepId: result.scenarioStepId,
        streamIds: result.streamEmissions.map((emission) => emission.streamId),
        sources: unique(result.streamEmissions.flatMap((emission) => emission.sources))
      }))
    ),
    ...(run.mobileVerificationReplay ? { mobileVerificationReplay: cloneFixture(run.mobileVerificationReplay) } : {}),
    run,
    synthetic: true as const
  });

export const playScenarioEngineRun = (
  options: RunFullScenarioEngineOptions = {}
): ScenarioPlaybackResult => createPlaybackResult(runFullScenarioEngine(options), "deterministic_engine_playback");

export const replayScenarioEngineFromSnapshotStore = (
  snapshotStore: ReplaySnapshotStore
): ScenarioPlaybackResult => {
  const hydratedStore = hydrateReplaySnapshotStore(snapshotStore);
  const replayRun = runFullScenarioEngine({
    mobileVerificationMode: hydratedStore.replayMobileVerificationLabel
  });
  const replaySnapshotIds = replayRun.snapshots.map((snapshot) => snapshot.id);

  if (JSON.stringify(replaySnapshotIds) !== JSON.stringify(hydratedStore.snapshotIds)) {
    throw new Error("Snapshot replay did not reproduce the stored snapshot id sequence.");
  }

  return createPlaybackResult(replayRun, "deterministic_snapshot_replay");
};
