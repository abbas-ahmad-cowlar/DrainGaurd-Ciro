import { createTestOnlyExecutorResult, type ExecutorRequest } from "../adapters/executor-types.js";
import { buildAgentRun } from "../trace/agent-run-builder.js";
import { buildAgentOutput } from "../trace/agent-output-builder.js";
import { buildAgentTraceEvent } from "../trace/trace-event-builder.js";
import { validateNoToolCallReason } from "../trace/no-tool-call-policy.js";
import { validateTracePackage } from "../trace/trace-validation.js";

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

const assertThrows = (fn: () => unknown, pattern: RegExp, message: string): void => {
  try {
    fn();
  } catch (error) {
    const text = error instanceof Error ? error.message : String(error);
    if (!pattern.test(text)) {
      throw new Error(`${message}. Threw unexpected error: ${text}`);
    }
    return;
  }
  throw new Error(`${message}. Function did not throw.`);
};

const request: ExecutorRequest = {
  roleId: "signal_fusion",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_002_social_cluster",
  inputRefs: [{ type: "Signal", id: "sig_g10_social_001" }],
  requestedOutputTypes: ["signal_fusion"]
};

{
  const run = buildAgentRun({
    executorResult: createTestOnlyExecutorResult(request),
    agentRunId: "run_signal_fusion_test_001",
    scenarioStepIds: ["step_002_social_cluster"],
    inputObjectRefs: request.inputRefs,
    outputObjectRefs: [{ type: "AgentOutput", id: "out_signal_fusion_test_001" }],
    startedAt: "2026-05-17T09:00:20Z",
    completedAt: "2026-05-17T09:00:21Z"
  });

  assertEqual(run.status, "succeeded", "test-only run should complete internally");
  assertEqual(run.provenance, "deterministic_helper", "test-only run should use helper provenance");
  assertEqual(run.testOnly, true, "test-only run should be marked");
  assertEqual(run.demoEvidenceEligible, false, "test-only run should be demo ineligible");
  assertEqual(run.rawTraceRef, undefined, "test-only run should not have rawTraceRef");
}

{
  assertThrows(
    () =>
      buildAgentRun({
        executorResult: {
          ...createTestOnlyExecutorResult(request),
          mode: "live_antigravity",
          provenance: "antigravity_generated",
          testOnly: false,
          demoEvidenceEligible: true,
          exportableAsDemoEvidence: true,
          rawTraceRef: "evidence/traces/live_signal_fusion_001.json"
        },
        agentRunId: "run_signal_fusion_live_001",
        scenarioStepIds: ["step_002_social_cluster"],
        inputObjectRefs: request.inputRefs,
        outputObjectRefs: [{ type: "AgentOutput", id: "out_signal_fusion_live_001" }],
        startedAt: "2026-05-17T09:00:20Z",
        completedAt: "2026-05-17T09:00:21Z"
      }),
    /state-changing/i,
    "state-changing live runs without tool refs should fail"
  );
}

{
  assertThrows(
    () =>
      buildAgentRun({
        executorResult: {
          ...createTestOnlyExecutorResult(request),
          mode: "live_antigravity",
          provenance: "antigravity_generated",
          testOnly: false,
          demoEvidenceEligible: true,
          exportableAsDemoEvidence: true,
          rawTraceRef: "evidence/traces/antigravity_trace_sr_dg_demo_001.json"
        },
        agentRunId: "run_signal_fusion_live_001",
        scenarioStepIds: ["step_002_social_cluster"],
        inputObjectRefs: request.inputRefs,
        outputObjectRefs: [],
        toolCallRefs: [{ name: "clusterSignals", id: "tool_signal_cluster_001" }],
        startedAt: "2026-05-17T09:00:20Z",
        completedAt: "2026-05-17T09:00:21Z"
      }),
    /rawTraceRef/i,
    "fake or demo-looking raw trace refs should fail"
  );
}

{
  const output = buildAgentOutput({
    id: "out_signal_fusion_test_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_002_social_cluster",
    agentRunId: "run_signal_fusion_test_001",
    agentName: "signal_fusion",
    outputType: "signal_fusion",
    summary: "Clustered G-10 signal refs for test-only orchestration.",
    stateDeltaRefs: [
      { type: "Signal", id: "sig_g10_social_001" },
      { type: "SignalCluster", id: "clu_g10_water_001" }
    ],
    actionLedgerEntryIds: [],
    traceEventIds: ["trace_signal_fusion_test_001"],
    testOnly: true
  });

  assertEqual(output.outputType, "signal_fusion", "Signal Fusion should use signal_fusion output type");
  assertEqual(output.demoEvidenceEligible, false, "test-only output should be demo ineligible");

  assertThrows(
    () =>
      buildAgentOutput({
        id: "out_signal_fusion_bad_001",
        scenarioRunId: "sr_dg_demo_001",
        scenarioStepId: "step_002_social_cluster",
        agentRunId: "run_signal_fusion_test_001",
        agentName: "signal_fusion",
        outputType: "classification",
        summary: "Bad substitute output type.",
        stateDeltaRefs: [{ type: "CrisisClassification", id: "cls_g10_water_001" }],
        actionLedgerEntryIds: [],
        traceEventIds: ["trace_signal_fusion_test_001"],
        testOnly: true
      }),
    /cannot own/i,
    "Signal Fusion should reject substitute output types"
  );
}

{
  assertEqual(validateNoToolCallReason("not needed").success, false, "broad not-needed reason should fail");
  assertEqual(validateNoToolCallReason("no tool available").success, false, "broad no-tool reason should fail");
  assertEqual(
    validateNoToolCallReason("Observed existing Signal refs only; no state change or external action occurred.").success,
    true,
    "precise no-tool reason should pass"
  );
}

{
  const output = buildAgentOutput({
    id: "out_signal_fusion_test_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_002_social_cluster",
    agentRunId: "run_signal_fusion_test_001",
    agentName: "signal_fusion",
    outputType: "signal_fusion",
    summary: "Clustered G-10 signal refs for test-only orchestration.",
    stateDeltaRefs: [
      { type: "Signal", id: "sig_g10_social_001" },
      { type: "SignalCluster", id: "clu_g10_water_001" }
    ],
    actionLedgerEntryIds: [],
    traceEventIds: ["trace_signal_fusion_test_001"],
    testOnly: true
  });
  const trace = buildAgentTraceEvent({
    id: "trace_signal_fusion_test_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_002_social_cluster",
    agentRunId: "run_signal_fusion_test_001",
    occurredAt: "2026-05-17T09:00:21Z",
    agentName: "signal_fusion",
    eventKind: "observe",
    inputSignalIds: ["sig_g10_social_001"],
    incidentIds: ["inc_g10_water_001"],
    summary: "Observed clustered G-10 signals.",
    decision: "Keep cluster evidence available without exporting test-only trace evidence.",
    outputObjectRefs: output.stateDeltaRefs,
    agentOutputIds: [output.id],
    exportable: false,
    testOnly: true
  });

  const validation = validateTracePackage({
    agentRuns: [],
    agentOutputs: [output],
    traceEvents: [trace],
    actionLedgerEntries: []
  });
  assertEqual(validation.success, true, "signal fusion trace package should validate");
}
