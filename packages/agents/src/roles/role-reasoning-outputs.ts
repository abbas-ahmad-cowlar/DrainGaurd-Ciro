import type {
  AgentName,
  AgentOutputType,
  CrisisType,
  ObjectRef,
  PrefixedId
} from "@drainguard/contracts";

export interface HypothesisContinuity {
  readonly crisisType: CrisisType;
  readonly beforeRef: ObjectRef<"CrisisClassification">;
  readonly afterRef: ObjectRef<"CrisisClassification">;
  readonly confidenceShift: number;
  readonly implication: string;
}

export interface MobileVerificationQualityInput {
  readonly reportStatus?: "submitted" | "accepted" | "delayed" | "unable";
  readonly responderConfidenceScore: number;
  readonly locationConfidenceScore: number;
  readonly completenessScore: number;
  readonly waterSource: "rain_runoff" | "drain_overflow" | "pipe_leakage" | "unknown" | "mixed";
  readonly visiblePipeLeakage: boolean;
  readonly simulatedPhotoAttached: boolean;
  readonly contradictoryEvidence?: boolean;
}

export interface MobileVerificationQualityResult {
  readonly accepted: boolean;
  readonly checks: readonly string[];
  readonly rejectionReasons: readonly string[];
}

export interface MobileRecoveryGateOutcome {
  readonly acceptedBeforeRecovery: boolean;
  readonly qualityChecks: readonly string[];
  readonly rejectionReasons: readonly string[];
  readonly recoveryTraceEventIds: readonly PrefixedId<"agentTraceEvent">[];
  readonly recoveryActionLedgerEntryIds: readonly PrefixedId<"actionLedgerEntry">[];
  readonly reclassificationRefs: readonly ObjectRef<"CrisisClassification">[];
}

export interface RoleReasoningOutput {
  readonly id: string;
  readonly agentName: AgentName;
  readonly outputType: AgentOutputType;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly summary: string;
  readonly reasoning: string;
  readonly linkedRefs: readonly ObjectRef[];
  readonly traceEventIds: readonly PrefixedId<"agentTraceEvent">[];
  readonly actionLedgerEntryIds: readonly PrefixedId<"actionLedgerEntry">[];
  readonly hypothesisContinuity?: readonly HypothesisContinuity[];
  readonly mobileVerificationGate?: {
    readonly acceptedBeforeRecovery: boolean;
    readonly qualityChecks: readonly string[];
    readonly recoveryTraceEventId: PrefixedId<"agentTraceEvent">;
  };
}

const ref = <TType extends ObjectRef["type"]>(type: TType, id: ObjectRef<TType>["id"]): ObjectRef<TType> =>
  Object.freeze({ type, id });

const freeze = <T>(value: T): Readonly<T> => Object.freeze(value);

export const evaluateMobileVerificationQuality = (
  input: MobileVerificationQualityInput
): MobileVerificationQualityResult => {
  const reportStatus = input.reportStatus ?? "submitted";
  const checks = [
    "reportStatus is accepted",
    "completenessScore >= 70",
    "responderConfidenceScore >= 80",
    "locationConfidenceScore >= 75",
    "waterSource is pipe_leakage",
    "visiblePipeLeakage is true",
    "simulatedPhotoAttached is true",
    "contradictoryEvidence is false"
  ];
  const rejectionReasons = [
    ...(reportStatus === "accepted" ? [] : [`Report status ${reportStatus} is not accepted for recovery.`]),
    ...(input.completenessScore >= 70 ? [] : ["Report completeness is below the recovery threshold."]),
    ...(input.responderConfidenceScore >= 80 ? [] : ["Responder confidence is below the recovery threshold."]),
    ...(input.locationConfidenceScore >= 75 ? [] : ["Location confidence is below the recovery threshold."]),
    ...(input.waterSource === "pipe_leakage" ? [] : ["Observed water source does not support pipe leakage."]),
    ...(input.visiblePipeLeakage ? [] : ["Visible pipe leakage was not observed."]),
    ...(input.simulatedPhotoAttached ? [] : ["Simulated photo metadata flag is missing."]),
    ...(input.contradictoryEvidence ? ["Report contains contradictory evidence and requires more verification."] : [])
  ];

  return freeze({
    accepted: rejectionReasons.length === 0,
    checks: Object.freeze(checks),
    rejectionReasons: Object.freeze(rejectionReasons)
  });
};

export const buildMobileRecoveryGateOutcome = (
  input: MobileVerificationQualityInput
): MobileRecoveryGateOutcome => {
  const quality = evaluateMobileVerificationQuality(input);

  if (!quality.accepted) {
    return freeze({
      acceptedBeforeRecovery: false,
      qualityChecks: quality.checks,
      rejectionReasons: quality.rejectionReasons,
      recoveryTraceEventIds: Object.freeze([]),
      recoveryActionLedgerEntryIds: Object.freeze([]),
      reclassificationRefs: Object.freeze([])
    });
  }

  return freeze({
    acceptedBeforeRecovery: true,
    qualityChecks: quality.checks,
    rejectionReasons: Object.freeze([]),
    recoveryTraceEventIds: Object.freeze(["trace_recovery_001"]),
    recoveryActionLedgerEntryIds: Object.freeze([
      "act_utility_ticket_001",
      "act_release_rescue_001",
      "act_reassign_utility_001",
      "act_alert_correct_001"
    ]),
    reclassificationRefs: Object.freeze([ref("CrisisClassification", "cls_g10_water_003")])
  });
};

