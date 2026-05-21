import type { PrefixedId } from "@drainguard/contracts";
import {
  type FieldVerificationReportDraft,
  validateFieldVerificationReportDraft
} from "../../lib/actions/mobile-write-boundary.js";
import {
  CANONICAL_RESPONDER_ID,
  assertCanonicalIncidentId,
  assertCanonicalTaskId
} from "../../lib/view-model/mobile-core-view-model.js";
import { renderResponderStatusControls, type ResponderStatusControlsModel } from "./ResponderStatusControls.js";

export type VerificationFieldName =
  | "waterDepthCm"
  | "waterSource"
  | "visiblePipeLeakage"
  | "roadBlockageLevel"
  | "drainOverflowVisible"
  | "flowDirection"
  | "simulatedPhotoAttached"
  | "locationConfidenceScore"
  | "responderConfidenceScore"
  | "notes";

export interface VerificationFormFieldModel {
  readonly name: VerificationFieldName;
  readonly label: string;
  readonly required: boolean;
  readonly inputKind: "number" | "select" | "boolean" | "score" | "text";
}

export interface VerificationFormErrorModel {
  readonly field: VerificationFieldName;
  readonly message: string;
}

export interface VerificationFormValidationModel {
  readonly canProceedToReview: boolean;
  readonly fieldErrors: readonly VerificationFormErrorModel[];
}

export interface VerificationTaskScreenModel {
  readonly screen: "verification_task";
  readonly taskId: PrefixedId<"fieldVerificationTask">;
  readonly incidentId: PrefixedId<"incident">;
  readonly triggerReason: string;
  readonly form: {
    readonly fields: readonly VerificationFormFieldModel[];
    readonly validation: VerificationFormValidationModel;
  };
  readonly statusControls: ResponderStatusControlsModel;
}

const fields: readonly VerificationFormFieldModel[] = Object.freeze([
  Object.freeze({ name: "waterDepthCm", label: "Water depth (cm)", required: true, inputKind: "number" }),
  Object.freeze({ name: "waterSource", label: "Water source", required: true, inputKind: "select" }),
  Object.freeze({ name: "visiblePipeLeakage", label: "Visible pipe leakage", required: true, inputKind: "boolean" }),
  Object.freeze({ name: "roadBlockageLevel", label: "Road blockage level", required: true, inputKind: "select" }),
  Object.freeze({ name: "drainOverflowVisible", label: "Drain overflow visible", required: true, inputKind: "boolean" }),
  Object.freeze({ name: "flowDirection", label: "Flow direction", required: true, inputKind: "select" }),
  Object.freeze({ name: "simulatedPhotoAttached", label: "Simulated photo metadata", required: true, inputKind: "boolean" }),
  Object.freeze({ name: "locationConfidenceScore", label: "Location confidence score", required: true, inputKind: "score" }),
  Object.freeze({ name: "responderConfidenceScore", label: "Responder confidence score", required: true, inputKind: "score" }),
  Object.freeze({ name: "notes", label: "Notes", required: false, inputKind: "text" })
]);

const fieldFromIssue = (issue: string): VerificationFieldName => {
  const field = fields.find((candidate) => issue.startsWith(candidate.name));
  return field?.name ?? "notes";
};

export const createEmptyVerificationDraft = (input: {
  readonly id: PrefixedId<"fieldVerificationReport">;
  readonly taskId: PrefixedId<"fieldVerificationTask">;
  readonly incidentId: PrefixedId<"incident">;
  readonly responderId?: PrefixedId<"syntheticResponder">;
}): FieldVerificationReportDraft => ({
  id: input.id,
  submittedAt: "2026-05-17T09:03:18Z",
  taskId: assertCanonicalTaskId(input.taskId),
  incidentId: assertCanonicalIncidentId(input.incidentId),
  responderId: input.responderId ?? CANONICAL_RESPONDER_ID,
  observations: {}
});

export const validateVerificationFormDraft = (
  draft: FieldVerificationReportDraft
): VerificationFormValidationModel => {
  const validation = validateFieldVerificationReportDraft(draft);

  return Object.freeze({
    canProceedToReview: validation.valid,
    fieldErrors: Object.freeze(
      validation.issues.map((issue) =>
        Object.freeze({
          field: fieldFromIssue(issue),
          message: issue
        })
      )
    )
  });
};

export const renderVerificationTaskScreen = (options: {
  readonly taskId: string;
  readonly draft?: FieldVerificationReportDraft;
}): VerificationTaskScreenModel => {
  const taskId = assertCanonicalTaskId(options.taskId);
  const draft =
    options.draft ??
    createEmptyVerificationDraft({
      id: "vr_mobile_draft_001" as PrefixedId<"fieldVerificationReport">,
      taskId,
      incidentId: "inc_g10_water_001" as PrefixedId<"incident">
    });

  return Object.freeze({
    screen: "verification_task" as const,
    taskId,
    incidentId: "inc_g10_water_001" as PrefixedId<"incident">,
    triggerReason: "Rainfall and traffic support flood; utility evidence suggests pipe leakage. Field verification is required before recovery.",
    form: Object.freeze({
      fields,
      validation: validateVerificationFormDraft(draft)
    }),
    statusControls: renderResponderStatusControls({ currentStatus: "assigned" })
  });
};
