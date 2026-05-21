import { AgentNameSchema, AgentOutputTypeSchema, type AgentName, type AgentOutputType } from "../enums.js";
import type { PrefixedId } from "../id-prefixes.js";
import type { ObjectRef } from "../object-refs.js";
import { createEnumSchema, createObjectSchema } from "../schema.js";
import type { ValidationIssue } from "../schema.js";
import { validateObjectRefShape } from "./action-ledger.js";
import {
  addIssue,
  childPath,
  optionalId,
  optionalIdArray,
  optionalString,
  requireBoolean,
  requireBooleanValue,
  requireEnum,
  requireId,
  requireIdArray,
  requireInteger,
  requireNumber,
  requireRecordArray,
  requireString,
  requireStringArray,
  requireTimestamp,
  type MutableIssues
} from "../validation/object-validation.js";

export const TRACE_EVENT_KINDS = ["observe", "reason", "decide", "act", "evaluate", "adapt"] as const;
export type TraceEventKind = (typeof TRACE_EVENT_KINDS)[number];
export const TraceEventKindSchema = createEnumSchema("TraceEventKind", TRACE_EVENT_KINDS);

export const AGENT_RUN_STATUSES = ["planned", "running", "succeeded", "failed", "captured_replay"] as const;
export type AgentRunStatus = (typeof AGENT_RUN_STATUSES)[number];
export const AgentRunStatusSchema = createEnumSchema("AgentRunStatus", AGENT_RUN_STATUSES);

export const AGENT_RUN_PROVENANCES = ["antigravity_generated", "captured_replay", "deterministic_helper"] as const;
export type AgentRunProvenance = (typeof AGENT_RUN_PROVENANCES)[number];
export const AgentRunProvenanceSchema = createEnumSchema("AgentRunProvenance", AGENT_RUN_PROVENANCES);

export const AGENT_TRACE_PROVENANCES = ["antigravity_generated", "deterministic_helper", "static_fixture", "human_demo_control"] as const;
export type AgentTraceProvenance = (typeof AGENT_TRACE_PROVENANCES)[number];
export const AgentTraceProvenanceSchema = createEnumSchema("AgentTraceProvenance", AGENT_TRACE_PROVENANCES);

export const AGENT_OUTPUT_PROVENANCES = ["antigravity_generated", "captured_replay", "deterministic_helper"] as const;
export type AgentOutputProvenance = (typeof AGENT_OUTPUT_PROVENANCES)[number];
export const AgentOutputProvenanceSchema = createEnumSchema("AgentOutputProvenance", AGENT_OUTPUT_PROVENANCES);

export const MEASUREMENT_TYPES = ["measured", "estimated", "assumed"] as const;
export type MeasurementType = (typeof MEASUREMENT_TYPES)[number];
export const MeasurementTypeSchema = createEnumSchema("MeasurementType", MEASUREMENT_TYPES);

export interface ToolCallRef {
  readonly name: string;
  readonly id: string;
}

export interface AgentRun {
  readonly id: PrefixedId<"agentRun">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepIds: readonly PrefixedId<"scenarioStep">[];
  readonly agentName: AgentName;
  readonly startedAt: string;
  readonly completedAt: string;
  readonly status: AgentRunStatus;
  readonly inputObjectRefs: readonly ObjectRef[];
  readonly outputObjectRefs: readonly ObjectRef[];
  readonly toolCallRefs: readonly ToolCallRef[];
  readonly rawTraceRef?: string;
  readonly durationMs: number;
  readonly agentCallCount: number;
  readonly optionalApiCallCount: number;
  readonly estimatedCostUsd: number;
  readonly measurementType: MeasurementType;
  readonly provenance: AgentRunProvenance;
  readonly synthetic: true;
  readonly notes?: string;
  readonly errorSummary?: string;
  readonly traceEventIds?: readonly PrefixedId<"agentTraceEvent">[];
  readonly agentOutputIds?: readonly PrefixedId<"agentOutput">[];
  readonly noToolCallReason?: string;
  readonly testOnly?: boolean;
  readonly demoEvidenceEligible?: boolean;
  readonly evidenceBlockedReason?: string;
}

