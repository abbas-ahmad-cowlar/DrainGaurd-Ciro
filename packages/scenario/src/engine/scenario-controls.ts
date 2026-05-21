import type { PrefixedId } from "@drainguard/contracts";
import { canonicalScenarioStepIds } from "../fixtures/scenario-steps.js";
import { cloneFixture, cloneFixtures } from "../streams/stream-types.js";
import { injectDegradedTrafficFallback, type DegradedTrafficInjectionResult } from "./degraded-mode-injection.js";
import { injectSecondaryRobustnessStep, type SecondaryRobustnessInjectionResult, type SecondaryRobustnessStepId } from "./robustness-injection.js";
import { createScenarioEventLogRow, type ScenarioEventLogRow } from "./scenario-event-log.js";
import { createScenarioState, recordScenarioStep, resetScenarioState, type ScenarioState } from "./scenario-state.js";
import { assertCanonicalScenarioStepId } from "./scenario-snapshots.js";

export type ScenarioControlStatus = "started";
export type MobileVerificationReplayProvenance = "captured_mobile_replay_backup";

export interface MobileVerificationReplayBackup {
  readonly scenarioStepId: "step_008_mobile_verification";
  readonly provenanceLabel: MobileVerificationReplayProvenance;
  readonly origin: "mobile_captured_replay";
  readonly liveDashboardOriginated: false;
  readonly resultingSignalId: "sig_field_verify_001";
  readonly fieldVerificationReportId: "vr_g10_water_001";
  readonly synthetic: true;
}

export interface ScenarioControlState {
  readonly status: ScenarioControlStatus;
  readonly scenarioState: ScenarioState;
  readonly mainCompletedStepIds: readonly PrefixedId<"scenarioStep">[];
  readonly secondaryTriggeredStepIds: readonly SecondaryRobustnessStepId[];
  readonly secondaryEventHistory: readonly ScenarioEventLogRow[];
  readonly robustnessInjections: readonly SecondaryRobustnessInjectionResult[];
  readonly degradedModeInjection?: DegradedTrafficInjectionResult;
  readonly mobileVerificationReplay?: MobileVerificationReplayBackup;
}

const mainScenarioStepIds = canonicalScenarioStepIds.filter(
  (stepId) => !stepId.startsWith("step_r")
) as readonly PrefixedId<"scenarioStep">[];

const secondaryScenarioStepIds = canonicalScenarioStepIds.filter((stepId) =>
  stepId.startsWith("step_r")
) as readonly SecondaryRobustnessStepId[];

const freezeArray = <T>(values: readonly T[]): readonly T[] => Object.freeze([...values]);

const freezeControlState = (state: ScenarioControlState): ScenarioControlState =>
  Object.freeze({
    ...state,
    mainCompletedStepIds: freezeArray(state.mainCompletedStepIds),
    secondaryTriggeredStepIds: freezeArray(state.secondaryTriggeredStepIds),
    secondaryEventHistory: freezeArray(state.secondaryEventHistory),
    robustnessInjections: freezeArray(state.robustnessInjections)
  });

const isSecondaryScenarioStepId = (stepId: PrefixedId<"scenarioStep">): stepId is SecondaryRobustnessStepId =>
  (secondaryScenarioStepIds as readonly string[]).includes(stepId);

const mainStepIndex = (stepId: PrefixedId<"scenarioStep">): number =>
  mainScenarioStepIds.indexOf(stepId);

export const startScenarioControls = (): ScenarioControlState =>
  freezeControlState({
    status: "started",
    scenarioState: createScenarioState(),
    mainCompletedStepIds: freezeArray([]),
    secondaryTriggeredStepIds: freezeArray([]),
    secondaryEventHistory: freezeArray([]),
    robustnessInjections: freezeArray([])
  });

export const resetScenarioControls = (_state?: ScenarioControlState): ScenarioControlState =>
  freezeControlState({
    status: "started",
    scenarioState: resetScenarioState(),
    mainCompletedStepIds: freezeArray([]),
    secondaryTriggeredStepIds: freezeArray([]),
    secondaryEventHistory: freezeArray([]),
    robustnessInjections: freezeArray([])
  });

