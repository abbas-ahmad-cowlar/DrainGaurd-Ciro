import type { ObjectRef, PrefixedId } from "@drainguard/contracts";
import { canonicalScenarioRun } from "../fixtures/scenario-run.js";
import { canonicalScenarioStepIds } from "../fixtures/scenario-steps.js";
import {
  emitMockStreamStep,
  type MockStreamEmission
} from "../streams/mock-stream-registry.js";
import { cloneFixture, cloneFixtures } from "../streams/stream-types.js";
import {
  advanceNextScenarioControl,
  advanceScenarioControlToStep,
  replayCapturedMobileVerification,
  startScenarioControls,
  triggerDegradedTrafficControl,
  triggerSecondaryRobustnessControl,
  type MobileVerificationReplayBackup,
  type ScenarioControlState
} from "./scenario-controls.js";
import { projectAgentLinkageForStep, type AgentLinkagePlanProjection } from "./agent-linkage-plan.js";
import type { DegradedTrafficInjectionResult } from "./degraded-mode-injection.js";
import type { SecondaryRobustnessInjectionResult, SecondaryRobustnessStepId } from "./robustness-injection.js";
import type { ScenarioEventLogRow } from "./scenario-event-log.js";
import type { ScenarioSnapshot } from "./scenario-snapshots.js";

export type ScenarioEngineStatus = "ready" | "running" | "completed";
export type ScenarioEngineMobileVerificationMode =
  | "controlled_field_responder_fixture"
  | "captured_mobile_replay_backup";

export interface ScenarioEngineScopeGuardrails {
  readonly antigravityTraceEvidenceCreated: false;
  readonly mobileUiCreated: false;
  readonly dashboardUiCreated: false;
  readonly simulationCalculationCreated: false;
  readonly baselineCalculationCreated: false;
  readonly realPublicAlertsSent: false;
  readonly liveApisCalled: false;
  readonly screenshotsOrRecordingsCreated: false;
}

export interface ControlledMobileVerificationProvenance {
  readonly scenarioStepId: "step_008_mobile_verification";
  readonly provenanceLabel: "controlled_field_responder_fixture";
  readonly origin: "field_responder_fixture";
  readonly liveDashboardOriginated: false;
  readonly resultingSignalId: "sig_field_verify_001";
  readonly fieldVerificationReportId: "vr_g10_water_001";
  readonly synthetic: true;
}

export type ScenarioEngineMobileVerificationProvenance =
  | ControlledMobileVerificationProvenance
  | MobileVerificationReplayBackup;

export interface ScenarioEngineStepResult {
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly eventLogRow: ScenarioEventLogRow;
  readonly snapshot: ScenarioSnapshot;
  readonly streamEmissions: readonly MockStreamEmission[];
  readonly objectRefs: readonly ObjectRef[];
  readonly agentLinkage: AgentLinkagePlanProjection;
  readonly degradedModeInjection?: DegradedTrafficInjectionResult;
  readonly mobileVerificationProvenance?: ScenarioEngineMobileVerificationProvenance;
  readonly synthetic: true;
}

export interface ScenarioEngineRobustnessResult {
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: SecondaryRobustnessStepId;
  readonly eventLogRow: ScenarioEventLogRow;
  readonly streamEmissions: readonly MockStreamEmission[];
  readonly objectRefs: readonly ObjectRef[];
  readonly injection: SecondaryRobustnessInjectionResult;
  readonly agentLinkage: AgentLinkagePlanProjection;
  readonly synthetic: true;
}

