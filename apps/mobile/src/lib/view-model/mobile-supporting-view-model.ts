import type {
  ActionLedgerEntry,
  ActionLedgerStatus,
  ActionType,
  AgentTraceEvent,
  ConfidenceLabel,
  CrisisType,
  DegradedModeEvent,
  FieldVerificationReport,
  PrefixedId,
  PublicAlert,
  Resource,
  ResourceAllocationStatus,
  ResourceAssignment,
  ResourceType,
  SeverityLevel,
  SignalSource,
  StakeholderMessage,
  StakeholderType
} from "@drainguard/contracts";
import {
  actionLedgerFixtures,
  agentTraceEventFixtures,
  classificationFixtures,
  degradedModeEventFixtures,
  incidentFixtures,
  publicAlertFixtures,
  resourceAssignmentFixtures,
  resourceFixtures,
  severityFixtures,
  stakeholderMessageFixtures,
  waterClassificationHistory
} from "@drainguard/scenario";
import { buildPhase6SimulationBaselineOutcomes } from "@drainguard/agents/simulation";
import type { ScorePillModel } from "./mobile-core-view-model.js";
import { mobileA11yLabels } from "../accessibility/labels.js";

export type EvidenceAvailability = "blocked_planned" | "test_only" | "captured_unavailable";
export type SupportingStage = "step_007_utility_clue" | "step_008_mobile_verification";
export type MessagePreviewStage = "pre_verification" | "post_verification";

export interface TraceReferenceModel {
  readonly id: PrefixedId<"agentTraceEvent">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly agentName: string;
  readonly eventKind: string;
  readonly summary: string;
  readonly decision: string;
  readonly provenanceLabel: string;
  readonly evidenceAvailability: EvidenceAvailability;
}

export interface ActionReferenceModel {
  readonly id: PrefixedId<"actionLedgerEntry">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly actionType: ActionType;
  readonly status: ActionLedgerStatus;
  readonly summary: string;
  readonly simulated: true;
  readonly synthetic: true;
  readonly traceRefs: readonly PrefixedId<"agentTraceEvent">[];
}

export interface PublicAlertPreviewModel {
  readonly alertId: PrefixedId<"publicAlert">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly status: string;
  readonly crisisType: CrisisType;
  readonly title: string;
  readonly body: string;
  readonly label: "Simulated draft, not sent";
  readonly humanApprovalLabel: "Human approval required";
  readonly approvalStateReason: string;
  readonly sequenceOrder: number;
  readonly stagingRationale: string;
  readonly sideEffectRiskScore: number;
  readonly controls: readonly string[];
  readonly traceRefs: readonly PrefixedId<"agentTraceEvent">[];
  readonly actionRefs: readonly PrefixedId<"actionLedgerEntry">[];
}

export interface StakeholderMessagePreviewModel {
  readonly messageId: PrefixedId<"stakeholderMessage">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly stakeholderType: StakeholderType;
  readonly status: string;
  readonly title: string;
  readonly body: string;
  readonly simulatedLabel: "Simulated draft, not sent";
  readonly traceRefs: readonly PrefixedId<"agentTraceEvent">[];
  readonly actionRefs: readonly PrefixedId<"actionLedgerEntry">[];
}

export interface MessageReviewScreenModel {
  readonly screen: "message_review";
  readonly incidentId: PrefixedId<"incident">;
  readonly stage: MessagePreviewStage;
  readonly publicAlert: PublicAlertPreviewModel;
  readonly stakeholderMessages: readonly StakeholderMessagePreviewModel[];
  readonly labels: readonly string[];
}

export interface ResourceSupportUnitModel {
  readonly assignmentId: PrefixedId<"resourceAssignment">;
  readonly resourceId: PrefixedId<"resource">;
  readonly resourceLabel: string;
  readonly resourceType: ResourceType;
  readonly incidentId: PrefixedId<"incident">;
  readonly assignmentSummary: string;
  readonly etaMinutes: number;
  readonly status: ResourceAllocationStatus;
  readonly constraints: readonly string[];
  readonly traceRefs: readonly PrefixedId<"agentTraceEvent">[];
}

