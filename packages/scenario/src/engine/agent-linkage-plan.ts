import type {
  AgentName,
  AgentOutput,
  AgentRun,
  AgentTraceEvent,
  ObjectRef,
  PrefixedId
} from "@drainguard/contracts";
import { agentOutputFixtures, agentRunFixtures, agentTraceEventFixtures } from "../fixtures/agent-evidence-plan.js";
import { canonicalScenarioStepIds } from "../fixtures/scenario-steps.js";
import { cloneFixtures } from "../streams/stream-types.js";
import { createScenarioEventLogRow, type FutureAgentLinkageStatus } from "./scenario-event-log.js";
import { assertCanonicalScenarioStepId } from "./scenario-snapshots.js";

export interface AgentLinkagePlanProjection {
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly timelineEventId: PrefixedId<"scenarioTimelineEvent">;
  readonly linkageStatus: FutureAgentLinkageStatus;
  readonly agentResponsibilities: readonly AgentName[];
  readonly objectRefs: readonly ObjectRef[];
  readonly agentRunIds: readonly PrefixedId<"agentRun">[];
  readonly agentOutputIds: readonly PrefixedId<"agentOutput">[];
  readonly agentTraceEventIds: readonly PrefixedId<"agentTraceEvent">[];
  readonly agentRuns: readonly AgentRun[];
  readonly agentOutputs: readonly AgentOutput[];
  readonly agentTraceEvents: readonly AgentTraceEvent[];
  readonly rawTraceRefs: readonly string[];
  readonly synthetic: true;
}

const unique = <T>(values: readonly T[]): readonly T[] => {
  const seen = new Set<T>();
  const uniqueValues: T[] = [];

  for (const value of values) {
    if (!seen.has(value)) {
      seen.add(value);
      uniqueValues.push(value);
    }
  }

  return Object.freeze(uniqueValues);
};

const assertPlannedOnly = (
  stepId: PrefixedId<"scenarioStep">,
  agentRuns: readonly AgentRun[],
  traceEvents: readonly AgentTraceEvent[]
): void => {
  for (const run of agentRuns) {
    if (run.status === "succeeded") {
      throw new Error(`Planned linkage projection must not surface succeeded AgentRun ${run.id} for ${stepId}.`);
    }
    if (run.rawTraceRef) {
      throw new Error(`Planned linkage projection must not surface rawTraceRef for ${run.id} at ${stepId}.`);
    }
  }

  for (const traceEvent of traceEvents) {
    if (traceEvent.rawTraceRef) {
      throw new Error(`Planned linkage projection must not surface rawTraceRef for ${traceEvent.id} at ${stepId}.`);
    }
  }
};

export const projectAgentLinkageForStep = (stepId: string): AgentLinkagePlanProjection => {
  const scenarioStepId = assertCanonicalScenarioStepId(stepId);
  const eventLogRow = createScenarioEventLogRow(scenarioStepId);
  const { agentRunIds, agentOutputIds, agentTraceEventIds, rawTraceRefs } = eventLogRow.futureAgentLinkageRefs;
  const agentRuns = (agentRunFixtures as readonly AgentRun[]).filter((run) => agentRunIds.includes(run.id));
  const agentOutputs = (agentOutputFixtures as readonly AgentOutput[]).filter((output) =>
    agentOutputIds.includes(output.id)
  );
  const agentTraceEvents = (agentTraceEventFixtures as readonly AgentTraceEvent[]).filter((traceEvent) =>
    agentTraceEventIds.includes(traceEvent.id)
  );

  assertPlannedOnly(scenarioStepId, agentRuns, agentTraceEvents);

  return Object.freeze({
    scenarioStepId,
    timelineEventId: eventLogRow.timelineEventId,
    linkageStatus: eventLogRow.futureAgentLinkageStatus,
    agentResponsibilities: unique([
      ...agentRuns.map((run) => run.agentName),
      ...agentTraceEvents.map((traceEvent) => traceEvent.agentName)
    ]),
    objectRefs: cloneFixtures(eventLogRow.emittedObjectRefs),
    agentRunIds: cloneFixtures(agentRunIds),
    agentOutputIds: cloneFixtures(agentOutputIds),
    agentTraceEventIds: cloneFixtures(agentTraceEventIds),
    agentRuns: cloneFixtures(agentRuns),
    agentOutputs: cloneFixtures(agentOutputs),
    agentTraceEvents: cloneFixtures(agentTraceEvents),
    rawTraceRefs: cloneFixtures(rawTraceRefs),
    synthetic: true as const
  });
};

export const projectAgentLinkagePlan = (
  stepIds: readonly string[] = canonicalScenarioStepIds
): readonly AgentLinkagePlanProjection[] =>
  Object.freeze(stepIds.map((stepId) => projectAgentLinkageForStep(stepId)));
