import {
  AgentOutputSchema,
  AgentOutputTypeSchema,
  type AgentName,
  type AgentOutput,
  type AgentOutputType,
  type ObjectRef,
  type PrefixedId,
  type ToolCallRef
} from "@drainguard/contracts";
import { assertRoleCanOwnOutputType } from "../roles/role-definitions.js";
import { assertToolCallPolicy } from "./tool-call-policy.js";

export interface BuildAgentOutputInput {
  readonly id: PrefixedId<"agentOutput">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly agentRunId: PrefixedId<"agentRun">;
  readonly agentName: AgentName;
  readonly outputType: AgentOutputType;
  readonly summary: string;
  readonly stateDeltaRefs: readonly ObjectRef[];
  readonly actionLedgerEntryIds: readonly PrefixedId<"actionLedgerEntry">[];
  readonly traceEventIds: readonly PrefixedId<"agentTraceEvent">[];
  readonly toolCallRefs?: readonly ToolCallRef[];
  readonly noToolCallReason?: string;
  readonly assumptionRefs?: readonly ObjectRef[];
  readonly metricComputationRefs?: readonly ObjectRef[];
  readonly confidenceDelta?: Record<string, number>;
  readonly severityDelta?: Record<string, number>;
  readonly resourceTradeOff?: string;
  readonly testOnly?: boolean;
  readonly demoEvidenceEligible?: boolean;
  readonly provenance?: "antigravity_generated" | "captured_replay" | "deterministic_helper";
}

export const buildAgentOutput = (input: BuildAgentOutputInput): AgentOutput => {
  const outputType = AgentOutputTypeSchema.parse(input.outputType);
  assertRoleCanOwnOutputType(input.agentName, outputType);

  const provenance = input.provenance ?? (input.testOnly ? "deterministic_helper" : "antigravity_generated");
  const toolCallRefs = input.toolCallRefs ?? [];

  assertToolCallPolicy({
    provenance,
    outputType,
    stateDeltaRefs: input.stateDeltaRefs,
    actionLedgerEntryIds: input.actionLedgerEntryIds,
    toolCallRefs,
    noToolCallReason: input.noToolCallReason
  });

  const output = {
    id: input.id,
    scenarioRunId: input.scenarioRunId,
    scenarioStepId: input.scenarioStepId,
    agentRunId: input.agentRunId,
    outputType,
    summary: input.summary,
    stateDeltaRefs: input.stateDeltaRefs,
    actionLedgerEntryIds: input.actionLedgerEntryIds,
    traceEventIds: input.traceEventIds,
    provenance,
    synthetic: true as const,
    ...(input.confidenceDelta ? { confidenceDelta: input.confidenceDelta } : {}),
    ...(input.severityDelta ? { severityDelta: input.severityDelta } : {}),
    ...(input.resourceTradeOff ? { resourceTradeOff: input.resourceTradeOff } : {}),
    ...(toolCallRefs.length > 0 ? { toolCallRefs } : {}),
    ...(input.noToolCallReason ? { noToolCallReason: input.noToolCallReason } : {}),
    ...(input.assumptionRefs ? { assumptionRefs: input.assumptionRefs } : {}),
    ...(input.metricComputationRefs ? { metricComputationRefs: input.metricComputationRefs } : {}),
    ...(input.testOnly ? { testOnly: true as const, demoEvidenceEligible: false as const } : {}),
    ...(!input.testOnly && input.demoEvidenceEligible !== undefined
      ? { demoEvidenceEligible: input.demoEvidenceEligible }
      : {})
  };

  return AgentOutputSchema.parse(output);
};
