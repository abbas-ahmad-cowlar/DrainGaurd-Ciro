import type {
  AgentOutput,
  AgentRun,
  AgentTraceEvent,
  ObjectRef,
  SimulationResult
} from "@drainguard/contracts";

export interface SimulationOwnershipEvidence {
  readonly outputType: "simulation";
  readonly simulationResultRef: ObjectRef<"SimulationResult">;
  readonly assumptionRefs: readonly ObjectRef[];
  readonly metricComputationRefs: readonly ObjectRef[];
  readonly responsibleAgentRunRef: ObjectRef<"AgentRun">;
  readonly responsibleAgentOutputRef: ObjectRef<"AgentOutput">;
  readonly responsibleTraceRef: ObjectRef<"AgentTraceEvent">;
  readonly interpretationSummary: string;
  readonly synthetic: true;
}

const ref = <TType extends ObjectRef["type"]>(type: TType, id: ObjectRef<TType>["id"]): ObjectRef<TType> =>
  Object.freeze({ type, id });

const assertLinkedSimulationOwnership = (input: {
  readonly simulationResult: SimulationResult;
  readonly agentOutput: AgentOutput;
  readonly agentRun: AgentRun;
  readonly traceEvent: AgentTraceEvent;
}): void => {
  if (input.agentOutput.outputType !== "simulation") {
    throw new Error("Simulation ownership requires an AgentOutput with outputType simulation.");
  }
  if (input.agentOutput.agentRunId !== input.agentRun.id) {
    throw new Error("Simulation ownership AgentOutput must link to the responsible AgentRun.");
  }
  if (!input.agentOutput.traceEventIds.includes(input.traceEvent.id)) {
    throw new Error("Simulation ownership AgentOutput must link to the responsible AgentTraceEvent.");
  }
  if (input.simulationResult.agentOutputId !== input.agentOutput.id) {
    throw new Error("SimulationResult must link back to the responsible AgentOutput.");
  }
  if (!input.agentOutput.assumptionRefs || input.agentOutput.assumptionRefs.length === 0) {
    throw new Error("Simulation ownership requires assumption refs.");
  }
  if (!input.agentOutput.metricComputationRefs || input.agentOutput.metricComputationRefs.length === 0) {
    throw new Error("Simulation ownership requires metric computation refs.");
  }
};

export const createSimulationOwnershipEvidence = (input: {
  readonly simulationResult: SimulationResult;
  readonly agentOutput: AgentOutput;
  readonly agentRun: AgentRun;
  readonly traceEvent: AgentTraceEvent;
}): SimulationOwnershipEvidence => {
  assertLinkedSimulationOwnership(input);

  return Object.freeze({
    outputType: "simulation" as const,
    simulationResultRef: ref("SimulationResult", input.simulationResult.id),
    assumptionRefs: Object.freeze([...(input.agentOutput.assumptionRefs ?? [])]),
    metricComputationRefs: Object.freeze([...(input.agentOutput.metricComputationRefs ?? [])]),
    responsibleAgentRunRef: ref("AgentRun", input.agentRun.id),
    responsibleAgentOutputRef: ref("AgentOutput", input.agentOutput.id),
    responsibleTraceRef: ref("AgentTraceEvent", input.traceEvent.id),
    interpretationSummary:
      "Severity/Evolution owns the simulation assumption review: utility repair becomes primary after mobile verification, traffic support stays narrow, and heat outreach/water support remains protected while helper metrics stay deterministic.",
    synthetic: true as const
  });
};
