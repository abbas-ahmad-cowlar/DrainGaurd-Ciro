import { AgentRunSchema, type AgentRun, type ObjectRef, type PrefixedId, type ToolCallRef } from "@drainguard/contracts";
import type { ExecutorResult } from "../adapters/executor-types.js";
import { assertToolCallPolicy } from "./tool-call-policy.js";

export interface BuildAgentRunInput {
  readonly executorResult: ExecutorResult;
  readonly agentRunId: PrefixedId<"agentRun">;
  readonly scenarioStepIds: readonly PrefixedId<"scenarioStep">[];
  readonly inputObjectRefs: readonly ObjectRef[];
  readonly outputObjectRefs: readonly ObjectRef[];
  readonly startedAt: string;
  readonly completedAt: string;
  readonly toolCallRefs?: readonly ToolCallRef[];
  readonly traceEventIds?: readonly PrefixedId<"agentTraceEvent">[];
  readonly agentOutputIds?: readonly PrefixedId<"agentOutput">[];
  readonly noToolCallReason?: string;
  readonly errorSummary?: string;
  readonly notes?: string;
}

const FORBIDDEN_RAW_TRACE_REFS = new Set(["evidence/traces/antigravity_trace_sr_dg_demo_001.json"]);
const PLACEHOLDER_TRACE_PATTERN = /(^|[\/_.-])(fake|mock|placeholder|sample|dummy|test)([\/_.-]|$)/i;

const durationMs = (startedAt: string, completedAt: string): number =>
  Math.max(0, Date.parse(completedAt) - Date.parse(startedAt));

export const assertRawTraceRefAllowed = (rawTraceRef: string | undefined): void => {
  if (!rawTraceRef) {
    return;
  }

  if (FORBIDDEN_RAW_TRACE_REFS.has(rawTraceRef) || PLACEHOLDER_TRACE_PATTERN.test(rawTraceRef)) {
    throw new Error(`rawTraceRef is not allowed for demo evidence: ${rawTraceRef}`);
  }
};

export const buildAgentRun = (input: BuildAgentRunInput): AgentRun => {
  const { executorResult } = input;
  const toolCallRefs = input.toolCallRefs ?? [];
  assertRawTraceRefAllowed(executorResult.rawTraceRef);

  const status =
    executorResult.mode === "captured_replay"
      ? "captured_replay"
      : executorResult.mode === "blocked_no_evidence"
        ? "planned"
        : "succeeded";

  assertToolCallPolicy({
    mode: executorResult.mode,
    provenance: executorResult.provenance,
    outputObjectRefs: input.outputObjectRefs,
    toolCallRefs,
    noToolCallReason: input.noToolCallReason
  });

  const run = {
    id: input.agentRunId,
    scenarioRunId: executorResult.scenarioRunId,
    scenarioStepIds: input.scenarioStepIds,
    agentName: executorResult.roleId,
    startedAt: input.startedAt,
    completedAt: input.completedAt,
    status,
    inputObjectRefs: input.inputObjectRefs,
    outputObjectRefs: input.outputObjectRefs,
    toolCallRefs,
    ...(executorResult.rawTraceRef ? { rawTraceRef: executorResult.rawTraceRef } : {}),
    durationMs: durationMs(input.startedAt, input.completedAt),
    agentCallCount: executorResult.mode === "test_only" || executorResult.mode === "blocked_no_evidence" ? 0 : 1,
    optionalApiCallCount: 0,
    estimatedCostUsd: 0,
    measurementType: executorResult.mode === "test_only" ? "assumed" : "measured",
    provenance: executorResult.provenance,
    synthetic: true as const,
    ...(input.notes ? { notes: input.notes } : {}),
    ...(input.errorSummary ? { errorSummary: input.errorSummary } : {}),
    ...(input.traceEventIds ? { traceEventIds: input.traceEventIds } : {}),
    ...(input.agentOutputIds ? { agentOutputIds: input.agentOutputIds } : {}),
    ...(input.noToolCallReason ? { noToolCallReason: input.noToolCallReason } : {}),
    ...(executorResult.testOnly ? { testOnly: true as const, demoEvidenceEligible: false as const } : {}),
    ...(executorResult.mode === "blocked_no_evidence"
      ? {
          demoEvidenceEligible: false as const,
          evidenceBlockedReason: executorResult.blockedReason ?? "No live or captured Antigravity evidence is available."
        }
      : {}),
    ...(!executorResult.testOnly && executorResult.mode !== "blocked_no_evidence"
      ? { demoEvidenceEligible: executorResult.demoEvidenceEligible }
      : {})
  };

  return AgentRunSchema.parse(run);
};
