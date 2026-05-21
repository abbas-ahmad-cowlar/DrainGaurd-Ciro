export interface SimulatedDraftLabelProps {
  readonly humanApproval?: boolean;
}

export function SimulatedDraftLabel({ humanApproval = true }: SimulatedDraftLabelProps) {
  return (
    <div className="dg-label-row" aria-label="Simulated draft, not sent">
      <span className="dg-status-label">Simulated draft, not sent</span>
      {humanApproval ? <span className="dg-status-label dg-status-label-approval">Human approval required</span> : null}
    </div>
  );
}
