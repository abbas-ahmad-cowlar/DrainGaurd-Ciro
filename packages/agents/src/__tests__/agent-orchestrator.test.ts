import { runFullScenarioEngine } from "@drainguard/scenario";
import type { AgentExecutor, RealExecutorProvenance } from "../adapters/executor-types.js";
import { createAntigravityExecutor } from "../adapters/antigravity-executor.js";
import { createCapturedReplayExecutor } from "../adapters/captured-replay-executor.js";
import { createTestOnlyExecutor } from "../adapters/test-only-executor.js";
import { runAgentOrchestration } from "../orchestration/agent-orchestrator.js";
import { createAntigravityTraceExport } from "../trace/trace-export.js";
import { validateTracePackage } from "../trace/trace-validation.js";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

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

const scenarioRun = runFullScenarioEngine();
const before = JSON.stringify(scenarioRun);

const withTemporaryTraceRoot = async (fn: (rootDirectory: string) => Promise<void>): Promise<void> => {
  const rootDirectory = mkdtempSync(join(tmpdir(), "drainguard-agent-trace-"));
  mkdirSync(join(rootDirectory, "evidence", "traces"), { recursive: true });

  try {
    await fn(rootDirectory);
  } finally {
    rmSync(rootDirectory, { recursive: true, force: true });
  }
};

const writeVerifiedTraceFixture = (rootDirectory: string, rawTraceRef: string): void => {
  writeFileSync(
    join(rootDirectory, rawTraceRef),
    `${JSON.stringify({
      schema: "drainguard.antigravity_raw_trace.validation_fixture",
      source: "local unit-test fixture for existence validation only",
      synthetic: true
    })}\n`,
    "utf8"
  );
};

const assertRealModeOrchestration = async (
  executor: AgentExecutor,
  expectedMode: "live_antigravity" | "captured_replay",
  expectedRunProvenance: "antigravity_generated" | "captured_replay",
  rawTraceRef: string
): Promise<void> => {
  const orchestration = await runAgentOrchestration({ scenarioRun, executor });

  assertEqual(orchestration.evidenceMode, expectedMode, `${expectedMode} orchestration should preserve executor mode`);
  assertEqual(
    orchestration.traceTimeline.agentRuns.every((run) => run.status === (expectedMode === "captured_replay" ? "captured_replay" : "succeeded")),
    true,
    `${expectedMode} runs should produce stable real-evidence run statuses`
  );
  assertEqual(
    orchestration.traceTimeline.agentRuns.every((run) => run.provenance === expectedRunProvenance && run.rawTraceRef === rawTraceRef),
    true,
    `${expectedMode} runs should carry verified raw trace refs`
  );
  assertEqual(
    orchestration.traceTimeline.agentRuns.every((run) => run.demoEvidenceEligible === true && run.toolCallRefs.length > 0),
    true,
    `${expectedMode} runs should be export eligible with tool/action refs`
  );
  assertEqual(
    orchestration.traceTimeline.agentOutputs.every(
      (output) => output.provenance === expectedRunProvenance && output.demoEvidenceEligible === true && (output.toolCallRefs?.length ?? 0) > 0
    ),
    true,
    `${expectedMode} outputs should be export eligible with tool/action refs`
  );
  assertEqual(
    orchestration.traceTimeline.traceEvents.every(
      (event) =>
        event.exportable === true &&
        event.provenance === "antigravity_generated" &&
        event.rawTraceRef === rawTraceRef &&
        (event.toolCallRefs?.length ?? 0) > 0
    ),
    true,
    `${expectedMode} trace events should be exportable contract-valid Antigravity rows`
  );

  const validation = validateTracePackage(orchestration.traceTimeline);
  assertEqual(validation.success, true, `${expectedMode} trace package should validate`);

  const exportResult = createAntigravityTraceExport(orchestration.traceTimeline);
  assertEqual(exportResult.status, "ready", `${expectedMode} orchestration should produce an export-ready package`);
  if (exportResult.status !== "ready") {
    throw new Error(`${expectedMode} export should be ready`);
  }
  assert(
    exportResult.exportPackage.manifestMetadata.rawTraceRefs.includes(rawTraceRef),
    `${expectedMode} export should retain the verified rawTraceRef`
  );
};

const result = await runAgentOrchestration({
  scenarioRun,
  executor: createTestOnlyExecutor("agent-orchestrator-test")
});

