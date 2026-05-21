import {
  ActionLedgerEntrySchema,
  AllocationPlanSchema,
  CrisisClassificationSchema,
  FieldVerificationReportSchema,
  FieldVerificationTaskSchema,
  IncidentSchema,
  PublicAlertSchema,
  ResourceAllocationSchema,
  ResourceSchema,
  ResponderStatusUpdateSchema,
  SeverityAssessmentSchema,
  SignalClusterSchema,
  SignalSchema,
  StakeholderMessageSchema
} from "../index.js";

const assert = (condition: unknown, message: string): void => {
  if (!condition) {
    throw new Error(message);
  }
};

const assertEqual = <T>(actual: T, expected: T, message: string): void => {
  if (actual !== expected) {
    throw new Error(`${message}: expected ${String(expected)}, received ${String(actual)}`);
  }
};

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

const assertParses = <T>(schema: { readonly parse: (input: unknown) => T }, input: unknown, message: string): T => {
  const parsed = schema.parse(input);
  assert(parsed, message);
  return parsed;
};

const assertRejected = (schema: { readonly safeParse: (input: unknown) => { readonly success: boolean } }, input: unknown, message: string): void => {
  assert(!schema.safeParse(input).success, message);
};

const signal = {
  id: "sig_g10_social_001",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_001_social_water",
  source: "citizen_social",
  sourceLabel: "Synthetic citizen post",
  observedAt: "2026-05-17T09:00:00Z",
  receivedAt: "2026-05-17T09:00:08Z",
  scenarioTimeSeconds: 0,
  zoneId: "zone_g10_service_road",
  location: { label: "G-10 service road", lat: 33.6844, lng: 73.0321 },
  locationConfidenceScore: 62,
  sourceCredibilityScore: 55,
  freshnessSeconds: 8,
  urgencyScore: 68,
  contradictionLevelScore: 5,
  crisisTypeHint: "urban_flood",
  payload: {
    waterDepthText: "ankle deep",
    mentionKeywords: ["water rising", "service road"]
  },
  dataQualityFlags: ["synthetic", "low_location_confidence"],
  expectedTraceEffect: { eventKind: "observe", expectedTraceCategory: "signal_interpretation" },
  synthetic: true,
  supportsHypothesisTypes: ["urban_flood"],
  suspicionFlags: ["vague_location"],
  misinformationRiskScore: 12,
  rumorVelocityPerMinute: 1.0,
  textExcerpt: "Water rising near G-10 service road. Traffic slowing."
};

const heatSignal = {
  ...signal,
  id: "sig_heat_clinic_001",
  scenarioStepId: "step_005_heat_signal",
  sourceLabel: "Synthetic clinic/call report",
  crisisTypeHint: "heat_emergency",
  payload: {
    signalSubtype: "clinic_call",
    heatSymptomsCount: 4,
    clinicOrCallCredibilityScore: 58
  },
  supportsHypothesisTypes: ["heat_emergency"]
};

const optionalRealWeatherSignal = {
  ...signal,
  id: "sig_optional_weather_001",
  source: "optional_real_weather",
  sourceLabel: "Auxiliary real weather",
  synthetic: false,
  optionalRealData: true
};

const signalCluster = {
  id: "clu_g10_water_001",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_003_rainfall_support",
  createdAt: "2026-05-17T09:00:12Z",
  updatedAt: "2026-05-17T09:00:45Z",
  primaryZoneId: "zone_g10_service_road",
  topic: "g10_water_accumulation",
  signalIds: ["sig_g10_social_001", "sig_weather_rain_001"],
  sourceCounts: { citizen_social: 1, weather_feed: 1 },
  crisisTypeHints: ["urban_flood"],
  firstObservedAt: "2026-05-17T09:00:00Z",
  lastObservedAt: "2026-05-17T09:00:40Z",
  mentionVelocityPerMinute: 2.4,
  duplicateCount: 0,
  contradictionLevelScore: 10,
  confidenceContributionScore: 66,
  synthetic: true,
  summary: "Multiple G-10 water reports now corroborated by heavy rainfall."
};

