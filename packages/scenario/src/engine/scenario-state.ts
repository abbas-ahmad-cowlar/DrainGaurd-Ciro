import type { PrefixedId } from "@drainguard/contracts";
import { canonicalScenarioRun } from "../fixtures/scenario-run.js";
import { canonicalScenarioStepIds } from "../fixtures/scenario-steps.js";
import { createScenarioEventLogRow, type ScenarioEventLogRow } from "./scenario-event-log.js";
import {
  assertCanonicalScenarioStepId,
  createScenarioSnapshot,
  type ScenarioSnapshot
} from "./scenario-snapshots.js";

export interface ScenarioState {
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly currentStepId?: PrefixedId<"scenarioStep">;
  readonly currentScenarioTimeSeconds: number;
  readonly completedStepIds: readonly PrefixedId<"scenarioStep">[];
  readonly eventHistory: readonly ScenarioEventLogRow[];
  readonly snapshotHistory: readonly ScenarioSnapshot[];
  readonly syntheticDataLabel: string;
}

const freezeArray = <T>(values: readonly T[]): readonly T[] => Object.freeze([...values]);

const nextExpectedStepId = (state: ScenarioState): PrefixedId<"scenarioStep"> | undefined =>
  canonicalScenarioStepIds[state.completedStepIds.length];

const freezeScenarioState = (state: ScenarioState): ScenarioState =>
  Object.freeze({
    ...state,
    completedStepIds: freezeArray(state.completedStepIds),
    eventHistory: freezeArray(state.eventHistory),
    snapshotHistory: freezeArray(state.snapshotHistory)
  });

export const createScenarioState = (): ScenarioState =>
  freezeScenarioState({
    scenarioRunId: canonicalScenarioRun.id,
    currentScenarioTimeSeconds: 0,
    completedStepIds: freezeArray([]),
    eventHistory: freezeArray([]),
    snapshotHistory: freezeArray([]),
    syntheticDataLabel: canonicalScenarioRun.syntheticDataLabel
  });

export const recordScenarioStep = (state: ScenarioState, stepId: PrefixedId<"scenarioStep">): ScenarioState => {
  const canonicalStepId = assertCanonicalScenarioStepId(stepId);
  const expectedStepId = nextExpectedStepId(state);

  if (expectedStepId && canonicalStepId !== expectedStepId) {
    throw new RangeError(`Scenario state expected next canonical step ${expectedStepId}, received ${canonicalStepId}.`);
  }

  if (state.completedStepIds.includes(canonicalStepId)) {
    throw new RangeError(`Scenario step already recorded in state: ${canonicalStepId}`);
  }

  const completedStepIds = freezeArray([...state.completedStepIds, canonicalStepId]);
  const eventLogRow = createScenarioEventLogRow(canonicalStepId);
  const snapshot = createScenarioSnapshot(canonicalStepId, completedStepIds);

  return freezeScenarioState({
    scenarioRunId: state.scenarioRunId,
    currentStepId: canonicalStepId,
    currentScenarioTimeSeconds: snapshot.scenarioTimeSeconds,
    completedStepIds,
    eventHistory: freezeArray([...state.eventHistory, eventLogRow]),
    snapshotHistory: freezeArray([...state.snapshotHistory, snapshot]),
    syntheticDataLabel: state.syntheticDataLabel
  });
};

export const resetScenarioState = (_state?: ScenarioState): ScenarioState => createScenarioState();
