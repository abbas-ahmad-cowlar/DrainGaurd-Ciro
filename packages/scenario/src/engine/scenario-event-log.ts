import type {
  ActionLedgerEntry,
  AgentOutput,
  AgentRun,
  AgentTraceEvent,
  DataQualityStatus,
  ObjectRef,
  PrefixedId,
  ScenarioEventType,
  SignalSource
} from "@drainguard/contracts";
import { actionLedgerFixtures } from "../fixtures/action-ledger.js";
import { agentOutputFixtures, agentRunFixtures, agentTraceEventFixtures } from "../fixtures/agent-evidence-plan.js";
import { dataQualityStatusFixtures } from "../fixtures/degraded-data-quality.js";
import { canonicalScenarioRun } from "../fixtures/scenario-run.js";
import { canonicalScenarioStepIds, scenarioTimelineEvents } from "../fixtures/scenario-steps.js";
import {
  assertCanonicalScenarioStepId,
  scenarioSnapshotIdForStep,
  type ScenarioSnapshotId
} from "./scenario-snapshots.js";

export type ScenarioEventLogProvenanceLabel = "static_fixture";
export type FutureAgentLinkageStatus = "planned_pending_execution" | "not_applicable";

export interface FutureAgentLinkageRefs {
  readonly agentRunIds: readonly PrefixedId<"agentRun">[];
  readonly agentOutputIds: readonly PrefixedId<"agentOutput">[];
  readonly agentTraceEventIds: readonly PrefixedId<"agentTraceEvent">[];
  readonly rawTraceRefs: readonly string[];
}

export interface ScenarioEventLogRow {
  readonly id: `engine_event_${string}`;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly timelineEventId: PrefixedId<"scenarioTimelineEvent">;
  readonly scenarioTimeSeconds: number;
  readonly eventType: ScenarioEventType;
  readonly source: SignalSource;
  readonly emittedObjectRefs: readonly ObjectRef[];
  readonly snapshotId: ScenarioSnapshotId;
  readonly provenanceLabel: ScenarioEventLogProvenanceLabel;
  readonly dataQualityRefs: readonly ObjectRef<"DataQualityStatus">[];
  readonly actionLedgerRefs: readonly ObjectRef<"ActionLedgerEntry">[];
  readonly futureAgentLinkageRefs: FutureAgentLinkageRefs;
  readonly futureAgentLinkageStatus: FutureAgentLinkageStatus;
  readonly synthetic: true;
}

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

const cloneObjectRefs = (refs: readonly ObjectRef[]): readonly ObjectRef[] =>
  freezeArray(refs.map((ref) => Object.freeze({ ...ref }) as ObjectRef));

const objectRefsFor = <TType extends ObjectRef["type"], TItem extends { readonly id: ObjectRef<TType>["id"] }>(
  type: TType,
  items: readonly TItem[]
): readonly ObjectRef<TType>[] =>
  freezeArray(items.map((item) => Object.freeze({ type, id: item.id }) as ObjectRef<TType>));

const ids = <T extends { readonly id: string }>(items: readonly T[]): readonly T["id"][] => unique(items.map((item) => item.id));

const assertPendingAgentLinkage = (
  runs: readonly AgentRun[],
  traceEvents: readonly AgentTraceEvent[],
  stepId: PrefixedId<"scenarioStep">
): void => {
  for (const run of runs) {
    if (run.status !== "planned") {
      throw new Error(`Scenario engine foundation can only link planned future AgentRun records for ${stepId}; ${run.id} is ${run.status}.`);
    }
    if (run.rawTraceRef) {
      throw new Error(`Scenario engine foundation must not link raw Antigravity traces for ${stepId}; ${run.id} has ${run.rawTraceRef}.`);
    }
  }

  for (const traceEvent of traceEvents) {
    if (traceEvent.rawTraceRef) {
      throw new Error(`Scenario engine foundation must not link raw Antigravity trace refs for ${stepId}; ${traceEvent.id} has ${traceEvent.rawTraceRef}.`);
    }
  }
};

