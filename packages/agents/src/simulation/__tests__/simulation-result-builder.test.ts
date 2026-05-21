import {
  AgentOutputSchema,
  AgentRunSchema,
  AgentTraceEventSchema,
  SimulationResultSchema,
  type AgentOutput,
  type AgentRun,
  type AgentTraceEvent
} from "@drainguard/contracts";
import {
  agentOutputFixtures,
  agentRunFixtures,
  agentTraceEventFixtures
} from "@drainguard/scenario";
import { buildPhase6SimulationResultRecord } from "../results/simulation-result-builder.js";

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

const output = outputById.get("out_simulation_001");
const trace = traceById.get("trace_simulation_001");

if (!output || !trace) {
  throw new Error("Simulation AgentOutput and trace fixture should exist.");
}

const run = runById.get(output.agentRunId);
if (!run) {
  throw new Error("Simulation AgentRun fixture should exist.");
}

for (const [schemaName, result] of [
  ["AgentOutput", AgentOutputSchema.safeParse(output)],
  ["AgentRun", AgentRunSchema.safeParse(run)],
  ["AgentTraceEvent", AgentTraceEventSchema.safeParse(trace)]
] as const) {
  assert(result.success, `${schemaName} fixture should validate before building simulation records`);
}

const record = buildPhase6SimulationResultRecord({
  agentOutput: output,
  agentRun: run,
  traceEvent: trace
});

assertEqual(record.readiness.status, "blocked_antigravity_ownership", "planned helper ownership should not be final-ready");
assert(
  record.readiness.reasons.some((reason) => reason.includes("real or captured")),
  "blocked readiness should explain missing real/captured Antigravity provenance"
);
assertEqual(record.finalReady, false, "blocked ownership must render/test as non-ready");

const validation = SimulationResultSchema.safeParse(record.simulationResult);
assert(validation.success, "Phase 6 SimulationResult projection should validate against existing contracts");

assertEqual(record.simulationResult.beforeMetrics.responseTimeMinutes, 32, "contract projection should carry Phase 6 before response time");
assertEqual(record.simulationResult.afterMetrics.responseTimeMinutes, 18, "contract projection should carry Phase 6 after response time");
assertEqual(record.simulationResult.beforeMetrics.congestionIndex, 82, "contract projection should carry Phase 6 before congestion");
assertEqual(record.simulationResult.afterMetrics.congestionIndex, 54, "contract projection should carry Phase 6 after congestion");
assertEqual(record.simulationResult.beforeMetrics.affectedPopulation, 2400, "contract projection should map affected population estimate");
assertEqual(record.simulationResult.afterMetrics.affectedPopulation, 1600, "contract projection should map affected population estimate");
assertEqual(record.simulationResult.beforeMetrics.affectedRadiusMeters, 850, "contract projection should map affected radius");
assertEqual(record.simulationResult.afterMetrics.affectedRadiusMeters, 550, "contract projection should map affected radius");
assertEqual(record.simulationResult.beforeMetrics.resourceUtilizationPct, 0, "contract projection should carry before utilization");
assertEqual(record.simulationResult.afterMetrics.resourceUtilizationPct, 72, "contract projection should carry after utilization");
assertEqual(record.simulationResult.beforeMetrics.heatVulnerabilityCoveragePct, 20, "contract projection should carry before heat coverage");
assertEqual(record.simulationResult.afterMetrics.heatVulnerabilityCoveragePct, 84, "contract projection should carry after heat coverage");
assertEqual(record.simulationResult.afterMetrics.correctionTimeMinutes, 8, "contract projection should carry after correction time");

assertEqual(
  record.metricSet.metrics.length,
  10,
  "simulation record should preserve all canonical Phase 6 before/after metrics alongside the contract projection"
);
assert(
  record.helperMetricRefs.length >= 20,
  "simulation record should expose helper metric refs for before and after metric points"
);
