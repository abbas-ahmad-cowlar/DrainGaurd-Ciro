import type {
  ConfidenceLabel,
  CrisisType,
  FieldVerificationTaskStatus,
  PrefixedId,
  SeverityLevel
} from "@drainguard/contracts";
import {
  actionLedgerFixtures,
  classificationFixtures,
  fieldVerificationTaskFixtures,
  incidentFixtures,
  publicAlertFixtures,
  resourceAssignmentFixtures,
  resourceFixtures,
  severityFixtures,
  stakeholderMessageFixtures,
  waterClassificationHistory
} from "@drainguard/scenario";
import { buildPhase6SimulationBaselineOutcomes } from "@drainguard/agents/simulation";
import { createDefaultMobileResponderReadModel } from "./mobile-view-model-adapter.js";
import { mobileA11yLabels } from "../accessibility/labels.js";
import {
  CANONICAL_INCIDENT_ID,
  CANONICAL_RESPONDER_ID,
  CANONICAL_TASK_ID,
  assertCanonicalIncidentId,
  assertCanonicalTaskId
} from "../routing/mobile-route-ids.js";

export {
  CANONICAL_INCIDENT_ID,
  CANONICAL_RESPONDER_ID,
  CANONICAL_TASK_ID,
  assertCanonicalIncidentId,
  assertCanonicalTaskId
} from "../routing/mobile-route-ids.js";

export type MobileCoreLoopStage = "opening" | "task_active" | "submitted" | "accepted";
export type IncidentDetailStage = "before_verification" | "after_verification";
export type ReplanOutcome =
  | "accepted"
  | "pending"
  | "failed"
  | "low_confidence"
  | "contradictory"
  | "unable"
  | "delayed"
  | "needs_follow_up";

export type ReplanChangeKind =
  | "classification_shift"
  | "resource_changes"
  | "alert_correction"
  | "utility_message"
  | "heat_support_preserved";

export interface ScreenBannerModel {
  readonly label: string;
  readonly tone: "neutral" | "warning" | "success";
  readonly accessibilityLabel: string;
}

export interface ScorePillModel<TLabel extends string = string> {
  readonly label: TLabel;
  readonly score: number;
}

export interface AssignmentCardModel {
  readonly taskId: PrefixedId<"fieldVerificationTask">;
  readonly incidentId: PrefixedId<"incident">;
  readonly title: string;
  readonly status: FieldVerificationTaskStatus;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly urgencyLabel: "verification_needed" | "report_under_review" | "plan_updated";
  readonly severity: ScorePillModel<SeverityLevel>;
  readonly confidence: ScorePillModel<ConfidenceLabel>;
  readonly etaMinutes: number;
  readonly route: `/verification/${PrefixedId<"fieldVerificationTask">}`;
  readonly incidentRoute: `/incident/${PrefixedId<"incident">}`;
  readonly degradedIndicator: string | null;
  readonly traceRefStatus: "blocked_planned_test_only";
  readonly synthetic: true;
}

export interface ContextCardModel {
  readonly kind: "opening_duty" | "heat_support_preserved" | "blocked_trace_evidence";
  readonly title: string;
  readonly summary: string;
}

export interface AssignmentFeedScreenModel {
  readonly screen: "assignment_feed";
  readonly stage: MobileCoreLoopStage;
  readonly responderId: PrefixedId<"syntheticResponder">;
  readonly banners: readonly ScreenBannerModel[];
  readonly dutyContext: ContextCardModel;
  readonly assignmentCards: readonly AssignmentCardModel[];
  readonly contextCards: readonly ContextCardModel[];
}

export interface HypothesisModel {
  readonly type: CrisisType;
  readonly confidence: ScorePillModel<ConfidenceLabel>;
  readonly supportingSignalIds: readonly PrefixedId<"signal">[];
  readonly contradictingSignalIds: readonly PrefixedId<"signal">[];
  readonly responseImplication: string;
}

export interface ClassificationHistoryModel {
  readonly id: PrefixedId<"classification">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly primaryType: CrisisType;
  readonly confidence: ScorePillModel<ConfidenceLabel>;
  readonly rationale: string;
}

