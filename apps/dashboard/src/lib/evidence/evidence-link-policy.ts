export type DashboardEvidenceStatus = "available" | "pending" | "blocked" | "test_only" | "captured_replay";

export interface DashboardEvidenceLinkPolicy {
  readonly status: DashboardEvidenceStatus;
  readonly label: string;
  readonly finalEvidenceEligible: boolean;
}

export const DASHBOARD_EVIDENCE_LINK_POLICIES = Object.freeze({
  available: {
    status: "available",
    label: "Ready",
    finalEvidenceEligible: true
  },
  pending: {
    status: "pending",
    label: "Waiting for demo step",
    finalEvidenceEligible: false
  },
  blocked: {
    status: "blocked",
    label: "Needs more evidence",
    finalEvidenceEligible: false
  },
  test_only: {
    status: "test_only",
    label: "Demo result",
    finalEvidenceEligible: false
  },
  captured_replay: {
    status: "captured_replay",
    label: "Demo replay",
    finalEvidenceEligible: false
  }
} as const satisfies Record<DashboardEvidenceStatus, DashboardEvidenceLinkPolicy>);

export const labelEvidenceRef = (status: DashboardEvidenceStatus, refId?: string): string => {
  const policy = DASHBOARD_EVIDENCE_LINK_POLICIES[status];
  return refId ? `${policy.label}: ${refId}` : policy.label;
};
