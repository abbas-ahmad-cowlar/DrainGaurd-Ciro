import {
  FieldVerificationReportSchema,
  MobileViewModelSchema,
  ResponderStatusUpdateSchema
} from "@drainguard/contracts";
import { buildMobileViewModel, fullScenarioFixtureSet } from "@drainguard/scenario";
import { selectMobileEvidenceFeed } from "@drainguard/agents";
import {
  REQUIRED_FIELD_REPORT_FIELDS,
  createDefaultMobileResponderReadModel,
  createPlannedMobileEvidenceFeed
} from "../lib/view-model/mobile-view-model-adapter.js";
import {
  FORBIDDEN_MOBILE_WRITE_OBJECT_TYPES,
  RESPONDER_ALLOWED_ACTIONS,
  assertMobileWriteKindAllowed,
  createFieldVerificationReport,
  createResponderStatusUpdateFromAction,
  doesReportTriggerAcceptedRecovery,
  validateFieldVerificationReportDraft
} from "../lib/actions/mobile-write-boundary.js";
import {
  createInitialMobileLocalState,
  recordFieldVerificationSubmission,
  saveReportDraft,
  saveStatusDraft,
  selectAllowedLocalStateKeys
} from "../lib/state/mobile-local-state.js";
import { mobileA11yLabels } from "../lib/accessibility/labels.js";
import { mobileTheme } from "../theme/tokens.js";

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

const requiredReportInput = {
  id: "vr_mobile_test_001",
  submittedAt: "2026-05-17T09:03:20Z",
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
  notes: "Synthetic mobile test report."
} as const;

{
  const canonicalViewModel = buildMobileViewModel(fullScenarioFixtureSet);
  const plannedEvidenceFeed = createPlannedMobileEvidenceFeed();
  const readModel = createDefaultMobileResponderReadModel();

  assert(MobileViewModelSchema.safeParse(readModel.viewModel).success, "adapter exposes a contract-valid mobile view model");
  assertDeepEqual(readModel.viewModel, canonicalViewModel, "adapter consumes the canonical scenario mobile selector output");
  assertDeepEqual(
    plannedEvidenceFeed,
    selectMobileEvidenceFeed(readModel.traceTimeline),
    "adapter consumes the canonical mobile evidence-feed selector output"
  );
  assertEqual(readModel.evidenceFeed.audience, "mobile_responder", "adapter exposes the mobile evidence-feed audience");
  assert(readModel.labels.syntheticDataLabel.includes("Synthetic demo data"), "adapter preserves the synthetic demo label");
  assertEqual(readModel.labels.simulatedAlertLabel, "Simulated draft, not sent", "adapter exposes simulated alert label");
  assert(readModel.labels.antigravityEvidenceLabel.includes("Gemini interpretation captured"), "adapter labels captured Gemini provenance honestly");
  assert(readModel.labels.antigravityEvidenceLabel.includes("mobile web screenshot captured"), "adapter preserves mobile web screenshot evidence");
  assert(readModel.labels.antigravityEvidenceLabel.includes("native-device evidence and final trace export remain pending"), "adapter preserves remaining evidence caveat");
  assert(!readModel.labels.antigravityEvidenceLabel.toLowerCase().includes("final live"), "adapter does not claim final live trace evidence");
  assert(
    readModel.evidenceFeed.items.some((item) => item.slot === "verification_task" && item.refs.some((ref) => ref.id === "task_verify_g10_water_001")),
    "adapter evidence feed includes the canonical verification task ref"
  );
  assert(
    REQUIRED_FIELD_REPORT_FIELDS.every((field) => readModel.requiredFieldReportFields.includes(field)),
    "adapter exposes every required field report field"
  );
}

{
  assertDeepEqual(
    RESPONDER_ALLOWED_ACTIONS,
    ["en_route", "on_scene", "unable_to_verify", "delayed", "save_draft", "submit_report"],
    "mobile allows only responder-settable status/report actions"
  );
  assertMobileWriteKindAllowed("ResponderStatusUpdate");
  assertMobileWriteKindAllowed("FieldVerificationReport");

  for (const forbiddenKind of FORBIDDEN_MOBILE_WRITE_OBJECT_TYPES) {
    let rejected = false;
    try {
      assertMobileWriteKindAllowed(forbiddenKind);
    } catch {
      rejected = true;
    }
    assert(rejected, `${forbiddenKind} cannot be directly mutated from mobile`);
  }

  for (const systemOwnedAction of ["accepted", "needs_follow_up"] as const) {
    let rejected = false;
    try {
      createResponderStatusUpdateFromAction({
        id: "rsu_mobile_rejected_001",
        action: systemOwnedAction,
        fromStatus: "on_scene",
        updatedAt: "2026-05-17T09:03:10Z",
        taskId: "task_verify_g10_water_001",
        incidentId: "inc_g10_water_001",
        responderId: "resp_field_01",
        locationConfidenceScore: 88,
        reason: "Should be rejected."
      });
    } catch {
      rejected = true;
    }
    assert(rejected, `${systemOwnedAction} remains system-owned and read-only to mobile`);
  }

  const statusUpdate = createResponderStatusUpdateFromAction({
    id: "rsu_mobile_en_route_001",
    action: "en_route",
    fromStatus: "assigned",
    updatedAt: "2026-05-17T09:02:55Z",
    taskId: "task_verify_g10_water_001",
    incidentId: "inc_g10_water_001",
    responderId: "resp_field_01",
    locationConfidenceScore: 74,
    reason: "Responder is en route."
  });

  assert(ResponderStatusUpdateSchema.safeParse(statusUpdate).success, "status update action creates a contract-valid ResponderStatusUpdate");
  assertEqual(statusUpdate.toStatus, "en_route", "en route action maps to en_route status");

  const submitUpdate = createResponderStatusUpdateFromAction({
    id: "rsu_mobile_submit_001",
    action: "submit_report",
    fromStatus: "on_scene",
    updatedAt: "2026-05-17T09:03:18Z",
    taskId: "task_verify_g10_water_001",
    incidentId: "inc_g10_water_001",
    responderId: "resp_field_01",
    locationConfidenceScore: 88,
    reason: "Responder submitted structured synthetic field verification."
  });

  assertEqual(submitUpdate.toStatus, "submitted", "submit report action maps to submitted status");
}