export interface IncidentDetailScreenModel {
  readonly screen: "incident_detail";
  readonly incidentId: PrefixedId<"incident">;
  readonly title: string;
  readonly locationLabel: string;
  readonly status: string;
  readonly primaryHypothesis: CrisisType;
  readonly primaryAssessment: {
    readonly confidence: ScorePillModel<ConfidenceLabel>;
    readonly severity: ScorePillModel<SeverityLevel>;
  };
  readonly hypotheses: readonly HypothesisModel[];
  readonly previousClassificationHistory: readonly ClassificationHistoryModel[];
  readonly assignedResources: readonly string[];
  readonly resourceRefs: readonly PrefixedId<"resourceAssignment">[];
  readonly traceRefs: readonly PrefixedId<"agentTraceEvent">[];
  readonly alertRefs: readonly PrefixedId<"publicAlert">[];
  readonly recoverySummary: null | {
    readonly summary: string;
    readonly previousClassificationId: PrefixedId<"classification">;
  };
  readonly labels: {
    readonly syntheticData: string;
    readonly simulatedAlert: string;
    readonly antigravityEvidence: string;
  };
}

export interface ReplanChangeModel {
  readonly kind: ReplanChangeKind;
  readonly title: string;
  readonly summary: string;
  readonly refId: string;
}

export interface ReplanOutcomeSummaryModel {
  readonly acceptedReportId: PrefixedId<"fieldVerificationReport">;
  readonly phase5MobileEvidenceRef: string;
  readonly waterMainConfidence: {
    readonly before: number;
    readonly after: number;
  };
  readonly floodConfidence: {
    readonly before: number;
    readonly after: number;
  };
  readonly utilityEscalationActionRef: PrefixedId<"actionLedgerEntry">;
  readonly rescueReleaseActionRef: PrefixedId<"actionLedgerEntry">;
  readonly utilityReassignmentActionRef: PrefixedId<"actionLedgerEntry">;
  readonly alertCorrection: {
    readonly status: "corrected";
    readonly alertRef: PrefixedId<"publicAlert">;
    readonly actionRef: PrefixedId<"actionLedgerEntry">;
  };
  readonly traceRefs: readonly PrefixedId<"agentTraceEvent">[];
  readonly actionRefs: readonly PrefixedId<"actionLedgerEntry">[];
  readonly ownershipStatus: "final_ready" | "blocked_antigravity_ownership";
  readonly finalReady: boolean;
}

export interface ReplanConfirmationScreenModel {
  readonly screen: "replan_confirmation";
  readonly taskId: PrefixedId<"fieldVerificationTask">;
  readonly outcome: ReplanOutcome;
  readonly title: string;
  readonly summary: string;
  readonly causedChanges: readonly ReplanChangeModel[];
  readonly outcomeSummary: ReplanOutcomeSummaryModel | null;
  readonly traceRefs: readonly PrefixedId<"agentTraceEvent">[];
  readonly actionRefs: readonly PrefixedId<"actionLedgerEntry">[];
  readonly showsLikelyOrConfirmedReclassification: boolean;
  readonly labels: {
    readonly syntheticData: string;
    readonly simulatedAlert: string;
    readonly antigravityEvidence: string;
  };
}

const evidenceLabel =
  "Demo mode: synthetic incident only. Field verification drives the replan; no real alerts are sent.";

const score = <TLabel extends string>(label: TLabel, value: number): ScorePillModel<TLabel> =>
  Object.freeze({ label, score: value });

const getById = <T extends { readonly id: string }>(items: readonly T[], id: string): T => {
  const item = items.find((entry) => entry.id === id);
  if (!item) {
    throw new RangeError(`Missing DrainGuard fixture id: ${id}`);
  }

  return item;
};

export const createCoreScreenBanners = (): readonly ScreenBannerModel[] =>
  Object.freeze([
    {
      label: mobileA11yLabels.syntheticData,
      tone: "neutral",
      accessibilityLabel: mobileA11yLabels.syntheticData
    },
    {
      label: evidenceLabel,
      tone: "warning",
      accessibilityLabel: mobileA11yLabels.blockedAntigravityEvidence
    }
  ]);

export const classificationForStage = (stage: IncidentDetailStage | MobileCoreLoopStage) => {
  const classificationId = stage === "after_verification" || stage === "accepted" ? "cls_g10_water_003" : "cls_g10_water_002";
  return getById(classificationFixtures, classificationId);
};

