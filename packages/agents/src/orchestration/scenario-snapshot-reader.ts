import type { AgentName, ObjectRef, PrefixedId } from "@drainguard/contracts";
import type {
  AgentLinkagePlanProjection,
  ScenarioEngineRobustnessResult,
  ScenarioEngineRun,
  ScenarioEngineStepResult,
  ScenarioSnapshot
} from "@drainguard/scenario";

export interface AgentScenarioSnapshot {
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly snapshot?: ScenarioSnapshot;
  readonly sourceTimelineEventId?: PrefixedId<"scenarioTimelineEvent">;
  readonly scenarioTimeSeconds?: number;
  readonly completedStepIds: readonly PrefixedId<"scenarioStep">[];
  readonly objectRefs: readonly ObjectRef[];
  readonly signalIds: readonly PrefixedId<"signal">[];
  readonly signalClusterIds: readonly PrefixedId<"signalCluster">[];
  readonly incidentIds: readonly PrefixedId<"incident">[];
  readonly dataQualityStatusIds: readonly PrefixedId<"dataQualityStatus">[];
  readonly degradedModeEventIds: readonly PrefixedId<"degradedModeEvent">[];
  readonly actionLedgerEntryIds: readonly PrefixedId<"actionLedgerEntry">[];
  readonly plannedAgentRunIds: readonly PrefixedId<"agentRun">[];
  readonly plannedAgentOutputIds: readonly PrefixedId<"agentOutput">[];
  readonly plannedTraceEventIds: readonly PrefixedId<"agentTraceEvent">[];
  readonly plannedRawTraceRefs: readonly string[];
  readonly plannedAgentResponsibilities: readonly AgentName[];
  readonly agentLinkage: AgentLinkagePlanProjection;
  readonly synthetic: true;
}

type ScenarioResult = ScenarioEngineStepResult | ScenarioEngineRobustnessResult;

const freezeArray = <T>(values: readonly T[]): readonly T[] => Object.freeze([...values]);

const unique = <T>(values: readonly T[]): readonly T[] => {
  const seen = new Set<T>();
  const uniqueValues: T[] = [];

  for (const value of values) {
    if (!seen.has(value)) {
      seen.add(value);
      uniqueValues.push(value);
    }
  }

  return freezeArray(uniqueValues);
};

const uniqueObjectRefs = (refs: readonly ObjectRef[]): readonly ObjectRef[] => {
  const seen = new Set<string>();
  const uniqueRefs: ObjectRef[] = [];

  for (const ref of refs) {
    const key = `${ref.type}:${ref.id}`;
    if (!seen.has(key)) {
      seen.add(key);
      uniqueRefs.push(Object.freeze({ ...ref }) as ObjectRef);
    }
  }

  return freezeArray(uniqueRefs);
};

const idsByType = <TId extends string>(refs: readonly ObjectRef[], type: ObjectRef["type"]): readonly TId[] =>
  unique(refs.filter((ref) => ref.type === type).map((ref) => ref.id as TId));

const findScenarioResult = (run: ScenarioEngineRun, stepId: string): ScenarioResult | undefined =>
  [...run.stepResults, ...run.robustnessResults].find((result) => result.scenarioStepId === stepId);

const actionLedgerIdsFromLinkage = (
  linkage: AgentLinkagePlanProjection
): readonly PrefixedId<"actionLedgerEntry">[] =>
  unique([
    ...linkage.agentOutputs.flatMap((output) => output.actionLedgerEntryIds),
    ...linkage.agentTraceEvents.flatMap((event) => event.actionLedgerEntryIds ?? [])
  ]);

export const readScenarioSnapshot = (run: ScenarioEngineRun, stepId: string): AgentScenarioSnapshot => {
  const result = findScenarioResult(run, stepId);

  if (!result) {
    throw new RangeError(`Unknown or unavailable DrainGuard scenario step id: ${stepId}`);
  }

  const snapshot = "snapshot" in result ? result.snapshot : undefined;
  const objectRefs = uniqueObjectRefs([
    ...("objectRefs" in result ? result.objectRefs : []),
    ...(snapshot?.objectRefs ?? []),
    ...result.agentLinkage.objectRefs,
    ...result.agentLinkage.agentOutputs.flatMap((output) => output.stateDeltaRefs),
    ...result.agentLinkage.agentTraceEvents.flatMap((event) => event.outputObjectRefs),
    ...result.agentLinkage.agentTraceEvents.flatMap((event) =>
      event.inputSignalIds.map((id) => ({ type: "Signal", id }) as ObjectRef)
    ),
    ...result.agentLinkage.agentTraceEvents.flatMap((event) =>
      event.incidentIds.map((id) => ({ type: "Incident", id }) as ObjectRef)
    )
  ]);

  return Object.freeze({
    scenarioRunId: result.scenarioRunId,
    scenarioStepId: result.scenarioStepId,
    ...(snapshot ? { snapshot } : {}),
    ...("sourceTimelineEventId" in (snapshot ?? {}) && snapshot
      ? { sourceTimelineEventId: snapshot.sourceTimelineEventId }
      : {}),
    ...(snapshot ? { scenarioTimeSeconds: snapshot.scenarioTimeSeconds } : {}),
    completedStepIds: freezeArray(snapshot?.completedStepIds ?? run.mainCompletedStepIds),
    objectRefs,
    signalIds: idsByType<PrefixedId<"signal">>(objectRefs, "Signal"),
    signalClusterIds: idsByType<PrefixedId<"signalCluster">>(objectRefs, "SignalCluster"),
    incidentIds: idsByType<PrefixedId<"incident">>(objectRefs, "Incident"),
    dataQualityStatusIds: idsByType<PrefixedId<"dataQualityStatus">>(objectRefs, "DataQualityStatus"),
    degradedModeEventIds: idsByType<PrefixedId<"degradedModeEvent">>(objectRefs, "DegradedModeEvent"),
    actionLedgerEntryIds: actionLedgerIdsFromLinkage(result.agentLinkage),
    plannedAgentRunIds: freezeArray(result.agentLinkage.agentRunIds),
    plannedAgentOutputIds: freezeArray(result.agentLinkage.agentOutputIds),
    plannedTraceEventIds: freezeArray(result.agentLinkage.agentTraceEventIds),
    plannedRawTraceRefs: freezeArray(result.agentLinkage.rawTraceRefs),
    plannedAgentResponsibilities: freezeArray(result.agentLinkage.agentResponsibilities),
    agentLinkage: result.agentLinkage,
    synthetic: true as const
  });
};