export interface AgentOutput {
  readonly id: PrefixedId<"agentOutput">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly agentRunId: PrefixedId<"agentRun">;
  readonly outputType: AgentOutputType;
  readonly summary: string;
  readonly stateDeltaRefs: readonly ObjectRef[];
  readonly actionLedgerEntryIds: readonly PrefixedId<"actionLedgerEntry">[];
  readonly traceEventIds: readonly PrefixedId<"agentTraceEvent">[];
  readonly provenance: AgentOutputProvenance;
  readonly synthetic: true;
  readonly confidenceDelta?: Record<string, number>;
  readonly severityDelta?: Record<string, number>;
  readonly resourceTradeOff?: string;
  readonly toolCallRefs?: readonly ToolCallRef[];
  readonly noToolCallReason?: string;
  readonly assumptionRefs?: readonly ObjectRef[];
  readonly metricComputationRefs?: readonly ObjectRef[];
  readonly testOnly?: boolean;
  readonly demoEvidenceEligible?: boolean;
}

export interface AgentTraceEvent {
  readonly id: PrefixedId<"agentTraceEvent">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly agentRunId: PrefixedId<"agentRun">;
  readonly occurredAt: string;
  readonly agentName: AgentName;
  readonly eventKind: TraceEventKind;
  readonly inputSignalIds: readonly PrefixedId<"signal">[];
  readonly incidentIds: readonly PrefixedId<"incident">[];
  readonly summary: string;
  readonly decision: string;
  readonly provenance: AgentTraceProvenance;
  readonly outputObjectRefs: readonly ObjectRef[];
  readonly agentOutputIds: readonly PrefixedId<"agentOutput">[];
  readonly exportable: boolean;
  readonly synthetic: true;
  readonly actionLedgerEntryIds?: readonly PrefixedId<"actionLedgerEntry">[];
  readonly confidenceDelta?: Record<string, number>;
  readonly severityDelta?: Record<string, number>;
  readonly resourceTradeOff?: string;
  readonly parentTraceEventId?: PrefixedId<"agentTraceEvent">;
  readonly rawTraceRef?: string;
  readonly toolCallRefs?: readonly ToolCallRef[];
}

const VALID_RAW_TRACE_REF = /^evidence\/traces\/[A-Za-z0-9._/-]+\.json$/;
const SIGNAL_FUSION_REF_TYPES = new Set(["Signal", "SignalCluster", "Incident", "DataQualityStatus"]);

const validateToolCallRefs = (records: readonly Record<string, unknown>[] | undefined, path: string, issues: MutableIssues): void => {
  if (!records) {
    return;
  }

  for (const [index, record] of records.entries()) {
    const itemPath = `${path}[${index}]`;
    requireString(record, "name", itemPath, issues);
    requireString(record, "id", itemPath, issues);
  }
};

const validateObjectRefs = (records: readonly Record<string, unknown>[] | undefined, path: string, issues: MutableIssues): void => {
  if (!records) {
    return;
  }

  for (const [index, record] of records.entries()) {
    validateObjectRefShape(record, `${path}[${index}]`, issues);
  }
};

const validateNumericDelta = (record: unknown, path: string, issues: MutableIssues): void => {
  if (record === undefined) {
    return;
  }

  if (typeof record !== "object" || record === null || Array.isArray(record)) {
    addIssue(issues, path, "invalid_delta_object", "delta fields must be objects with numeric values", record);
    return;
  }

  for (const [key, value] of Object.entries(record)) {
    if (typeof value !== "number" || Number.isNaN(value)) {
      addIssue(issues, `${path}.${key}`, "invalid_delta_value", "delta values must be numbers", value);
    }
  }
};

