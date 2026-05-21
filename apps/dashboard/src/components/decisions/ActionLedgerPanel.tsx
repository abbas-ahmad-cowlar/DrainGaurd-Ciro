import type { ActionLedgerEntry, ActionLedgerStatus } from "@drainguard/contracts";
import { ACTION_LEDGER_STATUSES } from "@drainguard/contracts";

export interface ActionLedgerPanelProps {
  readonly actions: readonly ActionLedgerEntry[];
}

const validStatuses = new Set<string>(ACTION_LEDGER_STATUSES);

const relatedRefs = (action: ActionLedgerEntry): string => {
  const refs: string[] = [...(action.relatedResourceAllocationIds ?? [])];
  if (action.relatedMessageId) {
    refs.push(action.relatedMessageId);
  }
  if (action.relatedAlertId) {
    refs.push(action.relatedAlertId);
  }
  if (action.relatedSimulationResultId) {
    refs.push(action.relatedSimulationResultId);
  }

  return refs.length ? refs.join(", ") : "None";
};

const assertValidStatus = (status: ActionLedgerStatus): ActionLedgerStatus => {
  if (!validStatuses.has(status)) {
    throw new RangeError(`Invalid action ledger status: ${status}`);
  }
  return status;
};

export function ActionLedgerPanel({ actions }: ActionLedgerPanelProps) {
  return (
    <section className="dg-panel" aria-label="Action ledger">
      <p className="dg-eyebrow">Action ledger</p>
      <h2>Action ledger</h2>
      <p>Compact simulated action memory. Correction actions use actionType = alert_correction; corrected is not a ledger status.</p>
      <div style={{ display: "grid", gap: 10 }}>
        {actions.map((action) => {
          const status = assertValidStatus(action.status);
          return (
            <article key={action.id} className="dg-state">
              <div className="dg-label-row">
                <span className="dg-status-label">{action.actionType}</span>
                <span className="dg-status-label">{status}</span>
                <span className="dg-status-label">{action.createdByAgent}</span>
              </div>
              <strong>{action.summary}</strong>
              <dl className="dg-ref-list">
                <div>
                  <dt>Trigger</dt>
                  <dd>
                    {action.triggerRef.type} {action.triggerRef.id}
                  </dd>
                </div>
                <div>
                  <dt>Target</dt>
                  <dd>
                    {action.targetRef.type} {action.targetRef.id}
                  </dd>
                </div>
                <div>
                  <dt>Stakeholder</dt>
                  <dd>{action.stakeholderType ?? "scenario_ops"}</dd>
                </div>
                <div>
                  <dt>Related refs</dt>
                  <dd>{relatedRefs(action)}</dd>
                </div>
                <div>
                  <dt>Trace refs</dt>
                  <dd>{action.relatedTraceEventIds?.join(", ") ?? "trace ref not shown in demo"}</dd>
                </div>
              </dl>
            </article>
          );
        })}
      </div>
    </section>
  );
}
