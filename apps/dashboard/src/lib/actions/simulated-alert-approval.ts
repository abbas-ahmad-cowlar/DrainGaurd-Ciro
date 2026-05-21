import type { ObjectRef, PublicAlert } from "@drainguard/contracts";

export interface SimulatedAlertApprovalRequest {
  readonly intent: "simulate_alert_approval";
  readonly alertId: PublicAlert["id"];
  readonly requestedByRole: "command_coordinator";
  readonly requestedAt: string;
  readonly realDeliveryRequested: false;
}

export type SimulatedAlertApprovalAlert = Omit<PublicAlert, "simulated" | "humanApprovalRequired"> & {
  readonly simulated: boolean;
  readonly humanApprovalRequired: boolean;
};

export interface SimulatedAlertApprovalResult {
  readonly publicAlert: PublicAlert;
  readonly actionLedgerRef: ObjectRef<"ActionLedgerEntry">;
  readonly traceEventRef: ObjectRef<"AgentTraceEvent">;
  readonly labels: {
    readonly simulatedDraftLabel: "Simulated draft, not sent";
    readonly humanApprovalLabel: "Human approval required";
  };
  readonly realDeliveryPerformed: false;
}

export const createSimulatedAlertApprovalRequest = (
  input: Omit<SimulatedAlertApprovalRequest, "intent" | "realDeliveryRequested">
): SimulatedAlertApprovalRequest =>
  Object.freeze({
    ...input,
    intent: "simulate_alert_approval" as const,
    realDeliveryRequested: false as const
  });

export const approveSimulatedAlertForDashboard = (
  alert: SimulatedAlertApprovalAlert,
  request: SimulatedAlertApprovalRequest
): SimulatedAlertApprovalResult => {
  if (alert.id !== request.alertId) {
    throw new RangeError(`Approval request ${request.alertId} does not match alert ${alert.id}.`);
  }
  if (alert.simulated !== true || alert.humanApprovalRequired !== true) {
    throw new Error("Dashboard approval is allowed only for simulated alerts that require human approval.");
  }
  if (!["drafted", "awaiting_approval"].includes(alert.status)) {
    throw new Error(`Alert ${alert.id} cannot be approved for simulation from status ${alert.status}.`);
  }

  return Object.freeze({
    publicAlert: Object.freeze({
      ...(alert as PublicAlert),
      status: "approved_for_simulation" as const,
      approvedAt: request.requestedAt,
      approvedByRole: request.requestedByRole
    }),
    actionLedgerRef: Object.freeze({
      type: "ActionLedgerEntry" as const,
      id: alert.actionLedgerEntryId ?? "act_alert_g10_stage_001"
    }),
    traceEventRef: Object.freeze({
      type: "AgentTraceEvent" as const,
      id: alert.traceEventId ?? "trace_alert_sequence_001"
    }),
    labels: Object.freeze({
      simulatedDraftLabel: "Simulated draft, not sent" as const,
      humanApprovalLabel: "Human approval required" as const
    }),
    realDeliveryPerformed: false as const
  });
};