export const severityForStage = (stage: IncidentDetailStage | MobileCoreLoopStage) => {
  const severityId = stage === "after_verification" || stage === "accepted" ? "sev_g10_water_002" : "sev_g10_water_001";
  return getById(severityFixtures, severityId);
};

export const createG10AssignmentCard = (stage: Exclude<MobileCoreLoopStage, "opening">): AssignmentCardModel => {
  const task = fieldVerificationTaskFixtures[0];
  const classification = classificationForStage(stage);
  const severity = severityForStage(stage);
  const statusByStage: Record<Exclude<MobileCoreLoopStage, "opening">, FieldVerificationTaskStatus> = {
    task_active: "assigned",
    submitted: "submitted",
    accepted: "accepted"
  };
  const urgencyByStage: Record<Exclude<MobileCoreLoopStage, "opening">, AssignmentCardModel["urgencyLabel"]> = {
    task_active: "verification_needed",
    submitted: "report_under_review",
    accepted: "plan_updated"
  };
  return Object.freeze({
    taskId: task.id,
    incidentId: task.incidentId,
    title: "Verify G-10 water source",
    status: statusByStage[stage],
    scenarioStepId: stage === "task_active" ? "step_007_utility_clue" : "step_008_mobile_verification",
    urgencyLabel: urgencyByStage[stage],
    severity: score(severity.severityLevel, severity.severityScore),
    confidence: score(classification.primaryConfidenceLabel, classification.primaryConfidenceScore),
    etaMinutes: 14,
    route: `/verification/${task.id}`,
    incidentRoute: `/incident/${task.incidentId}`,
    degradedIndicator: null,
    traceRefStatus: "blocked_planned_test_only",
    synthetic: true
  });
};

export const createHeatSupportContext = (): ContextCardModel =>
  Object.freeze({
    kind: "heat_support_preserved",
    title: "Heat support preserved",
    summary: "Medical outreach and water/cooling support stay assigned to the synthetic heat emergency while G-10 is verified."
  });

export const createOpeningDutyContext = (): ContextCardModel =>
  Object.freeze({
    kind: "opening_duty",
    title: "Responder duty context",
    summary: "Field responder resp_field_01 is on synthetic demo duty. No G-10 verification task is active in the opening state."
  });

export const createBlockedTraceContext = (): ContextCardModel =>
  Object.freeze({
    kind: "blocked_trace_evidence",
    title: "Trace refs planned",
    summary: evidenceLabel
  });

export const createIncidentDetailModel = (stage: IncidentDetailStage): IncidentDetailScreenModel => {
  const incident = getById(incidentFixtures, CANONICAL_INCIDENT_ID);
  const classification = classificationForStage(stage);
  const severity = severityForStage(stage);
  const resourceRefs = resourceAssignmentFixtures
    .filter((assignment) => assignment.incidentId === CANONICAL_INCIDENT_ID)
    .map((assignment) => assignment.id);
  const assignedResources = incident.assignedResourceIds.map((resourceId) => getById(resourceFixtures, resourceId).label);
  const previousClassificationHistory =
    stage === "after_verification"
      ? waterClassificationHistory
          .filter((entry) => entry.id !== classification.id)
          .map((entry) =>
            Object.freeze({
              id: entry.id,
              scenarioStepId: entry.scenarioStepId,
              primaryType: entry.primaryType,
              confidence: score(entry.primaryConfidenceLabel, entry.primaryConfidenceScore),
              rationale: entry.rationale
            })
          )
      : [];

  return Object.freeze({
    screen: "incident_detail" as const,
    incidentId: incident.id,
    title: incident.title,
    locationLabel: incident.locationLabel,
    status: stage === "after_verification" ? incident.status : "awaiting_verification",
    primaryHypothesis: classification.primaryType,
    primaryAssessment: Object.freeze({
      confidence: score(classification.primaryConfidenceLabel, classification.primaryConfidenceScore),
      severity: score(severity.severityLevel, severity.severityScore)
    }),
    hypotheses: Object.freeze(
      classification.hypotheses.map((hypothesis) =>
        Object.freeze({
          type: hypothesis.type,
          confidence: score(hypothesis.confidenceLabel, hypothesis.confidenceScore),
          supportingSignalIds: Object.freeze([...hypothesis.supportingSignalIds]),
          contradictingSignalIds: Object.freeze([...hypothesis.contradictingSignalIds]),
          responseImplication: hypothesis.responseImplication
        })
      )
    ),
    previousClassificationHistory: Object.freeze(previousClassificationHistory),
    assignedResources: Object.freeze(assignedResources),
    resourceRefs: Object.freeze(resourceRefs),
    traceRefs: Object.freeze(
      stage === "after_verification"
        ? (["trace_report_submit_001", "trace_recovery_001"] as readonly PrefixedId<"agentTraceEvent">[])
        : (["trace_verify_request_001"] as readonly PrefixedId<"agentTraceEvent">[])
    ),
    alertRefs: Object.freeze(
      stage === "after_verification"
        ? (["alert_g10_corrected_001"] as readonly PrefixedId<"publicAlert">[])
        : (["alert_g10_stage_001"] as readonly PrefixedId<"publicAlert">[])
    ),
    recoverySummary:
      stage === "after_verification"
        ? Object.freeze({
            summary: "Corrected, not hidden: accepted synthetic field verification narrows G-10 from broad flood framing to localized water-main response.",
            previousClassificationId: "cls_g10_water_002" as PrefixedId<"classification">
          })
        : null,
    labels: Object.freeze({
      syntheticData: mobileA11yLabels.syntheticData,
      simulatedAlert: mobileA11yLabels.simulatedAlert,
      antigravityEvidence: evidenceLabel
    })
  });
};

