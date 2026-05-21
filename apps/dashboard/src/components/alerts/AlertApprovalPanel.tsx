import type { PublicAlert } from "@drainguard/contracts";
import {
  approveSimulatedAlertForDashboard,
  createSimulatedAlertApprovalRequest
} from "../../lib/actions/simulated-alert-approval.js";
import { SimulatedDraftLabel } from "../shared/index.js";

export interface AlertApprovalPanelProps {
  readonly alert?: PublicAlert;
}

export function AlertApprovalPanel({ alert }: AlertApprovalPanelProps) {
  if (!alert) {
    return (
      <section className="dg-panel" aria-label="Simulated alert approval">
        <p className="dg-eyebrow">Approval</p>
        <h2>Simulated approval boundary</h2>
        <p>No simulated alert draft is currently available for dashboard approval review.</p>
      </section>
    );
  }

  const request = createSimulatedAlertApprovalRequest({
    alertId: alert.id,
    requestedByRole: "command_coordinator",
    requestedAt: "2026-05-18T09:00:00Z"
  });
  const result = approveSimulatedAlertForDashboard(alert, request);

  return (
    <section className="dg-panel" aria-label="Simulated alert approval">
      <p className="dg-eyebrow">Approval</p>
      <h2>Simulated approval boundary</h2>
      <SimulatedDraftLabel />
      <dl className="dg-ref-list" style={{ marginTop: 12 }}>
        <div>
          <dt>Request</dt>
          <dd>
            {request.intent}; alert <code>{request.alertId}</code>; realDeliveryRequested {String(request.realDeliveryRequested)}
          </dd>
        </div>
        <div>
          <dt>Approval state</dt>
          <dd>
            Original fixture remains {alert.status}; boundary result is {result.publicAlert.status}.
          </dd>
        </div>
        <div>
          <dt>Delivery boundary</dt>
          <dd>realDeliveryPerformed {String(result.realDeliveryPerformed)}</dd>
        </div>
        <div>
          <dt>Action and trace refs</dt>
          <dd>
            {result.actionLedgerRef.id}; {result.traceEventRef.id}
          </dd>
        </div>
      </dl>
    </section>
  );
}
