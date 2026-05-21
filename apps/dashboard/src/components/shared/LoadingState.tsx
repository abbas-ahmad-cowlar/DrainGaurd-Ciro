export interface LoadingStateProps {
  readonly label: string;
  readonly actionImpact?: string;
  readonly safeNextStep?: string;
}

export function LoadingState({ label, actionImpact, safeNextStep }: LoadingStateProps) {
  return (
    <div className="dg-state dg-state-loading" role="status" aria-live="polite">
      <span>{label}</span>
      {actionImpact ? <span>{actionImpact}</span> : null}
      {safeNextStep ? <span>{safeNextStep}</span> : null}
    </div>
  );
}
