import type { PrefixedId } from "../id-prefixes.js";
import { createEnumSchema, createObjectSchema } from "../schema.js";
import type { ValidationIssue } from "../schema.js";
import {
  addIssue,
  childPath,
  optionalId,
  optionalIdArray,
  optionalString,
  optionalTimestamp,
  requireBoolean,
  requireBooleanValue,
  requireEnum,
  requireId,
  requireIdArray,
  requireInteger,
  requireRecord,
  requireRecordArray,
  requireScore,
  requireString,
  requireStringArray,
  requireTimestamp,
  type MutableIssues
} from "../validation/object-validation.js";

export const FIELD_VERIFICATION_TASK_STATUSES = ["assigned", "en_route", "on_scene", "submitted", "unable_to_verify", "delayed", "accepted", "needs_follow_up"] as const;
export type FieldVerificationTaskStatus = (typeof FIELD_VERIFICATION_TASK_STATUSES)[number];
export const FieldVerificationTaskStatusSchema = createEnumSchema("FieldVerificationTaskStatus", FIELD_VERIFICATION_TASK_STATUSES);

export const VERIFICATION_WATER_SOURCES = ["rain_runoff", "drain_overflow", "pipe_leakage", "unknown", "mixed"] as const;
export type VerificationWaterSource = (typeof VERIFICATION_WATER_SOURCES)[number];
export const VerificationWaterSourceSchema = createEnumSchema("VerificationWaterSource", VERIFICATION_WATER_SOURCES);

export const ROAD_BLOCKAGE_LEVELS = ["none", "partial", "full"] as const;
export type RoadBlockageLevel = (typeof ROAD_BLOCKAGE_LEVELS)[number];
export const RoadBlockageLevelSchema = createEnumSchema("RoadBlockageLevel", ROAD_BLOCKAGE_LEVELS);

export const FLOW_DIRECTIONS = ["toward_drain", "from_pipe", "standing", "unknown"] as const;
export type FlowDirection = (typeof FLOW_DIRECTIONS)[number];
export const FlowDirectionSchema = createEnumSchema("FlowDirection", FLOW_DIRECTIONS);

export interface VerificationQuestion {
  readonly field: string;
  readonly label: string;
  readonly type: string;
  readonly required: boolean;
}

export interface FieldVerificationTask {
  readonly id: PrefixedId<"fieldVerificationTask">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly incidentId: PrefixedId<"incident">;
  readonly assignedResourceId: PrefixedId<"resource">;
  readonly assignedResponderId: PrefixedId<"syntheticResponder">;
  readonly status: FieldVerificationTaskStatus;
  readonly createdAt: string;
  readonly dueAt: string;
  readonly reason: string;
  readonly triggeredBySignalIds: readonly PrefixedId<"signal">[];
  readonly requiredEvidence: readonly string[];
  readonly questionSet: readonly VerificationQuestion[];
  readonly synthetic: true;
  readonly startedAt?: string;
  readonly completedAt?: string;
  readonly reportId?: PrefixedId<"fieldVerificationReport">;
  readonly statusUpdateIds?: readonly PrefixedId<"responderStatusUpdate">[];
  readonly actionLedgerEntryId?: PrefixedId<"actionLedgerEntry">;
  readonly traceEventId?: PrefixedId<"agentTraceEvent">;
}

export interface FieldVerificationObservations {
  readonly waterDepthCm: number;
  readonly waterSource: VerificationWaterSource;
  readonly visiblePipeLeakage: boolean;
  readonly roadBlockageLevel: RoadBlockageLevel;
  readonly drainOverflowVisible: boolean;
  readonly flowDirection: FlowDirection;
  readonly simulatedPhotoAttached: boolean;
}

export interface FieldVerificationReport {
  readonly id: PrefixedId<"fieldVerificationReport">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly taskId: PrefixedId<"fieldVerificationTask">;
  readonly incidentId: PrefixedId<"incident">;
  readonly submittedAt: string;
  readonly responderId: PrefixedId<"syntheticResponder">;
  readonly responderConfidenceScore: number;
  readonly locationConfidenceScore: number;
  readonly completenessScore: number;
  readonly observations: FieldVerificationObservations;
  readonly acceptedAsEvidence: boolean;
  readonly resultingSignalId: PrefixedId<"signal">;
  readonly synthetic: true;
  readonly notes?: string;
  readonly traceEventId?: PrefixedId<"agentTraceEvent">;
  readonly actionLedgerEntryId?: PrefixedId<"actionLedgerEntry">;
}

export interface ResponderStatusUpdate {
  readonly id: PrefixedId<"responderStatusUpdate">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly taskId: PrefixedId<"fieldVerificationTask">;
  readonly incidentId: PrefixedId<"incident">;
  readonly responderId: PrefixedId<"syntheticResponder">;
  readonly fromStatus: FieldVerificationTaskStatus;
  readonly toStatus: FieldVerificationTaskStatus;
  readonly updatedAt: string;
  readonly reason: string;
  readonly locationConfidenceScore: number;
  readonly traceEventId: PrefixedId<"agentTraceEvent">;
  readonly synthetic: true;
  readonly actionLedgerEntryId?: PrefixedId<"actionLedgerEntry">;
  readonly notes?: string;
}

