import {
  createMobileNavigationShell,
  navigateMobileLocalState
} from "../lib/state/mobile-navigation-shell.js";
import {
  createInitialMobileLocalState,
  saveReportDraft
} from "../lib/state/mobile-local-state.js";
import {
  createAcceptedVerificationSubmissionPayload,
  createVerificationSubmissionReview
} from "../lib/actions/verification-submit-flow.js";
import { renderAssignmentFeedScreen } from "../components/assignments/AssignmentFeedScreen.js";
import { renderIncidentDetailScreen } from "../components/incidents/IncidentDetailScreen.js";
import { renderResponderStatusControls } from "../components/verification/ResponderStatusControls.js";
import {
  createEmptyVerificationDraft,
  renderVerificationTaskScreen,
  validateVerificationFormDraft
} from "../components/verification/VerificationTaskScreen.js";
import { renderReplanConfirmationScreen } from "../components/ReplanConfirmationScreen.js";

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

const assertDeepEqual = (actual: unknown, expected: unknown, message: string): void => {
  const actualJson = JSON.stringify(actual);
  const expectedJson = JSON.stringify(expected);
  if (actualJson !== expectedJson) {
    throw new Error(`${message}. Expected ${expectedJson}, received ${actualJson}.`);
  }
};

const completeDraft = {
  id: "vr_mobile_core_001",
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
  notes: "Synthetic mobile core loop verification."
} as const;

{
  const shell = createMobileNavigationShell();

  assertEqual(shell.initialRoute, "/", "mobile shell opens to assignment feed");
  assertDeepEqual(
    shell.routes.map((route) => route.path),
    ["/", "/incident/[incidentId]", "/verification/[taskId]", "/replan/[taskId]"],
    "mobile shell exposes only the core-loop routes for this assigned scope"
  );
  assertEqual(shell.routes[0]?.path, "/", "assignment route is canonical root");
  assertEqual(shell.routes[1]?.paramName, "incidentId", "incident route uses canonical incidentId param");
  assertEqual(shell.routes[2]?.paramName, "taskId", "verification route uses canonical taskId param");
  assertEqual(shell.routes[3]?.paramName, "taskId", "replan route uses canonical taskId param");

  const state = saveReportDraft(createInitialMobileLocalState(), completeDraft);
  const afterIncident = navigateMobileLocalState(state, {
    routeName: "incident",
    incidentId: "inc_g10_water_001"
  });
  const afterVerification = navigateMobileLocalState(afterIncident, {
    routeName: "verification",
    taskId: "task_verify_g10_water_001"
  });

  assertEqual(afterVerification.reportDrafts.length, 1, "route changes preserve local verification draft state");
  assertEqual(afterVerification.ui.selectedIncidentId, "inc_g10_water_001", "incident route stores canonical incident id locally");
  assertEqual(afterVerification.ui.selectedTaskId, "task_verify_g10_water_001", "verification route stores canonical task id locally");
}

