import {
  FieldVerificationReportSchema,
  ResponderStatusUpdateSchema,
  type FieldVerificationReport,
  type FieldVerificationTaskStatus,
  type FlowDirection,
  type PrefixedId,
  type ResponderStatusUpdate,
  type RoadBlockageLevel,
  type VerificationWaterSource
} from "@drainguard/contracts";

export const RESPONDER_ALLOWED_ACTIONS = [
  "en_route",
  "on_scene",
  "unable_to_verify",
  "delayed",
  "save_draft",
  "submit_report"
] as const;

export type ResponderAllowedAction = (typeof RESPONDER_ALLOWED_ACTIONS)[number];

export const ALLOWED_MOBILE_WRITE_OBJECT_TYPES = ["ResponderStatusUpdate", "FieldVerificationReport"] as const;
export type AllowedMobileWriteObjectType = (typeof ALLOWED_MOBILE_WRITE_OBJECT_TYPES)[number];

export const FORBIDDEN_MOBILE_WRITE_OBJECT_TYPES = [
  "Incident",
  "CrisisClassification",
  "SeverityAssessment",
  "ResourceAllocation",
  "PublicAlert",
  "StakeholderMessage",
  "AgentOutput",
  "AgentTraceEvent",
  "SimulationResult",
  "BaselineComparison",
  "DashboardViewModel"
] as const;

export type ForbiddenMobileWriteObjectType = (typeof FORBIDDEN_MOBILE_WRITE_OBJECT_TYPES)[number];
export type MobileWriteObjectType = AllowedMobileWriteObjectType | ForbiddenMobileWriteObjectType | string;

const RESPONDER_STATUS_BY_ACTION = Object.freeze({
  en_route: "en_route",
  on_scene: "on_scene",
  unable_to_verify: "unable_to_verify",
  delayed: "delayed",
  submit_report: "submitted"
} satisfies Partial<Record<ResponderAllowedAction, FieldVerificationTaskStatus>>);

export interface CreateResponderStatusUpdateInput {
  readonly id: PrefixedId<"responderStatusUpdate">;
  readonly action: ResponderAllowedAction | "accepted" | "needs_follow_up" | string;
  readonly fromStatus: FieldVerificationTaskStatus;
  readonly updatedAt: string;
  readonly taskId: PrefixedId<"fieldVerificationTask">;
  readonly incidentId: PrefixedId<"incident">;
  readonly responderId: PrefixedId<"syntheticResponder">;
  readonly locationConfidenceScore: number;
  readonly reason: string;
  readonly scenarioRunId?: PrefixedId<"scenarioRun">;
  readonly scenarioStepId?: PrefixedId<"scenarioStep">;
  readonly traceEventId?: PrefixedId<"agentTraceEvent">;
  readonly actionLedgerEntryId?: PrefixedId<"actionLedgerEntry">;
  readonly notes?: string;
}

export interface FieldVerificationObservationDraft {
  readonly waterDepthCm?: number;
  readonly waterSource?: VerificationWaterSource;
  readonly visiblePipeLeakage?: boolean;
  readonly roadBlockageLevel?: RoadBlockageLevel;
  readonly drainOverflowVisible?: boolean;
  readonly flowDirection?: FlowDirection;
  readonly simulatedPhotoAttached?: boolean;
}

export interface FieldVerificationReportDraft {
  readonly id: PrefixedId<"fieldVerificationReport">;
  readonly submittedAt: string;
  readonly taskId: PrefixedId<"fieldVerificationTask">;
  readonly incidentId: PrefixedId<"incident">;
  readonly responderId: PrefixedId<"syntheticResponder">;
  readonly locationConfidenceScore?: number;
  readonly responderConfidenceScore?: number;
  readonly observations: FieldVerificationObservationDraft;
  readonly scenarioRunId?: PrefixedId<"scenarioRun">;
  readonly scenarioStepId?: PrefixedId<"scenarioStep">;
  readonly resultingSignalId?: PrefixedId<"signal">;
  readonly notes?: string;
  readonly traceEventId?: PrefixedId<"agentTraceEvent">;
  readonly actionLedgerEntryId?: PrefixedId<"actionLedgerEntry">;
}

export interface FieldVerificationReportDraftValidation {
  readonly valid: boolean;
  readonly issues: readonly string[];
  readonly completenessScore: number;
  readonly supportsWaterMainRecovery: boolean;
}