const validateRawTraceRef = (value: unknown, path: string, issues: MutableIssues): string | undefined => {
  if (value === undefined) {
    return undefined;
  }

  if (typeof value !== "string" || !VALID_RAW_TRACE_REF.test(value)) {
    addIssue(issues, path, "invalid_raw_trace_ref", "rawTraceRef must point to evidence/traces/*.json when real or captured evidence exists", value);
    return undefined;
  }

  return value;
};

export const AgentRunSchema = createObjectSchema<AgentRun>("AgentRun", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "agentRun", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireIdArray(record, "scenarioStepIds", "scenarioStep", path, issues, 1);
  requireEnum(record, "agentName", AgentNameSchema, path, issues);
  requireTimestamp(record, "startedAt", path, issues);
  requireTimestamp(record, "completedAt", path, issues);
  const status = requireEnum(record, "status", AgentRunStatusSchema, path, issues);
  const inputObjectRefs = requireRecordArray(record, "inputObjectRefs", path, issues);
  validateObjectRefs(inputObjectRefs, childPath(path, "inputObjectRefs"), issues);
  const outputObjectRefs = requireRecordArray(record, "outputObjectRefs", path, issues);
  validateObjectRefs(outputObjectRefs, childPath(path, "outputObjectRefs"), issues);
  const toolCallRefs = requireRecordArray(record, "toolCallRefs", path, issues);
  validateToolCallRefs(toolCallRefs, childPath(path, "toolCallRefs"), issues);
  const rawTraceRef = validateRawTraceRef(record.rawTraceRef, childPath(path, "rawTraceRef"), issues);
  requireInteger(record, "durationMs", path, issues, 0);
  requireInteger(record, "agentCallCount", path, issues, 0);
  requireInteger(record, "optionalApiCallCount", path, issues, 0);
  requireNumber(record, "estimatedCostUsd", path, issues, 0);
  requireEnum(record, "measurementType", MeasurementTypeSchema, path, issues);
  const provenance = requireEnum(record, "provenance", AgentRunProvenanceSchema, path, issues);
  requireBooleanValue(record, "synthetic", true, path, issues);
  optionalString(record, "notes", path, issues);
  optionalString(record, "errorSummary", path, issues);
  optionalIdArray(record, "traceEventIds", "agentTraceEvent", path, issues);
  optionalIdArray(record, "agentOutputIds", "agentOutput", path, issues);
  const noToolCallReason = optionalString(record, "noToolCallReason", path, issues);
  const testOnly = "testOnly" in record ? requireBoolean(record, "testOnly", path, issues) : undefined;
  const demoEvidenceEligible = "demoEvidenceEligible" in record ? requireBoolean(record, "demoEvidenceEligible", path, issues) : undefined;
  const evidenceBlockedReason = optionalString(record, "evidenceBlockedReason", path, issues);

  if ((status === "planned" || status === "running") && rawTraceRef) {
    addIssue(issues, childPath(path, "rawTraceRef"), "planned_raw_trace_ref", "planned or running records must not point to raw trace exports", rawTraceRef);
  }
  if ((status === "succeeded" || status === "captured_replay") && (provenance === "antigravity_generated" || provenance === "captured_replay") && !rawTraceRef) {
    addIssue(issues, childPath(path, "rawTraceRef"), "missing_raw_trace_ref", "succeeded or captured Antigravity evidence requires an evidence/traces/*.json rawTraceRef", record.rawTraceRef);
  }
  if (status === "failed" && !record.errorSummary) {
    addIssue(issues, childPath(path, "errorSummary"), "missing_error_summary", "failed AgentRun records must include errorSummary", record.errorSummary);
  }
  if (evidenceBlockedReason !== undefined && status !== "failed" && status !== "planned") {
    addIssue(issues, childPath(path, "evidenceBlockedReason"), "invalid_evidence_block", "evidenceBlockedReason is only valid for planned or failed records", evidenceBlockedReason);
  }
  if (testOnly === true && demoEvidenceEligible !== false) {
    addIssue(issues, childPath(path, "demoEvidenceEligible"), "test_output_demo_ineligible", "test-only executor records must set demoEvidenceEligible to false", demoEvidenceEligible);
  }
  if (testOnly === true && rawTraceRef) {
    addIssue(issues, childPath(path, "rawTraceRef"), "test_output_raw_trace_ref", "test-only executor records must not carry raw trace refs", rawTraceRef);
  }
  if (provenance === "antigravity_generated" && status === "succeeded" && toolCallRefs && toolCallRefs.length === 0) {
    if (!noToolCallReason) {
      addIssue(issues, childPath(path, "toolCallRefs"), "missing_tool_call_refs", "succeeded Antigravity runs require toolCallRefs unless noToolCallReason applies", toolCallRefs);
    } else if (outputObjectRefs && outputObjectRefs.length > 0) {
      addIssue(issues, childPath(path, "noToolCallReason"), "invalid_no_tool_call_reason", "noToolCallReason is not valid for state-changing runs with outputObjectRefs", noToolCallReason);
    }
  }

  return issues;
});

