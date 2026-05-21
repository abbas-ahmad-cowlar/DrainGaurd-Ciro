import { ActionTypeSchema, ResourceTypeSchema, type ActionType, type ResourceType } from "../enums.js";
import type { PrefixedId } from "../id-prefixes.js";
import { ALLOCATION_SCORE_WEIGHTS } from "../scales.js";
import { createEnumSchema, createObjectSchema } from "../schema.js";
import type { ValidationIssue } from "../schema.js";
import {
  addIssue,
  childPath,
  optionalId,
  optionalIdArray,
  optionalString,
  optionalStringArray,
  requireBooleanValue,
  requireEnum,
  requireEnumArray,
  requireId,
  requireIdArray,
  requireInteger,
  requireRecord,
  requireScore,
  requireString,
  requireStringArray,
  requireTimestamp,
  type MutableIssues
} from "../validation/object-validation.js";

export const RESOURCE_STATUSES = ["available", "proposed", "assigned", "en_route", "on_scene", "released", "reassigned", "blocked", "unavailable"] as const;
export type ResourceStatus = (typeof RESOURCE_STATUSES)[number];
export const ResourceStatusSchema = createEnumSchema("ResourceStatus", RESOURCE_STATUSES);

export const RESOURCE_ALLOCATION_STATUSES = ["proposed", "assigned", "en_route", "on_scene", "released", "reassigned", "blocked", "completed"] as const;
export type ResourceAllocationStatus = (typeof RESOURCE_ALLOCATION_STATUSES)[number];
export const ResourceAllocationStatusSchema = createEnumSchema("ResourceAllocationStatus", RESOURCE_ALLOCATION_STATUSES);

export const ALLOCATION_PLAN_STATUSES = ["candidate", "selected", "rejected", "superseded"] as const;
export type AllocationPlanStatus = (typeof ALLOCATION_PLAN_STATUSES)[number];
export const AllocationPlanStatusSchema = createEnumSchema("AllocationPlanStatus", ALLOCATION_PLAN_STATUSES);

export const ALLOCATION_STRATEGY_LABELS = ["flood_heavy", "balanced", "verification_aware", "heat_protective", "utility_recovery"] as const;
export type AllocationStrategyLabel = (typeof ALLOCATION_STRATEGY_LABELS)[number];
export const AllocationStrategyLabelSchema = createEnumSchema("AllocationStrategyLabel", ALLOCATION_STRATEGY_LABELS);

export interface Resource {
  readonly id: PrefixedId<"resource">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly resourceType: ResourceType;
  readonly label: string;
  readonly homeZoneId: PrefixedId<"zone">;
  readonly currentZoneId: PrefixedId<"zone">;
  readonly status: ResourceStatus;
  readonly capacity: number;
  readonly etaMinutes: number;
  readonly lastStatusAt: string;
  readonly synthetic: true;
  readonly assignedIncidentId?: PrefixedId<"incident">;
  readonly assignedAllocationId?: PrefixedId<"resourceAllocation">;
  readonly constraints?: readonly string[];
  readonly notes?: string;
}

export interface ResourceAllocation {
  readonly id: PrefixedId<"resourceAllocation">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly planId: PrefixedId<"allocationPlan">;
  readonly resourceId: PrefixedId<"resource">;
  readonly resourceType: ResourceType;
  readonly incidentId: PrefixedId<"incident">;
  readonly actionType: ActionType;
  readonly status: ResourceAllocationStatus;
  readonly etaMinutes: number;
  readonly travelTimeAssumptionMinutes: number;
  readonly roadAccessAssumption: string;
  readonly routingEvidenceSignalIds: readonly PrefixedId<"signal">[];
  readonly expectedEffect: string;
  readonly reason: string;
  readonly synthetic: true;
  readonly previousAllocationId?: PrefixedId<"resourceAllocation">;
  readonly actionLedgerEntryId?: PrefixedId<"actionLedgerEntry">;
  readonly traceEventId?: PrefixedId<"agentTraceEvent">;
}

export interface AllocationPlan {
  readonly id: PrefixedId<"allocationPlan">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly createdAt: string;
  readonly status: AllocationPlanStatus;
  readonly strategyLabel: AllocationStrategyLabel;
  readonly incidentIds: readonly PrefixedId<"incident">[];
  readonly allocationIds: readonly PrefixedId<"resourceAllocation">[];
  readonly totalScore: number;
  readonly scoreFactors: Record<keyof typeof ALLOCATION_SCORE_WEIGHTS, number>;
  readonly rationale: string;
  readonly tradeOffs: readonly string[];
  readonly synthetic: true;
  readonly selectedByAgentRunId?: PrefixedId<"agentRun">;
  readonly agentTraceEventId?: PrefixedId<"agentTraceEvent">;
  readonly supersededByPlanId?: PrefixedId<"allocationPlan">;
}