assertEqual(assertParses(SignalSchema, signal, "signal parses").id, "sig_g10_social_001", "SignalSchema preserves id");
assertEqual(assertParses(SignalSchema, heatSignal, "heat signal parses").payload.signalSubtype, "clinic_call", "heat clinic subtype remains payload-only");
assertEqual(assertParses(SignalSchema, optionalRealWeatherSignal, "optional real weather parses").synthetic, false, "optional real weather may be non-synthetic");
assertRejected(SignalSchema, { ...signal, source: "clinic_call" }, "clinic_call is rejected as top-level Signal.source");
assertRejected(SignalSchema, { ...heatSignal, payload: { signalSubtype: "clinic_call", heatSymptomsCount: 4 } }, "heat clinic signal requires clinic/call credibility score");
assertRejected(SignalSchema, { ...optionalRealWeatherSignal, optionalRealData: false }, "optional real weather requires optionalRealData true");
assertEqual(assertParses(SignalClusterSchema, signalCluster, "signal cluster parses").signalIds.length, 2, "SignalClusterSchema preserves signal refs");
assertRejected(SignalClusterSchema, { ...signalCluster, sourceCounts: { clinic_call: 1 } }, "SignalClusterSchema rejects non-source sourceCounts keys");

const incident = {
  id: "inc_g10_water_001",
  scenarioRunId: "sr_dg_demo_001",
  createdAt: "2026-05-17T09:00:35Z",
  updatedAt: "2026-05-17T09:03:25Z",
  scenarioStepId: "step_008_mobile_verification",
  title: "G-10 water accumulation",
  status: "reclassified_or_confirmed",
  primaryCrisisType: "water_main_burst",
  zoneId: "zone_g10_service_road",
  locationLabel: "Islamabad G-10 service road",
  currentClassificationId: "cls_g10_water_003",
  classificationHistoryIds: ["cls_g10_water_001", "cls_g10_water_002", "cls_g10_water_003"],
  currentSeverityAssessmentId: "sev_g10_water_003",
  relatedSignalIds: ["sig_g10_social_001", "sig_field_verify_001"],
  affectedPopulationEstimate: 850,
  expectedDurationMinutes: 180,
  peakImpactAt: "2026-05-17T10:15:00Z",
  assignedResourceIds: ["res_traffic_01", "res_utility_01"],
  actionLedgerEntryIds: ["act_verify_task_001", "act_alert_correct_001"],
  traceEventIds: ["trace_classify_001", "trace_recovery_001"],
  synthetic: true,
  publicAlertIds: ["alert_g10_stage_001", "alert_g10_corrected_001"],
  stakeholderMessageIds: ["msg_utility_001"],
  verificationTaskIds: ["task_verify_g10_water_001"],
  verificationReportIds: ["vr_g10_water_001"]
};

const classification = {
  id: "cls_g10_water_002",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_007_utility_clue",
  incidentId: "inc_g10_water_001",
  createdAt: "2026-05-17T09:02:40Z",
  primaryType: "urban_flood",
  primaryConfidenceScore: 72,
  primaryConfidenceLabel: "probable",
  hypotheses: [
    {
      type: "urban_flood",
      confidenceScore: 72,
      confidenceLabel: "probable",
      supportingSignalIds: ["sig_g10_social_001", "sig_weather_rain_001"],
      contradictingSignalIds: ["sig_utility_leak_001"],
      responseImplication: "Keep traffic support and limited rescue standby while verifying source."
    },
    {
      type: "water_main_burst",
      confidenceScore: 48,
      confidenceLabel: "possible",
      supportingSignalIds: ["sig_utility_leak_001"],
      contradictingSignalIds: ["sig_weather_rain_001"],
      responseImplication: "Prepare utility crew and request field verification."
    }
  ],
  needsVerification: true,
  supportingSignalIds: ["sig_g10_social_001", "sig_weather_rain_001"],
  contradictingSignalIds: ["sig_utility_leak_001"],
  rationale: "Rain and congestion support flooding, but utility evidence raises a water-main hypothesis.",
  synthetic: true,
  verificationTaskId: "task_verify_g10_water_001",
  agentTraceEventId: "trace_classify_002"
};

