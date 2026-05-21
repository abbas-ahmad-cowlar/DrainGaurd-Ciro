import { buildPhase6PublicAlertOutcome } from "../results/public-alert-outcome-builder.js";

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

const alertOutcome = buildPhase6PublicAlertOutcome();

assertEqual(alertOutcome.id, "outcome_phase6_public_alert_sequence_001", "public alert outcome id should be stable");
assert(alertOutcome.scenarioStepIds.includes("step_007_utility_clue"), "alert outcome links staged alert step");
assert(alertOutcome.scenarioStepIds.includes("step_008_mobile_verification"), "alert outcome links correction step");
assertEqual(alertOutcome.sideEffectRisk.baselineBroadAlertRiskScore, 72, "baseline broad alert risk should match demo plan");
assertEqual(alertOutcome.sideEffectRisk.drainguardStagedRiskScore, 34, "DrainGuard staged risk should match demo plan");
assertEqual(alertOutcome.sideEffectRisk.improvement, 38, "alert side-effect improvement should be explicit");
assertEqual(alertOutcome.initialAlert.id, "alert_g10_stage_001", "initial alert should cite the staged G-10 draft");
assertEqual(alertOutcome.correctedAlert.id, "alert_g10_corrected_001", "corrected alert should cite the water-main correction draft");
assertEqual(alertOutcome.correctedAlert.correctionOfAlertId, "alert_g10_stage_001", "corrected alert links to the prior staged alert");
assert(alertOutcome.allAlertsSimulatedDrafts, "all public alert outcomes remain simulated drafts");
assert(alertOutcome.humanApprovalRequired, "public alert outcome keeps human approval required");
assert(
  alertOutcome.actionLedgerRefs.some((ref) => ref.id === "act_alert_correct_001") &&
    alertOutcome.actionLedgerRefs.some((ref) => ref.id === "act_retract_old_flood_alert_001"),
  "alert outcome links correction and retraction ledger refs"
);
assert(
  alertOutcome.boundary.approvalUsesRequestResultBoundary &&
    alertOutcome.boundary.dashboardDirectMutationAllowed === false,
  "alert outcome keeps approval on a request/result boundary instead of UI mutation"
);
assert(
  !alertOutcome.publicCopySafety.realAlertDeliveryClaimed &&
    alertOutcome.publicCopySafety.requiredLabel === "Simulated draft, not sent",
  "public alert outcome must not claim real alert delivery"
);
assert(alertOutcome.helperMetricRefs.includes("helper_metric_phase6_alertSideEffectRiskScore_after"), "alert outcome links alert-risk helper metric ref");
assertEqual(alertOutcome.ownershipReadiness.finalReady, false, "planned alert outcome remains non-ready without real/captured Antigravity provenance");
