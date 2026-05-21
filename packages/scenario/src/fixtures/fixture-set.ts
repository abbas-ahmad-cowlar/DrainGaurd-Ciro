import { validateFixtureSet, type ContractFixtureCollections, type ValidationResult } from "@drainguard/contracts";
import { actionLedgerFixtures } from "./action-ledger.js";
import { agentOutputFixtures, agentRunFixtures, agentTraceEventFixtures } from "./agent-evidence-plan.js";
import { allocationPlanFixtures, candidatePlanScoreFixtures, resourceAllocationFixtures } from "./allocations.js";
import { baselineComparisonFixtures, simulationResultFixtures } from "./simulation-baseline.js";
import { canonicalScenarioRun } from "./scenario-run.js";
import { classificationFixtures } from "./classifications.js";
import { dataQualityStatusFixtures, degradedModeEventFixtures } from "./degraded-data-quality.js";
import { fieldVerificationReportFixtures, fieldVerificationTaskFixtures, responderStatusUpdateFixtures } from "./verification.js";
import { incidentFixtures } from "./incidents.js";
import { publicAlertFixtures, stakeholderMessageFixtures } from "./communications.js";
import { resourceAssignmentFixtures } from "./resource-assignments.js";
import { resourceFixtures, resourceInventorySnapshots } from "./resources.js";
import { scenarioStepRegistry, scenarioTimelineEvents } from "./scenario-steps.js";
import { severityFixtures } from "./severity.js";
import { signalClusterFixtures } from "./signal-clusters.js";
import { signalFixtures } from "./signals.js";
import { zoneFixtures, zoneRiskProfileFixtures } from "./zones.js";

const freezeDeep = <T>(value: T): T => {
  if (typeof value !== "object" || value === null || Object.isFrozen(value)) {
    return value;
  }

  for (const key of Object.keys(value as Record<string, unknown>)) {
    freezeDeep((value as Record<string, unknown>)[key]);
  }

  return Object.freeze(value);
};

export const fullScenarioFixtureSet = freezeDeep({
  scenarioRun: canonicalScenarioRun,
  scenarioStepRegistry,
  scenarioTimelineEvents,
  signals: signalFixtures,
  signalClusters: signalClusterFixtures,
  incidents: incidentFixtures,
  classifications: classificationFixtures,
  severityAssessments: severityFixtures,
  resources: resourceFixtures,
  resourceInventorySnapshots,
  resourceAllocations: resourceAllocationFixtures,
  allocationPlans: allocationPlanFixtures,
  resourceAssignments: resourceAssignmentFixtures,
  candidatePlanScores: candidatePlanScoreFixtures,
  stakeholderMessages: stakeholderMessageFixtures,
  publicAlerts: publicAlertFixtures,
  fieldVerificationTasks: fieldVerificationTaskFixtures,
  fieldVerificationReports: fieldVerificationReportFixtures,
  responderStatusUpdates: responderStatusUpdateFixtures,
  actionLedgerEntries: actionLedgerFixtures,
  degradedModeEvents: degradedModeEventFixtures,
  dataQualityStatuses: dataQualityStatusFixtures,
  simulationResults: simulationResultFixtures,
  baselineComparisons: baselineComparisonFixtures,
  agentRuns: agentRunFixtures,
  agentOutputs: agentOutputFixtures,
  agentTraceEvents: agentTraceEventFixtures,
  zones: zoneFixtures,
  zoneRiskProfiles: zoneRiskProfileFixtures
} as const);

export type FullScenarioFixtureSet = typeof fullScenarioFixtureSet;

export const fullScenarioFixtureCollections = freezeDeep({
  scenarioTimelineEvents,
  signals: signalFixtures,
  signalClusters: signalClusterFixtures,
  incidents: incidentFixtures,
  classifications: classificationFixtures,
  severityAssessments: severityFixtures,
  resources: resourceFixtures,
  resourceAllocations: resourceAllocationFixtures,
  allocationPlans: allocationPlanFixtures,
  resourceInventorySnapshots,
  resourceAssignments: resourceAssignmentFixtures,
  candidatePlanScores: candidatePlanScoreFixtures,
  stakeholderMessages: stakeholderMessageFixtures,
  publicAlerts: publicAlertFixtures,
  fieldVerificationTasks: fieldVerificationTaskFixtures,
  fieldVerificationReports: fieldVerificationReportFixtures,
  responderStatusUpdates: responderStatusUpdateFixtures,
  actionLedgerEntries: actionLedgerFixtures,
  degradedModeEvents: degradedModeEventFixtures,
  dataQualityStatuses: dataQualityStatusFixtures,
  simulationResults: simulationResultFixtures,
  baselineComparisons: baselineComparisonFixtures,
  agentRuns: agentRunFixtures,
  agentOutputs: agentOutputFixtures,
  agentTraceEvents: agentTraceEventFixtures,
  zones: zoneFixtures,
  zoneRiskProfiles: zoneRiskProfileFixtures
} as const);

export const validateFullScenarioFixtureSet = (): ValidationResult<ContractFixtureCollections> =>
  validateFixtureSet(fullScenarioFixtureCollections as unknown as ContractFixtureCollections);