const severity = {
  id: "sev_heat_zone_h_001",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_006_heat_escalation",
  incidentId: "inc_heat_zone_h_001",
  createdAt: "2026-05-17T09:01:45Z",
  severityScore: 67,
  severityLevel: "high",
  factors: {
    affectedPopulationScore: 58,
    urgencyScore: 74,
    vulnerabilityScore: 82,
    spreadRiskScore: 48,
    expectedDurationScore: 60,
    criticalInfrastructureScore: 30,
    confidenceAdjustmentScore: 64
  },
  affectedRadiusMeters: 900,
  affectedPopulationEstimate: 1200,
  expectedDurationMinutes: 240,
  peakImpactAt: "2026-05-17T11:30:00Z",
  likelyEvolution: "Heat stress calls may increase over the next two hours without outreach and water support.",
  uncertaintyRange: { low: 58, high: 75 },
  synthetic: true,
  agentTraceEventId: "trace_severity_heat_001"
};

assertEqual(assertParses(IncidentSchema, incident, "incident parses").primaryCrisisType, "water_main_burst", "IncidentSchema keeps water-main as crisis type");
assertRejected(IncidentSchema, { ...incident, status: "resolved" }, "IncidentSchema requires resolvedAt when resolved");
assertEqual(assertParses(CrisisClassificationSchema, classification, "classification parses").hypotheses.length, 2, "CrisisClassificationSchema preserves competing hypotheses");
assertRejected(CrisisClassificationSchema, { ...classification, primaryConfidenceLabel: "likely" }, "CrisisClassificationSchema rejects confidence label drift");
assertEqual(assertParses(SeverityAssessmentSchema, severity, "severity parses").severityLevel, "high", "SeverityAssessmentSchema keeps severity separate");
assertRejected(SeverityAssessmentSchema, { ...severity, severityLevel: "critical" }, "SeverityAssessmentSchema rejects severity level drift");

const resource = {
  id: "res_utility_01",
  scenarioRunId: "sr_dg_demo_001",
  resourceType: "utility_crew",
  label: "Utility crew 1",
  homeZoneId: "zone_utility_depot",
  currentZoneId: "zone_g10_service_road",
  status: "assigned",
  capacity: 1,
  etaMinutes: 12,
  lastStatusAt: "2026-05-17T09:03:35Z",
  synthetic: true,
  assignedIncidentId: "inc_g10_water_001",
  assignedAllocationId: "alloc_recovery_utility_01",
  constraints: ["road_access_partial"]
};

const resourceAllocation = {
  id: "alloc_balanced_medical_01",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_006_heat_escalation",
  planId: "plan_balanced_001",
  resourceId: "res_medical_01",
  resourceType: "medical_outreach",
  incidentId: "inc_heat_zone_h_001",
  actionType: "hospital_prepare",
  status: "assigned",
  etaMinutes: 18,
  travelTimeAssumptionMinutes: 18,
  roadAccessAssumption: "Main corridor remains passable.",
  routingEvidenceSignalIds: ["sig_traffic_g10_001"],
  expectedEffect: "Start outreach before heat peak.",
  reason: "Heat vulnerability is time-sensitive.",
  synthetic: true,
  actionLedgerEntryId: "act_assign_medical_001",
  traceEventId: "trace_alloc_decision_001"
};

const allocationPlan = {
  id: "plan_balanced_001",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_006_heat_escalation",
  createdAt: "2026-05-17T09:02:05Z",
  status: "selected",
  strategyLabel: "balanced",
  incidentIds: ["inc_g10_water_001", "inc_heat_zone_h_001"],
  allocationIds: ["alloc_balanced_rescue_01", "alloc_balanced_medical_01"],
  totalScore: 82,
  scoreFactors: {
    impactReductionScore: 78,
    responseTimeScore: 74,
    vulnerabilityCoverageScore: 90,
    resourceScarcityFitScore: 80,
    confidenceRiskManagementScore: 84,
    sideEffectRiskReductionScore: 76,
    roadAccessFeasibilityScore: 70
  },
  rationale: "Split resources because heat vulnerability is time-sensitive while G-10 cause remains uncertain.",
  tradeOffs: ["Does not send both rescue teams to G-10 before verification."],
  synthetic: true,
  agentTraceEventId: "trace_alloc_decision_001"
};

