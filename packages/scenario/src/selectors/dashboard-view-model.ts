import type { AgentRun, AgentTraceEvent, AllocationPlan, DashboardViewModel } from "@drainguard/contracts";
import type { FullScenarioFixtureSet } from "../fixtures/fixture-set.js";

const DEFAULT_GENERATED_AT = "2026-05-17T09:04:40Z";

const ids = <T extends { readonly id: string }>(items: readonly T[]): readonly string[] => items.map((item) => item.id);

const latestVisibleStepId = (fixtureSet: FullScenarioFixtureSet): DashboardViewModel["currentStepId"] =>
  fixtureSet.scenarioTimelineEvents.filter((event) => event.visibleInDemo).at(-1)?.scenarioStepId ?? fixtureSet.scenarioRun.stepIds[0];

const currentSelectedPlanId = (fixtureSet: FullScenarioFixtureSet): string => {
  const selectedPlans = fixtureSet.allocationPlans.filter((plan) => plan.status === "selected") as readonly AllocationPlan[];
  return (
    selectedPlans.find((plan) => !plan.supersededByPlanId)?.id ??
    [...selectedPlans].sort((left: AllocationPlan, right: AllocationPlan) => right.createdAt.localeCompare(left.createdAt))[0]?.id ??
    "plan_recovery_001"
  );
};

export const buildDashboardViewModel = (
  fixtureSet: FullScenarioFixtureSet,
  generatedAt: string = DEFAULT_GENERATED_AT
): DashboardViewModel => {
  const selectedPlanId = currentSelectedPlanId(fixtureSet);
  const agentRuns = fixtureSet.agentRuns as readonly AgentRun[];
  const agentTraceEvents = fixtureSet.agentTraceEvents as readonly AgentTraceEvent[];
  const allocationPlans = fixtureSet.allocationPlans as readonly AllocationPlan[];
  const plannedAgentStatuses = Object.fromEntries(agentRuns.map((run) => [run.id, run.status]));
  const hasRawTraceRefs =
    agentRuns.some((run) => Boolean(run.rawTraceRef)) ||
    agentTraceEvents.some((trace) => Boolean(trace.rawTraceRef));

  return {
    scenarioRunId: fixtureSet.scenarioRun.id,
    generatedAt,
    currentStepId: latestVisibleStepId(fixtureSet),
    syntheticDataLabel: fixtureSet.scenarioRun.syntheticDataLabel,
    operations: {
      incidentIds: ids(fixtureSet.incidents),
      activeZoneIds: ids(fixtureSet.zones),
      zoneRiskProfileIds: ids(fixtureSet.zoneRiskProfiles),
      timelineEventIds: ids(fixtureSet.scenarioTimelineEvents),
      visibleTimelineStepIds: fixtureSet.scenarioTimelineEvents.filter((event) => event.visibleInDemo).map((event) => event.scenarioStepId),
      resourceIds: ids(fixtureSet.resources),
      resourceInventorySnapshotIds: ids(fixtureSet.resourceInventorySnapshots),
      resourceAssignmentIds: ids(fixtureSet.resourceAssignments),
      degradedModeEventIds: ids(fixtureSet.degradedModeEvents),
      dataQualityStatusIds: ids(fixtureSet.dataQualityStatuses),
      incidentSummaries: fixtureSet.incidents.map((incident) => ({
        incidentId: incident.id,
        title: incident.title,
        status: incident.status,
        primaryCrisisType: incident.primaryCrisisType,
        zoneId: incident.zoneId,
        currentClassificationId: incident.currentClassificationId,
        currentSeverityAssessmentId: incident.currentSeverityAssessmentId,
        assignedResourceIds: incident.assignedResourceIds
      }))
    },
    decisions: {
      selectedPlanId,
      candidatePlanIds: ids(fixtureSet.allocationPlans),
      candidatePlanScoreIds: ids(fixtureSet.candidatePlanScores),
      resourceAllocationIds: ids(fixtureSet.resourceAllocations),
      publicAlertIds: ids(fixtureSet.publicAlerts),
      stakeholderMessageIds: ids(fixtureSet.stakeholderMessages),
      actionLedgerEntryIds: ids(fixtureSet.actionLedgerEntries),
      selectedStrategyLabel: allocationPlans.find((plan) => plan.id === selectedPlanId)?.strategyLabel,
      simulatedAlertLabel: "Simulated draft, not sent",
      publicAlertsRequireHumanApproval: fixtureSet.publicAlerts.every((alert) => alert.humanApprovalRequired && alert.simulated),
      recoveryActionLedgerEntryIds: fixtureSet.actionLedgerEntries
        .filter((entry) => entry.scenarioStepId === "step_008_mobile_verification")
        .map((entry) => entry.id)
    },
    evidence: {
      simulationResultId: fixtureSet.simulationResults[0]?.id,
      baselineComparisonId: fixtureSet.baselineComparisons[0]?.id,
      traceEventIds: ids(fixtureSet.agentTraceEvents),
      agentRunIds: ids(fixtureSet.agentRuns),
      agentOutputIds: ids(fixtureSet.agentOutputs),
      agentEvidenceState: "planned_non_executed",
      plannedAgentStatuses,
      hasRawTraceRefs,
      simulationOutputIds: fixtureSet.agentOutputs.filter((output) => output.outputType === "simulation").map((output) => output.id),
      baselineOutputIds: fixtureSet.agentOutputs.filter((output) => output.outputType === "baseline").map((output) => output.id),
      robustnessDataQualityStatusIds: ids(fixtureSet.dataQualityStatuses)
    },
    banners: [
      {
        type: "synthetic_data",
        message: fixtureSet.scenarioRun.syntheticDataLabel
      },
      {
        type: "simulated_alerts",
        message: "Public alerts are Simulated draft, not sent and require human approval."
      },
      {
        type: "planned_agent_evidence",
        message: "Agent runs and trace beats are planned linkage fixtures only; no Phase 3+ Antigravity execution or trace export exists."
      },
      ...fixtureSet.degradedModeEvents.map((event) => ({
        type: "degraded_mode",
        message: event.userVisibleMessage,
        degradedModeEventId: event.id,
        traceEventId: event.traceEventId
      }))
    ]
  };
};