assertEqual(JSON.stringify(scenarioRun), before, "orchestrator should not mutate scenario run");
assertEqual(result.scenarioRunId, "sr_dg_demo_001", "orchestrator should preserve scenarioRunId");
assertEqual(result.evidenceMode, "test_only", "orchestrator should label test-only evidence mode");
assertEqual(
  JSON.stringify(result.completedStepIds),
  JSON.stringify(scenarioRun.mainCompletedStepIds),
  "completed step ids should match scenario engine run"
);
assertEqual(
  result.traceTimeline.traceEvents.some((event) => event.rawTraceRef),
  false,
  "test-only traces should not contain rawTraceRef"
);
assertEqual(
  result.traceTimeline.traceEvents.some((event) => event.exportable),
  false,
  "test-only traces should not be exportable"
);

for (const run of result.traceTimeline.agentRuns) {
  assertEqual(run.status, "succeeded", `${run.id} should be a completed internal test-only run`);
  assertEqual(run.provenance, "deterministic_helper", `${run.id} should use helper provenance`);
  assertEqual(run.testOnly, true, `${run.id} should be test-only`);
  assertEqual(run.demoEvidenceEligible, false, `${run.id} should be demo ineligible`);
  assertEqual(run.rawTraceRef, undefined, `${run.id} should not have rawTraceRef`);
}

const coveredSteps = new Set(result.traceTimeline.traceEvents.map((event) => event.scenarioStepId));
for (const stepId of scenarioRun.mainCompletedStepIds) {
  assert(coveredSteps.has(stepId), `${stepId} should have trace coverage`);
}

const eventKinds = new Set(result.traceTimeline.traceEvents.map((event) => event.eventKind));
for (const eventKind of ["observe", "reason", "decide", "act", "evaluate", "adapt"] as const) {
  assert(eventKinds.has(eventKind), `${eventKind} should appear in the timeline`);
}

const signalFusionOutputs = result.traceTimeline.agentOutputs.filter((output) => output.id.includes("signal_fusion"));
assert(signalFusionOutputs.length > 0, "orchestrator should produce Signal Fusion outputs");
assertEqual(
  signalFusionOutputs.every((output) => output.outputType === "signal_fusion"),
  true,
  "Signal Fusion outputs should only use signal_fusion outputType"
);

const validation = validateTracePackage(result.traceTimeline);
assertEqual(validation.success, true, "trace package should validate");
assert(result.stateDeltaPackage.stateDeltaRefs.length > 0, "state delta package should contain refs");

{
  const liveBlocked = await runAgentOrchestration({
    scenarioRun,
    executor: createAntigravityExecutor()
  });

  assertEqual(liveBlocked.evidenceMode, "live_antigravity", "missing live provenance should preserve live executor mode");
  assertEqual(
    liveBlocked.traceTimeline.agentRuns.every((run) => run.status === "planned" && run.demoEvidenceEligible === false),
    true,
    "missing live provenance should produce planned, demo-ineligible runs instead of throwing"
  );
  assertEqual(
    liveBlocked.traceTimeline.traceEvents.every((event) => event.provenance === "deterministic_helper" && event.exportable === false),
    true,
    "missing live provenance should produce non-exportable helper trace rows"
  );
  assertEqual(validateTracePackage(liveBlocked.traceTimeline).success, true, "blocked live trace package should validate");

  const exportResult = createAntigravityTraceExport(liveBlocked.traceTimeline);
  assertEqual(exportResult.status, "blocked", "blocked live orchestration should not produce a trace export package");
}

await withTemporaryTraceRoot(async (rootDirectory) => {
  const rawTraceRef = "evidence/traces/live-antigravity-verified-001.json";
  writeVerifiedTraceFixture(rootDirectory, rawTraceRef);
  const provenance: RealExecutorProvenance = {
    source: "live_antigravity_gemini",
    rawTraceRef,
    evidenceFileVerified: true,
    evidenceRootDirectory: rootDirectory,
    observedAt: "2026-05-17T09:00:08Z"
  };

  await assertRealModeOrchestration(
    createAntigravityExecutor(provenance),
    "live_antigravity",
    "antigravity_generated",
    rawTraceRef
  );
});

await withTemporaryTraceRoot(async (rootDirectory) => {
  const rawTraceRef = "evidence/traces/captured-replay-verified-001.json";
  writeVerifiedTraceFixture(rootDirectory, rawTraceRef);
  const provenance: RealExecutorProvenance = {
    source: "captured_antigravity_gemini_replay",
    rawTraceRef,
    evidenceFileVerified: true,
    evidenceRootDirectory: rootDirectory,
    observedAt: "2026-05-17T09:00:08Z"
  };

  await assertRealModeOrchestration(
    createCapturedReplayExecutor(provenance),
    "captured_replay",
    "captured_replay",
    rawTraceRef
  );
});