assertEqual(assertParses(ResourceSchema, resource, "resource parses").resourceType, "utility_crew", "ResourceSchema parses resource type");
assertRejected(ResourceSchema, { ...resource, status: "teleported" }, "ResourceSchema rejects unknown resource status");
assertEqual(assertParses(ResourceAllocationSchema, resourceAllocation, "resource allocation parses").routingEvidenceSignalIds.length, 1, "ResourceAllocationSchema keeps routing evidence");
assertRejected(ResourceAllocationSchema, { ...resourceAllocation, etaMinutes: -1 }, "ResourceAllocationSchema rejects negative ETA");
assertEqual(assertParses(AllocationPlanSchema, allocationPlan, "allocation plan parses").strategyLabel, "balanced", "AllocationPlanSchema parses strategy");
assertRejected(AllocationPlanSchema, { ...allocationPlan, scoreFactors: { impactReductionScore: 78 } }, "AllocationPlanSchema requires all score factors");

const stakeholderMessage = {
  id: "msg_utility_001",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_008_mobile_verification",
  incidentId: "inc_g10_water_001",
  stakeholderType: "water_utility",
  channel: "dashboard_note",
  status: "drafted",
  title: "Utility repair escalation for G-10",
  body: "Simulated draft: Field verification indicates visible pipe leakage.",
  createdAt: "2026-05-17T09:03:28Z",
  audienceZoneIds: ["zone_g10_service_road"],
  humanApprovalRequired: false,
  simulated: true,
  synthetic: true,
  actionLedgerEntryId: "act_utility_ticket_001",
  traceEventId: "trace_recovery_001"
};

const publicAlert = {
  id: "alert_g10_corrected_001",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_008_mobile_verification",
  incidentId: "inc_g10_water_001",
  status: "corrected",
  createdAt: "2026-05-17T09:03:30Z",
  audienceZoneIds: ["zone_g10_service_road"],
  crisisType: "water_main_burst",
  severityLevel: "guarded",
  messageTitle: "G-10 water update",
  messageBody: "Simulated draft, not sent: Field verification suggests a water-main burst.",
  recommendedSendAt: "2026-05-17T09:04:00Z",
  sequenceOrder: 2,
  stagingRationale: "Correction targets the affected road first.",
  delayReason: "Lower-risk travel advisory can wait.",
  safetyOverrideApplied: false,
  approvalStateReason: "Command coordinator must approve simulated public correction before release.",
  sideEffectRiskScore: 32,
  humanApprovalRequired: true,
  simulated: true,
  synthetic: true,
  correctionOfAlertId: "alert_g10_stage_001",
  actionLedgerEntryId: "act_alert_correct_001",
  traceEventId: "trace_recovery_001"
};

const actionLedgerEntry = {
  id: "act_release_rescue_001",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_008_mobile_verification",
  incidentId: "inc_g10_water_001",
  actionType: "resource_release",
  status: "released",
  createdAt: "2026-05-17T09:03:29Z",
  createdByAgent: "resource_allocation",
  triggerRef: { type: "FieldVerificationReport", id: "vr_g10_water_001" },
  targetRef: { type: "Resource", id: "res_rescue_02" },
  summary: "Release one rescue team from G-10 after field evidence lowers flood life-safety risk.",
  simulated: true,
  synthetic: true,
  relatedResourceAllocationIds: ["alloc_release_rescue_02"],
  relatedTraceEventIds: ["trace_recovery_001"]
};

