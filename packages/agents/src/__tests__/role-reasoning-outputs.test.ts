import type { ObjectRef } from "@drainguard/contracts";
import {
  buildCommunicationAlertReasoningOutput,
  buildClassificationConfidenceReasoningOutput,
  buildMobileRecoveryGateOutcome,
  buildResourceAllocationReasoningOutput,
  buildSeverityEvolutionReasoningOutput,
  buildSignalFusionReasoningOutput,
  buildVerificationRecoveryRobustnessReasoningOutput,
  evaluateMobileVerificationQuality
} from "../roles/role-reasoning-outputs.js";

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

const refKey = (ref: ObjectRef): string => `${ref.type}:${ref.id}`;

{
  const signalFusion = buildSignalFusionReasoningOutput();
  const allowedSignalFusionTypes = new Set(["Signal", "SignalCluster", "Incident", "DataQualityStatus"]);

  assertEqual(signalFusion.agentName, "signal_fusion", "Signal Fusion output should be owned by Signal Fusion");
  assertEqual(signalFusion.outputType, "signal_fusion", "Signal Fusion should only produce signal_fusion outputs");
  assert(
    signalFusion.linkedRefs.every((ref) => allowedSignalFusionTypes.has(ref.type)),
    "Signal Fusion refs should stay within approved signal, cluster, incident, and data-quality refs"
  );
  assert(
    signalFusion.linkedRefs.some((ref) => ref.id === "sig_g10_social_001") &&
      signalFusion.linkedRefs.some((ref) => ref.id === "clu_g10_water_001") &&
      signalFusion.linkedRefs.some((ref) => ref.id === "inc_g10_water_001") &&
      signalFusion.linkedRefs.some((ref) => ref.id === "dqs_r01_duplicate_social_001"),
    "Signal Fusion should link canonical signal, cluster, incident, and data-quality refs"
  );
}

{
  const classification = buildClassificationConfidenceReasoningOutput();
  if (!classification.hypothesisContinuity) {
    throw new Error("Classification reasoning should include hypothesis continuity.");
  }
  const hypothesisTypes = classification.hypothesisContinuity.map((hypothesis) => hypothesis.crisisType);

  assert(hypothesisTypes.includes("urban_flood"), "Classification should preserve the flood hypothesis");
  assert(hypothesisTypes.includes("water_main_burst"), "Classification should preserve the water-main hypothesis");
  assert(
    classification.reasoning.includes("cls_g10_water_002") && classification.reasoning.includes("cls_g10_water_003"),
    "Classification reasoning should cite pre-verification and post-verification classification refs"
  );
  assert(
    classification.hypothesisContinuity.some((hypothesis) => hypothesis.confidenceShift < 0) &&
      classification.hypothesisContinuity.some((hypothesis) => hypothesis.confidenceShift > 0),
    "Classification should represent competing confidence shifts instead of replacing history"
  );
}

{
  const severity = buildSeverityEvolutionReasoningOutput();

  assert(
    severity.reasoning.includes("heat") &&
      severity.reasoning.includes("vulnerable") &&
      severity.linkedRefs.some((ref) => ref.id === "sev_heat_zone_h_001"),
    "Severity reasoning should explain heat severity and vulnerable-population implications"
  );
}

{
  const allocation = buildResourceAllocationReasoningOutput();

  assert(
    allocation.reasoning.includes("G-10") &&
      allocation.reasoning.includes("heat") &&
      allocation.linkedRefs.map(refKey).includes("AllocationPlan:plan_balanced_001") &&
      allocation.linkedRefs.map(refKey).includes("AllocationPlan:plan_recovery_001"),
    "Allocation reasoning should explain G-10 versus synthetic heat response trade-offs"
  );
}

{
  const communication = buildCommunicationAlertReasoningOutput();

  assert(
    communication.reasoning.includes("staged") &&
      communication.reasoning.includes("human approval") &&
      communication.reasoning.includes("correct"),
    "Communication reasoning should cover staged drafts, corrections, and human approval boundaries"
  );
  assert(
    communication.linkedRefs.map(refKey).includes("PublicAlert:alert_g10_stage_001") &&
      communication.linkedRefs.map(refKey).includes("PublicAlert:alert_g10_corrected_001"),
    "Communication reasoning should link staged and corrected alert refs"
  );
}