const DEFAULT_SCENARIO_RUN_ID = "sr_dg_demo_001" as PrefixedId<"scenarioRun">;
const DEFAULT_VERIFICATION_STEP_ID = "step_008_mobile_verification" as PrefixedId<"scenarioStep">;
const DEFAULT_STATUS_TRACE_ID = "trace_mobile_status_001" as PrefixedId<"agentTraceEvent">;
const DEFAULT_REPORT_TRACE_ID = "trace_report_submit_001" as PrefixedId<"agentTraceEvent">;

const REQUIRED_OBSERVATION_KEYS = [
  "waterDepthCm",
  "waterSource",
  "visiblePipeLeakage",
  "roadBlockageLevel",
  "drainOverflowVisible",
  "flowDirection",
  "simulatedPhotoAttached"
] as const;

const REQUIRED_REPORT_KEYS = [
  ...REQUIRED_OBSERVATION_KEYS,
  "locationConfidenceScore",
  "responderConfidenceScore"
] as const;

const isAllowedResponderAction = (action: string): action is ResponderAllowedAction =>
  (RESPONDER_ALLOWED_ACTIONS as readonly string[]).includes(action);

const scoreIssue = (label: string, value: number | undefined): string | undefined => {
  if (typeof value !== "number" || !Number.isInteger(value) || value < 0 || value > 100) {
    return `${label} must be an integer score from 0 to 100`;
  }

  return undefined;
};

const assertResponderActionAllowed = (action: string): ResponderAllowedAction => {
  if (!isAllowedResponderAction(action)) {
    throw new Error(`Mobile responders cannot set system-owned or unsupported action: ${action}`);
  }

  return action;
};

export function assertMobileWriteKindAllowed(kind: MobileWriteObjectType): asserts kind is AllowedMobileWriteObjectType {
  if (!(ALLOWED_MOBILE_WRITE_OBJECT_TYPES as readonly string[]).includes(kind)) {
    throw new Error(`Mobile write boundary cannot directly mutate ${kind}.`);
  }
}

export const createResponderStatusUpdateFromAction = (input: CreateResponderStatusUpdateInput): ResponderStatusUpdate => {
  const action = assertResponderActionAllowed(input.action);

  if (action === "save_draft") {
    throw new Error("save_draft is responder-local UI state and does not create a ResponderStatusUpdate.");
  }

  const toStatus = RESPONDER_STATUS_BY_ACTION[action];
  if (!toStatus) {
    throw new Error(`Responder action ${action} cannot create a status update.`);
  }

  const update: ResponderStatusUpdate = Object.freeze({
    id: input.id,
    scenarioRunId: input.scenarioRunId ?? DEFAULT_SCENARIO_RUN_ID,
    scenarioStepId: input.scenarioStepId ?? (toStatus === "submitted" ? DEFAULT_VERIFICATION_STEP_ID : "step_007_utility_clue"),
    taskId: input.taskId,
    incidentId: input.incidentId,
    responderId: input.responderId,
    fromStatus: input.fromStatus,
    toStatus,
    updatedAt: input.updatedAt,
    reason: input.reason,
    locationConfidenceScore: input.locationConfidenceScore,
    traceEventId: input.traceEventId ?? (toStatus === "submitted" ? DEFAULT_REPORT_TRACE_ID : DEFAULT_STATUS_TRACE_ID),
    synthetic: true,
    ...(input.actionLedgerEntryId ? { actionLedgerEntryId: input.actionLedgerEntryId } : {}),
    ...(input.notes ? { notes: input.notes } : {})
  });

  const validation = ResponderStatusUpdateSchema.safeParse(update);
  if (!validation.success) {
    throw new Error(`Invalid ResponderStatusUpdate: ${validation.issues[0]?.message ?? "unknown validation issue"}`);
  }

  return update;
};