assertEqual(assertParses(StakeholderMessageSchema, stakeholderMessage, "stakeholder message parses").simulated, true, "StakeholderMessageSchema requires simulated draft");
assertRejected(StakeholderMessageSchema, { ...stakeholderMessage, simulated: false }, "StakeholderMessageSchema rejects non-simulated messages");
assertEqual(assertParses(PublicAlertSchema, publicAlert, "public alert parses").humanApprovalRequired, true, "PublicAlertSchema requires approval");
assertRejected(PublicAlertSchema, { ...publicAlert, humanApprovalRequired: false }, "PublicAlertSchema rejects public alert without human approval");
assertRejected(PublicAlertSchema, { ...publicAlert, sequenceOrder: 0 }, "PublicAlertSchema rejects sequence order below one");
assertEqual(assertParses(ActionLedgerEntrySchema, actionLedgerEntry, "action ledger parses").triggerRef.type, "FieldVerificationReport", "ActionLedgerEntrySchema keeps object refs");
assertRejected(ActionLedgerEntrySchema, { ...actionLedgerEntry, simulated: false }, "ActionLedgerEntrySchema rejects real-world action claims");

const verificationTask = {
  id: "task_verify_g10_water_001",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_007_utility_clue",
  incidentId: "inc_g10_water_001",
  assignedResourceId: "res_rescue_01",
  assignedResponderId: "resp_field_01",
  status: "assigned",
  createdAt: "2026-05-17T09:02:45Z",
  dueAt: "2026-05-17T09:12:45Z",
  reason: "Flood signals conflict with a utility clue suggesting pipe leakage.",
  triggeredBySignalIds: ["sig_utility_leak_001", "sig_weather_rain_001"],
  requiredEvidence: ["waterDepthCm", "waterSource", "visiblePipeLeakage", "roadBlockageLevel", "locationConfidenceScore", "responderConfidenceScore"],
  questionSet: [
    { field: "visiblePipeLeakage", label: "Visible pipe leakage?", type: "boolean", required: true },
    { field: "waterDepthCm", label: "Estimated water depth in cm", type: "number", required: true }
  ],
  synthetic: true,
  actionLedgerEntryId: "act_verify_task_001",
  traceEventId: "trace_verify_request_001"
};

const verificationReport = {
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
  notes: "Shallow localized water with visible pipe leakage.",
  traceEventId: "trace_report_submit_001",
  actionLedgerEntryId: "act_verify_submit_001"
};

const responderStatusUpdate = {
  id: "rsu_on_scene_001",
  scenarioRunId: "sr_dg_demo_001",
  scenarioStepId: "step_008_mobile_verification",
  taskId: "task_verify_g10_water_001",
  incidentId: "inc_g10_water_001",
  responderId: "resp_field_01",
  fromStatus: "en_route",
  toStatus: "on_scene",
  updatedAt: "2026-05-17T09:03:05Z",
  reason: "Responder reached the G-10 service road verification point.",
  locationConfidenceScore: 86,
  traceEventId: "trace_mobile_status_001",
  synthetic: true,
  actionLedgerEntryId: "act_verify_task_001"
};

assertEqual(assertParses(FieldVerificationTaskSchema, verificationTask, "verification task parses").assignedResponderId, "resp_field_01", "FieldVerificationTaskSchema parses responder id");
assertRejected(FieldVerificationTaskSchema, { ...verificationTask, status: "complete" }, "FieldVerificationTaskSchema rejects non-contract status");
assertEqual(assertParses(FieldVerificationReportSchema, verificationReport, "verification report parses").observations.waterSource, "pipe_leakage", "FieldVerificationReportSchema parses observations");
assertRejected(FieldVerificationReportSchema, { ...verificationReport, observations: { ...verificationReport.observations, waterSource: "sewer" } }, "FieldVerificationReportSchema rejects unknown water source");
const rejectedReport = clone(verificationReport);
rejectedReport.acceptedAsEvidence = true;
rejectedReport.completenessScore = 40;
assertRejected(FieldVerificationReportSchema, rejectedReport, "FieldVerificationReportSchema rejects accepted incomplete evidence");
assertEqual(assertParses(ResponderStatusUpdateSchema, responderStatusUpdate, "responder status update parses").toStatus, "on_scene", "ResponderStatusUpdateSchema parses task status history");
assertRejected(ResponderStatusUpdateSchema, { ...responderStatusUpdate, traceEventId: "run_wrong_001" }, "ResponderStatusUpdateSchema validates trace event id");