{
  const recovery = buildVerificationRecoveryRobustnessReasoningOutput();
  if (!recovery.mobileVerificationGate) {
    throw new Error("Recovery reasoning should include the mobile verification gate.");
  }

  assert(
    recovery.reasoning.includes("quality gate") &&
      recovery.reasoning.includes("accepted") &&
      recovery.reasoning.includes("degraded") &&
      recovery.reasoning.includes("robustness"),
    "Recovery reasoning should cover verification quality, recovery, degraded fallback, and robustness events"
  );
  assertEqual(recovery.mobileVerificationGate.acceptedBeforeRecovery, true, "accepted mobile verification should gate recovery");
  assert(
    recovery.linkedRefs.map(refKey).includes("FieldVerificationReport:vr_g10_water_001") &&
      recovery.linkedRefs.map(refKey).includes("DegradedModeEvent:deg_traffic_stale_001"),
    "Recovery reasoning should link verification and degraded-mode refs"
  );
}

{
  const accepted = evaluateMobileVerificationQuality({
    reportStatus: "accepted",
    responderConfidenceScore: 92,
    locationConfidenceScore: 88,
    completenessScore: 96,
    waterSource: "pipe_leakage",
    visiblePipeLeakage: true,
    simulatedPhotoAttached: true
  });
  assertEqual(accepted.accepted, true, "complete pipe-leakage reports should pass the quality gate");

  const acceptedGate = buildMobileRecoveryGateOutcome({
    reportStatus: "accepted",
    responderConfidenceScore: 92,
    locationConfidenceScore: 88,
    completenessScore: 96,
    waterSource: "pipe_leakage",
    visiblePipeLeakage: true,
    simulatedPhotoAttached: true
  });
  assertEqual(acceptedGate.acceptedBeforeRecovery, true, "accepted verification should unlock recovery evidence");
  assert(
    acceptedGate.recoveryTraceEventIds.includes("trace_recovery_001") &&
      acceptedGate.reclassificationRefs.map(refKey).includes("CrisisClassification:cls_g10_water_003") &&
      acceptedGate.recoveryActionLedgerEntryIds.includes("act_utility_ticket_001"),
    "accepted verification should expose recovery trace, reclassification, and action refs"
  );
}

{
  const negativeCases = [
    {
      label: "incomplete",
      input: {
        reportStatus: "accepted",
        responderConfidenceScore: 92,
        locationConfidenceScore: 88,
        completenessScore: 60,
        waterSource: "pipe_leakage",
        visiblePipeLeakage: true,
        simulatedPhotoAttached: true
      }
    },
    {
      label: "delayed",
      input: {
        reportStatus: "delayed",
        responderConfidenceScore: 92,
        locationConfidenceScore: 88,
        completenessScore: 96,
        waterSource: "pipe_leakage",
        visiblePipeLeakage: true,
        simulatedPhotoAttached: true
      }
    },
    {
      label: "unable",
      input: {
        reportStatus: "unable",
        responderConfidenceScore: 92,
        locationConfidenceScore: 88,
        completenessScore: 96,
        waterSource: "pipe_leakage",
        visiblePipeLeakage: true,
        simulatedPhotoAttached: true
      }
    },
    {
      label: "low responder confidence",
      input: {
        reportStatus: "accepted",
        responderConfidenceScore: 65,
        locationConfidenceScore: 88,
        completenessScore: 96,
        waterSource: "pipe_leakage",
        visiblePipeLeakage: true,
        simulatedPhotoAttached: true
      }
    },
    {
      label: "low location confidence",
      input: {
        reportStatus: "accepted",
        responderConfidenceScore: 92,
        locationConfidenceScore: 50,
        completenessScore: 96,
        waterSource: "pipe_leakage",
        visiblePipeLeakage: true,
        simulatedPhotoAttached: true
      }
    },
    {
      label: "contradictory report",
      input: {
        reportStatus: "accepted",
        responderConfidenceScore: 92,
        locationConfidenceScore: 88,
        completenessScore: 96,
        waterSource: "rain_runoff",
        visiblePipeLeakage: false,
        simulatedPhotoAttached: true,
        contradictoryEvidence: true
      }
    },
    {
      label: "unaccepted submission",
      input: {
        reportStatus: "submitted",
        responderConfidenceScore: 92,
        locationConfidenceScore: 88,
        completenessScore: 96,
        waterSource: "pipe_leakage",
        visiblePipeLeakage: true,
        simulatedPhotoAttached: true
      }
    }
  ] as const;

  for (const { label, input } of negativeCases) {
    const quality = evaluateMobileVerificationQuality(input);
    const gate = buildMobileRecoveryGateOutcome(input);

    assertEqual(quality.accepted, false, `${label} mobile report should not pass the recovery quality gate`);
    assertEqual(gate.acceptedBeforeRecovery, false, `${label} mobile report should not unlock recovery`);
    assertEqual(gate.recoveryTraceEventIds.length, 0, `${label} mobile report should not expose accepted recovery traces`);
    assertEqual(gate.reclassificationRefs.length, 0, `${label} mobile report should not expose reclassification refs`);
    assertEqual(gate.recoveryActionLedgerEntryIds.length, 0, `${label} mobile report should not expose recovery action refs`);
  }
}