export const advanceScenarioControlToStep = (
  state: ScenarioControlState,
  stepId: string
): ScenarioControlState => {
  const canonicalStepId = assertCanonicalScenarioStepId(stepId);

  if (isSecondaryScenarioStepId(canonicalStepId)) {
    throw new RangeError(`Use triggerSecondaryRobustnessControl for evidence-only step ${canonicalStepId}.`);
  }

  const targetIndex = mainStepIndex(canonicalStepId);
  const completedCount = state.mainCompletedStepIds.length;

  if (targetIndex < completedCount) {
    throw new RangeError(`Scenario step already completed: ${canonicalStepId}.`);
  }

  if (targetIndex > completedCount) {
    const dependencyStepId = mainScenarioStepIds[completedCount];
    throw new RangeError(
      `Scenario step ${canonicalStepId} requires prior main step ${dependencyStepId ?? "none"} to be completed first.`
    );
  }

  const scenarioState = recordScenarioStep(state.scenarioState, canonicalStepId);

  return freezeControlState({
    ...state,
    scenarioState,
    mainCompletedStepIds: freezeArray([...state.mainCompletedStepIds, canonicalStepId])
  });
};

export const advanceNextScenarioControl = (state: ScenarioControlState): ScenarioControlState => {
  const nextStepId = mainScenarioStepIds[state.mainCompletedStepIds.length];
  if (!nextStepId) {
    throw new RangeError("No remaining main scenario steps to advance.");
  }

  return advanceScenarioControlToStep(state, nextStepId);
};

export const triggerSecondaryRobustnessControl = (
  state: ScenarioControlState,
  stepId: string
): ScenarioControlState => {
  const canonicalStepId = assertCanonicalScenarioStepId(stepId);

  if (!isSecondaryScenarioStepId(canonicalStepId)) {
    throw new RangeError(`${canonicalStepId} is not a secondary robustness step.`);
  }

  if (state.secondaryTriggeredStepIds.includes(canonicalStepId)) {
    throw new RangeError(`Secondary robustness step already triggered: ${canonicalStepId}.`);
  }

  const robustnessInjection = injectSecondaryRobustnessStep(canonicalStepId);
  const eventLogRow = createScenarioEventLogRow(canonicalStepId);

  return freezeControlState({
    ...state,
    secondaryTriggeredStepIds: freezeArray([...state.secondaryTriggeredStepIds, canonicalStepId]),
    secondaryEventHistory: freezeArray([...state.secondaryEventHistory, eventLogRow]),
    robustnessInjections: freezeArray([...state.robustnessInjections, robustnessInjection])
  });
};

export const triggerDegradedTrafficControl = (state: ScenarioControlState): ScenarioControlState => {
  if (!state.mainCompletedStepIds.includes("step_008_mobile_verification")) {
    throw new RangeError("Triggering degraded traffic requires completed dependency step_008_mobile_verification.");
  }

  const advancedState = state.mainCompletedStepIds.includes("step_009_traffic_stale")
    ? state
    : advanceScenarioControlToStep(state, "step_009_traffic_stale");

  return freezeControlState({
    ...advancedState,
    degradedModeInjection: injectDegradedTrafficFallback()
  });
};

export const replayCapturedMobileVerification = (state: ScenarioControlState): ScenarioControlState => {
  if (!state.mainCompletedStepIds.includes("step_007_utility_clue")) {
    throw new RangeError("Captured mobile verification replay requires completed dependency step_007_utility_clue.");
  }

  if (state.mainCompletedStepIds.includes("step_008_mobile_verification")) {
    throw new RangeError("Captured mobile verification replay cannot overwrite an existing verification step.");
  }

  const advancedState = advanceScenarioControlToStep(state, "step_008_mobile_verification");

  return freezeControlState({
    ...advancedState,
    mobileVerificationReplay: Object.freeze({
      scenarioStepId: "step_008_mobile_verification",
      provenanceLabel: "captured_mobile_replay_backup",
      origin: "mobile_captured_replay",
      liveDashboardOriginated: false,
      resultingSignalId: "sig_field_verify_001",
      fieldVerificationReportId: "vr_g10_water_001",
      synthetic: true as const
    })
  });
};

export const exportCurrentScenarioControlState = (state: ScenarioControlState): ScenarioControlState =>
  freezeControlState({
    ...cloneFixture(state),
    scenarioState: {
      ...cloneFixture(state.scenarioState),
      completedStepIds: cloneFixtures(state.scenarioState.completedStepIds),
      eventHistory: cloneFixtures(state.scenarioState.eventHistory),
      snapshotHistory: cloneFixtures(state.scenarioState.snapshotHistory)
    }
  });