export interface ResourceAssignmentPanelModel {
  readonly screen: "resource_assignment_panel";
  readonly stage: SupportingStage;
  readonly supportUnits: readonly ResourceSupportUnitModel[];
  readonly heatResourceProtection: {
    readonly title: string;
    readonly summary: string;
    readonly protectedAssignmentIds: readonly PrefixedId<"resourceAssignment">[];
  };
  readonly releaseOrReassignment: readonly ResourceSupportUnitModel[];
  readonly actionRefs: readonly PrefixedId<"actionLedgerEntry">[];
  readonly traceRefs: readonly PrefixedId<"agentTraceEvent">[];
}

export interface HeatEmergencyContextModel {
  readonly screen: "heat_emergency_context";
  readonly compact: true;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly incidentId: PrefixedId<"incident">;
  readonly title: string;
  readonly severity: ScorePillModel<SeverityLevel>;
  readonly confidence: ScorePillModel<ConfidenceLabel>;
  readonly affectedPopulationEstimate: number;
  readonly medicalNeed: string;
  readonly waterNeed: string;
  readonly protectedResourceNote: string;
  readonly messagePreview: readonly StakeholderMessagePreviewModel[];
  readonly traceRefs: readonly PrefixedId<"agentTraceEvent">[];
}

export interface ConfidenceDeltaModel {
  readonly before: ScorePillModel<ConfidenceLabel>;
  readonly after: ScorePillModel<ConfidenceLabel>;
  readonly delta: number;
}

export interface WaterMainRecoveryDisplayModel {
  readonly screen: "water_main_recovery";
  readonly beforeVerification: {
    readonly classificationId: PrefixedId<"classification">;
    readonly summary: string;
  };
  readonly reclassification: {
    readonly from: CrisisType;
    readonly to: CrisisType;
    readonly classificationId: PrefixedId<"classification">;
  };
  readonly floodConfidenceDrop: ConfidenceDeltaModel;
  readonly waterMainConfidenceRise: ConfidenceDeltaModel;
  readonly preservedHistory: readonly {
    readonly classificationId: PrefixedId<"classification">;
    readonly scenarioStepId: PrefixedId<"scenarioStep">;
    readonly primaryType: CrisisType;
    readonly confidence: ScorePillModel<ConfidenceLabel>;
  }[];
  readonly utilityEscalation: {
    readonly messageId: PrefixedId<"stakeholderMessage">;
    readonly actionRefId: PrefixedId<"actionLedgerEntry">;
    readonly summary: string;
  };
  readonly alertCorrection: {
    readonly alertRefId: PrefixedId<"publicAlert">;
    readonly actionRefId: PrefixedId<"actionLedgerEntry">;
    readonly summary: string;
  };
  readonly resourceRelease: {
    readonly assignmentId: PrefixedId<"resourceAssignment">;
    readonly actionRefId: PrefixedId<"actionLedgerEntry">;
    readonly summary: string;
  };
  readonly traceRefs: readonly PrefixedId<"agentTraceEvent">[];
  readonly actionRefs: readonly PrefixedId<"actionLedgerEntry">[];
}

export interface DegradedModeNoticeModel {
  readonly screen: "degraded_mode_notice";
  readonly degradedModeEventId: PrefixedId<"degradedModeEvent"> | null;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly relevantToAssignment: boolean;
  readonly message: string;
  readonly source: SignalSource;
  readonly sourceStatus: string;
  readonly fallbackSource: string;
  readonly confidenceImpactScore: number;
  readonly sourceQualityScore: number;
  readonly sourceQualityLabel: "source quality";
  readonly qualityExplanation: string;
  readonly lastUpdatedLabel: string;
  readonly traceRefs: readonly PrefixedId<"agentTraceEvent">[];
  readonly actionRefs: readonly PrefixedId<"actionLedgerEntry">[];
  readonly ownershipStatus: "final_ready" | "blocked_antigravity_ownership";
  readonly finalReady: boolean;
}

