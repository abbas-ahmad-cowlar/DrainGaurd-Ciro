import {
  createFieldVerificationReport,
  doesReportTriggerAcceptedRecovery
} from "../lib/actions/mobile-write-boundary.js";
import {
  createFailedSyncState,
  createPendingSyncState
} from "../lib/state/mobile-sync-state.js";
import {
  renderDegradedModeNotice
} from "../components/degraded/DegradedModeNotice.js";
import {
  renderActionReferenceList,
  renderEvidenceReferenceList
} from "../components/evidence/EvidenceReferenceList.js";
import {
  renderOperationalState
} from "../components/OperationalStates.js";
import {
  renderHeatEmergencyContext
} from "../components/incidents/HeatEmergencyContext.js";
import {
  renderWaterMainRecoverySummary
} from "../components/incidents/WaterMainRecoverySummary.js";
import {
  renderMessageReviewScreen
} from "../components/messages/MessageReviewScreen.js";
import {
  renderResourceAssignmentPanel
} from "../components/resources/ResourceAssignmentPanel.js";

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

const baseDraft = {
  id: "vr_supporting_surfaces_001",
  submittedAt: "2026-05-17T09:03:18Z",
  taskId: "task_verify_g10_water_001",
  incidentId: "inc_g10_water_001",
  responderId: "resp_field_01",
  locationConfidenceScore: 88,
  responderConfidenceScore: 92,
  observations: {
    waterDepthCm: 12,
    waterSource: "pipe_leakage",
    visiblePipeLeakage: true,
    roadBlockageLevel: "partial",
    drainOverflowVisible: false,
    flowDirection: "from_pipe",
    simulatedPhotoAttached: true
  },
  notes: "Synthetic supporting surface test report."
} as const;

{
  const opening = renderOperationalState("opening_empty_assignments");

  assertEqual(opening.kind, "opening_empty_assignments", "opening state identifies empty assignment context");
  assert(opening.title.includes("No active responder assignments"), "opening empty state uses the required operational copy");
  assertEqual(opening.scenarioStepId, "not_applicable_opening_context", "opening state uses the canonical opening anchor");
  assert(opening.labels.some((label) => label === "Synthetic demo data"), "opening state keeps synthetic data label visible");
}

{
  const messages = renderMessageReviewScreen({ incidentId: "inc_g10_water_001", stage: "post_verification" });

  assert(messages.publicAlert.label === "Simulated draft, not sent", "public alert preview always labels simulated draft status");
  assert(messages.publicAlert.humanApprovalLabel === "Human approval required", "public alert preview keeps human approval state visible");
  assertEqual(messages.publicAlert.controls.length, 0, "public alert preview exposes no send or approval controls");
  assert(!JSON.stringify(messages).toLowerCase().includes("send alert"), "message preview does not expose send alert copy");
  assert(
    messages.stakeholderMessages.some((message) => message.stakeholderType === "water_utility"),
    "stakeholder preview includes the utility note after verification"
  );
  assert(
    messages.stakeholderMessages.some((message) => message.stakeholderType === "traffic_police"),
    "stakeholder preview includes traffic police note"
  );
  assert(
    messages.stakeholderMessages.some((message) => message.stakeholderType === "health_hospital"),
    "stakeholder preview includes health or hospital note when heat is relevant"
  );
}

{
  const resourcesBefore = renderResourceAssignmentPanel({ stage: "step_007_utility_clue" });
  const resourcesAfter = renderResourceAssignmentPanel({ stage: "step_008_mobile_verification" });

  assert(resourcesBefore.supportUnits.length >= 3, "resource panel includes responder-relevant support units");
  assert(resourcesBefore.supportUnits.every((unit) => unit.etaMinutes >= 0), "resource panel shows ETA for each support unit");
  assert(resourcesBefore.supportUnits.some((unit) => unit.constraints.length > 0), "resource panel includes resource constraints");
  assert(resourcesBefore.heatResourceProtection.summary.includes("heat"), "resource panel explains heat resource protection");
  assert(
    resourcesAfter.releaseOrReassignment.some((item) => item.status === "released" || item.status === "reassigned"),
    "post-verification resource panel shows release or reassignment"
  );
}

{
  const heat = renderHeatEmergencyContext();

  assertEqual(heat.compact, true, "heat context stays compact");
  assertEqual(heat.scenarioStepId, "step_006_heat_escalation", "heat context uses the canonical heat escalation step");
  assertEqual(heat.severity.label, "high", "heat context shows severity");
  assertEqual(heat.confidence.label, "likely", "heat context shows confidence separately from severity");
  assert(heat.affectedPopulationEstimate > 0, "heat context includes affected population estimate");
  assert(heat.medicalNeed.length > 0 && heat.waterNeed.length > 0, "heat context includes medical and water need");
  assert(heat.protectedResourceNote.includes("protected"), "heat context names protected resources");
  assert(heat.messagePreview.some((message) => message.stakeholderType === "health_hospital"), "heat context links relevant health message preview");
}

{
  const recovery = renderWaterMainRecoverySummary();

  assert(recovery.beforeVerification.summary.includes("uncertain"), "water-main display shows pre-verification uncertainty");
  assertEqual(recovery.reclassification.from, "urban_flood", "water-main display preserves pre-verification flood classification");
  assertEqual(recovery.reclassification.to, "water_main_burst", "water-main display shows post-verification reclassification");
  assert(recovery.floodConfidenceDrop.delta < 0, "water-main display shows flood confidence drop");
  assert(recovery.waterMainConfidenceRise.delta > 0, "water-main display shows water-main confidence rise");
  assert(recovery.preservedHistory.length >= 2, "water-main display preserves classification history");
  assert(recovery.utilityEscalation.actionRefId.startsWith("act_"), "water-main display includes utility escalation action ref");
  assert(recovery.alertCorrection.alertRefId.startsWith("alert_"), "water-main display includes alert correction ref");
  assert(recovery.resourceRelease.actionRefId.startsWith("act_"), "water-main display includes resource release ref");
  assert(recovery.traceRefs.length > 0 && recovery.actionRefs.length > 0, "water-main display includes trace and action refs");
}

