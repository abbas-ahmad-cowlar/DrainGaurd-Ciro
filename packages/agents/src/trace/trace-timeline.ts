import type { ActionLedgerEntry, AgentOutput, AgentRun, AgentTraceEvent } from "@drainguard/contracts";

export interface AgentTraceTimeline {
  readonly agentRuns: readonly AgentRun[];
  readonly agentOutputs: readonly AgentOutput[];
  readonly traceEvents: readonly AgentTraceEvent[];
  readonly actionLedgerEntries: readonly ActionLedgerEntry[];
}

const freezeArray = <T>(values: readonly T[]): readonly T[] => Object.freeze([...values]);

const compareTraceEvents = (left: AgentTraceEvent, right: AgentTraceEvent): number => {
  const timeCompare = Date.parse(left.occurredAt) - Date.parse(right.occurredAt);
  if (timeCompare !== 0) {
    return timeCompare;
  }

  return left.id.localeCompare(right.id);
};

export const createTraceTimeline = (input: AgentTraceTimeline): AgentTraceTimeline =>
  Object.freeze({
    agentRuns: freezeArray(input.agentRuns),
    agentOutputs: freezeArray(input.agentOutputs),
    traceEvents: freezeArray([...input.traceEvents].sort(compareTraceEvents)),
    actionLedgerEntries: freezeArray(input.actionLedgerEntries)
  });

export const traceTimelineEventKinds = (timeline: AgentTraceTimeline): ReadonlySet<AgentTraceEvent["eventKind"]> =>
  new Set(timeline.traceEvents.map((event) => event.eventKind));
