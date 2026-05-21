import { renderReplanConfirmationScreen } from "../components/ReplanConfirmationScreen.js";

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

const accepted = renderReplanConfirmationScreen({
  taskId: "task_verify_g10_water_001",
  outcome: "accepted"
});
const summary = accepted.outcomeSummary;
if (!summary) {
  throw new Error("accepted replan exposes an outcome summary");
}

assertEqual(summary.acceptedReportId, "vr_g10_water_001", "summary cites the accepted report id");
assertEqual(
  summary.phase5MobileEvidenceRef,
  "evidence/demo/phase4_mobile_responder_evidence.md",
  "summary cites the Phase 5 mobile evidence artifact"
);
assertEqual(summary.waterMainConfidence.after, 90, "summary shows water-main confidence after acceptance");
assertEqual(summary.floodConfidence.after, 42, "summary shows flood confidence after acceptance");
assert(summary.waterMainConfidence.after > summary.waterMainConfidence.before, "summary shows water-main confidence rising");
assert(summary.floodConfidence.after < summary.floodConfidence.before, "summary shows flood confidence dropping");
assertEqual(summary.utilityEscalationActionRef, "act_utility_ticket_001", "summary cites utility escalation action");
assertEqual(summary.rescueReleaseActionRef, "act_release_rescue_001", "summary cites rescue release action");
assertEqual(summary.utilityReassignmentActionRef, "act_reassign_utility_001", "summary cites utility reassignment action");
assertEqual(summary.alertCorrection.status, "corrected", "summary shows alert correction status");
assertEqual(summary.alertCorrection.actionRef, "act_alert_correct_001", "summary cites alert correction action");
assert(summary.traceRefs.includes("trace_recovery_001"), "summary includes recovery trace ref");
assert(summary.actionRefs.includes("act_alert_correct_001"), "summary includes action refs");
assertEqual(summary.ownershipStatus, "blocked_antigravity_ownership", "summary preserves blocked ownership");
assertEqual(summary.finalReady, false, "summary remains non-final-ready without Antigravity provenance");
assert(!JSON.stringify(accepted).includes("baselineName"), "mobile replan summary does not include baseline table detail");

for (const outcome of ["pending", "failed", "low_confidence", "contradictory", "unable", "delayed", "needs_follow_up"] as const) {
  const screen = renderReplanConfirmationScreen({
    taskId: "task_verify_g10_water_001",
    outcome
  });
  assertEqual(screen.outcomeSummary, null, `${outcome} does not expose accepted outcome summary`);
}
