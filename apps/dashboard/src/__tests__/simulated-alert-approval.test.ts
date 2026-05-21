import { publicAlertFixtures } from "@drainguard/scenario";
import {
  createSimulatedAlertApprovalRequest,
  approveSimulatedAlertForDashboard
} from "../lib/actions/simulated-alert-approval.js";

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

const alert = publicAlertFixtures.find((item) => item.id === "alert_g10_stage_001");
assert(alert, "canonical G-10 staged alert fixture exists");

const beforeJson = JSON.stringify(alert);
const request = createSimulatedAlertApprovalRequest({
  alertId: "alert_g10_stage_001",
  requestedByRole: "command_coordinator",
  requestedAt: "2026-05-18T09:00:00Z"
});

assertEqual(request.intent, "simulate_alert_approval", "alert approval request is simulation-only");
assertEqual(request.realDeliveryRequested, false, "alert approval request cannot request real delivery");

const result = approveSimulatedAlertForDashboard(alert!, request);
assertEqual(result.publicAlert.status, "approved_for_simulation", "approved result updates alert to simulation approval status");
assertEqual(result.publicAlert.simulated, true, "approved result remains simulated");
assertEqual(result.publicAlert.humanApprovalRequired, true, "approved result preserves human approval requirement");
assertEqual(result.realDeliveryPerformed, false, "approved result never performs real delivery");
assertEqual(result.labels.simulatedDraftLabel, "Simulated draft, not sent", "approved result preserves simulated label");
assertEqual(result.labels.humanApprovalLabel, "Human approval required", "approved result preserves human approval label");
assert(result.actionLedgerRef.id.startsWith("act_"), "approved result returns a canonical action-ledger ref");
assert(result.traceEventRef.id.startsWith("trace_"), "approved result returns a canonical trace ref");
assertEqual(JSON.stringify(alert), beforeJson, "approval boundary does not mutate canonical PublicAlert fixture");

let rejected = false;
try {
  approveSimulatedAlertForDashboard({ ...alert!, simulated: false }, request);
} catch {
  rejected = true;
}
assert(rejected, "approval boundary rejects non-simulated alert input");
