import { ID_PREFIXES, type IdPrefixType } from "../id-prefixes.js";
import { OBJECT_REF_ID_TYPES, type ObjectRefType } from "../object-refs.js";
import { validationFailures, validationSuccess, type ValidationIssue, type ValidationResult } from "../schema.js";

export interface ContractFixtureCollections {
  readonly scenarioTimelineEvents?: readonly Record<string, unknown>[];
  readonly signals?: readonly Record<string, unknown>[];
  readonly signalClusters?: readonly Record<string, unknown>[];
  readonly incidents?: readonly Record<string, unknown>[];
  readonly classifications?: readonly Record<string, unknown>[];
  readonly severityAssessments?: readonly Record<string, unknown>[];
  readonly resources?: readonly Record<string, unknown>[];
  readonly resourceAllocations?: readonly Record<string, unknown>[];
  readonly allocationPlans?: readonly Record<string, unknown>[];
  readonly resourceInventorySnapshots?: readonly Record<string, unknown>[];
  readonly resourceAssignments?: readonly Record<string, unknown>[];
  readonly candidatePlanScores?: readonly Record<string, unknown>[];
  readonly stakeholderMessages?: readonly Record<string, unknown>[];
  readonly publicAlerts?: readonly Record<string, unknown>[];
  readonly fieldVerificationTasks?: readonly Record<string, unknown>[];
  readonly fieldVerificationReports?: readonly Record<string, unknown>[];
  readonly responderStatusUpdates?: readonly Record<string, unknown>[];
  readonly actionLedgerEntries?: readonly Record<string, unknown>[];
  readonly degradedModeEvents?: readonly Record<string, unknown>[];
  readonly dataQualityStatuses?: readonly Record<string, unknown>[];
  readonly simulationResults?: readonly Record<string, unknown>[];
  readonly baselineComparisons?: readonly Record<string, unknown>[];
  readonly agentRuns?: readonly Record<string, unknown>[];
  readonly agentOutputs?: readonly Record<string, unknown>[];
  readonly agentTraceEvents?: readonly Record<string, unknown>[];
  readonly zones?: readonly Record<string, unknown>[];
  readonly zoneRiskProfiles?: readonly Record<string, unknown>[];
  readonly dashboardViewModels?: readonly Record<string, unknown>[];
  readonly mobileViewModels?: readonly Record<string, unknown>[];
}

const COLLECTION_TYPES = {
  scenarioTimelineEvents: "ScenarioTimelineEvent",
  signals: "Signal",
  signalClusters: "SignalCluster",
  incidents: "Incident",
  classifications: "CrisisClassification",
  severityAssessments: "SeverityAssessment",
  resources: "Resource",
  resourceAllocations: "ResourceAllocation",
  allocationPlans: "AllocationPlan",
  resourceInventorySnapshots: "ResourceInventorySnapshot",
  resourceAssignments: "ResourceAssignment",
  candidatePlanScores: "CandidatePlanScore",
  stakeholderMessages: "StakeholderMessage",
  publicAlerts: "PublicAlert",
  fieldVerificationTasks: "FieldVerificationTask",
  fieldVerificationReports: "FieldVerificationReport",
  responderStatusUpdates: "ResponderStatusUpdate",
  actionLedgerEntries: "ActionLedgerEntry",
  degradedModeEvents: "DegradedModeEvent",
  dataQualityStatuses: "DataQualityStatus",
  simulationResults: "SimulationResult",
  baselineComparisons: "BaselineComparison",
  agentRuns: "AgentRun",
  agentOutputs: "AgentOutput",
  agentTraceEvents: "AgentTraceEvent",
  zones: "Zone",
  zoneRiskProfiles: "ZoneRiskProfile"
} as const satisfies Partial<Record<keyof ContractFixtureCollections, ObjectRefType>>;

const PREFIX_TO_OBJECT_TYPE = Object.fromEntries(
  Object.entries(OBJECT_REF_ID_TYPES).map(([objectType, prefixType]) => [ID_PREFIXES[prefixType], objectType])
) as Record<string, ObjectRefType>;

