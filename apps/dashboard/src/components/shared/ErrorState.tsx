export interface ErrorStateProps {
  readonly title: string;
  readonly detail: string;
  readonly actionImpact?: string;
  readonly safeNextStep?: string;
}

export function ErrorState({ title, detail, actionImpact, safeNextStep }: ErrorStateProps) {
  return (
    <div className="dg-state dg-state-error" role="alert">
      <strong>{title}</strong>
      <span>{detail}</span>
      {actionImpact ? <span>{actionImpact}</span> : null}
      {safeNextStep ? <span>{safeNextStep}</span> : null}
    </div>
  );
}