const evidenceLabel = "blocked planned/test-only Antigravity evidence; live/captured provenance unavailable";

const alerts = publicAlertFixtures as readonly PublicAlert[];
const messages = stakeholderMessageFixtures as readonly StakeholderMessage[];
const assignments = resourceAssignmentFixtures as readonly ResourceAssignment[];
const resources = resourceFixtures as readonly Resource[];
const degradedEvents = degradedModeEventFixtures as readonly DegradedModeEvent[];
const actionLedger = actionLedgerFixtures as readonly ActionLedgerEntry[];
const traceEvents = agentTraceEventFixtures as readonly AgentTraceEvent[];

const byId = <T extends { readonly id: string }>(items: readonly T[], id: string): T => {
  const item = items.find((candidate) => candidate.id === id);
  if (!item) {
    throw new RangeError(`Missing mobile supporting fixture id: ${id}`);
  }

  return item;
};

const score = <TLabel extends string>(label: TLabel, value: number): ScorePillModel<TLabel> =>
  Object.freeze({ label, score: value });

const actionIds = (ids: readonly string[]): readonly PrefixedId<"actionLedgerEntry">[] =>
  Object.freeze(ids.map((id) => byId(actionLedger, id).id));

const traceIds = (ids: readonly string[]): readonly PrefixedId<"agentTraceEvent">[] =>
  Object.freeze(ids.map((id) => byId(traceEvents, id).id));

const alertToPreview = (alert: PublicAlert): PublicAlertPreviewModel =>
  Object.freeze({
    alertId: alert.id,
    scenarioStepId: alert.scenarioStepId,
    status: alert.status,
    crisisType: alert.crisisType,
    title: alert.messageTitle,
    body: alert.messageBody,
    label: mobileA11yLabels.simulatedAlert,
    humanApprovalLabel: mobileA11yLabels.humanApprovalRequired,
    approvalStateReason: alert.approvalStateReason,
    sequenceOrder: alert.sequenceOrder,
    stagingRationale: alert.stagingRationale,
    sideEffectRiskScore: alert.sideEffectRiskScore,
    controls: Object.freeze([]),
    traceRefs: Object.freeze(alert.traceEventId ? [alert.traceEventId] : []),
    actionRefs: Object.freeze(alert.actionLedgerEntryId ? [alert.actionLedgerEntryId] : [])
  });

const messageToPreview = (message: StakeholderMessage): StakeholderMessagePreviewModel =>
  Object.freeze({
    messageId: message.id,
    scenarioStepId: message.scenarioStepId,
    stakeholderType: message.stakeholderType,
    status: message.status,
    title: message.title,
    body: message.body,
    simulatedLabel: mobileA11yLabels.simulatedAlert,
    traceRefs: Object.freeze(message.traceEventId ? [message.traceEventId] : []),
    actionRefs: Object.freeze(message.actionLedgerEntryId ? [message.actionLedgerEntryId] : [])
  });

const resourceSupportUnit = (assignment: ResourceAssignment): ResourceSupportUnitModel => {
  const resource = byId(resources, assignment.resourceId);

  return Object.freeze({
    assignmentId: assignment.id,
    resourceId: assignment.resourceId,
    resourceLabel: resource.label,
    resourceType: resource.resourceType,
    incidentId: assignment.incidentId,
    assignmentSummary: assignment.assignmentSummary,
    etaMinutes: assignment.etaMinutes,
    status: assignment.status,
    constraints: Object.freeze([...(resource.constraints ?? [])]),
    traceRefs: Object.freeze([assignment.traceEventId])
  });
};

