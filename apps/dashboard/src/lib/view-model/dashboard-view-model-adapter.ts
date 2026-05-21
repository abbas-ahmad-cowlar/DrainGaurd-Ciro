import type {
  ActionLedgerEntry,
  AgentOutput,
  AgentRun,
  AgentTraceEvent,
  AllocationPlan,
  BaselineComparison,
  CandidatePlanScore,
  CrisisClassification,
  DataQualityStatus,
  DashboardViewModel,
  DegradedModeEvent,
  FieldVerificationReport,
  Incident,
  ObjectRef,
  PrefixedId,
  PublicAlert,
  Resource,
  ResourceAllocation,
  ResourceAssignment,
  ResourceInventorySnapshot,
  ScenarioTimelineEvent,
  SeverityAssessment,
  Signal,
  SignalCluster,
  SimulationResult,
  StakeholderMessage,
  Zone,
  ZoneRiskProfile
} from "@drainguard/contracts";
import {
  actionLedgerFixtures,
  agentOutputFixtures,
  agentRunFixtures,
  agentTraceEventFixtures,
  allocationPlanFixtures,
  baselineComparisonFixtures,
  candidatePlanScoreFixtures,
  buildDashboardViewModel,
  classificationFixtures,
  dataQualityStatusFixtures,
  degradedModeEventFixtures,
  fieldVerificationReportFixtures,
  fullScenarioFixtureSet,
  incidentFixtures,
  publicAlertFixtures,
  resourceAllocationFixtures,
  resourceAssignmentFixtures,
  resourceFixtures,
  resourceInventorySnapshots,
  scenarioTimelineEvents,
  severityFixtures,
  signalClusterFixtures,
  signalFixtures,
  simulationResultFixtures,
  stakeholderMessageFixtures,
  zoneFixtures,
  zoneRiskProfileFixtures
} from "@drainguard/scenario";
import {
  buildPhase6SimulationBaselineOutcomes,
  type Phase6SimulationBaselineOutcomes
} from "@drainguard/agents/simulation";

export type DashboardPrimaryViewId = "operations" | "decisions" | "evidence";

export interface AgentTraceTimeline {
  readonly agentRuns: readonly AgentRun[];
  readonly agentOutputs: readonly AgentOutput[];
  readonly traceEvents: readonly AgentTraceEvent[];
  readonly actionLedgerEntries: readonly ActionLedgerEntry[];
}

export type EvidenceFeedSlot =
  | "trace_timeline"
  | "allocation"
  | "simulation"
  | "baseline"
  | "secondary_robustness";

export interface EvidenceFeedItem {
  readonly slot: EvidenceFeedSlot;
  readonly label: string;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly refs: readonly ObjectRef[];
  readonly traceEventIds: readonly PrefixedId<"agentTraceEvent">[];
  readonly actionLedgerEntryIds: readonly PrefixedId<"actionLedgerEntry">[];
}

export interface EvidenceFeed {
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly audience: "dashboard";
  readonly items: readonly EvidenceFeedItem[];
  readonly synthetic: true;
}

const freezeArray = <T>(values: readonly T[]): readonly T[] => Object.freeze([...values]);

const compareTraceEvents = (left: AgentTraceEvent, right: AgentTraceEvent): number => {
  const timeCompare = Date.parse(left.occurredAt) - Date.parse(right.occurredAt);
  return timeCompare !== 0 ? timeCompare : left.id.localeCompare(right.id);
};

export const createDashboardTraceTimeline = (input: AgentTraceTimeline): AgentTraceTimeline =>
  Object.freeze({
    agentRuns: freezeArray(input.agentRuns),
    agentOutputs: freezeArray(input.agentOutputs),
    traceEvents: freezeArray([...input.traceEvents].sort(compareTraceEvents)),
    actionLedgerEntries: freezeArray(input.actionLedgerEntries)
  });

const ref = <TType extends ObjectRef["type"]>(type: TType, id: ObjectRef<TType>["id"]): ObjectRef<TType> =>
  Object.freeze({ type, id });

