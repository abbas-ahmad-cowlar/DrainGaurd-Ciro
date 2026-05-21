import type { FieldVerificationReport, FieldVerificationTask, ResponderStatusUpdate } from "@drainguard/contracts";

export const fieldVerificationTaskFixtures = [
  {
    id: "task_verify_g10_water_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_007_utility_clue",
    incidentId: "inc_g10_water_001",
    assignedResourceId: "res_rescue_01",
    assignedResponderId: "resp_field_01",
    status: "accepted",
    createdAt: "2026-05-17T09:02:45Z",
    dueAt: "2026-05-17T09:12:45Z",
    reason: "Flood signals conflict with a utility clue suggesting pipe leakage, so mobile field verification is required.",
    triggeredBySignalIds: ["sig_utility_leak_001", "sig_weather_rain_001", "sig_traffic_g10_001"],
    requiredEvidence: [
      "waterDepthCm",
      "waterSource",
      "visiblePipeLeakage",
      "roadBlockageLevel",
      "drainOverflowVisible",
      "flowDirection",
      "simulatedPhotoAttached",
      "locationConfidenceScore",
      "responderConfidenceScore"
    ],
    questionSet: [
      { field: "waterDepthCm", label: "Estimated water depth in cm", type: "number", required: true },
      { field: "waterSource", label: "Observed water source", type: "select", required: true },
      { field: "visiblePipeLeakage", label: "Visible pipe leakage?", type: "boolean", required: true },
      { field: "roadBlockageLevel", label: "Road blockage level", type: "select", required: true },
      { field: "drainOverflowVisible", label: "Drain overflow visible?", type: "boolean", required: true },
      { field: "flowDirection", label: "Observed flow direction", type: "select", required: true },
      { field: "simulatedPhotoAttached", label: "Simulated photo metadata flag", type: "boolean", required: true },
      { field: "locationConfidenceScore", label: "Location confidence score", type: "score", required: true },
      { field: "responderConfidenceScore", label: "Responder confidence score", type: "score", required: true }
    ],
    synthetic: true,
    startedAt: "2026-05-17T09:02:55Z",
    completedAt: "2026-05-17T09:03:18Z",
    reportId: "vr_g10_water_001",
    statusUpdateIds: ["rsu_en_route_001", "rsu_on_scene_001", "rsu_submitted_001"],
    actionLedgerEntryId: "act_verify_task_001",
    traceEventId: "trace_verify_request_001"
  }
] as const satisfies readonly FieldVerificationTask[];

export const responderStatusUpdateFixtures = [
  {
    id: "rsu_en_route_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_007_utility_clue",
    taskId: "task_verify_g10_water_001",
    incidentId: "inc_g10_water_001",
    responderId: "resp_field_01",
    fromStatus: "assigned",
    toStatus: "en_route",
    updatedAt: "2026-05-17T09:02:55Z",
    reason: "Responder accepted the synthetic verification task and is en route.",
    locationConfidenceScore: 74,
    traceEventId: "trace_mobile_status_001",
    synthetic: true,
    actionLedgerEntryId: "act_verify_task_001"
  },
  {
    id: "rsu_on_scene_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_008_mobile_verification",
    taskId: "task_verify_g10_water_001",
    incidentId: "inc_g10_water_001",
    responderId: "resp_field_01",
    fromStatus: "en_route",
    toStatus: "on_scene",
    updatedAt: "2026-05-17T09:03:05Z",
    reason: "Responder reached the G-10 synthetic service-road verification point.",
    locationConfidenceScore: 86,
    traceEventId: "trace_mobile_status_001",
    synthetic: true,
    actionLedgerEntryId: "act_verify_task_001"
  },
  {
    id: "rsu_submitted_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_008_mobile_verification",
    taskId: "task_verify_g10_water_001",
    incidentId: "inc_g10_water_001",
    responderId: "resp_field_01",
    fromStatus: "on_scene",
    toStatus: "submitted",
    updatedAt: "2026-05-17T09:03:18Z",
    reason: "Responder submitted structured synthetic field verification.",
    locationConfidenceScore: 88,
    traceEventId: "trace_report_submit_001",
    synthetic: true,
    actionLedgerEntryId: "act_verify_submit_001"
  }
] as const satisfies readonly ResponderStatusUpdate[];

export const fieldVerificationReportFixtures = [
  {
    id: "vr_g10_water_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_008_mobile_verification",
    taskId: "task_verify_g10_water_001",
    incidentId: "inc_g10_water_001",
    submittedAt: "2026-05-17T09:03:18Z",
    responderId: "resp_field_01",
    responderConfidenceScore: 92,
    locationConfidenceScore: 88,
    completenessScore: 96,
    observations: {
      waterDepthCm: 12,
      waterSource: "pipe_leakage",
      visiblePipeLeakage: true,
      roadBlockageLevel: "partial",
      drainOverflowVisible: false,
      flowDirection: "from_pipe",
      simulatedPhotoAttached: true
    },
    acceptedAsEvidence: true,
    resultingSignalId: "sig_field_verify_001",
    synthetic: true,
    notes: "Fixture-only report: shallow localized water and visible pipe leakage support water-main recovery.",
    traceEventId: "trace_report_submit_001",
    actionLedgerEntryId: "act_verify_submit_001"
  }
] as const satisfies readonly FieldVerificationReport[];