const hypothesisScore = (
  classificationId: string,
  hypothesisType: CrisisType
): ScorePillModel<ConfidenceLabel> => {
  const classification = byId(classificationFixtures, classificationId);
  const hypothesis = classification.hypotheses.find((item) => item.type === hypothesisType);
  if (!hypothesis) {
    throw new RangeError(`Missing ${hypothesisType} hypothesis for ${classificationId}`);
  }

  return score(hypothesis.confidenceLabel, hypothesis.confidenceScore);
};

export const createMessageReviewModel = (
  incidentId: PrefixedId<"incident">,
  stage: MessagePreviewStage
): MessageReviewScreenModel => {
  const publicAlertId = stage === "post_verification" ? "alert_g10_corrected_001" : "alert_g10_stage_001";
  const publicAlert = byId(alerts, publicAlertId);
  const requiredStakeholders = new Set<StakeholderType>([
    "public",
    "traffic_police",
    "health_hospital",
    "water_utility",
    "field_responder",
    "command_center"
  ]);
  const visibleMessages = messages
    .filter((message) => requiredStakeholders.has(message.stakeholderType))
    .filter((message) => message.incidentId === incidentId || message.incidentId === "inc_heat_zone_h_001")
    .filter((message) => stage === "post_verification" || message.scenarioStepId !== "step_008_mobile_verification");

  return Object.freeze({
    screen: "message_review" as const,
    incidentId,
    stage,
    publicAlert: alertToPreview(publicAlert),
    stakeholderMessages: Object.freeze(visibleMessages.map(messageToPreview)),
    labels: Object.freeze([mobileA11yLabels.syntheticData, mobileA11yLabels.simulatedAlert])
  });
};

export const createResourceAssignmentPanelModel = (
  stage: SupportingStage
): ResourceAssignmentPanelModel => {
  const beforeRecovery = assignments.filter(
    (assignment) =>
      ["step_006_heat_escalation", "step_007_utility_clue"].includes(assignment.scenarioStepId) &&
      assignment.status !== "released"
  );
  const recovery = assignments.filter((assignment) => assignment.scenarioStepId === "step_008_mobile_verification");
  const selected = stage === "step_008_mobile_verification" ? [...beforeRecovery, ...recovery] : beforeRecovery;
  const heatAssignments = selected.filter((assignment) => assignment.incidentId === "inc_heat_zone_h_001" && assignment.status === "assigned");
  const releaseOrReassignment = recovery.filter((assignment) => assignment.status === "released" || assignment.status === "reassigned");

  return Object.freeze({
    screen: "resource_assignment_panel" as const,
    stage,
    supportUnits: Object.freeze(selected.map(resourceSupportUnit)),
    heatResourceProtection: Object.freeze({
      title: "Heat resource protection",
      summary: "Medical outreach and water/cooling support stay protected for the synthetic heat emergency while G-10 is verified and recovered.",
      protectedAssignmentIds: Object.freeze(heatAssignments.map((assignment) => assignment.id))
    }),
    releaseOrReassignment: Object.freeze(releaseOrReassignment.map(resourceSupportUnit)),
    actionRefs: actionIds(
      stage === "step_008_mobile_verification"
        ? ["act_release_rescue_001", "act_reassign_utility_001", "act_utility_ticket_001"]
        : ["act_balanced_plan_select_001", "act_assign_traffic_001", "act_assign_medical_001"]
    ),
    traceRefs: traceIds(stage === "step_008_mobile_verification" ? ["trace_recovery_001"] : ["trace_allocation_decision_001"])
  });
};