const traceIdsForRefs = (
  timeline: AgentTraceTimeline,
  refs: readonly ObjectRef[]
): readonly PrefixedId<"agentTraceEvent">[] => {
  const refKeys = new Set(refs.map((item) => `${item.type}:${item.id}`));
  return Object.freeze(
    timeline.traceEvents
      .filter((event) => event.outputObjectRefs.some((item) => refKeys.has(`${item.type}:${item.id}`)))
      .map((event) => event.id)
  );
};

const actionIdsForTraceIds = (
  timeline: AgentTraceTimeline,
  traceEventIds: readonly PrefixedId<"agentTraceEvent">[]
): readonly PrefixedId<"actionLedgerEntry">[] => {
  const traceIdSet = new Set(traceEventIds);
  const ids = timeline.traceEvents
    .filter((event) => traceIdSet.has(event.id))
    .flatMap((event) => event.actionLedgerEntryIds ?? []);

  return Object.freeze([...new Set(ids)]);
};

const evidenceFeedItem = (
  timeline: AgentTraceTimeline,
  slot: EvidenceFeedSlot,
  label: string,
  scenarioStepId: PrefixedId<"scenarioStep">,
  refs: readonly ObjectRef[],
  fallbackTraceIds: readonly PrefixedId<"agentTraceEvent">[] = []
): EvidenceFeedItem => {
  const traceEventIds = traceIdsForRefs(timeline, refs);
  const effectiveTraceIds = traceEventIds.length > 0 ? traceEventIds : fallbackTraceIds;

  return Object.freeze({
    slot,
    label,
    scenarioStepId,
    refs: Object.freeze([...refs]),
    traceEventIds: Object.freeze([...effectiveTraceIds]),
    actionLedgerEntryIds: actionIdsForTraceIds(timeline, effectiveTraceIds)
  });
};

export const selectDashboardEvidenceFeed = (timeline: AgentTraceTimeline): EvidenceFeed =>
  Object.freeze({
    scenarioRunId: timeline.traceEvents[0]?.scenarioRunId ?? "sr_dg_demo_001",
    audience: "dashboard" as const,
    items: Object.freeze([
      evidenceFeedItem(
        timeline,
        "trace_timeline",
        "Scenario-bounded agent trace timeline",
        "step_011_baseline_compare",
        [
          ref("AgentTraceEvent", "trace_signal_fusion_001"),
          ref("AgentTraceEvent", "trace_allocation_decision_001"),
          ref("AgentTraceEvent", "trace_recovery_001"),
          ref("AgentTraceEvent", "trace_degraded_traffic_001")
        ],
        timeline.traceEvents.map((event) => event.id)
      ),
      evidenceFeedItem(
        timeline,
        "allocation",
        "Candidate and selected allocation refs",
        "step_006_heat_escalation",
        [
          ref("AllocationPlan", "plan_flood_heavy_001"),
          ref("AllocationPlan", "plan_balanced_001"),
          ref("AllocationPlan", "plan_recovery_001"),
          ref("ActionLedgerEntry", "act_balanced_plan_select_001")
        ],
        ["trace_allocation_decision_001", "trace_recovery_001"]
      ),
      evidenceFeedItem(
        timeline,
        "simulation",
        "Before/after simulation refs",
        "step_010_simulation_update",
        [ref("SimulationResult", "sim_phase6_after_recovery_001"), ref("AgentOutput", "out_simulation_001")],
        ["trace_simulation_001"]
      ),
      evidenceFeedItem(
        timeline,
        "baseline",
        "Same-input baseline comparison refs",
        "step_011_baseline_compare",
        [ref("BaselineComparison", "base_phase6_rule_vs_dg_001"), ref("AgentOutput", "out_baseline_001")],
        ["trace_baseline_001"]
      ),
      evidenceFeedItem(
        timeline,
        "secondary_robustness",
        "Secondary robustness refs",
        "step_r01_duplicate_social_downweight",
        [
          ref("DataQualityStatus", "dqs_r01_duplicate_social_001"),
          ref("DataQualityStatus", "dqs_r02_low_location_001"),
          ref("DegradedModeEvent", "deg_r03_rate_limit_001")
        ],
        ["trace_duplicate_downweight_001", "trace_low_location_001", "trace_rate_limit_fallback_001"]
      )
    ]),
    synthetic: true as const
  });