export interface ResourceInventorySnapshot {
  readonly id: PrefixedId<"resourceInventorySnapshot">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly createdAt: string;
  readonly resourceIds: readonly PrefixedId<"resource">[];
  readonly availableCountsByType: Partial<Record<ResourceType, number>>;
  readonly assignedCountsByType: Partial<Record<ResourceType, number>>;
  readonly constrainedResourceTypes: readonly ResourceType[];
  readonly synthetic: true;
}

export interface ResourceAssignment {
  readonly id: PrefixedId<"resourceAssignment">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly resourceAllocationId: PrefixedId<"resourceAllocation">;
  readonly resourceId: PrefixedId<"resource">;
  readonly incidentId: PrefixedId<"incident">;
  readonly assignmentSummary: string;
  readonly etaMinutes: number;
  readonly status: ResourceAllocationStatus;
  readonly traceEventId: PrefixedId<"agentTraceEvent">;
  readonly synthetic: true;
}

export interface CandidatePlanScore {
  readonly id: PrefixedId<"candidatePlanScore">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly planId: PrefixedId<"allocationPlan">;
  readonly totalScore: number;
  readonly scoreFactors: Record<keyof typeof ALLOCATION_SCORE_WEIGHTS, number>;
  readonly factorRationales: Record<keyof typeof ALLOCATION_SCORE_WEIGHTS, string>;
  readonly sameInputBasis: true;
  readonly traceEventId: PrefixedId<"agentTraceEvent">;
  readonly synthetic: true;
}

const validateAllocationScoreFactors = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  for (const key of Object.keys(ALLOCATION_SCORE_WEIGHTS)) {
    requireScore(record, key, path, issues);
  }
};

const validateAllocationFactorRationales = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  for (const key of Object.keys(ALLOCATION_SCORE_WEIGHTS)) {
    requireString(record, key, path, issues);
  }
};

const validateResourceTypeCounts = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  for (const [key, value] of Object.entries(record)) {
    const typeResult = ResourceTypeSchema.safeParse(key, `${path}.${key}`);
    if (!typeResult.success) {
      issues.push(...typeResult.issues);
      continue;
    }

    if (typeof value !== "number" || !Number.isInteger(value) || value < 0) {
      addIssue(issues, `${path}.${key}`, "invalid_resource_count", "resource counts must be non-negative integers", value);
    }
  }
};

export const ResourceSchema = createObjectSchema<Resource>("Resource", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "resource", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireEnum(record, "resourceType", ResourceTypeSchema, path, issues);
  requireString(record, "label", path, issues);
  requireId(record, "homeZoneId", "zone", path, issues);
  requireId(record, "currentZoneId", "zone", path, issues);
  requireEnum(record, "status", ResourceStatusSchema, path, issues);
  requireInteger(record, "capacity", path, issues, 0);
  requireInteger(record, "etaMinutes", path, issues, 0);
  requireTimestamp(record, "lastStatusAt", path, issues);
  requireBooleanValue(record, "synthetic", true, path, issues);
  optionalId(record, "assignedIncidentId", "incident", path, issues);
  optionalId(record, "assignedAllocationId", "resourceAllocation", path, issues);
  optionalStringArray(record, "constraints", path, issues);
  optionalString(record, "notes", path, issues);

  return issues;
});

export const ResourceAllocationSchema = createObjectSchema<ResourceAllocation>("ResourceAllocation", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "resourceAllocation", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireId(record, "planId", "allocationPlan", path, issues);
  requireId(record, "resourceId", "resource", path, issues);
  requireEnum(record, "resourceType", ResourceTypeSchema, path, issues);
  requireId(record, "incidentId", "incident", path, issues);
  requireEnum(record, "actionType", ActionTypeSchema, path, issues);
  requireEnum(record, "status", ResourceAllocationStatusSchema, path, issues);
  requireInteger(record, "etaMinutes", path, issues, 0);
  requireInteger(record, "travelTimeAssumptionMinutes", path, issues, 0);
  requireString(record, "roadAccessAssumption", path, issues);
  requireIdArray(record, "routingEvidenceSignalIds", "signal", path, issues);
  requireString(record, "expectedEffect", path, issues);
  requireString(record, "reason", path, issues);
  requireBooleanValue(record, "synthetic", true, path, issues);
  optionalId(record, "previousAllocationId", "resourceAllocation", path, issues);
  optionalId(record, "actionLedgerEntryId", "actionLedgerEntry", path, issues);
  optionalId(record, "traceEventId", "agentTraceEvent", path, issues);

  return issues;
});