export interface ScenarioEngineRun {
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly status: ScenarioEngineStatus;
  readonly controlState: ScenarioControlState;
  readonly mainCompletedStepIds: readonly PrefixedId<"scenarioStep">[];
  readonly stepResults: readonly ScenarioEngineStepResult[];
  readonly robustnessResults: readonly ScenarioEngineRobustnessResult[];
  readonly streamEmissions: readonly MockStreamEmission[];
  readonly eventLog: readonly ScenarioEventLogRow[];
  readonly snapshots: readonly ScenarioSnapshot[];
  readonly agentLinkagePlan: readonly AgentLinkagePlanProjection[];
  readonly degradedModeInjection?: DegradedTrafficInjectionResult;
  readonly mobileVerificationReplay?: MobileVerificationReplayBackup;
  readonly syntheticDataLabel: string;
  readonly scopeGuardrails: ScenarioEngineScopeGuardrails;
  readonly synthetic: true;
}

export interface AdvanceScenarioEngineOptions {
  readonly mobileVerificationMode?: ScenarioEngineMobileVerificationMode;
}

export interface RunFullScenarioEngineOptions extends AdvanceScenarioEngineOptions {}

export const mainScenarioStepIds = Object.freeze(
  canonicalScenarioStepIds.filter((stepId) => !stepId.startsWith("step_r"))
) as readonly PrefixedId<"scenarioStep">[];

export const secondaryRobustnessStepIds = Object.freeze(
  canonicalScenarioStepIds.filter((stepId) => stepId.startsWith("step_r"))
) as readonly SecondaryRobustnessStepId[];

export const scenarioEngineScopeGuardrails: ScenarioEngineScopeGuardrails = Object.freeze({
  antigravityTraceEvidenceCreated: false,
  mobileUiCreated: false,
  dashboardUiCreated: false,
  simulationCalculationCreated: false,
  baselineCalculationCreated: false,
  realPublicAlertsSent: false,
  liveApisCalled: false,
  screenshotsOrRecordingsCreated: false
});

const freezeArray = <T>(values: readonly T[]): readonly T[] => Object.freeze([...values]);

const uniqueRefs = (refs: readonly ObjectRef[]): readonly ObjectRef[] => {
  const seen = new Set<string>();
  const unique: ObjectRef[] = [];

  for (const ref of refs) {
    const key = `${ref.type}:${ref.id}`;
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(ref);
    }
  }

  return freezeArray(unique.map((ref) => Object.freeze({ ...ref }) as ObjectRef));
};

const isMainScenarioStepId = (stepId: string): stepId is PrefixedId<"scenarioStep"> =>
  (mainScenarioStepIds as readonly string[]).includes(stepId);

const assertMainScenarioStepId = (stepId: string): PrefixedId<"scenarioStep"> => {
  if (!isMainScenarioStepId(stepId)) {
    throw new RangeError(`${stepId} is not a main DrainGuard scenario engine step.`);
  }

  return stepId as PrefixedId<"scenarioStep">;
};

const lastItem = <T>(values: readonly T[], label: string): T => {
  const value = values[values.length - 1];
  if (!value) {
    throw new Error(`Scenario engine expected ${label} to be present.`);
  }

  return value;
};

const controlledMobileVerificationProvenance = (): ControlledMobileVerificationProvenance =>
  Object.freeze({
    scenarioStepId: "step_008_mobile_verification",
    provenanceLabel: "controlled_field_responder_fixture",
    origin: "field_responder_fixture",
    liveDashboardOriginated: false,
    resultingSignalId: "sig_field_verify_001",
    fieldVerificationReportId: "vr_g10_water_001",
    synthetic: true as const
  });

const mobileVerificationProvenanceForStep = (
  controlState: ScenarioControlState,
  stepId: PrefixedId<"scenarioStep">
): ScenarioEngineMobileVerificationProvenance | undefined => {
  if (stepId !== "step_008_mobile_verification") {
    return undefined;
  }

  return controlState.mobileVerificationReplay
    ? cloneFixture(controlState.mobileVerificationReplay)
    : controlledMobileVerificationProvenance();
};

