import type {
  AgentOutput,
  AgentRun,
  AgentTraceEvent,
  ObjectRef
} from "@drainguard/contracts";
import { ref } from "../provenance/metric-provenance.js";

export type Phase6OutcomeReadinessStatus = "final_ready" | "blocked_antigravity_ownership";

export interface Phase6OutcomeReadiness {
  readonly outcomeName: string;
  readonly status: Phase6OutcomeReadinessStatus;
  readonly finalReady: boolean;
  readonly responsibleAgentRunRef: ObjectRef<"AgentRun">;
  readonly responsibleAgentOutputRef: ObjectRef<"AgentOutput">;
  readonly responsibleTraceRefs: readonly ObjectRef<"AgentTraceEvent">[];
  readonly helperMetricRefs: readonly string[];
  readonly reasons: readonly string[];
}

export const evaluatePhase6OutcomeReadiness = (input: {
  readonly outcomeName: string;
  readonly agentOutput: AgentOutput;
  readonly agentRun: AgentRun;
  readonly traceEvents: readonly AgentTraceEvent[];
  readonly helperMetricRefs?: readonly string[];
  readonly helperMetricRefsRequired?: boolean;
}): Phase6OutcomeReadiness => {
  if (input.agentOutput.agentRunId !== input.agentRun.id) {
    throw new Error(`${input.outcomeName} AgentOutput must link to the provided AgentRun.`);
  }
  for (const traceEvent of input.traceEvents) {
    if (!input.agentOutput.traceEventIds.includes(traceEvent.id)) {
      throw new Error(`${input.outcomeName} AgentOutput must link to trace ${traceEvent.id}.`);
    }
    if (!traceEvent.agentOutputIds.includes(input.agentOutput.id)) {
      throw new Error(`${input.outcomeName} trace ${traceEvent.id} must link back to AgentOutput ${input.agentOutput.id}.`);
    }
  }

  const helperMetricRefs = Object.freeze([...(input.helperMetricRefs ?? [])]);
  const reasons: string[] = [];
  const outputHasRealOrCapturedProvenance =
    input.agentOutput.provenance === "antigravity_generated" || input.agentOutput.provenance === "captured_replay";
  const runHasRealOrCapturedProvenance =
    input.agentRun.provenance === "antigravity_generated" || input.agentRun.provenance === "captured_replay";
  const runStatusReady = input.agentRun.status === "succeeded" || input.agentRun.status === "captured_replay";

  if (!outputHasRealOrCapturedProvenance || !runHasRealOrCapturedProvenance) {
    reasons.push(`${input.outcomeName} final readiness requires real or captured Antigravity/Gemini provenance for AgentRun and AgentOutput.`);
  }
  if (!runStatusReady) {
    reasons.push(`${input.outcomeName} AgentRun ${input.agentRun.id} is ${input.agentRun.status}, not succeeded or captured_replay.`);
  }
  if (!input.agentRun.rawTraceRef || input.traceEvents.some((traceEvent) => !traceEvent.rawTraceRef)) {
    reasons.push(`${input.outcomeName} final readiness requires raw/captured trace refs for the run and linked trace events.`);
  }
  if (input.agentRun.demoEvidenceEligible !== true || input.agentOutput.demoEvidenceEligible !== true) {
    reasons.push(`${input.outcomeName} AgentRun and AgentOutput are not marked demo-evidence eligible.`);
  }
  if (input.traceEvents.some((traceEvent) => traceEvent.exportable !== true)) {
    reasons.push(`${input.outcomeName} linked trace events are not exportable final Antigravity evidence.`);
  }
  if (input.helperMetricRefsRequired === true && helperMetricRefs.length === 0) {
    reasons.push(`${input.outcomeName} final-ready metric outcome requires deterministic helper metric refs.`);
  }

  const finalReady = reasons.length === 0;

  return Object.freeze({
    outcomeName: input.outcomeName,
    status: finalReady ? "final_ready" : "blocked_antigravity_ownership",
    finalReady,
    responsibleAgentRunRef: ref("AgentRun", input.agentRun.id),
    responsibleAgentOutputRef: ref("AgentOutput", input.agentOutput.id),
    responsibleTraceRefs: Object.freeze(input.traceEvents.map((traceEvent) => ref("AgentTraceEvent", traceEvent.id))),
    helperMetricRefs,
    reasons: Object.freeze(reasons)
  });
};

export const assertPhase6OutcomeFinalReady = (outcome: {
  readonly id: string;
  readonly finalReady: boolean;
  readonly ownershipReadiness: Phase6OutcomeReadiness;
  readonly helperMetricRefs?: readonly string[];
}): void => {
  if (outcome.finalReady !== true) {
    return;
  }
  if (!outcome.ownershipReadiness.finalReady) {
    throw new Error(`${outcome.id} cannot be final-ready while ownership is ${outcome.ownershipReadiness.status}.`);
  }
  if ((outcome.helperMetricRefs?.length ?? 0) === 0) {
    throw new Error(`${outcome.id} cannot be final-ready without helper metric refs.`);
  }
};