export interface DashboardPrimaryView {
  readonly id: DashboardPrimaryViewId;
  readonly label: "Operations" | "Decisions" | "Evidence";
  readonly purpose: string;
}

export const DASHBOARD_PRIMARY_VIEWS = Object.freeze([
  {
    id: "operations",
    label: "Operations",
    purpose: "Scenario state, incidents, resources, and data quality."
  },
  {
    id: "decisions",
    label: "Decisions",
    purpose: "Allocation, alerts, stakeholder drafts, and action refs."
  },
  {
    id: "evidence",
    label: "Evidence",
    purpose: "Signals, decision trail, simulations, and robustness checks."
  }
] as const satisfies readonly DashboardPrimaryView[]);

export interface DashboardEvidenceLabels {
  readonly syntheticDataLabel: string;
  readonly simulatedDraftLabel: "Simulated draft, not sent";
  readonly humanApprovalLabel: "Human approval required";
  readonly antigravityEvidenceLabel: string;
}

export const PHASE6_GEMINI_PROVENANCE_REF =
  "evidence/traces/phase7_gemini_provenance_capture_20260519T171412Z.json";

export const PHASE6_GEMINI_PROVENANCE_LABEL =
  "Demo mode: synthetic signals only; no real alerts are sent. Mobile verification drives the replan.";

export type MobileCausalityStatus =
  | "blocked_until_mobile_verification"
  | "accepted_mobile_verification"
  | "captured_replay_backup"
  | "limited_verification_no_recovery";

export interface MobileCausalityGuardrail {
  readonly status: MobileCausalityStatus;
  readonly scenarioStepId?: "step_008_mobile_verification";
  readonly fieldVerificationReportId?: "vr_g10_water_001";
  readonly postSubmitResultRef?: "evidence/demo/phase4_mobile_responder_evidence.md#mobile-verification-coverage";
  readonly provenanceLabel?: "live_mobile_verification" | "captured_mobile_replay_backup";
  readonly liveDashboardOriginated: false;
  readonly summary: string;
}

export interface DashboardReadModel {
  readonly viewModel: DashboardViewModel;
  readonly traceTimeline: AgentTraceTimeline;
  readonly evidenceFeed: EvidenceFeed;
  readonly primaryViews: readonly DashboardPrimaryView[];
  readonly labels: DashboardEvidenceLabels;
  readonly mobileCausality: MobileCausalityGuardrail;
}

export type MobileVerificationQuality = "accepted" | "weak" | "failed" | "incomplete";

export interface DashboardOperationsData {
  readonly incidents: readonly Incident[];
  readonly classifications: readonly CrisisClassification[];
  readonly severityAssessments: readonly SeverityAssessment[];
  readonly zones: readonly Zone[];
  readonly zoneRiskProfiles: readonly ZoneRiskProfile[];
  readonly resources: readonly Resource[];
  readonly resourceInventorySnapshots: readonly ResourceInventorySnapshot[];
  readonly resourceAssignments: readonly ResourceAssignment[];
  readonly allocationPlans: readonly AllocationPlan[];
  readonly degradedModeEvents: readonly DegradedModeEvent[];
  readonly dataQualityStatuses: readonly DataQualityStatus[];
  readonly actionLedgerEntries: readonly ActionLedgerEntry[];
  readonly scenarioTimelineEvents: readonly ScenarioTimelineEvent[];
  readonly signals: readonly Signal[];
  readonly agentTraceEvents: readonly AgentTraceEvent[];
}

export const createDashboardOperationsData = (): DashboardOperationsData =>
  Object.freeze({
    incidents: incidentFixtures as readonly Incident[],
    classifications: classificationFixtures as readonly CrisisClassification[],
    severityAssessments: severityFixtures as readonly SeverityAssessment[],
    zones: zoneFixtures as readonly Zone[],
    zoneRiskProfiles: zoneRiskProfileFixtures as readonly ZoneRiskProfile[],
    resources: resourceFixtures as readonly Resource[],
    resourceInventorySnapshots: resourceInventorySnapshots as readonly ResourceInventorySnapshot[],
    resourceAssignments: resourceAssignmentFixtures as readonly ResourceAssignment[],
    allocationPlans: allocationPlanFixtures as readonly AllocationPlan[],
    degradedModeEvents: degradedModeEventFixtures as readonly DegradedModeEvent[],
    dataQualityStatuses: dataQualityStatusFixtures as readonly DataQualityStatus[],
    actionLedgerEntries: actionLedgerFixtures as readonly ActionLedgerEntry[],
    scenarioTimelineEvents: scenarioTimelineEvents as readonly ScenarioTimelineEvent[],
    signals: signalFixtures as readonly Signal[],
    agentTraceEvents: agentTraceEventFixtures as readonly AgentTraceEvent[]
  });

