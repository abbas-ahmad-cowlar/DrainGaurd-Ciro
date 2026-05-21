import {
  assertDemoEvidenceExportable,
  type ExecutorRequest
} from "../adapters/executor-types.js";
import { createAntigravityExecutor } from "../adapters/antigravity-executor.js";
import { createCapturedReplayExecutor } from "../adapters/captured-replay-executor.js";
import { createTestOnlyExecutor } from "../adapters/test-only-executor.js";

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

const assertMatches = (actual: string, pattern: RegExp, message: string): void => {
  if (!pattern.test(actual)) {
    throw new Error(`${message}. Received: ${actual}`);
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
  const result = await createTestOnlyExecutor("unit-test").execute(request);

  assertEqual(result.mode, "test_only", "test-only executor should identify test-only mode");
  assertEqual(result.provenance, "deterministic_helper", "test-only executor should use helper provenance");
  assertEqual(result.testOnly, true, "test-only executor should mark result as testOnly");
  assertEqual(result.demoEvidenceEligible, false, "test-only executor should not be demo-evidence eligible");
  assertEqual(result.exportableAsDemoEvidence, false, "test-only executor should not export demo evidence");
  assertEqual(result.rawTraceRef, undefined, "test-only executor should not attach rawTraceRef");
  assertThrows(() => assertDemoEvidenceExportable(result), /test-only/i, "test-only result should fail export gate");
}

{
  const liveResult = await createAntigravityExecutor().execute(request);
  const capturedResult = await createCapturedReplayExecutor().execute(request);

  for (const result of [liveResult, capturedResult]) {
    assertEqual(result.mode, "blocked_no_evidence", "missing provenance should block live/captured evidence");
    assertEqual(result.demoEvidenceEligible, false, "blocked result should not be demo-evidence eligible");
    assertEqual(result.exportableAsDemoEvidence, false, "blocked result should not be exportable");
    assertMatches(result.blockedReason ?? "", /real provenance/i, "blocked result should explain provenance gap");
    assertThrows(() => assertDemoEvidenceExportable(result), /blocked/i, "blocked result should fail export gate");
  }
}

{
  const result = await createCapturedReplayExecutor({
    source: "captured_antigravity_gemini_replay",
    rawTraceRef: "not-verified-captured-trace",
    evidenceFileVerified: false,
    observedAt: "2026-05-17T09:00:08Z"
  }).execute(request);

  assertEqual(result.mode, "blocked_no_evidence", "unverified rawTraceRef should block result");
  assertEqual(result.rawTraceRef, undefined, "blocked result should strip rawTraceRef");
  assertMatches(result.blockedReason ?? "", /rawTraceRef/i, "blocked result should explain rawTraceRef issue");
}

{
  const result = await createCapturedReplayExecutor({
    source: "captured_antigravity_gemini_replay",
    rawTraceRef: "evidence/traces/nonexistent_but_verified_001.json",
    evidenceFileVerified: true,
    observedAt: "2026-05-17T09:00:08Z"
  }).execute(request);

  assertEqual(result.mode, "blocked_no_evidence", "nonexistent rawTraceRef should block even when caller marks it verified");
  assertEqual(result.rawTraceRef, undefined, "nonexistent rawTraceRef should not be forwarded");
  assertMatches(result.blockedReason ?? "", /exist|verified|rawTraceRef/i, "blocked result should explain file verification failure");
}
