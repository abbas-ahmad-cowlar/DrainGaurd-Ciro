import {
  type AgentOutput,
  type AgentRun,
  type AgentTraceEvent
} from "@drainguard/contracts";
import {
  agentOutputFixtures,
  agentRunFixtures,
  agentTraceEventFixtures
} from "@drainguard/scenario";
import { evaluateSimulationOwnershipReadiness } from "../provenance/agent-output-readiness.js";
import { buildPhase6BaselineComparisonRecord } from "../results/baseline-comparison-builder.js";

const assert = (condition: unknown, message: string): void => {
  if (!condition) {
    throw new Error(message);
  }
};

const assertEqual = <T>(actual: T, expected: T, message: string): void => {
  if (actual !== expected) {
    throw new Error(`${message}. Expected ${String(expected)}, received ${String(actual)}.`);
  }
};

const outputById = new Map((agentOutputFixtures as readonly AgentOutput[]).map((output) => [output.id, output]));
const runById = new Map((agentRunFixtures as readonly AgentRun[]).map((run) => [run.id, run]));
const traceById = new Map((agentTraceEventFixtures as readonly AgentTraceEvent[]).map((trace) => [trace.id, trace]));

const output = outputById.get("out_baseline_001");
const trace = traceById.get("trace_baseline_001");

if (!output || !trace) {
  throw new Error("Baseline AgentOutput and trace fixture should exist.");
}

const run = runById.get(output.agentRunId);
if (!run) {
  throw new Error("Baseline AgentRun fixture should exist.");
}

{
  const readiness = evaluateSimulationOwnershipReadiness({
    expectedOutputType: "baseline",
    agentOutput: output,
    agentRun: run,
    traceEvent: trace
  });

  assertEqual(readiness.status, "blocked_antigravity_ownership", "planned deterministic baseline output should not be final-ready");
  assertEqual(readiness.finalReady, false, "blocked baseline ownership should render/test as non-ready");
  assert(
    readiness.reasons.some((reason) => reason.includes("real or captured")),
    "blocked baseline ownership should explain that live/captured Antigravity provenance is unavailable"
  );
}

{
  const record = buildPhase6BaselineComparisonRecord({
    agentOutput: output,
    agentRun: run,
    traceEvent: trace
  });

  assertEqual(record.readiness.status, "blocked_antigravity_ownership", "baseline record should preserve blocked ownership status");
  assertEqual(record.finalReady, false, "blocked baseline record should not be final-ready");
  assert(record.fairnessInterpretationRef.id === output.id, "baseline fairness interpretation should link to the baseline AgentOutput");
  assert(
    record.baselineComparison.fairnessNotes.some((note) => note.includes("step_008_mobile_verification")),
    "baseline fairness notes should mention same field verification signal"
  );
  assert(
    record.baselineComparison.fairnessNotes.some((note) => note.includes("simulated manual review")),
    "baseline fairness notes should mention manual review delay"
  );
}

{
  const capturedRun: AgentRun = {
    ...run,
    status: "captured_replay",
    provenance: "captured_replay",
    rawTraceRef: "evidence/traces/captured-baseline-fairness-unit-test.json",
    demoEvidenceEligible: true,
    evidenceBlockedReason: undefined,
    toolCallRefs: [{ name: "capturedAntigravityBaselineReview", id: "tool_baseline_review_001" }]
  };
  const capturedOutput: AgentOutput = {
    ...output,
    provenance: "captured_replay",
    demoEvidenceEligible: true,
    toolCallRefs: [{ name: "capturedAntigravityBaselineReview", id: "tool_baseline_review_001" }]
  };
  const capturedTrace: AgentTraceEvent = {
    ...trace,
    provenance: "antigravity_generated",
    exportable: true,
    rawTraceRef: "evidence/traces/captured-baseline-fairness-unit-test.json",
    toolCallRefs: [{ name: "capturedAntigravityBaselineReview", id: "tool_baseline_review_001" }]
  };

  const readiness = evaluateSimulationOwnershipReadiness({
    expectedOutputType: "baseline",
    agentOutput: capturedOutput,
    agentRun: capturedRun,
    traceEvent: capturedTrace
  });

  assertEqual(readiness.status, "final_ready", "captured replay baseline ownership can be final-ready when provenance is supplied");
  assertEqual(readiness.finalReady, true, "captured replay baseline ownership should be marked final-ready");
}
