import type {
  FieldVerificationReport,
  FieldVerificationTaskStatus,
  ObjectRef
} from "@drainguard/contracts";
import { fieldVerificationReportFixtures } from "@drainguard/scenario";
import {
  buildPhase6BeforeAfterMetricSet,
  type Phase6BeforeAfterMetricName,
  type Phase6BeforeAfterMetricSet
} from "../helpers/before-after-metrics.js";
import { ref } from "../provenance/metric-provenance.js";
import {
  actionLedgerById,
  allocationPlanById,
  classificationById,
  getOutputBundle,
  mustGet
} from "./outcome-fixture-helpers.js";
import {
  evaluatePhase6OutcomeReadiness,
  type Phase6OutcomeReadiness
} from "./outcome-readiness.js";

const PHASE5_MOBILE_EVIDENCE_REF = "evidence/demo/phase4_mobile_responder_evidence.md";
const CANONICAL_ACCEPTED_REPORT_ID = "vr_g10_water_001";

export interface Phase6RecoveryEligibility {
  readonly recoveryTriggered: boolean;
  readonly acceptedReportId: string | null;
  readonly blockedReasons: readonly string[];
}

export interface Phase6RecoveryOutcome {
  readonly id: "outcome_phase6_false_alarm_recovery_001";
  readonly incidentId: "inc_g10_water_001";
  readonly scenarioRunId: "sr_dg_demo_001";
  readonly scenarioStepIds: readonly string[];
  readonly acceptedVerification: {
    readonly reportId: string | null;
    readonly taskId: string | null;
    readonly signalId: string | null;
    readonly phase5MobileEvidenceRef: string;
    readonly acceptedAsEvidence: boolean;
    readonly responderConfidenceScore: number | null;
    readonly locationConfidenceScore: number | null;
    readonly completenessScore: number | null;
  };
  readonly recoveryTriggered: boolean;
  readonly recoveryBlockedReasons: readonly string[];
  readonly waterMainCorrection: {
    readonly singleIncidentId: "inc_g10_water_001";
    readonly priorPrimaryType: "urban_flood";
    readonly beforeClassificationId: "cls_g10_water_002";
    readonly afterClassificationId: "cls_g10_water_003" | null;
    readonly afterPrimaryType: "water_main_burst" | null;
    readonly afterWaterMainConfidenceScore: number | null;
    readonly afterFloodConfidenceScore: number | null;
    readonly classificationHistoryIds: readonly string[];
    readonly priorFloodHistoryPreserved: true;
  };
  readonly metricDeltas: {
    readonly correctionTimeMinutes: number | null;
    readonly waterSeverityScore: number | null;
    readonly alertSideEffectRiskScore: number | null;
    readonly resourceUtilizationPct: number | null;
  };
  readonly operationalChanges: readonly {
    readonly kind:
      | "utility_escalation"
      | "rescue_released"
      | "traffic_retained"
      | "heat_support_preserved"
      | "alert_corrected";
    readonly objectRef: ObjectRef;
    readonly reason: string;
  }[];
  readonly helperMetricRefs: readonly string[];
  readonly actionLedgerRefs: readonly ObjectRef<"ActionLedgerEntry">[];
  readonly traceRefs: readonly ObjectRef<"AgentTraceEvent">[];
  readonly ownershipReadiness: Phase6OutcomeReadiness;
  readonly finalReady: boolean;
}

const metricRow = (metricSet: Phase6BeforeAfterMetricSet, metricName: Phase6BeforeAfterMetricName) => {
  const row = metricSet.metrics.find((metric) => metric.metricName === metricName);
  if (!row) {
    throw new Error(`Missing Phase 6 metric ${metricName}.`);
  }
  return row;
};

const metricDelta = (metricSet: Phase6BeforeAfterMetricSet, metricName: Phase6BeforeAfterMetricName): number | null =>
  metricRow(metricSet, metricName).delta;

const afterValue = (metricSet: Phase6BeforeAfterMetricSet, metricName: Phase6BeforeAfterMetricName): number | null =>
  metricRow(metricSet, metricName).after.value;

const hypothesisConfidence = (
  classificationId: "cls_g10_water_003",
  type: "urban_flood" | "water_main_burst"
): number => {
  const classification = mustGet(classificationById, classificationId, "CrisisClassification");
  const hypothesis = classification.hypotheses.find((candidate) => candidate.type === type);
  if (!hypothesis) {
    throw new Error(`Missing ${type} hypothesis on ${classificationId}.`);
  }
  return hypothesis.confidenceScore;
};

