import type { PublicAlert } from "@drainguard/contracts";
import { SimulatedDraftLabel } from "../shared/index.js";

export interface AlertSequencingPanelProps {
  readonly alerts: readonly PublicAlert[];
}

export function AlertSequencingPanel({ alerts }: AlertSequencingPanelProps) {
  return (
    <section className="dg-panel" aria-label="Staged alert sequence">
      <p className="dg-eyebrow">Public alerts</p>
      <h2>Staged alert sequence</h2>
      <SimulatedDraftLabel />
      <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
        {alerts.map((alert) => (
          <article key={alert.id} className="dg-state">
            <div className="dg-label-row">
              <span className="dg-status-label">Order {alert.sequenceOrder}</span>
              <span className="dg-status-label">Approval state {alert.status}</span>
              <span className="dg-status-label">Side-effect risk {alert.sideEffectRiskScore}%</span>
            </div>
            <strong>{alert.messageTitle}</strong>
            <span>{alert.messageBody}</span>
            <dl className="dg-ref-list">
              <div>
                <dt>Staging rationale</dt>
                <dd>{alert.stagingRationale}</dd>
              </div>
              <div>
                <dt>Delay reason</dt>
                <dd>{alert.delayReason}</dd>
              </div>
              <div>
                <dt>Correction/retraction after verification</dt>
                <dd>
                  {alert.correctionOfAlertId
                    ? `Corrects ${alert.correctionOfAlertId} with ${alert.crisisType} wording.`
                    : alert.supersedesAlertId
                      ? `Supersedes ${alert.supersedesAlertId}.`
                      : "No correction attached to this draft."}
                </dd>
              </div>
              <div>
                <dt>Trace ref</dt>
                <dd>{alert.traceEventId ?? "pending_trace_ref"}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