export interface DashboardDecisionsData {
  readonly incidents: readonly Incident[];
  readonly classifications: readonly CrisisClassification[];
  readonly severityAssessments: readonly SeverityAssessment[];
  readonly resources: readonly Resource[];
  readonly resourceInventorySnapshots: readonly ResourceInventorySnapshot[];
  readonly resourceAllocations: readonly ResourceAllocation[];
  readonly resourceAssignments: readonly ResourceAssignment[];
  readonly allocationPlans: readonly AllocationPlan[];
  readonly candidatePlanScores: readonly CandidatePlanScore[];
  readonly publicAlerts: readonly PublicAlert[];
  readonly stakeholderMessages: readonly StakeholderMessage[];
  readonly actionLedgerEntries: readonly ActionLedgerEntry[];
  readonly signals: readonly Signal[];
  readonly agentTraceEvents: readonly AgentTraceEvent[];
}

export const createDashboardDecisionsData = (): DashboardDecisionsData =>
  Object.freeze({
    incidents: incidentFixtures as readonly Incident[],
    classifications: classificationFixtures as readonly CrisisClassification[],
    severityAssessments: severityFixtures as readonly SeverityAssessment[],
    resources: resourceFixtures as readonly Resource[],
    resourceInventorySnapshots: resourceInventorySnapshots as readonly ResourceInventorySnapshot[],
    resourceAllocations: resourceAllocationFixtures as readonly ResourceAllocation[],
    resourceAssignments: resourceAssignmentFixtures as readonly ResourceAssignment[],
    allocationPlans: allocationPlanFixtures as readonly AllocationPlan[],
    candidatePlanScores: candidatePlanScoreFixtures as readonly CandidatePlanScore[],
    publicAlerts: publicAlertFixtures as readonly PublicAlert[],
    stakeholderMessages: stakeholderMessageFixtures as readonly StakeholderMessage[],
    actionLedgerEntries: actionLedgerFixtures as readonly ActionLedgerEntry[],
    signals: signalFixtures as readonly Signal[],
    agentTraceEvents: agentTraceEventFixtures as readonly AgentTraceEvent[]
  });

export interface DashboardEvidenceData {
  readonly agentRuns: readonly AgentRun[];
  readonly agentOutputs: readonly AgentOutput[];
  readonly agentTraceEvents: readonly AgentTraceEvent[];
  readonly actionLedgerEntries: readonly ActionLedgerEntry[];
  readonly signals: readonly Signal[];
  readonly signalClusters: readonly SignalCluster[];
  readonly classifications: readonly CrisisClassification[];
  readonly fieldVerificationReports: readonly FieldVerificationReport[];
  readonly publicAlerts: readonly PublicAlert[];
  readonly stakeholderMessages: readonly StakeholderMessage[];
  readonly dataQualityStatuses: readonly DataQualityStatus[];
  readonly degradedModeEvents: readonly DegradedModeEvent[];
  readonly simulationResults: readonly SimulationResult[];
  readonly baselineComparisons: readonly BaselineComparison[];
  readonly phase6Outcomes: Phase6SimulationBaselineOutcomes;
}