const actionRef = (id: string): PrefixedId<"actionLedgerEntry"> =>
  getById(actionLedgerFixtures, id).id as PrefixedId<"actionLedgerEntry">;

const hypothesisConfidenceScore = (classificationId: string, hypothesisType: CrisisType): number => {
  const classification = getById(classificationFixtures, classificationId);
  const hypothesis = classification.hypotheses.find((item) => item.type === hypothesisType);
  if (!hypothesis) {
    throw new RangeError(`Missing ${hypothesisType} hypothesis for ${classificationId}`);
  }

  return hypothesis.confidenceScore;
};

const traceRef = (id: string): PrefixedId<"agentTraceEvent"> =>
  id as PrefixedId<"agentTraceEvent">;

const publicAlertRef = (id: string): PrefixedId<"publicAlert"> =>
  getById(publicAlertFixtures, id).id as PrefixedId<"publicAlert">;

const fieldVerificationReportRef = (id: string): PrefixedId<"fieldVerificationReport"> =>
  id as PrefixedId<"fieldVerificationReport">;

export const createAcceptedReplanModel = (): ReplanConfirmationScreenModel => {
  const readModel = createDefaultMobileResponderReadModel();
  const replanFeed = readModel.evidenceFeed.items.find((item) => item.slot === "replan_result");
  const reportFeed = readModel.evidenceFeed.items.find((item) => item.slot === "verification_report");
  const correctedAlert = getById(publicAlertFixtures, "alert_g10_corrected_001");
  const utilityMessage = getById(stakeholderMessageFixtures, "msg_utility_001");
  const phase6Outcomes = buildPhase6SimulationBaselineOutcomes();
  const recovery = phase6Outcomes.recovery;
  const beforeClassificationId = recovery.waterMainCorrection.beforeClassificationId;
  const outcomeTraceRefs = recovery.traceRefs.map((item) => traceRef(item.id));
  const outcomeActionRefs = recovery.actionLedgerRefs.map((item) => actionRef(item.id));

  return Object.freeze({
    screen: "replan_confirmation" as const,
    taskId: CANONICAL_TASK_ID,
    outcome: "accepted" as const,
    title: "Report accepted - response plan updated",
    summary:
      "Accepted synthetic field verification caused reclassification, resource changes, corrected alert drafting, and utility escalation while heat support stayed protected.",
    causedChanges: Object.freeze([
      {
        kind: "classification_shift" as const,
        title: "Classification shifted",
        summary: "G-10 moves from probable flood framing to confirmed water-main burst after field evidence.",
        refId: "cls_g10_water_003"
      },
      {
        kind: "resource_changes" as const,
        title: "Resources updated",
        summary: "Flood-oriented rescue capacity is released while utility and traffic response continue.",
        refId: actionRef("act_release_rescue_001")
      },
      {
        kind: "alert_correction" as const,
        title: "Alert draft corrected",
        summary: `${correctedAlert.messageTitle}: ${mobileA11yLabels.simulatedAlert}`,
        refId: correctedAlert.id
      },
      {
        kind: "utility_message" as const,
        title: "Utility message ready",
        summary: utilityMessage.title,
        refId: utilityMessage.id
      },
      {
        kind: "heat_support_preserved" as const,
        title: "Heat support preserved",
        summary: "Medical outreach and water/cooling assignments remain protected for synthetic Zone H.",
        refId: "inc_heat_zone_h_001"
      }
    ]),
    outcomeSummary: Object.freeze({
      acceptedReportId: fieldVerificationReportRef(recovery.acceptedVerification.reportId ?? "vr_g10_water_001"),
      phase5MobileEvidenceRef: recovery.acceptedVerification.phase5MobileEvidenceRef,
      waterMainConfidence: Object.freeze({
        before: hypothesisConfidenceScore(beforeClassificationId, "water_main_burst"),
        after: recovery.waterMainCorrection.afterWaterMainConfidenceScore ?? hypothesisConfidenceScore("cls_g10_water_003", "water_main_burst")
      }),
      floodConfidence: Object.freeze({
        before: hypothesisConfidenceScore(beforeClassificationId, "urban_flood"),
        after: recovery.waterMainCorrection.afterFloodConfidenceScore ?? hypothesisConfidenceScore("cls_g10_water_003", "urban_flood")
      }),
      utilityEscalationActionRef: actionRef("act_utility_ticket_001"),
      rescueReleaseActionRef: actionRef("act_release_rescue_001"),
      utilityReassignmentActionRef: actionRef("act_reassign_utility_001"),
      alertCorrection: Object.freeze({
        status: "corrected" as const,
        alertRef: publicAlertRef(correctedAlert.id),
        actionRef: actionRef("act_alert_correct_001")
      }),
      traceRefs: Object.freeze(outcomeTraceRefs),
      actionRefs: Object.freeze(outcomeActionRefs),
      ownershipStatus: recovery.ownershipReadiness.status,
      finalReady: recovery.finalReady
    }),
    traceRefs: Object.freeze([...(replanFeed?.traceEventIds ?? ["trace_recovery_001"]), ...(reportFeed?.traceEventIds ?? [])]),
    actionRefs: Object.freeze([
      ...(replanFeed?.actionLedgerEntryIds ?? []),
      actionRef("act_utility_ticket_001"),
      actionRef("act_alert_correct_001"),
      actionRef("act_release_rescue_001"),
      actionRef("act_reassign_utility_001")
    ]),
    showsLikelyOrConfirmedReclassification: true,
    labels: Object.freeze({
      syntheticData: mobileA11yLabels.syntheticData,
      simulatedAlert: mobileA11yLabels.simulatedAlert,
      antigravityEvidence: evidenceLabel
    })
  });
};