export const buildSignalFusionReasoningOutput = (): RoleReasoningOutput =>
  freeze({
    id: "reason_signal_fusion_g10_water_001",
    agentName: "signal_fusion",
    outputType: "signal_fusion",
    scenarioStepId: "step_002_social_cluster",
    summary: "Signal Fusion clusters the G-10 water reports and preserves data-quality caveats.",
    reasoning:
      "The G-10 social water reports are fused into clu_g10_water_001, but duplicate and low-location-confidence robustness refs stay linked so downstream confidence is not inflated.",
    linkedRefs: Object.freeze([
      ref("Signal", "sig_g10_social_001"),
      ref("Signal", "sig_g10_social_002"),
      ref("Signal", "sig_r01_social_duplicate_001"),
      ref("SignalCluster", "clu_g10_water_001"),
      ref("SignalCluster", "clu_g10_duplicate_001"),
      ref("Incident", "inc_g10_water_001"),
      ref("DataQualityStatus", "dqs_r01_duplicate_social_001"),
      ref("DataQualityStatus", "dqs_r02_low_location_001")
    ]),
    traceEventIds: Object.freeze(["trace_signal_fusion_001", "trace_duplicate_downweight_001", "trace_low_location_001"]),
    actionLedgerEntryIds: Object.freeze([])
  });

export const buildClassificationConfidenceReasoningOutput = (): RoleReasoningOutput =>
  freeze({
    id: "reason_classification_competing_hypotheses_001",
    agentName: "classification_confidence",
    outputType: "classification",
    scenarioStepId: "step_008_mobile_verification",
    summary: "Classification preserves flood versus water-main hypotheses through verification.",
    reasoning:
      "Before verification, cls_g10_water_002 keeps urban_flood probable while water_main_burst is also probable from the utility clue; after accepted field evidence, cls_g10_water_003 lowers flood confidence and confirms the water-main hypothesis without deleting history.",
    linkedRefs: Object.freeze([
      ref("CrisisClassification", "cls_g10_water_002"),
      ref("CrisisClassification", "cls_g10_water_003"),
      ref("Signal", "sig_utility_leak_001"),
      ref("Signal", "sig_field_verify_001"),
      ref("FieldVerificationReport", "vr_g10_water_001")
    ]),
    traceEventIds: Object.freeze(["trace_verify_request_001", "trace_recovery_001"]),
    actionLedgerEntryIds: Object.freeze(["act_verify_submit_001"]),
    hypothesisContinuity: Object.freeze([
      {
        crisisType: "urban_flood",
        beforeRef: ref("CrisisClassification", "cls_g10_water_002"),
        afterRef: ref("CrisisClassification", "cls_g10_water_003"),
        confidenceShift: -26,
        implication: "Flood framing is narrowed rather than erased because water accumulation remains real."
      },
      {
        crisisType: "water_main_burst",
        beforeRef: ref("CrisisClassification", "cls_g10_water_002"),
        afterRef: ref("CrisisClassification", "cls_g10_water_003"),
        confidenceShift: 26,
        implication: "Utility repair becomes primary after accepted pipe-leakage evidence."
      }
    ])
  });

export const buildSeverityEvolutionReasoningOutput = (): RoleReasoningOutput =>
  freeze({
    id: "reason_severity_heat_vulnerability_001",
    agentName: "severity_evolution",
    outputType: "severity",
    scenarioStepId: "step_006_heat_escalation",
    summary: "Severity treats heat as a high-severity vulnerable-population incident.",
    reasoning:
      "sev_heat_zone_h_001 is high severity because heat index and aggregate vulnerability raise the vulnerable-population implication; G-10 road impact remains high before recovery, but severity stays separate from classification confidence.",
    linkedRefs: Object.freeze([
      ref("SeverityAssessment", "sev_g10_water_001"),
      ref("SeverityAssessment", "sev_heat_zone_h_001"),
      ref("Signal", "sig_heat_index_001"),
      ref("Signal", "sig_heat_vulnerability_001"),
      ref("Incident", "inc_heat_zone_h_001")
    ]),
    traceEventIds: Object.freeze(["trace_severity_water_001", "trace_severity_heat_001"]),
    actionLedgerEntryIds: Object.freeze([])
  });

