import { linkActionLedgerEntry } from "../ledger/action-ledger-linker.js";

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
  const entry = linkActionLedgerEntry({
    id: "act_test_utility_ticket_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_008_mobile_verification",
    incidentId: "inc_g10_water_001",
    actionType: "utility_ticket",
    status: "simulated",
    createdAt: "2026-05-17T09:03:28Z",
    createdByAgent: "verification_recovery_robustness",
    triggerRef: { type: "FieldVerificationReport", id: "vr_g10_water_001" },
    targetRef: { type: "StakeholderMessage", id: "msg_utility_001" },
    summary: "Simulate utility ticket linkage for accepted field verification.",
    relatedTraceEventIds: ["trace_recovery_test_001"],
    stakeholderType: "water_utility"
  });

  assertEqual(entry.actionType, "utility_ticket", "action type should use exact contract value");
  assertEqual(entry.status, "simulated", "status should use exact contract value");
  assertEqual(entry.simulated, true, "ledger entry should be simulated");
  assertEqual(entry.synthetic, true, "ledger entry should be synthetic");
}

{
  assertThrows(
    () =>
      linkActionLedgerEntry({
        id: "act_test_bad_001",
        scenarioRunId: "sr_dg_demo_001",
        scenarioStepId: "step_008_mobile_verification",
        incidentId: "inc_g10_water_001",
        actionType: "real_dispatch" as never,
        status: "sent" as never,
        createdAt: "2026-05-17T09:03:28Z",
        createdByAgent: "verification_recovery_robustness",
        triggerRef: { type: "FieldVerificationReport", id: "vr_g10_water_001" },
        targetRef: { type: "StakeholderMessage", id: "msg_utility_001" },
        summary: "Invalid real dispatch action should fail."
      }),
    /ActionLedgerEntry validation failed/i,
    "non-contract action types and statuses should fail"
  );
}
