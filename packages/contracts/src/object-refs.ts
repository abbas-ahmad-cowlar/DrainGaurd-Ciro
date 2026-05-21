import { assertIdForType } from "./validation/id-validation.js";
import { ID_PREFIXES, type IdPrefixType, type PrefixedId } from "./id-prefixes.js";

export const OBJECT_REF_ID_TYPES = {
  ScenarioRun: "scenarioRun",
  ScenarioStep: "scenarioStep",
  ScenarioTimelineEvent: "scenarioTimelineEvent",
  Signal: "signal",
  SignalCluster: "signalCluster",
  Incident: "incident",
  CrisisClassification: "classification",
  SeverityAssessment: "severityAssessment",
  Resource: "resource",
  ResourceAllocation: "resourceAllocation",
  AllocationPlan: "allocationPlan",
  StakeholderMessage: "stakeholderMessage",
  PublicAlert: "publicAlert",
  FieldVerificationTask: "fieldVerificationTask",
  FieldVerificationReport: "fieldVerificationReport",
  SimulationResult: "simulationResult",
  BaselineComparison: "baselineComparison",
  DegradedModeEvent: "degradedModeEvent",
  AgentTraceEvent: "agentTraceEvent",
  AgentRun: "agentRun",
  AgentOutput: "agentOutput",
  ActionLedgerEntry: "actionLedgerEntry",
  ResponderStatusUpdate: "responderStatusUpdate",
  ZoneRiskProfile: "zoneRiskProfile",
  ResourceInventorySnapshot: "resourceInventorySnapshot",
  ResourceAssignment: "resourceAssignment",
  CandidatePlanScore: "candidatePlanScore",
  DataQualityStatus: "dataQualityStatus",
  Zone: "zone",
  SyntheticResponder: "syntheticResponder"
} as const satisfies Record<string, IdPrefixType>;

export type ObjectRefType = keyof typeof OBJECT_REF_ID_TYPES;

export interface ObjectRef<TType extends ObjectRefType = ObjectRefType> {
  readonly type: TType;
  readonly id: PrefixedId<(typeof OBJECT_REF_ID_TYPES)[TType]>;
}

export const createObjectRef = <TType extends ObjectRefType>(type: TType, id: unknown): ObjectRef<TType> => ({
  type,
  id: assertIdForType(id, OBJECT_REF_ID_TYPES[type])
});

export const isObjectRef = (input: unknown): input is ObjectRef => {
  if (typeof input !== "object" || input === null) {
    return false;
  }

  const candidate = input as { readonly type?: unknown; readonly id?: unknown };
  if (typeof candidate.type !== "string" || !(candidate.type in OBJECT_REF_ID_TYPES)) {
    return false;
  }

  const idPrefixType = OBJECT_REF_ID_TYPES[candidate.type as ObjectRefType];
  return typeof candidate.id === "string" && candidate.id.startsWith(ID_PREFIXES[idPrefixType]);
};
