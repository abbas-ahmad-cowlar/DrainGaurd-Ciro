import {
  AgentTraceEventSchema,
  type AgentName,
  type AgentTraceEvent,
  type ObjectRef,
  type PrefixedId,
  type ToolCallRef,
  type TraceEventKind
} from "@drainguard/contracts";
import { assertRawTraceRefAllowed } from "./agent-run-builder.js";

export interface BuildAgentTraceEventInput {
  readonly id: PrefixedId<"agentTraceEvent">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly agentRunId: PrefixedId<"agentRun">;
  readonly occurredAt: string;
  readonly agentName: AgentName;
  readonly eventKind: TraceEventKind;
  readonly inputSignalIds: readonly PrefixedId<"signal">[];
  readonly incidentIds: readonly PrefixedId<"incident">[];
  readonly summary: string;
  readonly decision: string;
  readonly outputObjectRefs: readonly ObjectRef[];
  readonly agentOutputIds: readonly PrefixedId<"agentOutput">[];
  readonly exportable: boolean;
  readonly actionLedgerEntryIds?: readonly PrefixedId<"actionLedgerEntry">[];
  readonly confidenceDelta?: Record<string, number>;
  readonly severityDelta?: Record<string, number>;
  readonly resourceTradeOff?: string;
  readonly parentTraceEventId?: PrefixedId<"agentTraceEvent">;
  readonly rawTraceRef?: string;
  readonly toolCallRefs?: readonly ToolCallRef[];
  readonly testOnly?: boolean;
  readonly provenance?: "antigravity_generated" | "deterministic_helper" | "static_fixture" | "human_demo_control";
}

export const buildAgentTraceEvent = (input: BuildAgentTraceEventInput): AgentTraceEvent => {
  assertRawTraceRefAllowed(input.rawTraceRef);

  const provenance = input.provenance ?? (input.testOnly ? "deterministic_helper" : "antigravity_generated");
  const traceEvent = {
    id: input.id,
    scenarioRunId: input.scenarioRunId,
    scenarioStepId: input.scenarioStepId,
    agentRunId: input.agentRunId,
    occurredAt: input.occurredAt,
    agentName: input.agentName,
    eventKind: input.eventKind,
    inputSignalIds: input.inputSignalIds,
    incidentIds: input.incidentIds,
    summary: input.summary,
    decision: input.decision,
    provenance,
    outputObjectRefs: input.outputObjectRefs,
    agentOutputIds: input.agentOutputIds,
    exportable: input.testOnly ? false : input.exportable,
    synthetic: true as const,
    ...(input.actionLedgerEntryIds ? { actionLedgerEntryIds: input.actionLedgerEntryIds } : {}),
    ...(input.confidenceDelta ? { confidenceDelta: input.confidenceDelta } : {}),
    ...(input.severityDelta ? { severityDelta: input.severityDelta } : {}),
    ...(input.resourceTradeOff ? { resourceTradeOff: input.resourceTradeOff } : {}),
    ...(input.parentTraceEventId ? { parentTraceEventId: input.parentTraceEventId } : {}),
    ...(input.rawTraceRef ? { rawTraceRef: input.rawTraceRef } : {}),
    ...(input.toolCallRefs ? { toolCallRefs: input.toolCallRefs } : {})
  };

  return AgentTraceEventSchema.parse(traceEvent);
};