export const validateFieldVerificationReportDraft = (
  draft: FieldVerificationReportDraft
): FieldVerificationReportDraftValidation => {
  const issues: string[] = [];
  let presentRequiredCount = 0;

  for (const key of REQUIRED_OBSERVATION_KEYS) {
    if (draft.observations[key] === undefined) {
      issues.push(`${key} is required`);
    } else {
      presentRequiredCount += 1;
    }
  }

  for (const [label, value] of [
    ["locationConfidenceScore", draft.locationConfidenceScore],
    ["responderConfidenceScore", draft.responderConfidenceScore]
  ] as const) {
    const issue = scoreIssue(label, value);
    if (issue) {
      issues.push(issue);
    } else {
      presentRequiredCount += 1;
    }
  }

  if (draft.observations.waterDepthCm !== undefined && (!Number.isInteger(draft.observations.waterDepthCm) || draft.observations.waterDepthCm < 0)) {
    issues.push("waterDepthCm must be a non-negative integer");
  }

  const completenessScore = Math.round((presentRequiredCount / REQUIRED_REPORT_KEYS.length) * 100);
  const supportsWaterMainRecovery =
    issues.length === 0 &&
    draft.observations.waterSource === "pipe_leakage" &&
    draft.observations.visiblePipeLeakage === true &&
    draft.observations.flowDirection === "from_pipe" &&
    draft.observations.simulatedPhotoAttached === true &&
    (draft.locationConfidenceScore ?? 0) >= 70 &&
    (draft.responderConfidenceScore ?? 0) >= 70;

  return Object.freeze({
    valid: issues.length === 0,
    issues: Object.freeze(issues),
    completenessScore,
    supportsWaterMainRecovery
  });
};

const fallbackObservations = (observations: FieldVerificationObservationDraft): FieldVerificationReport["observations"] => ({
  waterDepthCm: observations.waterDepthCm ?? 0,
  waterSource: observations.waterSource ?? "unknown",
  visiblePipeLeakage: observations.visiblePipeLeakage ?? false,
  roadBlockageLevel: observations.roadBlockageLevel ?? "none",
  drainOverflowVisible: observations.drainOverflowVisible ?? false,
  flowDirection: observations.flowDirection ?? "unknown",
  simulatedPhotoAttached: observations.simulatedPhotoAttached ?? false
});

const fallbackSignalId = (draft: FieldVerificationReportDraft, acceptedAsEvidence: boolean): PrefixedId<"signal"> =>
  draft.resultingSignalId ??
  (acceptedAsEvidence
    ? ("sig_field_verify_001" as PrefixedId<"signal">)
    : (`sig_unaccepted_${draft.id.replace(/^vr_/, "")}` as PrefixedId<"signal">));

export const createFieldVerificationReport = (draft: FieldVerificationReportDraft): FieldVerificationReport => {
  assertMobileWriteKindAllowed("FieldVerificationReport");
  const validation = validateFieldVerificationReportDraft(draft);
  const acceptedAsEvidence = validation.valid && validation.supportsWaterMainRecovery && validation.completenessScore >= 70;
  const report: FieldVerificationReport = Object.freeze({
    id: draft.id,
    scenarioRunId: draft.scenarioRunId ?? DEFAULT_SCENARIO_RUN_ID,
    scenarioStepId: draft.scenarioStepId ?? DEFAULT_VERIFICATION_STEP_ID,
    taskId: draft.taskId,
    incidentId: draft.incidentId,
    submittedAt: draft.submittedAt,
    responderId: draft.responderId,
    responderConfidenceScore: draft.responderConfidenceScore ?? 0,
    locationConfidenceScore: draft.locationConfidenceScore ?? 0,
    completenessScore: validation.completenessScore,
    observations: fallbackObservations(draft.observations),
    acceptedAsEvidence,
    resultingSignalId: fallbackSignalId(draft, acceptedAsEvidence),
    synthetic: true,
    ...(draft.notes ? { notes: draft.notes } : {}),
    ...(draft.traceEventId ? { traceEventId: draft.traceEventId } : { traceEventId: DEFAULT_REPORT_TRACE_ID }),
    ...(draft.actionLedgerEntryId ? { actionLedgerEntryId: draft.actionLedgerEntryId } : {})
  });

  const schemaValidation = FieldVerificationReportSchema.safeParse(report);
  if (!schemaValidation.success) {
    throw new Error(`Invalid FieldVerificationReport: ${schemaValidation.issues[0]?.message ?? "unknown validation issue"}`);
  }

  return report;
};

export const doesReportTriggerAcceptedRecovery = (report: FieldVerificationReport): boolean =>
  report.acceptedAsEvidence &&
  report.completenessScore >= 70 &&
  report.locationConfidenceScore >= 70 &&
  report.responderConfidenceScore >= 70 &&
  report.observations.waterSource === "pipe_leakage" &&
  report.observations.visiblePipeLeakage &&
  report.observations.flowDirection === "from_pipe" &&
  report.observations.simulatedPhotoAttached;