export const AllocationPlanSchema = createObjectSchema<AllocationPlan>("AllocationPlan", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "allocationPlan", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireTimestamp(record, "createdAt", path, issues);
  requireEnum(record, "status", AllocationPlanStatusSchema, path, issues);
  requireEnum(record, "strategyLabel", AllocationStrategyLabelSchema, path, issues);
  requireIdArray(record, "incidentIds", "incident", path, issues, 1);
  requireIdArray(record, "allocationIds", "resourceAllocation", path, issues, 1);
  requireScore(record, "totalScore", path, issues);
  const scoreFactors = requireRecord(record, "scoreFactors", path, issues);
  if (scoreFactors) {
    validateAllocationScoreFactors(scoreFactors, childPath(path, "scoreFactors"), issues);
  }
  requireString(record, "rationale", path, issues);
  requireStringArray(record, "tradeOffs", path, issues);
  requireBooleanValue(record, "synthetic", true, path, issues);
  optionalId(record, "selectedByAgentRunId", "agentRun", path, issues);
  optionalId(record, "agentTraceEventId", "agentTraceEvent", path, issues);
  optionalId(record, "supersededByPlanId", "allocationPlan", path, issues);

  return issues;
});

export const ResourceInventorySnapshotSchema = createObjectSchema<ResourceInventorySnapshot>(
  "ResourceInventorySnapshot",
  (record, path): readonly ValidationIssue[] => {
    const issues: MutableIssues = [];

    requireId(record, "id", "resourceInventorySnapshot", path, issues);
    requireId(record, "scenarioRunId", "scenarioRun", path, issues);
    requireId(record, "scenarioStepId", "scenarioStep", path, issues);
    requireTimestamp(record, "createdAt", path, issues);
    requireIdArray(record, "resourceIds", "resource", path, issues, 1);
    const availableCounts = requireRecord(record, "availableCountsByType", path, issues);
    if (availableCounts) {
      validateResourceTypeCounts(availableCounts, childPath(path, "availableCountsByType"), issues);
    }
    const assignedCounts = requireRecord(record, "assignedCountsByType", path, issues);
    if (assignedCounts) {
      validateResourceTypeCounts(assignedCounts, childPath(path, "assignedCountsByType"), issues);
    }
    requireEnumArray(record, "constrainedResourceTypes", ResourceTypeSchema, path, issues);
    requireBooleanValue(record, "synthetic", true, path, issues);

    return issues;
  }
);

export const ResourceAssignmentSchema = createObjectSchema<ResourceAssignment>("ResourceAssignment", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "resourceAssignment", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireId(record, "resourceAllocationId", "resourceAllocation", path, issues);
  requireId(record, "resourceId", "resource", path, issues);
  requireId(record, "incidentId", "incident", path, issues);
  requireString(record, "assignmentSummary", path, issues);
  requireInteger(record, "etaMinutes", path, issues, 0);
  requireEnum(record, "status", ResourceAllocationStatusSchema, path, issues);
  requireId(record, "traceEventId", "agentTraceEvent", path, issues);
  requireBooleanValue(record, "synthetic", true, path, issues);

  return issues;
});

export const CandidatePlanScoreSchema = createObjectSchema<CandidatePlanScore>("CandidatePlanScore", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "candidatePlanScore", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireId(record, "planId", "allocationPlan", path, issues);
  requireScore(record, "totalScore", path, issues);
  const scoreFactors = requireRecord(record, "scoreFactors", path, issues);
  if (scoreFactors) {
    validateAllocationScoreFactors(scoreFactors, childPath(path, "scoreFactors"), issues);
  }
  const factorRationales = requireRecord(record, "factorRationales", path, issues);
  if (factorRationales) {
    validateAllocationFactorRationales(factorRationales, childPath(path, "factorRationales"), issues);
  }
  requireBooleanValue(record, "sameInputBasis", true, path, issues);
  requireId(record, "traceEventId", "agentTraceEvent", path, issues);
  requireBooleanValue(record, "synthetic", true, path, issues);

  return issues;
});