export const createDashboardEvidenceData = (): DashboardEvidenceData =>
  Object.freeze({
    agentRuns: agentRunFixtures as readonly AgentRun[],
    agentOutputs: agentOutputFixtures as readonly AgentOutput[],
    agentTraceEvents: agentTraceEventFixtures as readonly AgentTraceEvent[],
    actionLedgerEntries: actionLedgerFixtures as readonly ActionLedgerEntry[],
    signals: signalFixtures as readonly Signal[],
    signalClusters: signalClusterFixtures as readonly SignalCluster[],
    classifications: classificationFixtures as readonly CrisisClassification[],
    fieldVerificationReports: fieldVerificationReportFixtures as readonly FieldVerificationReport[],
    publicAlerts: publicAlertFixtures as readonly PublicAlert[],
    stakeholderMessages: stakeholderMessageFixtures as readonly StakeholderMessage[],
    dataQualityStatuses: dataQualityStatusFixtures as readonly DataQualityStatus[],
    degradedModeEvents: degradedModeEventFixtures as readonly DegradedModeEvent[],
    simulationResults: simulationResultFixtures as readonly SimulationResult[],
    baselineComparisons: baselineComparisonFixtures as readonly BaselineComparison[],
    phase6Outcomes: buildPhase6SimulationBaselineOutcomes()
  });

export const createPlannedDashboardTraceTimeline = (): AgentTraceTimeline =>
  createDashboardTraceTimeline({
    agentRuns: agentRunFixtures as readonly AgentRun[],
    agentOutputs: agentOutputFixtures as readonly AgentOutput[],
    traceEvents: agentTraceEventFixtures as readonly AgentTraceEvent[],
    actionLedgerEntries: actionLedgerFixtures as readonly ActionLedgerEntry[]
  });

export const evaluateMobileCausalityGuardrail = (
  completedStepIds: readonly string[],
  provenance?: "captured_mobile_replay_backup",
  verificationQuality: MobileVerificationQuality = "accepted"
): MobileCausalityGuardrail => {
  const hasAcceptedVerificationStep = completedStepIds.includes("step_008_mobile_verification");

  if (!hasAcceptedVerificationStep) {
    return Object.freeze({
      status: "blocked_until_mobile_verification" as const,
      liveDashboardOriginated: false as const,
      summary: "Waiting for accepted mobile verification before changing the plan."
    });
  }

  if (verificationQuality !== "accepted") {
    return Object.freeze({
      status: "limited_verification_no_recovery" as const,
      scenarioStepId: "step_008_mobile_verification" as const,
      liveDashboardOriginated: false as const,
      summary: "Weak, failed, or incomplete verification keeps recovery limited."
    });
  }

  const base = {
    scenarioStepId: "step_008_mobile_verification" as const,
    fieldVerificationReportId: "vr_g10_water_001" as const,
    postSubmitResultRef: "evidence/demo/phase4_mobile_responder_evidence.md#mobile-verification-coverage" as const,
    liveDashboardOriginated: false as const
  };

  if (provenance === "captured_mobile_replay_backup") {
    return Object.freeze({
      ...base,
      status: "captured_replay_backup" as const,
      provenanceLabel: "captured_mobile_replay_backup" as const,
      summary: "Mobile verification is accepted for this demo replay; the dashboard is showing the resulting replan."
    });
  }

  return Object.freeze({
    ...base,
    status: "accepted_mobile_verification" as const,
    provenanceLabel: "live_mobile_verification" as const,
    summary: "Accepted mobile verification unlocks the main dashboard recovery display."
  });
};

export const createDashboardReadModel = (
  viewModel: DashboardViewModel,
  traceTimeline: AgentTraceTimeline,
  completedStepIds: readonly PrefixedId<"scenarioStep">[] = ["step_008_mobile_verification"],
  replayProvenance?: "captured_mobile_replay_backup"
): DashboardReadModel => {
  const evidenceFeed = selectDashboardEvidenceFeed(traceTimeline);

  return Object.freeze({
    viewModel,
    traceTimeline,
    evidenceFeed,
    primaryViews: DASHBOARD_PRIMARY_VIEWS,
    labels: Object.freeze({
      syntheticDataLabel: viewModel.syntheticDataLabel,
      simulatedDraftLabel: "Simulated draft, not sent" as const,
      humanApprovalLabel: "Human approval required" as const,
      antigravityEvidenceLabel: PHASE6_GEMINI_PROVENANCE_LABEL
    }),
    mobileCausality: evaluateMobileCausalityGuardrail(completedStepIds, replayProvenance)
  });
};

export const createDefaultDashboardReadModel = (): DashboardReadModel =>
  createDashboardReadModel(buildDashboardViewModel(fullScenarioFixtureSet), createPlannedDashboardTraceTimeline());
