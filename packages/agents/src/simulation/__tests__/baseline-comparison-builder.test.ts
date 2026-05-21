import {
  AgentOutputSchema,
  AgentRunSchema,
  AgentTraceEventSchema,
  BaselineComparisonSchema,
  type AgentOutput,
  type AgentRun,
  type AgentTraceEvent
} from "@drainguard/contracts";
import {
  agentOutputFixtures,
  agentRunFixtures,
  agentTraceEventFixtures
} from "@drainguard/scenario";
import {
  PHASE6_REQUIRED_BASELINE_METRIC_NAMES,
  buildPhase6BaselineComparisonRecord
} from "../results/baseline-comparison-builder.js";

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

for (const [schemaName, result] of [
  ["AgentOutput", AgentOutputSchema.safeParse(output)],
  ["AgentRun", AgentRunSchema.safeParse(run)],
  ["AgentTraceEvent", AgentTraceEventSchema.safeParse(trace)]
] as const) {
  assert(result.success, `${schemaName} fixture should validate before building baseline records`);
}

const record = buildPhase6BaselineComparisonRecord({
  agentOutput: output,
  agentRun: run,
  traceEvent: trace
});

const validation = BaselineComparisonSchema.safeParse(record.baselineComparison);
assert(validation.success, "Phase 6 BaselineComparison should validate against existing contracts");

const metricByName = new Map(record.metricSet.metrics.map((metric) => [metric.metricName, metric]));
for (const metricName of PHASE6_REQUIRED_BASELINE_METRIC_NAMES) {
  const metric = metricByName.get(metricName);
  if (!metric) {
    throw new Error(`${metricName} should be present in the baseline metric set`);
  }
  assertEqual(metric.baseline.value, record.baselineComparison.metricComparison[metricName]?.baseline, `${metricName} baseline value should match contract comparison`);
  assertEqual(metric.drainguard.value, record.baselineComparison.metricComparison[metricName]?.drainguard, `${metricName} DrainGuard value should match contract comparison`);
}

assertEqual(metricByName.get("responseTimeMinutes")?.baseline.value, 28, "baseline response time should match demo plan");
assertEqual(metricByName.get("responseTimeMinutes")?.drainguard.value, 18, "DrainGuard response time should match demo plan");
assertEqual(metricByName.get("congestionIndex")?.baseline.value, 78, "baseline congestion should match demo plan");
assertEqual(metricByName.get("congestionIndex")?.drainguard.value, 54, "DrainGuard congestion should match demo plan");
assertEqual(metricByName.get("resourceUtilizationPct")?.baseline.value, 88, "baseline utilization should match demo plan");
assertEqual(metricByName.get("resourceUtilizationPct")?.drainguard.value, 72, "DrainGuard utilization should match demo plan");
assertEqual(metricByName.get("heatVulnerabilityCoveragePct")?.baseline.value, 40, "baseline heat coverage should match demo plan");
assertEqual(metricByName.get("heatVulnerabilityCoveragePct")?.drainguard.value, 84, "DrainGuard heat coverage should match demo plan");
assertEqual(metricByName.get("alertSideEffectRiskScore")?.baseline.value, 72, "baseline alert risk should match demo plan");
assertEqual(metricByName.get("alertSideEffectRiskScore")?.drainguard.value, 34, "DrainGuard alert risk should match demo plan");
assertEqual(metricByName.get("correctionTimeMinutes")?.baseline.value, 45, "baseline correction time should match demo plan");
assertEqual(metricByName.get("correctionTimeMinutes")?.drainguard.value, 8, "DrainGuard correction time should match demo plan");

assert(record.sameInputRule.sameScenarioInputs, "baseline should use the same scenario inputs");
assert(record.sameInputRule.sameResources, "baseline should use the same resource pool");
assert(record.sameInputRule.sameZones, "baseline should use the same zones");
assert(record.sameInputRule.sameMetricDefinitions, "baseline should use the same metric definitions");
assert(record.sameInputRule.fieldVerificationSignalId === "sig_field_verify_001", "baseline should receive the same field verification signal");
assert(
  record.manualReviewDelay.assumptionSummary.includes("45-minute") &&
    record.manualReviewDelay.sensitivityNote.includes("30 minutes") &&
    record.manualReviewDelay.sensitivityNote.includes("60 minutes"),
  "baseline should label the 45-minute delay as an assumption with sensitivity"
);
assert(
  record.baselineComparison.fairnessNotes.includes("Both columns use the same synthetic signals, zones, resources, and metric definitions."),
  "baseline should include the first required demo-plan fairness note"
);
assert(
  record.baselineComparison.fairnessNotes.includes(
    "Both systems receive the field verification signal at step_008_mobile_verification; DrainGuard replans immediately, while the baseline waits for simulated manual review. Same-input means same data availability, not same automation capability."
  ),
  "baseline should include the second required demo-plan fairness note"
);
assert(
  record.baselineBehaviorSummary.includes("limited heat support"),
  "baseline should be fair by assigning limited heat support rather than ignoring heat entirely"
);