export const AgentOutputSchema = createObjectSchema<AgentOutput>("AgentOutput", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "agentOutput", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireId(record, "agentRunId", "agentRun", path, issues);
  const outputType = requireEnum(record, "outputType", AgentOutputTypeSchema, path, issues);
  requireString(record, "summary", path, issues);
  const stateDeltaRefs = requireRecordArray(record, "stateDeltaRefs", path, issues, 1);
  validateObjectRefs(stateDeltaRefs, childPath(path, "stateDeltaRefs"), issues);
  const actionLedgerEntryIds = requireIdArray(record, "actionLedgerEntryIds", "actionLedgerEntry", path, issues);
  requireIdArray(record, "traceEventIds", "agentTraceEvent", path, issues, 1);
  const provenance = requireEnum(record, "provenance", AgentOutputProvenanceSchema, path, issues);
  requireBooleanValue(record, "synthetic", true, path, issues);
  validateNumericDelta(record.confidenceDelta, childPath(path, "confidenceDelta"), issues);
  validateNumericDelta(record.severityDelta, childPath(path, "severityDelta"), issues);
  optionalString(record, "resourceTradeOff", path, issues);
  const toolCallRefs = "toolCallRefs" in record ? requireRecordArray(record, "toolCallRefs", path, issues) : undefined;
  validateToolCallRefs(toolCallRefs, childPath(path, "toolCallRefs"), issues);
  const noToolCallReason = optionalString(record, "noToolCallReason", path, issues);
  const assumptionRefs = "assumptionRefs" in record ? requireRecordArray(record, "assumptionRefs", path, issues) : undefined;
  validateObjectRefs(assumptionRefs, childPath(path, "assumptionRefs"), issues);
  const metricComputationRefs = "metricComputationRefs" in record ? requireRecordArray(record, "metricComputationRefs", path, issues) : undefined;
  validateObjectRefs(metricComputationRefs, childPath(path, "metricComputationRefs"), issues);
  const testOnly = "testOnly" in record ? requireBoolean(record, "testOnly", path, issues) : undefined;
  const demoEvidenceEligible = "demoEvidenceEligible" in record ? requireBoolean(record, "demoEvidenceEligible", path, issues) : undefined;

  if (testOnly === true && demoEvidenceEligible !== false) {
    addIssue(issues, childPath(path, "demoEvidenceEligible"), "test_output_demo_ineligible", "test-only executor outputs must set demoEvidenceEligible to false", demoEvidenceEligible);
  }
  if (outputType === "signal_fusion" && stateDeltaRefs) {
    let hasSignalOrCluster = false;
    for (const [index, ref] of stateDeltaRefs.entries()) {
      const type = ref.type;
      if (typeof type === "string" && !SIGNAL_FUSION_REF_TYPES.has(type)) {
        addIssue(issues, `${childPath(path, "stateDeltaRefs")}[${index}].type`, "invalid_signal_fusion_ref", "signal_fusion outputs may only reference Signal, SignalCluster, Incident, or DataQualityStatus", type);
      }
      if (type === "Signal" || type === "SignalCluster") {
        hasSignalOrCluster = true;
      }
    }
    if (!hasSignalOrCluster) {
      addIssue(issues, childPath(path, "stateDeltaRefs"), "missing_signal_fusion_signal_ref", "signal_fusion outputs must include at least one Signal or SignalCluster ref", stateDeltaRefs);
    }
  }
  if ((outputType === "simulation" || outputType === "baseline") && (!assumptionRefs || !metricComputationRefs)) {
    addIssue(issues, path, "missing_metric_review_refs", "simulation and baseline outputs must include assumptionRefs and metricComputationRefs", record);
  }
  if (provenance === "antigravity_generated" && (!toolCallRefs || toolCallRefs.length === 0)) {
    if (!noToolCallReason) {
      addIssue(issues, childPath(path, "toolCallRefs"), "missing_tool_call_refs", "Antigravity outputs require toolCallRefs unless noToolCallReason applies", toolCallRefs);
    } else if ((stateDeltaRefs && stateDeltaRefs.length > 0) || (actionLedgerEntryIds && actionLedgerEntryIds.length > 0)) {
      addIssue(issues, childPath(path, "noToolCallReason"), "invalid_no_tool_call_reason", "noToolCallReason is not valid for state-changing outputs", noToolCallReason);
    }
  }

  return issues;
});