const validateQuestion = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  requireString(record, "field", path, issues);
  requireString(record, "label", path, issues);
  requireString(record, "type", path, issues);
  requireBoolean(record, "required", path, issues);
};

const validateObservations = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  requireInteger(record, "waterDepthCm", path, issues, 0);
  requireEnum(record, "waterSource", VerificationWaterSourceSchema, path, issues);
  requireBoolean(record, "visiblePipeLeakage", path, issues);
  requireEnum(record, "roadBlockageLevel", RoadBlockageLevelSchema, path, issues);
  requireBoolean(record, "drainOverflowVisible", path, issues);
  requireEnum(record, "flowDirection", FlowDirectionSchema, path, issues);
  requireBoolean(record, "simulatedPhotoAttached", path, issues);
};

export const FieldVerificationTaskSchema = createObjectSchema<FieldVerificationTask>("FieldVerificationTask", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "fieldVerificationTask", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireId(record, "incidentId", "incident", path, issues);
  requireId(record, "assignedResourceId", "resource", path, issues);
  requireId(record, "assignedResponderId", "syntheticResponder", path, issues);
  requireEnum(record, "status", FieldVerificationTaskStatusSchema, path, issues);
  requireTimestamp(record, "createdAt", path, issues);
  requireTimestamp(record, "dueAt", path, issues);
  requireString(record, "reason", path, issues);
  requireIdArray(record, "triggeredBySignalIds", "signal", path, issues, 1);
  requireStringArray(record, "requiredEvidence", path, issues, 1);
  const questions = requireRecordArray(record, "questionSet", path, issues, 1);
  if (questions) {
    for (const [index, question] of questions.entries()) {
      validateQuestion(question, `${childPath(path, "questionSet")}[${index}]`, issues);
    }
  }
  requireBooleanValue(record, "synthetic", true, path, issues);
  optionalTimestamp(record, "startedAt", path, issues);
  optionalTimestamp(record, "completedAt", path, issues);
  optionalId(record, "reportId", "fieldVerificationReport", path, issues);
  optionalIdArray(record, "statusUpdateIds", "responderStatusUpdate", path, issues);
  optionalId(record, "actionLedgerEntryId", "actionLedgerEntry", path, issues);
  optionalId(record, "traceEventId", "agentTraceEvent", path, issues);

  return issues;
});

export const FieldVerificationReportSchema = createObjectSchema<FieldVerificationReport>("FieldVerificationReport", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "fieldVerificationReport", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireId(record, "taskId", "fieldVerificationTask", path, issues);
  requireId(record, "incidentId", "incident", path, issues);
  requireTimestamp(record, "submittedAt", path, issues);
  requireId(record, "responderId", "syntheticResponder", path, issues);
  requireScore(record, "responderConfidenceScore", path, issues);
  requireScore(record, "locationConfidenceScore", path, issues);
  const completenessScore = requireScore(record, "completenessScore", path, issues);
  const observations = requireRecord(record, "observations", path, issues);
  if (observations) {
    validateObservations(observations, childPath(path, "observations"), issues);
  }
  const acceptedAsEvidence = requireBoolean(record, "acceptedAsEvidence", path, issues);
  requireId(record, "resultingSignalId", "signal", path, issues);
  requireBooleanValue(record, "synthetic", true, path, issues);
  optionalString(record, "notes", path, issues);
  optionalId(record, "traceEventId", "agentTraceEvent", path, issues);
  optionalId(record, "actionLedgerEntryId", "actionLedgerEntry", path, issues);

  if (acceptedAsEvidence === true && completenessScore !== undefined && completenessScore < 70) {
    addIssue(issues, childPath(path, "completenessScore"), "accepted_report_incomplete", "accepted reports must have a completenessScore of at least 70", completenessScore);
  }

  return issues;
});

export const ResponderStatusUpdateSchema = createObjectSchema<ResponderStatusUpdate>("ResponderStatusUpdate", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "responderStatusUpdate", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireId(record, "taskId", "fieldVerificationTask", path, issues);
  requireId(record, "incidentId", "incident", path, issues);
  requireId(record, "responderId", "syntheticResponder", path, issues);
  requireEnum(record, "fromStatus", FieldVerificationTaskStatusSchema, path, issues);
  requireEnum(record, "toStatus", FieldVerificationTaskStatusSchema, path, issues);
  requireTimestamp(record, "updatedAt", path, issues);
  requireString(record, "reason", path, issues);
  requireScore(record, "locationConfidenceScore", path, issues);
  requireId(record, "traceEventId", "agentTraceEvent", path, issues);
  requireBooleanValue(record, "synthetic", true, path, issues);
  optionalId(record, "actionLedgerEntryId", "actionLedgerEntry", path, issues);
  optionalString(record, "notes", path, issues);

  return issues;
});
