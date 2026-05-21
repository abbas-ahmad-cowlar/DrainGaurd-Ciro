import type {
  AgentOutput,
  AgentOutputType,
  AgentRun,
  AgentTraceEvent,
  ObjectRef
} from "@drainguard/contracts";
import { ref } from "./metric-provenance.js";

export type SimulationOwnershipReadinessStatus = "final_ready" | "blocked_antigravity_ownership";

export interface SimulationOwnershipReadiness {
  readonly expectedOutputType: "simulation" | "baseline";
  readonly status: SimulationOwnershipReadinessStatus;
  readonly finalReady: boolean;
  readonly responsibleAgentRunRef: ObjectRef<"AgentRun">;
  readonly responsibleAgentOutputRef: ObjectRef<"AgentOutput">;
  readonly responsibleTraceRef: ObjectRef<"AgentTraceEvent">;
  readonly reasons: readonly string[];
}

const isOwnedOutputType = (value: AgentOutputType): value is "simulation" | "baseline" =>
  value === "simulation" || value === "baseline";

export const evaluateSimulationOwnershipReadiness = (input: {
  readonly expectedOutputType: "simulation" | "baseline";
  readonly agentOutput: AgentOutput;
  readonly agentRun: AgentRun;
  readonly traceEvent: AgentTraceEvent;
}): SimulationOwnershipReadiness => {
  if (!isOwnedOutputType(input.agentOutput.outputType) || input.agentOutput.outputType !== input.expectedOutputType) {
    throw new Error(`Expected ${input.expectedOutputType} AgentOutput ownership, received ${input.agentOutput.outputType}.`);
  }
  if (input.agentOutput.agentRunId !== input.agentRun.id) {
    throw new Error("AgentOutput must link to the provided AgentRun.");
  }
  if (!input.agentOutput.traceEventIds.includes(input.traceEvent.id)) {
    throw new Error("AgentOutput must link to the provided AgentTraceEvent.");
  }
  if (!input.traceEvent.agentOutputIds.includes(input.agentOutput.id)) {
    throw new Error("AgentTraceEvent must link back to the provided AgentOutput.");
  }

  const reasons: string[] = [];
  const outputHasRealOrCapturedProvenance =
    input.agentOutput.provenance === "antigravity_generated" || input.agentOutput.provenance === "captured_replay";
  const runHasRealOrCapturedProvenance =
    input.agentRun.provenance === "antigravity_generated" || input.agentRun.provenance === "captured_replay";
  const runStatusReady = input.agentRun.status === "succeeded" || input.agentRun.status === "captured_replay";

  if (!outputHasRealOrCapturedProvenance || !runHasRealOrCapturedProvenance) {
    reasons.push("Normal readiness requires real or captured Antigravity/Gemini provenance for the AgentRun and AgentOutput.");
  }
  if (!runStatusReady) {
    reasons.push(`AgentRun ${input.agentRun.id} is ${input.agentRun.status}, not succeeded or captured_replay.`);
  }
  if (!input.agentRun.rawTraceRef || !input.traceEvent.rawTraceRef) {
    reasons.push("Real or captured ownership requires a raw/captured trace reference; none is available in this workspace.");
  }
  if (input.agentRun.demoEvidenceEligible !== true || input.agentOutput.demoEvidenceEligible !== true) {
    reasons.push("AgentRun and AgentOutput are not marked demo-evidence eligible.");
  }
  if (input.traceEvent.exportable !== true) {
    reasons.push("Linked trace event is not exportable final Antigravity evidence.");
  }
  if ((input.agentOutput.metricComputationRefs?.length ?? 0) === 0) {
    reasons.push("AgentOutput must include deterministic helper metric computation refs.");
  }
  if ((input.agentOutput.assumptionRefs?.length ?? 0) === 0) {
    reasons.push("AgentOutput must include assumption refs reviewed by the owning agent.");
  }

  const finalReady = reasons.length === 0;

  return Object.freeze({
    expectedOutputType: input.expectedOutputType,
    status: finalReady ? "final_ready" : "blocked_antigravity_ownership",
    finalReady,
    responsibleAgentRunRef: ref("AgentRun", input.agentRun.id),
    responsibleAgentOutputRef: ref("AgentOutput", input.agentOutput.id),
    responsibleTraceRef: ref("AgentTraceEvent", input.traceEvent.id),
    reasons: Object.freeze(reasons)
  });
};