export const createNonAcceptedReplanModel = (taskId: PrefixedId<"fieldVerificationTask">, outcome: Exclude<ReplanOutcome, "accepted">): ReplanConfirmationScreenModel => {
  const titleByOutcome: Record<Exclude<ReplanOutcome, "accepted">, string> = {
    pending: "Report pending review",
    failed: "Report sync failed",
    low_confidence: "Report needs stronger confidence",
    contradictory: "Report conflicts with current evidence",
    unable: "Unable to verify recorded",
    delayed: "Verification delayed",
    needs_follow_up: "System requested follow-up"
  };

  return Object.freeze({
    screen: "replan_confirmation" as const,
    taskId,
    outcome,
    title: titleByOutcome[outcome],
    summary:
      "Confidence remains limited. The mobile app does not show likely or confirmed reclassification until the system accepts a complete field report.",
    causedChanges: Object.freeze([]),
    outcomeSummary: null,
    traceRefs: Object.freeze([]),
    actionRefs: Object.freeze([]),
    showsLikelyOrConfirmedReclassification: false,
    labels: Object.freeze({
      syntheticData: mobileA11yLabels.syntheticData,
      simulatedAlert: mobileA11yLabels.simulatedAlert,
      antigravityEvidence: evidenceLabel
    })
  });
};
