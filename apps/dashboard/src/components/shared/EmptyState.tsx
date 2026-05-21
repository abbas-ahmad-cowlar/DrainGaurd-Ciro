export interface EmptyStateProps {
  readonly title: string;
  readonly detail: string;
  readonly actionImpact?: string;
  readonly safeNextStep?: string;
}

export function EmptyState({ title, detail, actionImpact, safeNextStep }: EmptyStateProps) {
  return (
    <div className="dg-state dg-state-empty" role="status">
      <strong>{title}</strong>
      <span>{detail}</span>
      {actionImpact ? <span>{actionImpact}</span> : null}
      {safeNextStep ? <span>{safeNextStep}</span> : null}
    </div>
  );
}