export const AgentTraceEventSchema = createObjectSchema<AgentTraceEvent>("AgentTraceEvent", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "agentTraceEvent", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireId(record, "agentRunId", "agentRun", path, issues);
  requireTimestamp(record, "occurredAt", path, issues);
  requireEnum(record, "agentName", AgentNameSchema, path, issues);
  requireEnum(record, "eventKind", TraceEventKindSchema, path, issues);
  requireIdArray(record, "inputSignalIds", "signal", path, issues);
  requireIdArray(record, "incidentIds", "incident", path, issues);
  requireString(record, "summary", path, issues);
  requireString(record, "decision", path, issues);
  const provenance = requireEnum(record, "provenance", AgentTraceProvenanceSchema, path, issues);
  const outputObjectRefs = requireRecordArray(record, "outputObjectRefs", path, issues);
  validateObjectRefs(outputObjectRefs, childPath(path, "outputObjectRefs"), issues);
  requireIdArray(record, "agentOutputIds", "agentOutput", path, issues, provenance === "antigravity_generated" ? 1 : 0);
  const exportable = requireBoolean(record, "exportable", path, issues);
  if (provenance === "antigravity_generated" && exportable === false) {
    addIssue(issues, childPath(path, "exportable"), "non_exportable_antigravity_trace", "Antigravity demo evidence trace rows must be exportable", exportable);
  }
  requireBooleanValue(record, "synthetic", true, path, issues);
  optionalIdArray(record, "actionLedgerEntryIds", "actionLedgerEntry", path, issues);
  validateNumericDelta(record.confidenceDelta, childPath(path, "confidenceDelta"), issues);
  validateNumericDelta(record.severityDelta, childPath(path, "severityDelta"), issues);
  optionalString(record, "resourceTradeOff", path, issues);
  optionalId(record, "parentTraceEventId", "agentTraceEvent", path, issues);
  validateRawTraceRef(record.rawTraceRef, childPath(path, "rawTraceRef"), issues);
  const toolCallRefs = "toolCallRefs" in record ? requireRecordArray(record, "toolCallRefs", path, issues) : undefined;
  validateToolCallRefs(toolCallRefs, childPath(path, "toolCallRefs"), issues);

  return issues;
});
