import {
  agentOutputFixtures,
  agentRunFixtures,
  agentTraceEventFixtures,
  baselineComparisonFixtures,
  simulationResultFixtures
} from "@drainguard/scenario";
import type { AgentOutput, AgentRun, AgentTraceEvent } from "@drainguard/contracts";
import { createBaselineOwnershipEvidence } from "../simulation/baseline-ownership.js";
import { createSimulationOwnershipEvidence } from "../simulation/simulation-ownership.js";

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

{
  const output = outputById.get("out_simulation_001");
  const trace = traceById.get("trace_simulation_001");

  if (!output || !trace) {
    throw new Error("Simulation ownership fixtures should exist.");
  }

  const run = runById.get(output.agentRunId);
  if (!run) {
    throw new Error("Simulation ownership run fixture should exist.");
  }

  const ownership = createSimulationOwnershipEvidence({
    simulationResult: simulationResultFixtures[0],
    agentOutput: output,
    agentRun: run,
    traceEvent: trace
  });

  assertEqual(ownership.outputType, "simulation", "simulation ownership should preserve output type");
  assert(ownership.assumptionRefs.length >= 2, "simulation ownership should attach assumption refs");
  assert(ownership.metricComputationRefs.length >= 1, "simulation ownership should attach helper metric computation refs");
  assertEqual(ownership.responsibleAgentRunRef.id, "run_severity_planned_001", "simulation ownership should cite responsible run");
  assertEqual(ownership.responsibleAgentOutputRef.id, "out_simulation_001", "simulation ownership should cite responsible output");
  assertEqual(ownership.responsibleTraceRef.id, "trace_simulation_001", "simulation ownership should cite responsible trace");
  assert(
    ownership.interpretationSummary.includes("utility") && ownership.interpretationSummary.includes("heat"),
    "simulation interpretation should summarize recovery assumptions and heat implications"
  );
}

{
  const output = outputById.get("out_baseline_001");
  const trace = traceById.get("trace_baseline_001");

  if (!output || !trace) {
    throw new Error("Baseline ownership fixtures should exist.");
  }

  const run = runById.get(output.agentRunId);
  if (!run) {
    throw new Error("Baseline ownership run fixture should exist.");
  }

  const ownership = createBaselineOwnershipEvidence({
    baselineComparison: baselineComparisonFixtures[0],
    agentOutput: output,
    agentRun: run,
    traceEvent: trace
  });

  assertEqual(ownership.outputType, "baseline", "baseline ownership should preserve output type");
  assert(ownership.assumptionRefs.length >= 2, "baseline ownership should attach assumption refs");
  assert(ownership.metricComputationRefs.length >= 2, "baseline ownership should attach helper metric computation refs");
  assert(
    ownership.sameInputFairnessSummary.includes("same") &&
      ownership.sameInputFairnessSummary.includes("step_008_mobile_verification"),
    "baseline ownership should include same-input fairness"
  );
  assert(
    ownership.manualReviewDelayCaveat.includes("45-minute") && ownership.manualReviewDelayCaveat.includes("assumed"),
    "baseline ownership should include the assumed 45-minute manual-review caveat"
  );
}