const createStepResult = (
  controlState: ScenarioControlState,
  stepId: PrefixedId<"scenarioStep">
): ScenarioEngineStepResult => {
  const eventLogRow = lastItem(controlState.scenarioState.eventHistory, "event log row");
  const snapshot = lastItem(controlState.scenarioState.snapshotHistory, "snapshot");
  const streamEmissions = emitMockStreamStep(stepId);
  const objectRefs = uniqueRefs([
    ...eventLogRow.emittedObjectRefs,
    ...streamEmissions.flatMap((emission) => emission.objectRefs)
  ]);

  if (eventLogRow.scenarioStepId !== stepId || snapshot.currentStepId !== stepId) {
    throw new Error(`Scenario engine step ${stepId} did not receive matching event and snapshot.`);
  }

  return Object.freeze({
    scenarioRunId: canonicalScenarioRun.id,
    scenarioStepId: stepId,
    eventLogRow: cloneFixture(eventLogRow),
    snapshot: cloneFixture(snapshot),
    streamEmissions: cloneFixtures(streamEmissions),
    objectRefs,
    agentLinkage: projectAgentLinkageForStep(stepId),
    ...(stepId === "step_009_traffic_stale" && controlState.degradedModeInjection
      ? { degradedModeInjection: cloneFixture(controlState.degradedModeInjection) }
      : {}),
    ...(mobileVerificationProvenanceForStep(controlState, stepId)
      ? { mobileVerificationProvenance: mobileVerificationProvenanceForStep(controlState, stepId) }
      : {}),
    synthetic: true as const
  });
};

const createRobustnessResult = (
  controlState: ScenarioControlState,
  stepId: SecondaryRobustnessStepId
): ScenarioEngineRobustnessResult => {
  const injection = lastItem(controlState.robustnessInjections, "robustness injection");
  const eventLogRow = lastItem(controlState.secondaryEventHistory, "secondary event log row");
  const streamEmissions = injection.streamEmissions;
  const objectRefs = uniqueRefs([
    ...eventLogRow.emittedObjectRefs,
    ...injection.objectRefs,
    ...streamEmissions.flatMap((emission) => emission.objectRefs)
  ]);

  if (eventLogRow.scenarioStepId !== stepId || injection.scenarioStepId !== stepId) {
    throw new Error(`Scenario engine robustness step ${stepId} did not receive matching event and injection.`);
  }

  return Object.freeze({
    scenarioRunId: canonicalScenarioRun.id,
    scenarioStepId: stepId,
    eventLogRow: cloneFixture(eventLogRow),
    streamEmissions: cloneFixtures(streamEmissions),
    objectRefs,
    injection: cloneFixture(injection),
    agentLinkage: projectAgentLinkageForStep(stepId),
    synthetic: true as const
  });
};

const deriveStatus = (completedStepIds: readonly PrefixedId<"scenarioStep">[]): ScenarioEngineStatus => {
  if (completedStepIds.length === 0) {
    return "ready";
  }

  return completedStepIds.length === mainScenarioStepIds.length ? "completed" : "running";
};

const freezeRun = (run: ScenarioEngineRun): ScenarioEngineRun =>
  Object.freeze({
    ...run,
    mainCompletedStepIds: freezeArray(run.mainCompletedStepIds),
    stepResults: freezeArray(run.stepResults),
    robustnessResults: freezeArray(run.robustnessResults),
    streamEmissions: freezeArray(run.streamEmissions),
    eventLog: freezeArray(run.eventLog),
    snapshots: freezeArray(run.snapshots),
    agentLinkagePlan: freezeArray(run.agentLinkagePlan)
  });