const timelineEventForStep = (stepId: PrefixedId<"scenarioStep">) => {
  const timelineEvent = scenarioTimelineEvents.find((event) => event.scenarioStepId === stepId);

  if (!timelineEvent) {
    throw new RangeError(`Missing timeline event for DrainGuard scenario step id: ${stepId}`);
  }

  return timelineEvent;
};

const futureAgentLinkageForStep = (stepId: PrefixedId<"scenarioStep">): FutureAgentLinkageRefs => {
  const timelineEvent = timelineEventForStep(stepId);
  const traceEvents = (agentTraceEventFixtures as readonly AgentTraceEvent[]).filter(
    (traceEvent) => traceEvent.scenarioStepId === stepId || (timelineEvent.traceEventIds ?? []).includes(traceEvent.id)
  );
  const outputsByStep = (agentOutputFixtures as readonly AgentOutput[]).filter((output) => output.scenarioStepId === stepId);
  const traceOutputIds = traceEvents.flatMap((traceEvent) => traceEvent.agentOutputIds);
  const agentOutputIds = unique([...ids(outputsByStep), ...traceOutputIds]);
  const runs = (agentRunFixtures as readonly AgentRun[]).filter(
    (run) => run.scenarioStepIds.includes(stepId) || traceEvents.some((traceEvent) => traceEvent.agentRunId === run.id) || agentOutputIds.some((outputId) => run.agentOutputIds?.includes(outputId))
  );

  assertPendingAgentLinkage(runs, traceEvents, stepId);

  return Object.freeze({
    agentRunIds: ids(runs),
    agentOutputIds,
    agentTraceEventIds: unique([...(timelineEvent.traceEventIds ?? []), ...ids(traceEvents)]),
    rawTraceRefs: freezeArray([])
  });
};

export const createScenarioEventLogRow = (stepId: PrefixedId<"scenarioStep">): ScenarioEventLogRow => {
  const canonicalStepId = assertCanonicalScenarioStepId(stepId);
  const timelineEvent = timelineEventForStep(canonicalStepId);
  const dataQualityRefs = objectRefsFor(
    "DataQualityStatus",
    (dataQualityStatusFixtures as readonly DataQualityStatus[]).filter((status) => status.scenarioStepId === canonicalStepId)
  );
  const actionLedgerRefs = objectRefsFor(
    "ActionLedgerEntry",
    (actionLedgerFixtures as readonly ActionLedgerEntry[]).filter((entry) => entry.scenarioStepId === canonicalStepId)
  );
  const futureAgentLinkageRefs = futureAgentLinkageForStep(canonicalStepId);
  const hasAgentLinkage =
    futureAgentLinkageRefs.agentRunIds.length > 0 ||
    futureAgentLinkageRefs.agentOutputIds.length > 0 ||
    futureAgentLinkageRefs.agentTraceEventIds.length > 0;

  return Object.freeze({
    id: `engine_event_${canonicalStepId.replace(/^step_/, "")}`,
    scenarioRunId: canonicalScenarioRun.id,
    scenarioStepId: canonicalStepId,
    timelineEventId: timelineEvent.id,
    scenarioTimeSeconds: timelineEvent.scenarioTimeSeconds,
    eventType: timelineEvent.type,
    source: timelineEvent.source,
    emittedObjectRefs: cloneObjectRefs(timelineEvent.objectRefs),
    snapshotId: scenarioSnapshotIdForStep(canonicalStepId),
    provenanceLabel: "static_fixture",
    dataQualityRefs,
    actionLedgerRefs,
    futureAgentLinkageRefs,
    futureAgentLinkageStatus: hasAgentLinkage ? "planned_pending_execution" : "not_applicable",
    synthetic: true
  });
};

export const createScenarioEventLog = (
  stepIds: readonly PrefixedId<"scenarioStep">[] = canonicalScenarioStepIds
): readonly ScenarioEventLogRow[] => freezeArray(stepIds.map((stepId) => createScenarioEventLogRow(stepId)));