{
  const validation = validateFieldVerificationReportDraft(requiredReportInput);
  assert(validation.valid, `complete pipe-leakage report validates: ${validation.issues.join(", ")}`);

  const acceptedReport = createFieldVerificationReport(requiredReportInput);
  assert(FieldVerificationReportSchema.safeParse(acceptedReport).success, "field report action creates a contract-valid FieldVerificationReport");
  assert(acceptedReport.acceptedAsEvidence, "complete pipe-leakage report is accepted as evidence");
  assert(doesReportTriggerAcceptedRecovery(acceptedReport), "complete pipe-leakage report can trigger accepted recovery");

  const incompleteReport = createFieldVerificationReport({
    ...requiredReportInput,
    id: "vr_mobile_incomplete_001",
    observations: {
      waterDepthCm: 12,
      waterSource: "pipe_leakage",
      visiblePipeLeakage: true,
      roadBlockageLevel: "partial",
      drainOverflowVisible: false,
      simulatedPhotoAttached: true
    }
  });
  assert(!incompleteReport.acceptedAsEvidence, "incomplete report is not accepted as evidence");
  assert(!doesReportTriggerAcceptedRecovery(incompleteReport), "incomplete report does not trigger accepted recovery");

  const negativeReport = createFieldVerificationReport({
    ...requiredReportInput,
    id: "vr_mobile_negative_001",
    observations: {
      ...requiredReportInput.observations,
      waterSource: "rain_runoff",
      visiblePipeLeakage: false,
      flowDirection: "toward_drain"
    }
  });
  assert(!negativeReport.acceptedAsEvidence, "negative report is not accepted as water-main evidence");
  assert(!doesReportTriggerAcceptedRecovery(negativeReport), "negative report does not trigger accepted recovery");
}

{
  const initialState = createInitialMobileLocalState();
  const nextWithStatus = saveStatusDraft(initialState, {
    taskId: "task_verify_g10_water_001",
    action: "en_route",
    updatedAt: "2026-05-17T09:02:55Z",
    reason: "Responder is en route."
  });
  assertEqual(initialState.statusDrafts.length, 0, "saving a status draft does not mutate prior state");
  assertEqual(nextWithStatus.statusDrafts.length, 1, "saving a status draft appends to new state");

  const nextWithReport = saveReportDraft(nextWithStatus, requiredReportInput);
  assertEqual(nextWithStatus.reportDrafts.length, 0, "saving a report draft does not mutate prior state");
  assertEqual(nextWithReport.reportDrafts.length, 1, "saving a report draft appends to new state");

  const submitted = recordFieldVerificationSubmission(nextWithReport, createFieldVerificationReport(requiredReportInput));
  assertEqual(nextWithReport.reportSubmissions.length, 0, "recording a submission does not mutate prior state");
  assertEqual(submitted.reportSubmissions.length, 1, "recording a submission appends to new state");
  assertDeepEqual(
    selectAllowedLocalStateKeys(submitted),
    ["ui", "statusDrafts", "reportDrafts", "statusSubmissions", "reportSubmissions"],
    "local state stores only responder-local UI state and allowed write drafts/submissions"
  );
}

{
  assertEqual(mobileTheme.radii.card, 8, "mobile card radius stays at the planned 8px maximum");
  assert(mobileTheme.touchTargets.minimum >= 44, "mobile touch target minimum follows accessibility guidance");
  const floodColor: string = mobileTheme.semantic.flood;
  const waterMainColor: string = mobileTheme.semantic.waterMain;
  assert(floodColor !== waterMainColor, "flood and water-main colors are distinct");
  assert(mobileA11yLabels.syntheticData === "Synthetic demo data", "accessibility labels preserve synthetic data wording");
  assert(mobileA11yLabels.simulatedAlert === "Simulated draft, not sent", "accessibility labels preserve simulated alert wording");
}
