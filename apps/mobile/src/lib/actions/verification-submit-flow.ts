import type {
  FieldVerificationReport,
  PrefixedId,
  ResponderStatusUpdate,
  SignalSource
} from "@drainguard/contracts";
import {
  createFieldVerificationReport,
  createResponderStatusUpdateFromAction,
  type FieldVerificationReportDraft,
  validateFieldVerificationReportDraft
} from "./mobile-write-boundary.js";

export type MobileVerificationPayloadKind = "field_verification_report";

export interface VerificationReviewRow {
  readonly label: string;
  readonly value: string;
}

export interface VerificationSubmissionReview {
  readonly stage: "review_required" | "blocked_by_local_errors";
  readonly canSubmit: boolean;
  readonly validationIssues: readonly string[];
  readonly reviewRows: readonly VerificationReviewRow[];
}

export interface AcceptedVerificationSubmissionPayload {
  readonly kind: MobileVerificationPayloadKind;
  readonly taskId: PrefixedId<"fieldVerificationTask">;
  readonly incidentId: PrefixedId<"incident">;
  readonly responderId: PrefixedId<"syntheticResponder">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly source: SignalSource;
  readonly synthetic: true;
  readonly report: FieldVerificationReport;
  readonly statusUpdate: ResponderStatusUpdate;
  readonly mutates: readonly ["ResponderStatusUpdate", "FieldVerificationReport"];
}

const reviewValue = (value: unknown): string => {
  if (typeof value === "boolean") {
    return value ? "yes" : "no";
  }

  if (value === undefined || value === null || value === "") {
    return "missing";
  }

  return String(value);
};

const statusIdForReport = (draft: FieldVerificationReportDraft): PrefixedId<"responderStatusUpdate"> =>
  `rsu_${draft.id.replace(/^vr_/, "")}_submitted` as PrefixedId<"responderStatusUpdate">;

export const createVerificationSubmissionReview = (
  draft: FieldVerificationReportDraft
): VerificationSubmissionReview => {
  const validation = validateFieldVerificationReportDraft(draft);

  return Object.freeze({
    stage: validation.valid ? "review_required" : "blocked_by_local_errors",
    canSubmit: validation.valid,
    validationIssues: Object.freeze([...validation.issues]),
    reviewRows: Object.freeze([
      Object.freeze({ label: "Water depth", value: reviewValue(draft.observations.waterDepthCm) }),
      Object.freeze({ label: "Water source", value: reviewValue(draft.observations.waterSource) }),
      Object.freeze({ label: "Visible pipe leakage", value: reviewValue(draft.observations.visiblePipeLeakage) }),
      Object.freeze({ label: "Road blockage", value: reviewValue(draft.observations.roadBlockageLevel) }),
      Object.freeze({ label: "Drain overflow", value: reviewValue(draft.observations.drainOverflowVisible) }),
      Object.freeze({ label: "Flow direction", value: reviewValue(draft.observations.flowDirection) }),
      Object.freeze({ label: "Simulated photo metadata", value: reviewValue(draft.observations.simulatedPhotoAttached) }),
      Object.freeze({ label: "Location confidence", value: reviewValue(draft.locationConfidenceScore) }),
      Object.freeze({ label: "Responder confidence", value: reviewValue(draft.responderConfidenceScore) }),
      Object.freeze({ label: "Notes", value: reviewValue(draft.notes) })
    ])
  });
};

export const createAcceptedVerificationSubmissionPayload = (
  draft: FieldVerificationReportDraft
): AcceptedVerificationSubmissionPayload => {
  const review = createVerificationSubmissionReview(draft);
  if (!review.canSubmit) {
    throw new Error(`Verification report cannot be submitted: ${review.validationIssues.join(", ")}`);
  }

  const report = createFieldVerificationReport({
    ...draft,
    scenarioStepId: "step_008_mobile_verification",
    resultingSignalId: "sig_field_verify_001",
    traceEventId: "trace_report_submit_001",
    actionLedgerEntryId: "act_verify_submit_001"
  });

  const statusUpdate = createResponderStatusUpdateFromAction({
    id: statusIdForReport(draft),
    action: "submit_report",
    fromStatus: "on_scene",
    updatedAt: draft.submittedAt,
    taskId: draft.taskId,
    incidentId: draft.incidentId,
    responderId: draft.responderId,
    locationConfidenceScore: draft.locationConfidenceScore ?? 0,
    reason: "Responder submitted structured synthetic field verification.",
    scenarioStepId: "step_008_mobile_verification",
    traceEventId: "trace_report_submit_001",
    actionLedgerEntryId: "act_verify_submit_001"
  });

  return Object.freeze({
    kind: "field_verification_report" as const,
    taskId: draft.taskId,
    incidentId: draft.incidentId,
    responderId: draft.responderId,
    scenarioStepId: "step_008_mobile_verification" as PrefixedId<"scenarioStep">,
    source: "field_responder" as const,
    synthetic: true as const,
    report,
    statusUpdate,
    mutates: Object.freeze(["ResponderStatusUpdate", "FieldVerificationReport"] as const)
  });
};