{
  const degraded = renderDegradedModeNotice({ scenarioStepId: "step_009_traffic_stale" });

  assertEqual(degraded.scenarioStepId, "step_009_traffic_stale", "degraded notice uses stale traffic scenario step");
  assert(degraded.message.includes("Traffic feed stale"), "degraded notice shows stale traffic fallback");
  assertEqual(degraded.source, "traffic_feed", "degraded notice names affected source");
  assert(degraded.fallbackSource.includes("cached traffic"), "degraded notice names fallback source");
  assert(degraded.confidenceImpactScore < 0, "degraded notice includes confidence impact");
  assertEqual(degraded.sourceQualityLabel, "source quality", "degraded notice labels source quality distinctly from incident confidence");
  assert(degraded.lastUpdatedLabel.length > 0, "degraded notice includes freshness or last-updated label");
  assert(degraded.traceRefs.length > 0 && degraded.actionRefs.length > 0, "degraded notice includes trace and action refs");
}

{
  const traceRefs = renderEvidenceReferenceList(["trace_verify_request_001", "trace_recovery_001"]);
  const actionRefs = renderActionReferenceList(["act_verify_task_001", "act_alert_correct_001"]);

  assert(traceRefs.every((item) => item.summary.length > 0), "trace refs render concise summaries");
  assert(traceRefs.every((item) => item.provenanceLabel.includes("blocked") || item.provenanceLabel.includes("test-only")), "trace refs honestly label unavailable Antigravity evidence");
  assert(actionRefs.every((item) => item.summary.length > 0), "action refs render concise ledger summaries");
  assert(traceRefs.every((item) => !item.summary.trim().startsWith("{")), "trace refs do not expose raw JSON dumps");
  assert(actionRefs.every((item) => !item.summary.trim().startsWith("{")), "action refs do not expose raw JSON dumps");
}

{
  const loading = renderOperationalState("loading_skeleton");
  const progress = renderOperationalState("submission_progress");
  const missing = renderOperationalState("missing_field_errors", { fieldErrors: ["waterDepthCm is required"] });
  const lowLocation = renderOperationalState("low_location_confidence");
  const traceUnavailable = renderOperationalState("trace_evidence_unavailable");

  assert(loading.summary.includes("Loading"), "loading state is explicit");
  assert(progress.summary.includes("Submitting"), "submission progress state is explicit");
  assert(missing.fieldErrors.includes("waterDepthCm is required"), "missing-field state preserves field errors");
  assert(lowLocation.nextAction.includes("nearby landmark"), "low-location-confidence state gives guidance");
  assert(traceUnavailable.summary.includes("unavailable"), "trace unavailable state is explicit");
}

{
  const pending = createPendingSyncState(baseDraft);
  const failed = createFailedSyncState(baseDraft, "Network unavailable in synthetic sync test.");

  assertEqual(pending.status, "pending_sync", "pending sync state is labeled");
  assertEqual(failed.status, "sync_failed", "failed sync state is labeled");
  assertEqual(pending.preservesDraft, true, "pending sync preserves form data");
  assertEqual(failed.preservesDraft, true, "failed sync preserves form data");
  assertEqual(pending.triggersAcceptedRecovery, false, "pending sync does not trigger accepted recovery");
  assertEqual(failed.triggersAcceptedRecovery, false, "failed sync does not trigger accepted recovery");
  assertEqual(pending.draft.observations.waterSource, "pipe_leakage", "pending sync preserves draft observations");
  assertEqual(failed.draft.notes, baseDraft.notes, "failed sync preserves notes");
}

{
  const lowConfidenceReport = createFieldVerificationReport({
    ...baseDraft,
    id: "vr_support_low_confidence_001",
    locationConfidenceScore: 48,
    responderConfidenceScore: 52
  });
  const incompleteReport = createFieldVerificationReport({
    ...baseDraft,
    id: "vr_support_incomplete_001",
    observations: {
      waterDepthCm: 12,
      waterSource: "pipe_leakage",
      visiblePipeLeakage: true,
      roadBlockageLevel: "partial",
      simulatedPhotoAttached: true
    }
  });
  const contradictoryReport = createFieldVerificationReport({
    ...baseDraft,
    id: "vr_support_contradictory_001",
    observations: {
      ...baseDraft.observations,
      waterSource: "rain_runoff",
      visiblePipeLeakage: false,
      flowDirection: "toward_drain"
    }
  });

  assertEqual(doesReportTriggerAcceptedRecovery(lowConfidenceReport), false, "low-confidence report does not trigger accepted recovery");
  assertEqual(doesReportTriggerAcceptedRecovery(incompleteReport), false, "incomplete report does not trigger accepted recovery");
  assertEqual(doesReportTriggerAcceptedRecovery(contradictoryReport), false, "contradictory report does not trigger accepted recovery");
  assertEqual(renderOperationalState("unable_to_verify").triggersAcceptedRecovery, false, "unable report state does not trigger accepted recovery");
  assertEqual(renderOperationalState("verification_delayed").triggersAcceptedRecovery, false, "delayed report state does not trigger accepted recovery");
}
