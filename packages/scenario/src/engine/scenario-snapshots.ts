import type { ObjectRef, PrefixedId } from "@drainguard/contracts";
import { fullScenarioFixtureSet } from "../fixtures/fixture-set.js";
import { canonicalScenarioRun } from "../fixtures/scenario-run.js";
import { canonicalScenarioStepIds, scenarioTimelineEvents } from "../fixtures/scenario-steps.js";

export type ScenarioSnapshotId = `snapshot_${PrefixedId<"scenarioStep">}`;
export type ScenarioSnapshotProvenanceLabel = "static_fixture";

export interface ScenarioSelectorReadyObjectIds {
  readonly signalIds: readonly PrefixedId<"signal">[];
  readonly signalClusterIds: readonly PrefixedId<"signalCluster">[];
  readonly incidentIds: readonly PrefixedId<"incident">[];
  readonly classificationIds: readonly PrefixedId<"classification">[];
  readonly severityAssessmentIds: readonly PrefixedId<"severityAssessment">[];
  readonly resourceIds: readonly PrefixedId<"resource">[];
  readonly resourceInventorySnapshotIds: readonly PrefixedId<"resourceInventorySnapshot">[];
  readonly resourceAllocationIds: readonly PrefixedId<"resourceAllocation">[];
  readonly allocationPlanIds: readonly PrefixedId<"allocationPlan">[];
  readonly resourceAssignmentIds: readonly PrefixedId<"resourceAssignment">[];
  readonly candidatePlanScoreIds: readonly PrefixedId<"candidatePlanScore">[];
  readonly stakeholderMessageIds: readonly PrefixedId<"stakeholderMessage">[];
  readonly publicAlertIds: readonly PrefixedId<"publicAlert">[];
  readonly fieldVerificationTaskIds: readonly PrefixedId<"fieldVerificationTask">[];
  readonly fieldVerificationReportIds: readonly PrefixedId<"fieldVerificationReport">[];
  readonly responderStatusUpdateIds: readonly PrefixedId<"responderStatusUpdate">[];
  readonly actionLedgerEntryIds: readonly PrefixedId<"actionLedgerEntry">[];
  readonly degradedModeEventIds: readonly PrefixedId<"degradedModeEvent">[];
  readonly dataQualityStatusIds: readonly PrefixedId<"dataQualityStatus">[];
  readonly simulationResultIds: readonly PrefixedId<"simulationResult">[];
  readonly baselineComparisonIds: readonly PrefixedId<"baselineComparison">[];
  readonly agentRunIds: readonly PrefixedId<"agentRun">[];
  readonly agentOutputIds: readonly PrefixedId<"agentOutput">[];
  readonly agentTraceEventIds: readonly PrefixedId<"agentTraceEvent">[];
  readonly zoneIds: readonly PrefixedId<"zone">[];
  readonly zoneRiskProfileIds: readonly PrefixedId<"zoneRiskProfile">[];
}

export interface ScenarioSnapshot {
  readonly id: ScenarioSnapshotId;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly currentStepId: PrefixedId<"scenarioStep">;
  readonly sourceTimelineEventId: PrefixedId<"scenarioTimelineEvent">;
  readonly scenarioTimeSeconds: number;
  readonly capturedAt: string;
  readonly completedStepIds: readonly PrefixedId<"scenarioStep">[];
  readonly objectRefs: readonly ObjectRef[];
  readonly selectorReadyObjectIds: ScenarioSelectorReadyObjectIds;
  readonly provenanceLabel: ScenarioSnapshotProvenanceLabel;
  readonly synthetic: true;
}

const freezeArray = <T>(values: readonly T[]): readonly T[] => Object.freeze([...values]);

const cloneObjectRefs = (refs: readonly ObjectRef[]): readonly ObjectRef[] =>
  freezeArray(refs.map((ref) => Object.freeze({ ...ref }) as ObjectRef));

const ids = <T extends { readonly id: string }>(items: readonly T[]): readonly T["id"][] => freezeArray(items.map((item) => item.id));

export const isCanonicalScenarioStepId = (stepId: string): stepId is (typeof canonicalScenarioStepIds)[number] =>
  (canonicalScenarioStepIds as readonly string[]).includes(stepId);

export const assertCanonicalScenarioStepId = (stepId: string): (typeof canonicalScenarioStepIds)[number] => {
  if (!isCanonicalScenarioStepId(stepId)) {
    throw new RangeError(`Unknown DrainGuard scenario step id: ${stepId}`);
  }

  return stepId;
};