const PREFIXES = Object.keys(PREFIX_TO_OBJECT_TYPE).sort((left, right) => right.length - left.length);

const inferObjectTypeFromId = (id: string): ObjectRefType | undefined => {
  const prefix = PREFIXES.find((candidate) => id.startsWith(candidate));
  return prefix ? PREFIX_TO_OBJECT_TYPE[prefix] : undefined;
};

const addIssue = (issues: ValidationIssue[], path: string, code: string, message: string, received?: unknown): void => {
  issues.push({ path, code, message, received });
};

const buildIndexes = (collections: ContractFixtureCollections): {
  readonly idSets: Map<ObjectRefType, Set<string>>;
  readonly providedTypes: Set<ObjectRefType>;
  readonly scenarioStepIds: Set<string>;
} => {
  const idSets = new Map<ObjectRefType, Set<string>>();
  const providedTypes = new Set<ObjectRefType>();
  const scenarioStepIds = new Set<string>();

  for (const [collectionKey, objectType] of Object.entries(COLLECTION_TYPES) as Array<[keyof ContractFixtureCollections, ObjectRefType]>) {
    if (!(collectionKey in collections)) {
      continue;
    }

    providedTypes.add(objectType);
    const values = collections[collectionKey] ?? [];
    const idSet = new Set<string>();
    for (const value of values) {
      if (typeof value.id === "string") {
        idSet.add(value.id);
      }
      if (collectionKey === "scenarioTimelineEvents" && typeof value.scenarioStepId === "string") {
        scenarioStepIds.add(value.scenarioStepId);
      }
    }
    idSets.set(objectType, idSet);
  }

  return { idSets, providedTypes, scenarioStepIds };
};

const pathFor = (base: string, key: string): string => (base ? `${base}.${key}` : key);

const NON_REFERENCE_STRING_KEYS = new Set(["actionType", "outputType"]);

const checkKnownId = (
  id: string,
  path: string,
  indexes: ReturnType<typeof buildIndexes>,
  issues: ValidationIssue[]
): void => {
  const objectType = inferObjectTypeFromId(id);
  if (!objectType) {
    return;
  }

  if (id.startsWith(ID_PREFIXES.scenarioStep)) {
    if (indexes.scenarioStepIds.size > 0 && !indexes.scenarioStepIds.has(id)) {
      addIssue(issues, path, "dangling_scenario_step_id", "scenarioStepId must reference a provided ScenarioTimelineEvent step", id);
    }
    return;
  }

  if (indexes.providedTypes.has(objectType) && !indexes.idSets.get(objectType)?.has(id)) {
    addIssue(issues, path, "dangling_id_reference", `${objectType} id is not present in provided fixture collections`, id);
  }
};

const visitReferences = (
  value: unknown,
  path: string,
  indexes: ReturnType<typeof buildIndexes>,
  issues: ValidationIssue[]
): void => {
  if (typeof value === "string") {
    checkKnownId(value, path, indexes, issues);
    return;
  }

  if (Array.isArray(value)) {
    for (const [index, item] of value.entries()) {
      visitReferences(item, `${path}[${index}]`, indexes, issues);
    }
    return;
  }

  if (typeof value !== "object" || value === null) {
    return;
  }

  const record = value as Record<string, unknown>;
  if (typeof record.type === "string" && typeof record.id === "string" && record.type in OBJECT_REF_ID_TYPES) {
    const type = record.type as ObjectRefType;
    const expectedPrefixType = OBJECT_REF_ID_TYPES[type];
    if (!record.id.startsWith(ID_PREFIXES[expectedPrefixType])) {
      addIssue(issues, pathFor(path, "id"), "invalid_object_ref_id", `object ref id must match ${type} prefix`, record.id);
    } else if (indexes.providedTypes.has(type) && !indexes.idSets.get(type)?.has(record.id)) {
      addIssue(issues, pathFor(path, "id"), "dangling_object_ref", `${type} object ref must exist in provided fixture collections`, record.id);
    }
  }

  for (const [key, item] of Object.entries(record)) {
    if (key === "rawTraceRef" || key === "id" || key === "name" || NON_REFERENCE_STRING_KEYS.has(key)) {
      continue;
    }
    visitReferences(item, pathFor(path, key), indexes, issues);
  }
};

