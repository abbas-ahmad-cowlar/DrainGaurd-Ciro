import { runFullScenarioEngine } from "@drainguard/scenario";
import { createTestOnlyExecutor } from "../adapters/test-only-executor.js";
import { runAgentOrchestration } from "../orchestration/agent-orchestrator.js";
import {
  createAntigravityTraceExport,
  writeAntigravityTraceExport
} from "../trace/trace-export.js";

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
const testOnlyOrchestration = await runAgentOrchestration({
  scenarioRun,
  executor: createTestOnlyExecutor("trace-export-test")
});

{
  const blocked = createAntigravityTraceExport(testOnlyOrchestration.traceTimeline);

  assertEqual(blocked.status, "blocked", "test-only timelines should be blocked from export");
  if (blocked.status !== "blocked") {
    throw new Error("test-only timelines should not produce an export package");
  }
  assert(
    blocked.reason.includes("No live or captured Antigravity trace rows"),
    "blocked export should explain missing live/captured provenance"
  );
}

{
  let writeCount = 0;
  const blockedWrite = await writeAntigravityTraceExport({
    timeline: testOnlyOrchestration.traceTimeline,
    outputPath: "evidence/traces/test-only-should-not-write.json",
    writeTextFile: async () => {
      writeCount += 1;
    },
    ensureDirectory: async () => undefined
  });

  assertEqual(blockedWrite.status, "blocked", "test-only write should be blocked");
  assertEqual(writeCount, 0, "blocked test-only export must not write a trace JSON file");
}