export const scenarioSnapshotIdForStep = (stepId: PrefixedId<"scenarioStep">): ScenarioSnapshotId =>
  `snapshot_${assertCanonicalScenarioStepId(stepId)}` as ScenarioSnapshotId;

export const completedStepIdsThrough = (stepId: PrefixedId<"scenarioStep">): readonly PrefixedId<"scenarioStep">[] => {
  const canonicalStepId = assertCanonicalScenarioStepId(stepId);
  const stepIndex = canonicalScenarioStepIds.indexOf(canonicalStepId);

  return freezeArray(canonicalScenarioStepIds.slice(0, stepIndex + 1));
};

const createSelectorReadyObjectIds = (): ScenarioSelectorReadyObjectIds =>
  Object.freeze({
    signalIds: ids(fullScenarioFixtureSet.signals),
    signalClusterIds: ids(fullScenarioFixtureSet.signalClusters),
    incidentIds: ids(fullScenarioFixtureSet.incidents),
    classificationIds: ids(fullScenarioFixtureSet.classifications),
    severityAssessmentIds: ids(fullScenarioFixtureSet.severityAssessments),
    resourceIds: ids(fullScenarioFixtureSet.resources),
    resourceInventorySnapshotIds: ids(fullScenarioFixtureSet.resourceInventorySnapshots),
    resourceAllocationIds: ids(fullScenarioFixtureSet.resourceAllocations),
    allocationPlanIds: ids(fullScenarioFixtureSet.allocationPlans),
    resourceAssignmentIds: ids(fullScenarioFixtureSet.resourceAssignments),
    candidatePlanScoreIds: ids(fullScenarioFixtureSet.candidatePlanScores),
    stakeholderMessageIds: ids(fullScenarioFixtureSet.stakeholderMessages),
    publicAlertIds: ids(fullScenarioFixtureSet.publicAlerts),
    fieldVerificationTaskIds: ids(fullScenarioFixtureSet.fieldVerificationTasks),
    fieldVerificationReportIds: ids(fullScenarioFixtureSet.fieldVerificationReports),
    responderStatusUpdateIds: ids(fullScenarioFixtureSet.responderStatusUpdates),
    actionLedgerEntryIds: ids(fullScenarioFixtureSet.actionLedgerEntries),
    degradedModeEventIds: ids(fullScenarioFixtureSet.degradedModeEvents),
    dataQualityStatusIds: ids(fullScenarioFixtureSet.dataQualityStatuses),
    simulationResultIds: ids(fullScenarioFixtureSet.simulationResults),
    baselineComparisonIds: ids(fullScenarioFixtureSet.baselineComparisons),
    agentRunIds: ids(fullScenarioFixtureSet.agentRuns),
    agentOutputIds: ids(fullScenarioFixtureSet.agentOutputs),
    agentTraceEventIds: ids(fullScenarioFixtureSet.agentTraceEvents),
    zoneIds: ids(fullScenarioFixtureSet.zones),
    zoneRiskProfileIds: ids(fullScenarioFixtureSet.zoneRiskProfiles)
  });

export const createScenarioSnapshot = (
  stepId: PrefixedId<"scenarioStep">,
  completedStepIds: readonly PrefixedId<"scenarioStep">[] = completedStepIdsThrough(stepId)
): ScenarioSnapshot => {
  const canonicalStepId = assertCanonicalScenarioStepId(stepId);
  const timelineEvent = scenarioTimelineEvents.find((event) => event.scenarioStepId === canonicalStepId);

  if (!timelineEvent) {
    throw new RangeError(`Missing timeline event for DrainGuard scenario step id: ${canonicalStepId}`);
  }

  return Object.freeze({
    id: scenarioSnapshotIdForStep(canonicalStepId),
    scenarioRunId: canonicalScenarioRun.id,
    currentStepId: canonicalStepId,
    sourceTimelineEventId: timelineEvent.id,
    scenarioTimeSeconds: timelineEvent.scenarioTimeSeconds,
    capturedAt: timelineEvent.occurredAt,
    completedStepIds: freezeArray(completedStepIds),
    objectRefs: cloneObjectRefs(timelineEvent.objectRefs),
    selectorReadyObjectIds: createSelectorReadyObjectIds(),
    provenanceLabel: "static_fixture",
    synthetic: true
  });
};