export const validateRelationshipRefs = (collections: ContractFixtureCollections): readonly ValidationIssue[] => {
  const issues: ValidationIssue[] = [];
  const indexes = buildIndexes(collections);

  for (const [collectionKey, values] of Object.entries(collections) as Array<[keyof ContractFixtureCollections, readonly Record<string, unknown>[] | undefined]>) {
    if (!values) {
      continue;
    }

    for (const [index, value] of values.entries()) {
      visitReferences(value, `${String(collectionKey)}[${index}]`, indexes, issues);
    }
  }

  const runsById = new Map<string, Record<string, unknown>>();
  for (const run of collections.agentRuns ?? []) {
    if (typeof run.id === "string") {
      runsById.set(run.id, run);
    }
    if ((run.status === "planned" || run.status === "running") && typeof run.rawTraceRef === "string") {
      addIssue(issues, `agentRuns.${String(run.id)}.rawTraceRef`, "planned_raw_trace_ref", "planned agent evidence must not point at raw trace exports", run.rawTraceRef);
    }
  }

  const outputsById = new Map<string, Record<string, unknown>>();
  for (const output of collections.agentOutputs ?? []) {
    if (typeof output.id === "string") {
      outputsById.set(output.id, output);
    }

    if (output.outputType === "signal_fusion") {
      const run = typeof output.agentRunId === "string" ? runsById.get(output.agentRunId) : undefined;
      if (run && run.agentName !== "signal_fusion") {
        addIssue(issues, `agentOutputs.${String(output.id)}.agentRunId`, "signal_fusion_wrong_agent", "signal_fusion outputs must belong to a signal_fusion AgentRun", output.agentRunId);
      }
    }
  }

  for (const trace of collections.agentTraceEvents ?? []) {
    const run = typeof trace.agentRunId === "string" ? runsById.get(trace.agentRunId) : undefined;
    if (trace.provenance === "antigravity_generated" && Array.isArray(trace.agentOutputIds) && trace.agentOutputIds.length === 0) {
      addIssue(issues, `agentTraceEvents.${String(trace.id)}.agentOutputIds`, "missing_agent_output_ids", "Antigravity-generated traces must reference AgentOutput ids", trace.agentOutputIds);
    }
    if (trace.agentName === "signal_fusion" && Array.isArray(trace.agentOutputIds)) {
      for (const outputId of trace.agentOutputIds) {
        const output = typeof outputId === "string" ? outputsById.get(outputId) : undefined;
        if (output && output.outputType !== "signal_fusion") {
          addIssue(issues, `agentTraceEvents.${String(trace.id)}.agentOutputIds`, "signal_fusion_output_type_mismatch", "Signal Fusion trace rows must reference signal_fusion AgentOutput records", outputId);
        }
      }
    }
    if (run && trace.agentName !== run.agentName) {
      addIssue(issues, `agentTraceEvents.${String(trace.id)}.agentName`, "trace_run_agent_mismatch", "AgentTraceEvent.agentName must match linked AgentRun.agentName", trace.agentName);
    }
  }

  for (const alert of collections.publicAlerts ?? []) {
    if ((alert.status === "corrected" || alert.status === "retracted" || alert.status === "superseded" || alert.status === "narrowed") && !alert.correctionOfAlertId && !alert.supersedesAlertId) {
      addIssue(issues, `publicAlerts.${String(alert.id)}`, "missing_previous_alert_ref", "corrected, retracted, narrowed, or superseded alerts must reference a prior alert", alert);
    }
  }

  return issues;
};

export const validateRelationships = (collections: ContractFixtureCollections): ValidationResult<ContractFixtureCollections> => {
  const issues = validateRelationshipRefs(collections);
  return issues.length > 0 ? validationFailures(issues) : validationSuccess(collections);
};

export type RelationshipIdPrefixType = IdPrefixType;