export const buildResourceAllocationReasoningOutput = (): RoleReasoningOutput =>
  freeze({
    id: "reason_resource_allocation_tradeoff_001",
    agentName: "resource_allocation",
    outputType: "allocation",
    scenarioStepId: "step_006_heat_escalation",
    summary: "Resource Allocation chooses the balanced plan before recovery and utility-focused plan after verification.",
    reasoning:
      "The plan_balanced_001 trade-off keeps one G-10 rescue/traffic posture while protecting medical outreach and water support for heat; plan_recovery_001 then releases flood-oriented rescue and makes utility repair primary without stealing heat resources.",
    linkedRefs: Object.freeze([
      ref("AllocationPlan", "plan_flood_heavy_001"),
      ref("AllocationPlan", "plan_balanced_001"),
      ref("AllocationPlan", "plan_recovery_001"),
      ref("ResourceAllocation", "alloc_balanced_medical_01"),
      ref("ResourceAllocation", "alloc_recovery_utility_01"),
      ref("CandidatePlanScore", "cps_balanced_001"),
      ref("CandidatePlanScore", "cps_recovery_001")
    ]),
    traceEventIds: Object.freeze(["trace_allocation_decision_001", "trace_recovery_001"]),
    actionLedgerEntryIds: Object.freeze([
      "act_balanced_plan_select_001",
      "act_assign_medical_001",
      "act_release_rescue_001",
      "act_reassign_utility_001"
    ])
  });

export const buildCommunicationAlertReasoningOutput = (): RoleReasoningOutput =>
  freeze({
    id: "reason_communication_alert_sequence_001",
    agentName: "communication_alerting",
    outputType: "alert_sequence",
    scenarioStepId: "step_008_mobile_verification",
    summary: "Communication stages simulated alerts and corrects G-10 copy after verification.",
    reasoning:
      "The staged G-10 and heat drafts remain simulated and under human approval; after accepted field evidence, the alert sequence corrects broad flood wording to localized water-main guidance while preserving safety boundaries.",
    linkedRefs: Object.freeze([
      ref("PublicAlert", "alert_heat_stage_001"),
      ref("PublicAlert", "alert_g10_stage_001"),
      ref("PublicAlert", "alert_g10_corrected_001"),
      ref("StakeholderMessage", "msg_public_g10_stage_001"),
      ref("StakeholderMessage", "msg_public_g10_corrected_001"),
      ref("StakeholderMessage", "msg_utility_001")
    ]),
    traceEventIds: Object.freeze(["trace_alert_sequence_001", "trace_recovery_001"]),
    actionLedgerEntryIds: Object.freeze(["act_alert_g10_stage_001", "act_alert_correct_001", "act_retract_old_flood_alert_001"])
  });

export const buildVerificationRecoveryRobustnessReasoningOutput = (): RoleReasoningOutput => {
  const acceptedQuality = evaluateMobileVerificationQuality({
    reportStatus: "accepted",
    responderConfidenceScore: 92,
    locationConfidenceScore: 88,
    completenessScore: 96,
    waterSource: "pipe_leakage",
    visiblePipeLeakage: true,
    simulatedPhotoAttached: true
  });

  return freeze({
    id: "reason_verification_recovery_robustness_001",
    agentName: "verification_recovery_robustness",
    outputType: "recovery",
    scenarioStepId: "step_008_mobile_verification",
    summary: "Verification gates recovery on accepted mobile evidence and records degraded fallback.",
    reasoning:
      "The accepted quality gate for vr_g10_water_001 happens before recovery: complete pipe-leakage evidence creates the recovery/reclassification path, while stale traffic degraded fallback and duplicate/low-location robustness events keep uncertainty visible instead of overclaiming certainty.",
    linkedRefs: Object.freeze([
      ref("FieldVerificationTask", "task_verify_g10_water_001"),
      ref("ResponderStatusUpdate", "rsu_on_scene_001"),
      ref("FieldVerificationReport", "vr_g10_water_001"),
      ref("CrisisClassification", "cls_g10_water_003"),
      ref("DegradedModeEvent", "deg_traffic_stale_001"),
      ref("DataQualityStatus", "dqs_traffic_stale_001"),
      ref("DataQualityStatus", "dqs_r01_duplicate_social_001"),
      ref("DataQualityStatus", "dqs_r02_low_location_001")
    ]),
    traceEventIds: Object.freeze([
      "trace_verify_request_001",
      "trace_report_submit_001",
      "trace_recovery_001",
      "trace_degraded_traffic_001",
      "trace_duplicate_downweight_001",
      "trace_low_location_001"
    ]),
    actionLedgerEntryIds: Object.freeze([
      "act_verify_task_001",
      "act_verify_submit_001",
      "act_utility_ticket_001",
      "act_degraded_fallback_001"
    ]),
    mobileVerificationGate: freeze({
      acceptedBeforeRecovery: acceptedQuality.accepted,
      qualityChecks: acceptedQuality.checks,
      recoveryTraceEventId: "trace_recovery_001"
    })
  });
};

export const buildAllRoleReasoningOutputs = (): readonly RoleReasoningOutput[] =>
  Object.freeze([
    buildSignalFusionReasoningOutput(),
    buildClassificationConfidenceReasoningOutput(),
    buildSeverityEvolutionReasoningOutput(),
    buildResourceAllocationReasoningOutput(),
    buildCommunicationAlertReasoningOutput(),
    buildVerificationRecoveryRobustnessReasoningOutput()
  ]);