{
  const opening = renderAssignmentFeedScreen({ stage: "opening" });
  assertEqual(opening.screen, "assignment_feed", "assignment feed screen renders first");
  assert(opening.banners.some((banner) => banner.label === "Synthetic demo data"), "opening feed preserves synthetic demo label");
  assert(opening.dutyContext.summary.includes("Field responder"), "opening feed shows responder duty context");
  assert(
    !opening.assignmentCards.some((card) => card.incidentId === "inc_g10_water_001" || card.taskId === "task_verify_g10_water_001"),
    "opening feed does not show the G-10 verification task before step_007_utility_clue"
  );

  const active = renderAssignmentFeedScreen({ stage: "task_active" });
  const g10Task = active.assignmentCards.find((card) => card.taskId === "task_verify_g10_water_001");
  assert(g10Task, "verification task appears after step_007_utility_clue");
  assertEqual(g10Task?.scenarioStepId, "step_007_utility_clue", "verification task is tied to canonical utility clue step");
  assertEqual(g10Task?.title, "Verify G-10 water source", "assignment card names the targeted verification task");
  assertEqual(g10Task?.severity.label, "high", "assignment card shows severity");
  assertEqual(g10Task?.confidence.label, "probable", "assignment card shows confidence separately from severity");
  assertEqual(g10Task?.etaMinutes, 14, "assignment card shows ETA");
  assertEqual(g10Task?.degradedIndicator, null, "task-active card has no stale-traffic degraded indicator yet");
  assert(active.contextCards.some((card) => card.kind === "heat_support_preserved"), "heat context is present without replacing the G-10 task");

  const submitted = renderAssignmentFeedScreen({ stage: "submitted" });
  assertEqual(
    submitted.assignmentCards.find((card) => card.taskId === "task_verify_g10_water_001")?.status,
    "submitted",
    "submitted feed state reflects a report awaiting system review"
  );

  const accepted = renderAssignmentFeedScreen({ stage: "accepted" });
  assertEqual(
    accepted.assignmentCards.find((card) => card.taskId === "task_verify_g10_water_001")?.status,
    "accepted",
    "accepted feed state reflects system-owned acceptance after verification"
  );
  assertEqual(
    accepted.assignmentCards.find((card) => card.taskId === "task_verify_g10_water_001")?.degradedIndicator,
    null,
    "accepted feed state does not show stale-traffic fallback before the stale traffic step"
  );
}

{
  const before = renderIncidentDetailScreen({
    incidentId: "inc_g10_water_001",
    stage: "before_verification"
  });
  assertEqual(before.title, "G-10 water accumulation", "incident detail shows the G-10 water incident");
  assertDeepEqual(
    before.hypotheses.map((hypothesis) => hypothesis.type),
    ["urban_flood", "water_main_burst"],
    "incident detail shows flood and water-main as competing hypotheses before verification"
  );
  assertEqual(before.primaryAssessment.confidence.label, "probable", "incident detail separates confidence");
  assertEqual(before.primaryAssessment.severity.label, "high", "incident detail separates severity");
  assert(before.resourceRefs.length > 0, "incident detail includes assigned resource refs");
  assert(before.traceRefs.length > 0, "incident detail includes trace refs from the adapter");

  const after = renderIncidentDetailScreen({
    incidentId: "inc_g10_water_001",
    stage: "after_verification"
  });
  assertEqual(after.primaryHypothesis, "water_main_burst", "after accepted verification the primary hypothesis is water-main burst");
  assert(after.previousClassificationHistory.some((entry) => entry.primaryType === "urban_flood"), "after verification preserves prior flood classification history");
  assert(after.recoverySummary?.summary.includes("Corrected"), "after verification explains the correction");
}

{
  const controls = renderResponderStatusControls({ currentStatus: "assigned" });
  assertDeepEqual(
    controls.controls.map((control) => control.action),
    ["en_route", "on_scene", "unable_to_verify", "delayed", "save_draft", "submit_report"],
    "status controls expose only responder-settable actions"
  );
  assert(!controls.controls.some((control) => (control.action as string) === "accepted" || (control.action as string) === "needs_follow_up"), "status controls never emit system-owned outcomes");
}

{
  const emptyDraft = createEmptyVerificationDraft({
    id: "vr_mobile_empty_001",
    taskId: "task_verify_g10_water_001",
    incidentId: "inc_g10_water_001",
    responderId: "resp_field_01"
  });
  const taskScreen = renderVerificationTaskScreen({
    taskId: "task_verify_g10_water_001",
    draft: emptyDraft
  });
  assertDeepEqual(
    taskScreen.form.fields.map((field) => field.name),
    [
      "waterDepthCm",
      "waterSource",
      "visiblePipeLeakage",
      "roadBlockageLevel",
      "drainOverflowVisible",
      "flowDirection",
      "simulatedPhotoAttached",
      "locationConfidenceScore",
      "responderConfidenceScore",
      "notes"
    ],
    "verification task form collects every required observation plus notes"
  );

  const validation = validateVerificationFormDraft(emptyDraft);
  assert(!validation.canProceedToReview, "missing required fields block final submission review");
  assert(validation.fieldErrors.some((error) => error.field === "waterDepthCm"), "missing field errors stay local and field-specific");

  const review = createVerificationSubmissionReview(completeDraft);
  assert(review.canSubmit, "complete field verification can proceed to deliberate review");
  assertEqual(review.stage, "review_required", "submit review uses a deliberate review step before final submit");
}