export const createHeatEmergencyContextModel = (): HeatEmergencyContextModel => {
  const incident = byId(incidentFixtures, "inc_heat_zone_h_001");
  const classification = byId(classificationFixtures, "cls_heat_zone_h_002");
  const severity = byId(severityFixtures, "sev_heat_zone_h_001");
  const heatMessages = messages.filter((message) => message.incidentId === incident.id && ["health_hospital", "public"].includes(message.stakeholderType));

  return Object.freeze({
    screen: "heat_emergency_context" as const,
    compact: true as const,
    scenarioStepId: "step_006_heat_escalation" as PrefixedId<"scenarioStep">,
    incidentId: incident.id,
    title: incident.title,
    severity: score(severity.severityLevel, severity.severityScore),
    confidence: score(classification.primaryConfidenceLabel, classification.primaryConfidenceScore),
    affectedPopulationEstimate: incident.affectedPopulationEstimate,
    medicalNeed: "Medical outreach needed before peak heat window.",
    waterNeed: "Water/cooling support kept assigned to the synthetic heat zone.",
    protectedResourceNote: "Heat resources are protected; G-10 recovery does not pull medical outreach or water support away.",
    messagePreview: Object.freeze(heatMessages.map(messageToPreview)),
    traceRefs: traceIds(["trace_heat_escalation_001", "trace_severity_heat_001", "trace_allocation_decision_001"])
  });
};

export const createWaterMainRecoveryDisplayModel = (): WaterMainRecoveryDisplayModel => {
  const beforeClassification = byId(classificationFixtures, "cls_g10_water_002");
  const afterClassification = byId(classificationFixtures, "cls_g10_water_003");
  const releaseAssignment = byId(assignments, "ra_release_rescue_01");
  const utilityMessage = byId(messages, "msg_utility_001");
  const correctedAlert = byId(alerts, "alert_g10_corrected_001");

  return Object.freeze({
    screen: "water_main_recovery" as const,
    beforeVerification: Object.freeze({
      classificationId: beforeClassification.id,
      summary: "Before verification, water accumulation is real but the source remains uncertain."
    }),
    reclassification: Object.freeze({
      from: beforeClassification.primaryType,
      to: afterClassification.primaryType,
      classificationId: afterClassification.id
    }),
    floodConfidenceDrop: Object.freeze({
      before: hypothesisScore(beforeClassification.id, "urban_flood"),
      after: hypothesisScore(afterClassification.id, "urban_flood"),
      delta:
        hypothesisScore(afterClassification.id, "urban_flood").score -
        hypothesisScore(beforeClassification.id, "urban_flood").score
    }),
    waterMainConfidenceRise: Object.freeze({
      before: hypothesisScore(beforeClassification.id, "water_main_burst"),
      after: hypothesisScore(afterClassification.id, "water_main_burst"),
      delta:
        hypothesisScore(afterClassification.id, "water_main_burst").score -
        hypothesisScore(beforeClassification.id, "water_main_burst").score
    }),
    preservedHistory: Object.freeze(
      waterClassificationHistory.map((entry) =>
        Object.freeze({
          classificationId: entry.id,
          scenarioStepId: entry.scenarioStepId,
          primaryType: entry.primaryType,
          confidence: score(entry.primaryConfidenceLabel, entry.primaryConfidenceScore)
        })
      )
    ),
    utilityEscalation: Object.freeze({
      messageId: utilityMessage.id,
      actionRefId: "act_utility_ticket_001" as PrefixedId<"actionLedgerEntry">,
      summary: utilityMessage.title
    }),
    alertCorrection: Object.freeze({
      alertRefId: correctedAlert.id,
      actionRefId: "act_alert_correct_001" as PrefixedId<"actionLedgerEntry">,
      summary: correctedAlert.messageTitle
    }),
    resourceRelease: Object.freeze({
      assignmentId: releaseAssignment.id,
      actionRefId: "act_release_rescue_001" as PrefixedId<"actionLedgerEntry">,
      summary: releaseAssignment.assignmentSummary
    }),
    traceRefs: traceIds(["trace_report_submit_001", "trace_recovery_001", "trace_alert_sequence_001"]),
    actionRefs: actionIds(["act_utility_ticket_001", "act_alert_correct_001", "act_release_rescue_001", "act_reassign_utility_001"])
  });
};

