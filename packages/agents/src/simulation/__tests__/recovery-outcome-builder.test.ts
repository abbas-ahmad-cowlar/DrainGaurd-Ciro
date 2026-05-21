import {
  FieldVerificationReportSchema,
  type FieldVerificationReport
} from "@drainguard/contracts";
import { fieldVerificationReportFixtures } from "@drainguard/scenario";
import {
  buildPhase6RecoveryOutcome,
  evaluatePhase6RecoveryEligibility
} from "../results/recovery-outcome-builder.js";

const assert = (condition: unknown, message: string): void => {
  if (!condition) {
    throw new Error(message);
  }
};

const assertEqual = <T>(actual: T, expected: T, message: string): void => {
  if (actual !== expected) {
    throw new Error(`${message}. Expected ${String(expected)}, received ${String(actual)}.`);
  }
};

const acceptedReport = fieldVerificationReportFixtures[0] as FieldVerificationReport;
const reportValidation = FieldVerificationReportSchema.safeParse(acceptedReport);
assert(reportValidation.success, "canonical Phase 5 accepted report fixture should validate");

const recovery = buildPhase6RecoveryOutcome();

assertEqual(recovery.id, "outcome_phase6_false_alarm_recovery_001", "recovery outcome id should be stable");
assertEqual(recovery.incidentId, "inc_g10_water_001", "recovery stays on the single G-10 water incident");
assertEqual(recovery.acceptedVerification.reportId, "vr_g10_water_001", "recovery requires the canonical accepted report id");
assertEqual(
  recovery.acceptedVerification.phase5MobileEvidenceRef,
  "evidence/demo/phase4_mobile_responder_evidence.md",
  "recovery cites Phase 5 mobile evidence manifest"
);
assert(recovery.scenarioStepIds.includes("step_008_mobile_verification"), "recovery links to accepted mobile verification step");
assert(recovery.scenarioStepIds.includes("step_010_simulation_update"), "recovery links to simulation update step for metric deltas");
assertEqual(recovery.recoveryTriggered, true, "accepted canonical mobile verification should trigger recovery");
assertEqual(recovery.waterMainCorrection.singleIncidentId, "inc_g10_water_001", "water-main correction must not create a second incident");
assertEqual(recovery.waterMainCorrection.afterClassificationId, "cls_g10_water_003", "water-main correction should cite the post-verification classification");
assertEqual(recovery.waterMainCorrection.afterPrimaryType, "water_main_burst", "post-verification primary type should be water-main burst");
assertEqual(recovery.waterMainCorrection.afterWaterMainConfidenceScore, 90, "water-main confidence should match canonical likely/confirmed target");
assertEqual(recovery.waterMainCorrection.afterFloodConfidenceScore, 42, "flood confidence should drop into possible/low-probable range");
assert(
  recovery.waterMainCorrection.classificationHistoryIds.includes("cls_g10_water_001") &&
    recovery.waterMainCorrection.classificationHistoryIds.includes("cls_g10_water_002") &&
    recovery.waterMainCorrection.classificationHistoryIds.includes("cls_g10_water_003"),
  "water-main correction preserves prior flood classification history"
);
assert(
  recovery.actionLedgerRefs.some((ref) => ref.id === "act_release_rescue_001") &&
    recovery.actionLedgerRefs.some((ref) => ref.id === "act_reassign_utility_001") &&
    recovery.actionLedgerRefs.some((ref) => ref.id === "act_alert_correct_001"),
  "recovery links resource release/reallocation and alert correction ledger refs"
);
assert(
  recovery.operationalChanges.some((change) => change.kind === "traffic_retained") &&
    recovery.operationalChanges.some((change) => change.kind === "heat_support_preserved"),
  "recovery keeps traffic support where road impact persists and preserves heat support"
);
assert(recovery.helperMetricRefs.includes("helper_metric_phase6_correctionTimeMinutes_after"), "recovery links correction-time helper metric ref");
assertEqual(recovery.metricDeltas.correctionTimeMinutes, 8, "recovery exposes correction-time metric delta after accepted verification");
assertEqual(recovery.ownershipReadiness.finalReady, false, "planned/test-only recovery output must remain non-ready");
assertEqual(
  recovery.ownershipReadiness.status,
  "blocked_antigravity_ownership",
  "recovery outcome preserves blocked Antigravity ownership status"
);

const weakReport: FieldVerificationReport = {
  ...acceptedReport,
  id: "vr_g10_water_weak_001",
  responderConfidenceScore: 55,
  locationConfidenceScore: 52,
  completenessScore: 64,
  acceptedAsEvidence: false,
  observations: {
    ...acceptedReport.observations,
    waterSource: "unknown",
    visiblePipeLeakage: false,
    flowDirection: "unknown",
    simulatedPhotoAttached: false
  }
};

const weakEligibility = evaluatePhase6RecoveryEligibility({
  report: weakReport,
  verificationStatus: "submitted",
  phase5MobileEvidenceRef: "evidence/demo/phase4_mobile_responder_evidence.md"
});
assertEqual(weakEligibility.recoveryTriggered, false, "weak incomplete report must not trigger recovery");
assert(
  weakEligibility.blockedReasons.some((reason) => reason.includes("canonical accepted report")),
  "weak report should explain the missing canonical accepted report gate"
);

const weakOutcome = buildPhase6RecoveryOutcome({
  report: weakReport,
  verificationStatus: "submitted"
});
assertEqual(weakOutcome.recoveryTriggered, false, "weak outcome remains non-triggered");
assertEqual(weakOutcome.waterMainCorrection.afterWaterMainConfidenceScore, null, "weak outcome must not expose likely/confirmed water-main confidence");
assertEqual(weakOutcome.waterMainCorrection.afterClassificationId, null, "weak outcome must not cite post-verification classification as applied");

const delayedOutcome = buildPhase6RecoveryOutcome({
  report: acceptedReport,
  verificationStatus: "delayed"
});
assertEqual(delayedOutcome.recoveryTriggered, false, "delayed status must not trigger recovery even with the canonical report body");