export const evaluatePhase6RecoveryEligibility = (input: {
  readonly report: FieldVerificationReport;
  readonly verificationStatus: FieldVerificationTaskStatus;
  readonly phase5MobileEvidenceRef?: string;
}): Phase6RecoveryEligibility => {
  const blockedReasons: string[] = [];
  const report = input.report;

  if (report.id !== CANONICAL_ACCEPTED_REPORT_ID) {
    blockedReasons.push("Recovery requires the canonical accepted report vr_g10_water_001 before water-main recovery is applied.");
  }
  if (input.verificationStatus !== "accepted") {
    blockedReasons.push(`Recovery requires accepted mobile verification status, received ${input.verificationStatus}.`);
  }
  if (input.phase5MobileEvidenceRef !== PHASE5_MOBILE_EVIDENCE_REF) {
    blockedReasons.push("Recovery requires the Phase 5 mobile evidence manifest reference.");
  }
  if (!report.acceptedAsEvidence) {
    blockedReasons.push("Recovery requires a report accepted as evidence.");
  }
  if (report.incidentId !== "inc_g10_water_001" || report.scenarioStepId !== "step_008_mobile_verification") {
    blockedReasons.push("Recovery must stay on inc_g10_water_001 and occur at step_008_mobile_verification.");
  }
  if (report.responderConfidenceScore < 80 || report.locationConfidenceScore < 80 || report.completenessScore < 90) {
    blockedReasons.push("Recovery requires high responder, location, and completeness scores.");
  }
  if (
    report.observations.waterSource !== "pipe_leakage" ||
    report.observations.visiblePipeLeakage !== true ||
    report.observations.flowDirection !== "from_pipe"
  ) {
    blockedReasons.push("Recovery requires pipe-leakage observations with visible leakage and flow from pipe.");
  }

  const recoveryTriggered = blockedReasons.length === 0;
  return Object.freeze({
    recoveryTriggered,
    acceptedReportId: recoveryTriggered ? report.id : null,
    blockedReasons: Object.freeze(blockedReasons)
  });
};

