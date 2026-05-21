import type { PrefixedId } from "@drainguard/contracts";
import { mobileA11yLabels } from "../lib/accessibility/labels.js";

export type OperationalStateKind =
  | "opening_empty_assignments"
  | "loading_skeleton"
  | "submission_progress"
  | "pending_sync"
  | "failed_sync"
  | "missing_field_errors"
  | "low_location_confidence"
  | "trace_evidence_unavailable"
  | "unable_to_verify"
  | "verification_delayed";

export interface OperationalStateModel {
  readonly kind: OperationalStateKind;
  readonly title: string;
  readonly summary: string;
  readonly nextAction: string;
  readonly labels: readonly string[];
  readonly scenarioStepId: PrefixedId<"scenarioStep"> | "not_applicable_opening_context";
  readonly fieldErrors: readonly string[];
  readonly triggersAcceptedRecovery: boolean;
  readonly preservesFormData: boolean;
  readonly tone: "neutral" | "warning" | "error" | "progress";
}

export interface RenderOperationalStateOptions {
  readonly fieldErrors?: readonly string[];
}

const labelSet = Object.freeze([mobileA11yLabels.syntheticData]);

const states: Record<Exclude<OperationalStateKind, "missing_field_errors">, Omit<OperationalStateModel, "fieldErrors">> = {
  opening_empty_assignments: {
    kind: "opening_empty_assignments",
    title: "No active responder assignments.",
    summary: "Responder duty context is open. The G-10 verification task appears only after the utility clue step.",
    nextAction: "Stand by for the next synthetic scenario step.",
    labels: labelSet,
    scenarioStepId: "not_applicable_opening_context",
    triggersAcceptedRecovery: false,
    preservesFormData: true,
    tone: "neutral"
  },
  loading_skeleton: {
    kind: "loading_skeleton",
    title: "Loading assignment context",
    summary: "Loading latest synthetic scenario state while keeping the previous known state visible.",
    nextAction: "Wait for the current scenario step to finish loading.",
    labels: labelSet,
    scenarioStepId: "step_007_utility_clue" as PrefixedId<"scenarioStep">,
    triggersAcceptedRecovery: false,
    preservesFormData: true,
    tone: "progress"
  },
  submission_progress: {
    kind: "submission_progress",
    title: "Submitting verification",
    summary: "Submitting structured field verification through the mobile write boundary.",
    nextAction: "Keep the report screen open until sync finishes.",
    labels: labelSet,
    scenarioStepId: "step_008_mobile_verification" as PrefixedId<"scenarioStep">,
    triggersAcceptedRecovery: false,
    preservesFormData: true,
    tone: "progress"
  },
  pending_sync: {
    kind: "pending_sync",
    title: "Report pending sync",
    summary: "Saved locally. The app does not show accepted recovery until the system accepts the report.",
    nextAction: "Retry sync when the connection is available.",
    labels: labelSet,
    scenarioStepId: "step_008_mobile_verification" as PrefixedId<"scenarioStep">,
    triggersAcceptedRecovery: false,
    preservesFormData: true,
    tone: "warning"
  },
  failed_sync: {
    kind: "failed_sync",
    title: "Verification could not sync",
    summary: "Saved locally for retry. No reclassification is shown from a failed sync.",
    nextAction: "Retry sync or mark unable if field conditions prevent submission.",
    labels: labelSet,
    scenarioStepId: "step_008_mobile_verification" as PrefixedId<"scenarioStep">,
    triggersAcceptedRecovery: false,
    preservesFormData: true,
    tone: "error"
  },
  low_location_confidence: {
    kind: "low_location_confidence",
    title: "Location confidence is low",
    summary: "Low location confidence caps evidence strength and keeps recovery from being accepted automatically.",
    nextAction: "Add a nearby landmark or improve location confidence before submitting.",
    labels: labelSet,
    scenarioStepId: "step_r02_low_location_confidence" as PrefixedId<"scenarioStep">,
    triggersAcceptedRecovery: false,
    preservesFormData: true,
    tone: "warning"
  },
  trace_evidence_unavailable: {
    kind: "trace_evidence_unavailable",
    title: "Decision trail is not open on mobile",
    summary: "Decision detail is unavailable on mobile so the field workflow stays simple. Command can review it on the dashboard.",
    nextAction: "Continue with the verification task or review evidence on the dashboard.",
    labels: Object.freeze([mobileA11yLabels.syntheticData, mobileA11yLabels.blockedAntigravityEvidence]),
    scenarioStepId: "step_007_utility_clue" as PrefixedId<"scenarioStep">,
    triggersAcceptedRecovery: false,
    preservesFormData: true,
    tone: "warning"
  },
  unable_to_verify: {
    kind: "unable_to_verify",
    title: "Unable to verify recorded",
    summary: "Responder exception is saved without accepting recovery or reclassifying the incident.",
    nextAction: "Command should keep confidence limited and choose follow-up or manual escalation.",
    labels: labelSet,
    scenarioStepId: "step_008_mobile_verification" as PrefixedId<"scenarioStep">,
    triggersAcceptedRecovery: false,
    preservesFormData: true,
    tone: "warning"
  },
  verification_delayed: {
    kind: "verification_delayed",
    title: "Verification delayed",
    summary: "Delayed verification preserves uncertainty and does not trigger accepted recovery.",
    nextAction: "Keep staged alert language conservative and resume verification when safe.",
    labels: labelSet,
    scenarioStepId: "step_008_mobile_verification" as PrefixedId<"scenarioStep">,
    triggersAcceptedRecovery: false,
    preservesFormData: true,
    tone: "warning"
  }
};

export const renderOperationalState = (
  kind: OperationalStateKind,
  options: RenderOperationalStateOptions = {}
): OperationalStateModel => {
  if (kind === "missing_field_errors") {
    return Object.freeze({
      kind,
      title: "Required field missing",
      summary: "Missing required evidence stays local and blocks final submit review.",
      nextAction: "Complete the highlighted field before continuing.",
      labels: labelSet,
      scenarioStepId: "step_008_mobile_verification" as PrefixedId<"scenarioStep">,
      fieldErrors: Object.freeze([...(options.fieldErrors ?? [])]),
      triggersAcceptedRecovery: false,
      preservesFormData: true,
      tone: "error"
    });
  }

  return Object.freeze({
    ...states[kind],
    fieldErrors: Object.freeze([])
  });
};
