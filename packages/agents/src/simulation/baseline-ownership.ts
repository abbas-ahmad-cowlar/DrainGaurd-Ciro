import type {
  AgentOutput,
  AgentRun,
  AgentTraceEvent,
  BaselineComparison,
  ObjectRef
} from "@drainguard/contracts";

export interface BaselineOwnershipEvidence {
  readonly outputType: "baseline";
  readonly baselineComparisonRef: ObjectRef<"BaselineComparison">;
  readonly assumptionRefs: readonly ObjectRef[];
  readonly metricComputationRefs: readonly ObjectRef[];
  readonly responsibleAgentRunRef: ObjectRef<"AgentRun">;
  readonly responsibleAgentOutputRef: ObjectRef<"AgentOutput">;
  readonly responsibleTraceRef: ObjectRef<"AgentTraceEvent">;
  readonly sameInputFairnessSummary: string;
  readonly manualReviewDelayCaveat: string;
  readonly synthetic: true;
}

const ref = <TType extends ObjectRef["type"]>(type: TType, id: ObjectRef<TType>["id"]): ObjectRef<TType> =>
  Object.freeze({ type, id });

const assertLinkedBaselineOwnership = (input: {
  readonly baselineComparison: BaselineComparison;
  readonly agentOutput: AgentOutput;
  readonly agentRun: AgentRun;
  readonly traceEvent: AgentTraceEvent;
}): void => {
  if (input.agentOutput.outputType !== "baseline") {
    throw new Error("Baseline ownership requires an AgentOutput with outputType baseline.");
  }
  if (input.agentOutput.agentRunId !== input.agentRun.id) {
    throw new Error("Baseline ownership AgentOutput must link to the responsible AgentRun.");
  }
  if (!input.agentOutput.traceEventIds.includes(input.traceEvent.id)) {
    throw new Error("Baseline ownership AgentOutput must link to the responsible AgentTraceEvent.");
  }
  if (input.baselineComparison.agentOutputId !== input.agentOutput.id) {
    throw new Error("BaselineComparison must link back to the responsible AgentOutput.");
  }
  if (!input.agentOutput.assumptionRefs || input.agentOutput.assumptionRefs.length === 0) {
    throw new Error("Baseline ownership requires assumption refs.");
  }
  if (!input.agentOutput.metricComputationRefs || input.agentOutput.metricComputationRefs.length === 0) {
    throw new Error("Baseline ownership requires metric computation refs.");
  }
  if (!input.baselineComparison.fairnessNotes.some((note) => note.includes("step_008_mobile_verification"))) {
    throw new Error("Baseline ownership requires same-input field verification fairness notes.");
  }
};

export const createBaselineOwnershipEvidence = (input: {
  readonly baselineComparison: BaselineComparison;
  readonly agentOutput: AgentOutput;
  readonly agentRun: AgentRun;
  readonly traceEvent: AgentTraceEvent;
}): BaselineOwnershipEvidence => {
  assertLinkedBaselineOwnership(input);

  return Object.freeze({
    outputType: "baseline" as const,
    baselineComparisonRef: ref("BaselineComparison", input.baselineComparison.id),
    assumptionRefs: Object.freeze([...(input.agentOutput.assumptionRefs ?? [])]),
    metricComputationRefs: Object.freeze([...(input.agentOutput.metricComputationRefs ?? [])]),
    responsibleAgentRunRef: ref("AgentRun", input.agentRun.id),
    responsibleAgentOutputRef: ref("AgentOutput", input.agentOutput.id),
    responsibleTraceRef: ref("AgentTraceEvent", input.traceEvent.id),
    sameInputFairnessSummary:
      "Both systems use the same synthetic signals, resources, zones, metric names, and receive step_008_mobile_verification; same-input means same data availability, not same automation capability.",
    manualReviewDelayCaveat:
      "The 45-minute baseline manual-review delay is an assumed scenario caveat, not a measured real-world claim.",
    synthetic: true as const
  });
};