export const buildPhase6RecoveryOutcome = (input: {
  readonly report?: FieldVerificationReport;
  readonly verificationStatus?: FieldVerificationTaskStatus;
  readonly phase5MobileEvidenceRef?: string;
  readonly metricSet?: Phase6BeforeAfterMetricSet;
} = {}): Phase6RecoveryOutcome => {
  const report = input.report ?? (fieldVerificationReportFixtures[0] as FieldVerificationReport);
  const verificationStatus = input.verificationStatus ?? "accepted";
  const phase5MobileEvidenceRef = input.phase5MobileEvidenceRef ?? PHASE5_MOBILE_EVIDENCE_REF;
  const metricSet = input.metricSet ?? buildPhase6BeforeAfterMetricSet();
  const eligibility = evaluatePhase6RecoveryEligibility({
    report,
    verificationStatus,
    phase5MobileEvidenceRef
  });
  const outputBundle = getOutputBundle("out_recovery_001", ["trace_report_submit_001", "trace_recovery_001"]);
  const helperMetricRefs = Object.freeze([
    metricRow(metricSet, "correctionTimeMinutes").after.helperMetricRef,
    metricRow(metricSet, "waterSeverityScore").after.helperMetricRef,
    metricRow(metricSet, "alertSideEffectRiskScore").after.helperMetricRef,
    metricRow(metricSet, "resourceUtilizationPct").after.helperMetricRef,
    metricRow(metricSet, "heatVulnerabilityCoveragePct").after.helperMetricRef
  ]);
  const ownershipReadiness = evaluatePhase6OutcomeReadiness({
    outcomeName: "recovery",
    agentOutput: outputBundle.agentOutput,
    agentRun: outputBundle.agentRun,
    traceEvents: outputBundle.traceEvents,
    helperMetricRefs,
    helperMetricRefsRequired: true
  });
  const triggered = eligibility.recoveryTriggered;
  const recoveryPlan = mustGet(allocationPlanById, "plan_recovery_001", "AllocationPlan");
  const operationalChanges: Phase6RecoveryOutcome["operationalChanges"] = Object.freeze([
    {
      kind: "utility_escalation",
      objectRef: ref("ActionLedgerEntry", "act_utility_ticket_001"),
      reason: "Accepted field verification makes utility repair primary."
    },
    {
      kind: "rescue_released",
      objectRef: ref("ResourceAllocation", "alloc_release_rescue_01"),
      reason: "Flood life-safety posture is narrowed after the water-main correction."
    },
    {
      kind: "traffic_retained",
      objectRef: ref("ResourceAllocation", "alloc_recovery_traffic_01"),
      reason: "Partial road blockage remains after the source correction."
    },
    {
      kind: "heat_support_preserved",
      objectRef: ref("AllocationPlan", recoveryPlan.id),
      reason: "Recovery plan preserves medical outreach and water/cooling support for the heat incident."
    },
    {
      kind: "alert_corrected",
      objectRef: ref("PublicAlert", "alert_g10_corrected_001"),
      reason: "Public wording is corrected from broad flood framing to localized water-main wording."
    }
  ]);

  return Object.freeze({
    id: "outcome_phase6_false_alarm_recovery_001",
    incidentId: "inc_g10_water_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepIds: Object.freeze(["step_007_utility_clue", "step_008_mobile_verification", "step_010_simulation_update"]),
    acceptedVerification: Object.freeze({
      reportId: triggered ? report.id : null,
      taskId: triggered ? report.taskId : null,
      signalId: triggered ? report.resultingSignalId : null,
      phase5MobileEvidenceRef,
      acceptedAsEvidence: report.acceptedAsEvidence,
      responderConfidenceScore: report.responderConfidenceScore,
      locationConfidenceScore: report.locationConfidenceScore,
      completenessScore: report.completenessScore
    }),
    recoveryTriggered: triggered,
    recoveryBlockedReasons: eligibility.blockedReasons,
    waterMainCorrection: Object.freeze({
      singleIncidentId: "inc_g10_water_001",
      priorPrimaryType: "urban_flood",
      beforeClassificationId: "cls_g10_water_002",
      afterClassificationId: triggered ? "cls_g10_water_003" : null,
      afterPrimaryType: triggered ? "water_main_burst" : null,
      afterWaterMainConfidenceScore: triggered ? hypothesisConfidence("cls_g10_water_003", "water_main_burst") : null,
      afterFloodConfidenceScore: triggered ? hypothesisConfidence("cls_g10_water_003", "urban_flood") : null,
      classificationHistoryIds: Object.freeze(["cls_g10_water_001", "cls_g10_water_002", "cls_g10_water_003"]),
      priorFloodHistoryPreserved: true
    }),
    metricDeltas: Object.freeze({
      correctionTimeMinutes: triggered ? afterValue(metricSet, "correctionTimeMinutes") : null,
      waterSeverityScore: triggered ? metricDelta(metricSet, "waterSeverityScore") : null,
      alertSideEffectRiskScore: triggered ? metricDelta(metricSet, "alertSideEffectRiskScore") : null,
      resourceUtilizationPct: triggered ? metricDelta(metricSet, "resourceUtilizationPct") : null
    }),
    operationalChanges,
    helperMetricRefs,
    actionLedgerRefs: Object.freeze([
      ref("ActionLedgerEntry", mustGet(actionLedgerById, "act_assign_traffic_001", "ActionLedgerEntry").id),
      ref("ActionLedgerEntry", mustGet(actionLedgerById, "act_verify_submit_001", "ActionLedgerEntry").id),
      ref("ActionLedgerEntry", mustGet(actionLedgerById, "act_utility_ticket_001", "ActionLedgerEntry").id),
      ref("ActionLedgerEntry", mustGet(actionLedgerById, "act_alert_correct_001", "ActionLedgerEntry").id),
      ref("ActionLedgerEntry", mustGet(actionLedgerById, "act_release_rescue_001", "ActionLedgerEntry").id),
      ref("ActionLedgerEntry", mustGet(actionLedgerById, "act_reassign_utility_001", "ActionLedgerEntry").id)
    ]),
    traceRefs: Object.freeze([
      ref("AgentTraceEvent", "trace_report_submit_001"),
      ref("AgentTraceEvent", "trace_recovery_001"),
      ref("AgentTraceEvent", "trace_simulation_001")
    ]),
    ownershipReadiness,
    finalReady: ownershipReadiness.finalReady
  });
};
