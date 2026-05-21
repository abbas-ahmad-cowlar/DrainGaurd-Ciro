import { labelEvidenceRef, type DashboardEvidenceStatus } from "../../lib/evidence/evidence-link-policy.js";

export interface EvidenceLinkProps {
  readonly label: string;
  readonly status: DashboardEvidenceStatus;
  readonly refId?: string;
}

export function EvidenceLink({ label, status, refId }: EvidenceLinkProps) {
  return (
    <span className={`dg-evidence-link dg-evidence-${status}`} aria-label={`${label}: ${labelEvidenceRef(status, refId)}`}>
      <span>{label}</span>
      <code>{labelEvidenceRef(status, refId)}</code>
    </span>
  );
}