const rebuildRun = (input: {
  readonly controlState: ScenarioControlState;
  readonly stepResults: readonly ScenarioEngineStepResult[];
  readonly robustnessResults: readonly ScenarioEngineRobustnessResult[];
}): ScenarioEngineRun =>
  freezeRun({
    scenarioRunId: canonicalScenarioRun.id,
    status: deriveStatus(input.controlState.mainCompletedStepIds),
    controlState: input.controlState,
    mainCompletedStepIds: cloneFixtures(input.controlState.mainCompletedStepIds),
    stepResults: cloneFixtures(input.stepResults),
    robustnessResults: cloneFixtures(input.robustnessResults),
    streamEmissions: cloneFixtures(input.stepResults.flatMap((result) => result.streamEmissions)),
    eventLog: cloneFixtures(input.stepResults.map((result) => result.eventLogRow)),
    snapshots: cloneFixtures(input.stepResults.map((result) => result.snapshot)),
    agentLinkagePlan: cloneFixtures(input.stepResults.map((result) => result.agentLinkage)),
    ...(input.controlState.degradedModeInjection
      ? { degradedModeInjection: cloneFixture(input.controlState.degradedModeInjection) }
      : {}),
    ...(input.controlState.mobileVerificationReplay
      ? { mobileVerificationReplay: cloneFixture(input.controlState.mobileVerificationReplay) }
      : {}),
    syntheticDataLabel: canonicalScenarioRun.syntheticDataLabel,
    scopeGuardrails: scenarioEngineScopeGuardrails,
    synthetic: true as const
  });

export const createScenarioEngineRun = (): ScenarioEngineRun =>
  rebuildRun({
    controlState: startScenarioControls(),
    stepResults: [],
    robustnessResults: []
  });

export const advanceScenarioEngineToStep = (
  run: ScenarioEngineRun,
  stepId: string,
  options: AdvanceScenarioEngineOptions = {}
): ScenarioEngineRun => {
  const scenarioStepId = assertMainScenarioStepId(stepId);
  const nextControlState =
    scenarioStepId === "step_008_mobile_verification" &&
    options.mobileVerificationMode === "captured_mobile_replay_backup"
      ? replayCapturedMobileVerification(run.controlState)
      : scenarioStepId === "step_009_traffic_stale"
        ? triggerDegradedTrafficControl(run.controlState)
        : advanceScenarioControlToStep(run.controlState, scenarioStepId);
  const stepResult = createStepResult(nextControlState, scenarioStepId);

  return rebuildRun({
    controlState: nextControlState,
    stepResults: [...run.stepResults, stepResult],
    robustnessResults: run.robustnessResults
  });
};

export const advanceScenarioEngine = (
  run: ScenarioEngineRun,
  options: AdvanceScenarioEngineOptions = {}
): ScenarioEngineRun => {
  const nextStepId = mainScenarioStepIds[run.mainCompletedStepIds.length];
  if (!nextStepId) {
    throw new RangeError("No remaining main scenario engine steps to advance.");
  }

  if (
    nextStepId === "step_008_mobile_verification" ||
    nextStepId === "step_009_traffic_stale"
  ) {
    return advanceScenarioEngineToStep(run, nextStepId, options);
  }

  const nextControlState = advanceNextScenarioControl(run.controlState);
  const stepResult = createStepResult(nextControlState, nextStepId);

  return rebuildRun({
    controlState: nextControlState,
    stepResults: [...run.stepResults, stepResult],
    robustnessResults: run.robustnessResults
  });
};

export const runFullScenarioEngine = (
  options: RunFullScenarioEngineOptions = {}
): ScenarioEngineRun => {
  let run = createScenarioEngineRun();

  for (const stepId of mainScenarioStepIds) {
    run = advanceScenarioEngineToStep(run, stepId, options);
  }

  return run;
};

export const triggerScenarioEngineRobustness = (
  run: ScenarioEngineRun,
  stepId: string
): ScenarioEngineRun => {
  if (!(secondaryRobustnessStepIds as readonly string[]).includes(stepId)) {
    throw new RangeError(`${stepId} is not a supported secondary robustness step.`);
  }

  const robustnessStepId = stepId as SecondaryRobustnessStepId;
  const nextControlState = triggerSecondaryRobustnessControl(run.controlState, robustnessStepId);
  const robustnessResult = createRobustnessResult(nextControlState, robustnessStepId);

  return rebuildRun({
    controlState: nextControlState,
    stepResults: run.stepResults,
    robustnessResults: [...run.robustnessResults, robustnessResult]
  });
};