{
  const payload = createAcceptedVerificationSubmissionPayload(completeDraft);

  assertEqual(payload.kind, "field_verification_report", "accepted payload uses the field verification report action kind");
  assertEqual(payload.taskId, "task_verify_g10_water_001", "accepted payload includes task id");
  assertEqual(payload.incidentId, "inc_g10_water_001", "accepted payload includes incident id");
  assertEqual(payload.responderId, "resp_field_01", "accepted payload includes responder id");
  assertEqual(payload.scenarioStepId, "step_008_mobile_verification", "accepted payload uses canonical mobile verification step");
  assertEqual(payload.source, "field_responder", "accepted payload uses contract signal source value");
  assertEqual(payload.synthetic, true, "accepted payload remains synthetic");
  assertEqual(payload.report.observations.waterSource, "pipe_leakage", "payload preserves exact water source enum");
  assertEqual(payload.report.observations.roadBlockageLevel, "partial", "payload preserves exact blockage enum");
  assertEqual(payload.report.observations.flowDirection, "from_pipe", "payload preserves exact flow enum");
  assertDeepEqual(
    payload.mutates,
    ["ResponderStatusUpdate", "FieldVerificationReport"],
    "accepted payload is constrained to approved mobile write boundary objects"
  );
  assertEqual(payload.report.acceptedAsEvidence, true, "accepted payload report is accepted as evidence");
  assertEqual(payload.report.scenarioStepId, "step_008_mobile_verification", "report itself uses canonical mobile verification step");
}

{
  const accepted = renderReplanConfirmationScreen({
    taskId: "task_verify_g10_water_001",
    outcome: "accepted"
  });
  assert(accepted.causedChanges.some((change) => change.kind === "classification_shift"), "accepted replan shows classification shift");
  assert(accepted.causedChanges.some((change) => change.kind === "resource_changes"), "accepted replan shows resource changes");
  assert(accepted.causedChanges.some((change) => change.kind === "alert_correction"), "accepted replan shows corrected/narrowed alert draft");
  assert(accepted.causedChanges.some((change) => change.kind === "utility_message"), "accepted replan shows utility message");
  assert(accepted.causedChanges.some((change) => change.kind === "heat_support_preserved"), "accepted replan shows heat support preserved");
  assert(accepted.traceRefs.length > 0, "accepted replan includes trace refs where available");
  assert(accepted.actionRefs.length > 0, "accepted replan includes action refs where available");

  for (const outcome of ["pending", "failed", "low_confidence", "contradictory", "unable", "delayed", "needs_follow_up"] as const) {
    const screen = renderReplanConfirmationScreen({
      taskId: "task_verify_g10_water_001",
      outcome
    });
    assertEqual(screen.showsLikelyOrConfirmedReclassification, false, `${outcome} does not show likely/confirmed reclassification`);
    assert(
      !screen.causedChanges.some((change) => change.kind === "classification_shift"),
      `${outcome} does not show accepted recovery UI`
    );
  }
}

{
  assertEqual(
    renderAssignmentFeedScreen({ stage: "opening" }).screen,
    "assignment_feed",
    "app index route renders assignment feed"
  );
  assertEqual(
    renderIncidentDetailScreen({ incidentId: "inc_g10_water_001" }).incidentId,
    "inc_g10_water_001",
    "incident route accepts the canonical G-10 incident id"
  );
  assertEqual(
    renderVerificationTaskScreen({ taskId: "task_verify_g10_water_001" }).taskId,
    "task_verify_g10_water_001",
    "verification route accepts the canonical task id"
  );
  assertEqual(
    renderReplanConfirmationScreen({ taskId: "task_verify_g10_water_001", outcome: "accepted" }).taskId,
    "task_verify_g10_water_001",
    "replan route accepts the canonical task id"
  );
}
