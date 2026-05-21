import { SignalSourceSchema, type SignalSource } from "../enums.js";
import type { PrefixedId } from "../id-prefixes.js";
import { toSourceDataQualityScore } from "../scales.js";
import { createEnumSchema, createObjectSchema } from "../schema.js";
import type { ValidationIssue } from "../schema.js";
import {
  addIssue,
  childPath,
  optionalId,
  optionalIdArray,
  optionalTimestamp,
  requireBoolean,
  requireBooleanValue,
  requireEnum,
  requireId,
  requireIdArray,
  requireInteger,
  requireScore,
  requireString,
  requireTimestamp,
  type MutableIssues
} from "../validation/object-validation.js";

export const DEGRADED_EVENT_TYPES = ["stale_data", "source_unavailable", "rate_limited", "missing_location", "duplicate_burst", "conflicting_report"] as const;
export type DegradedEventType = (typeof DEGRADED_EVENT_TYPES)[number];
export const DegradedEventTypeSchema = createEnumSchema("DegradedEventType", DEGRADED_EVENT_TYPES);

export const DATA_QUALITY_SEVERITIES = ["info", "warning", "critical"] as const;
export type DataQualitySeverity = (typeof DATA_QUALITY_SEVERITIES)[number];
export const DataQualitySeveritySchema = createEnumSchema("DataQualitySeverity", DATA_QUALITY_SEVERITIES);

export const FALLBACK_MODES = ["cached_data", "field_reports", "manual_escalation", "conservative_alerting", "downweight_duplicates"] as const;
export type FallbackMode = (typeof FALLBACK_MODES)[number];
export const FallbackModeSchema = createEnumSchema("FallbackMode", FALLBACK_MODES);

export const DATA_QUALITY_STATUSES = ["fresh", "stale", "missing", "duplicate", "low_confidence_location", "suspicious", "rate_limited", "unavailable"] as const;
export type DataQualityStatusValue = (typeof DATA_QUALITY_STATUSES)[number];
export const DataQualityStatusValueSchema = createEnumSchema("DataQualityStatusValue", DATA_QUALITY_STATUSES);

export interface DegradedModeEvent {
  readonly id: PrefixedId<"degradedModeEvent">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly createdAt: string;
  readonly source: SignalSource;
  readonly eventType: DegradedEventType;
  readonly affectedSignalIds: readonly PrefixedId<"signal">[];
  readonly severity: DataQualitySeverity;
  readonly fallbackMode: FallbackMode;
  readonly confidenceImpactScore: number;
  readonly userVisibleMessage: string;
  readonly traceEventId: PrefixedId<"agentTraceEvent">;
  readonly synthetic: true;
  readonly resolvedAt?: string;
  readonly relatedIncidentIds?: readonly PrefixedId<"incident">[];
  readonly actionLedgerEntryId?: PrefixedId<"actionLedgerEntry">;
}

export interface DataQualityStatus {
  readonly id: PrefixedId<"dataQualityStatus">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly source: SignalSource;
  readonly status: DataQualityStatusValue;
  readonly affectedSignalIds: readonly PrefixedId<"signal">[];
  readonly confidenceImpactScore: number;
  readonly sourceDataQualityScore: number;
  readonly fallbackMode: FallbackMode;
  readonly userVisibleMessage: string;
  readonly traceEventId: PrefixedId<"agentTraceEvent">;
  readonly synthetic: boolean;
}

const requireConfidenceImpact = (
  record: Record<string, unknown>,
  key: string,
  path: string,
  issues: MutableIssues,
  options: { readonly maximum?: number } = {}
): number | undefined => {
  const value = record[key];
  if (typeof value !== "number" || !Number.isInteger(value) || value < -100 || value > 100) {
    addIssue(issues, childPath(path, key), "invalid_confidence_impact", `${key} must be an integer from -100 to 100`, value);
    return undefined;
  }

  if (options.maximum !== undefined && value > options.maximum) {
    addIssue(issues, childPath(path, key), "invalid_confidence_impact", `${key} must be less than or equal to ${options.maximum}`, value);
    return undefined;
  }

  return value;
};

export const DegradedModeEventSchema = createObjectSchema<DegradedModeEvent>("DegradedModeEvent", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "degradedModeEvent", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireTimestamp(record, "createdAt", path, issues);
  requireEnum(record, "source", SignalSourceSchema, path, issues);
  requireEnum(record, "eventType", DegradedEventTypeSchema, path, issues);
  requireIdArray(record, "affectedSignalIds", "signal", path, issues, 1);
  requireEnum(record, "severity", DataQualitySeveritySchema, path, issues);
  requireEnum(record, "fallbackMode", FallbackModeSchema, path, issues);
  requireConfidenceImpact(record, "confidenceImpactScore", path, issues, { maximum: 0 });
  requireString(record, "userVisibleMessage", path, issues);
  requireId(record, "traceEventId", "agentTraceEvent", path, issues);
  requireBooleanValue(record, "synthetic", true, path, issues);
  optionalTimestamp(record, "resolvedAt", path, issues);
  optionalIdArray(record, "relatedIncidentIds", "incident", path, issues);
  optionalId(record, "actionLedgerEntryId", "actionLedgerEntry", path, issues);

  return issues;
});

export const DataQualityStatusSchema = createObjectSchema<DataQualityStatus>("DataQualityStatus", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "dataQualityStatus", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  const source = requireEnum(record, "source", SignalSourceSchema, path, issues);
  requireEnum(record, "status", DataQualityStatusValueSchema, path, issues);
  requireIdArray(record, "affectedSignalIds", "signal", path, issues);
  const confidenceImpactScore = requireConfidenceImpact(record, "confidenceImpactScore", path, issues);
  const sourceDataQualityScore = requireScore(record, "sourceDataQualityScore", path, issues);
  if (confidenceImpactScore !== undefined && sourceDataQualityScore !== undefined && toSourceDataQualityScore(confidenceImpactScore) !== sourceDataQualityScore) {
    addIssue(issues, childPath(path, "sourceDataQualityScore"), "source_quality_score_mismatch", "sourceDataQualityScore must equal clamp(100 + confidenceImpactScore)", sourceDataQualityScore);
  }
  requireEnum(record, "fallbackMode", FallbackModeSchema, path, issues);
  requireString(record, "userVisibleMessage", path, issues);
  requireId(record, "traceEventId", "agentTraceEvent", path, issues);
  const synthetic = requireBoolean(record, "synthetic", path, issues);
  if (source !== "optional_real_weather" && synthetic === false) {
    addIssue(issues, childPath(path, "synthetic"), "invalid_synthetic_flag", "non-optional-real data quality statuses must be synthetic", synthetic);
  }

  return issues;
});
