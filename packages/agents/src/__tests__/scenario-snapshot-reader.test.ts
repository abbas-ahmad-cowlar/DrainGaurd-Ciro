import { runFullScenarioEngine } from "@drainguard/scenario";
import { readScenarioSnapshot } from "../orchestration/scenario-snapshot-reader.js";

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

{
  const run = runFullScenarioEngine();
  const snapshot = readScenarioSnapshot(run, "step_008_mobile_verification");

  assertEqual(snapshot.scenarioRunId, "sr_dg_demo_001", "snapshot should preserve scenarioRunId");
  assertEqual(snapshot.scenarioStepId, "step_008_mobile_verification", "snapshot should preserve scenarioStepId");
  assert(snapshot.completedStepIds.includes("step_008_mobile_verification"), "completed steps should include current step");
  assert(snapshot.signalIds.includes("sig_field_verify_001"), "field verification signal should be preserved");
  assert(snapshot.incidentIds.includes("inc_g10_water_001"), "incident id should be preserved");
  assert(snapshot.actionLedgerEntryIds.includes("act_release_rescue_001"), "action ledger refs should be preserved");
  assert(
    snapshot.plannedAgentRunIds.includes("run_verification_recovery_planned_001"),
    "planned run refs should be preserved"
  );
  assert(snapshot.plannedAgentOutputIds.includes("out_recovery_001"), "planned output refs should be preserved");
  assert(snapshot.plannedTraceEventIds.includes("trace_recovery_001"), "planned trace refs should be preserved");
  assertEqual(snapshot.plannedRawTraceRefs.length, 0, "planned raw trace refs should stay empty");
}

{
  const run = runFullScenarioEngine();
  const snapshot = readScenarioSnapshot(run, "step_009_traffic_stale");

  assert(snapshot.signalIds.includes("sig_traffic_stale_001"), "traffic stale signal should be preserved");
  assert(snapshot.dataQualityStatusIds.includes("dqs_traffic_stale_001"), "data quality refs should be preserved");
  assert(snapshot.degradedModeEventIds.includes("deg_traffic_stale_001"), "degraded event refs should be preserved");
}

{
  const run = runFullScenarioEngine();

  assertThrows(
    () => readScenarioSnapshot(run, "step_999_unknown"),
    /Unknown or unavailable DrainGuard scenario step id/i,
    "unknown step ids should be rejected"
  );
}