export const createDegradedModeNoticeModel = (
  scenarioStepId: PrefixedId<"scenarioStep"> = "step_009_traffic_stale" as PrefixedId<"scenarioStep">
): DegradedModeNoticeModel => {
  const degradedOutcome = buildPhase6SimulationBaselineOutcomes().degraded;

  if (scenarioStepId !== "step_009_traffic_stale") {
    return Object.freeze({
      screen: "degraded_mode_notice" as const,
      degradedModeEventId: null,
      scenarioStepId,
      relevantToAssignment: false,
      message: "No stale traffic fallback active for this assignment step.",
      source: "traffic_feed" as const,
      sourceStatus: "not_applicable",
      fallbackSource: "not applicable",
      confidenceImpactScore: 0,
      sourceQualityScore: 100,
      sourceQualityLabel: "source quality" as const,
      qualityExplanation: "No stale traffic fallback is active; source quality is separate from incident confidence.",
      lastUpdatedLabel: "No stale traffic update for this step",
      traceRefs: Object.freeze([]),
      actionRefs: Object.freeze([]),
      ownershipStatus: degradedOutcome.ownershipReadiness.status,
      finalReady: false
    });
  }

  const event = degradedEvents.find((candidate) => candidate.scenarioStepId === scenarioStepId) ?? byId(degradedEvents, "deg_traffic_stale_001");

  return Object.freeze({
    screen: "degraded_mode_notice" as const,
    degradedModeEventId: degradedOutcome.degradedModeEventRef.id,
    scenarioStepId: event.scenarioStepId,
    relevantToAssignment: true,
    message: event.userVisibleMessage,
    source: degradedOutcome.source,
    sourceStatus: degradedOutcome.status,
    fallbackSource: "cached traffic plus field reports",
    confidenceImpactScore: degradedOutcome.confidenceImpactScore,
    sourceQualityScore: degradedOutcome.sourceDataQualityScore,
    sourceQualityLabel: "source quality" as const,
    qualityExplanation: "Source quality is not incident confidence; stale traffic only lowers routing/source certainty.",
    lastUpdatedLabel: `Last updated ${event.createdAt}`,
    traceRefs: Object.freeze(degradedOutcome.traceRefs.map((item) => item.id as PrefixedId<"agentTraceEvent">)),
    actionRefs: Object.freeze(degradedOutcome.actionLedgerRefs.map((item) => item.id as PrefixedId<"actionLedgerEntry">)),
    ownershipStatus: degradedOutcome.ownershipReadiness.status,
    finalReady: degradedOutcome.finalReady
  });
};

export const createTraceReferenceModels = (
  ids: readonly PrefixedId<"agentTraceEvent">[]
): readonly TraceReferenceModel[] =>
  Object.freeze(
    ids.map((id) => {
      const trace = byId(traceEvents, id);
      return Object.freeze({
        id: trace.id,
        scenarioStepId: trace.scenarioStepId,
        agentName: trace.agentName,
        eventKind: trace.eventKind,
        summary: trace.summary,
        decision: trace.decision,
        provenanceLabel: evidenceLabel,
        evidenceAvailability: "blocked_planned" as const
      });
    })
  );

export const createActionReferenceModels = (
  ids: readonly PrefixedId<"actionLedgerEntry">[]
): readonly ActionReferenceModel[] =>
  Object.freeze(
    ids.map((id) => {
      const action = byId(actionLedger, id);
      return Object.freeze({
        id: action.id,
        scenarioStepId: action.scenarioStepId,
        actionType: action.actionType,
        status: action.status,
        summary: action.summary,
        simulated: action.simulated,
        synthetic: action.synthetic,
        traceRefs: Object.freeze([...(action.relatedTraceEventIds ?? [])])
      });
    })
  );

export const toRejectedRecoveryReportSummary = (
  report: FieldVerificationReport
): { readonly acceptedAsEvidence: boolean; readonly triggersAcceptedRecovery: false; readonly reason: string } =>
  Object.freeze({
    acceptedAsEvidence: report.acceptedAsEvidence,
    triggersAcceptedRecovery: false,
    reason: "Report remains non-accepted until complete, consistent, high-confidence field evidence is available."
  });
