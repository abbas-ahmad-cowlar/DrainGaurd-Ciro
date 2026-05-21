import { CrisisTypeSchema, SignalSourceSchema, type CrisisType, type SignalSource } from "../enums.js";
import type { PrefixedId } from "../id-prefixes.js";
import { createObjectSchema } from "../schema.js";
import type { ValidationIssue } from "../schema.js";
import {
  addIssue,
  childPath,
  optionalEnumArray,
  optionalId,
  optionalIdArray,
  optionalScore,
  optionalString,
  optionalStringArray,
  optionalBoolean,
  requireBooleanValue,
  requireEnum,
  requireEnumArray,
  requireId,
  requireIdArray,
  requireInteger,
  requireNumber,
  requireRecord,
  requireScore,
  requireString,
  requireStringArray,
  requireTimestamp,
  type MutableIssues
} from "../validation/object-validation.js";

export interface SignalLocation {
  readonly label: string;
  readonly lat: number;
  readonly lng: number;
}

export interface ExpectedTraceEffect {
  readonly eventKind: string;
  readonly expectedTraceCategory: string;
}

export interface Signal {
  readonly id: PrefixedId<"signal">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly source: SignalSource;
  readonly sourceLabel: string;
  readonly observedAt: string;
  readonly receivedAt: string;
  readonly scenarioTimeSeconds: number;
  readonly zoneId: PrefixedId<"zone">;
  readonly location: SignalLocation;
  readonly locationConfidenceScore: number;
  readonly sourceCredibilityScore: number;
  readonly freshnessSeconds: number;
  readonly urgencyScore: number;
  readonly contradictionLevelScore: number;
  readonly crisisTypeHint: CrisisType;
  readonly payload: Record<string, unknown>;
  readonly dataQualityFlags: readonly string[];
  readonly expectedTraceEffect: ExpectedTraceEffect;
  readonly synthetic: boolean;
  readonly relatedIncidentId?: PrefixedId<"incident">;
  readonly duplicateOfSignalId?: PrefixedId<"signal">;
  readonly contradictsSignalIds?: readonly PrefixedId<"signal">[];
  readonly supportsHypothesisTypes?: readonly CrisisType[];
  readonly contradictsHypothesisTypes?: readonly CrisisType[];
  readonly optionalRealData?: boolean;
  readonly textExcerpt?: string;
  readonly suspicionFlags?: readonly string[];
  readonly misinformationRiskScore?: number;
  readonly rumorVelocityPerMinute?: number;
}

export interface SignalCluster {
  readonly id: PrefixedId<"signalCluster">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly primaryZoneId: PrefixedId<"zone">;
  readonly topic: string;
  readonly signalIds: readonly PrefixedId<"signal">[];
  readonly sourceCounts: Partial<Record<SignalSource, number>>;
  readonly crisisTypeHints: readonly CrisisType[];
  readonly firstObservedAt: string;
  readonly lastObservedAt: string;
  readonly mentionVelocityPerMinute: number;
  readonly duplicateCount: number;
  readonly contradictionLevelScore: number;
  readonly confidenceContributionScore: number;
  readonly synthetic: boolean;
  readonly relatedIncidentId?: PrefixedId<"incident">;
  readonly summary?: string;
  readonly dataQualityFlags?: readonly string[];
  readonly suspicionFlags?: readonly string[];
  readonly misinformationRiskScore?: number;
}

const validateLocation = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  requireString(record, "label", path, issues);
  requireNumber(record, "lat", path, issues);
  requireNumber(record, "lng", path, issues);
};

const validateExpectedTraceEffect = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  requireString(record, "eventKind", path, issues);
  requireString(record, "expectedTraceCategory", path, issues);
};

const validateHeatClinicPayload = (payload: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  if (payload.signalSubtype !== "clinic_call") {
    addIssue(issues, childPath(path, "signalSubtype"), "invalid_payload_subtype", "step_005_heat_signal payload.signalSubtype must be clinic_call", payload.signalSubtype);
  }
  requireInteger(payload, "heatSymptomsCount", path, issues, 0);
  requireScore(payload, "clinicOrCallCredibilityScore", path, issues);
};

const validateSourceCounts = (sourceCounts: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  for (const [key, value] of Object.entries(sourceCounts)) {
    const sourceResult = SignalSourceSchema.safeParse(key, `${path}.${key}`);
    if (!sourceResult.success) {
      issues.push(...sourceResult.issues);
      continue;
    }

    if (typeof value !== "number" || !Number.isInteger(value) || value < 0) {
      addIssue(issues, `${path}.${key}`, "invalid_count", "sourceCounts values must be non-negative integers", value);
    }
  }
};

export const SignalSchema = createObjectSchema<Signal>("Signal", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "signal", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  const scenarioStepId = requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  const source = requireEnum(record, "source", SignalSourceSchema, path, issues);
  requireString(record, "sourceLabel", path, issues);
  requireTimestamp(record, "observedAt", path, issues);
  requireTimestamp(record, "receivedAt", path, issues);
  requireInteger(record, "scenarioTimeSeconds", path, issues, 0);
  requireId(record, "zoneId", "zone", path, issues);
  const location = requireRecord(record, "location", path, issues);
  if (location) {
    validateLocation(location, childPath(path, "location"), issues);
  }
  requireScore(record, "locationConfidenceScore", path, issues);
  requireScore(record, "sourceCredibilityScore", path, issues);
  requireInteger(record, "freshnessSeconds", path, issues, 0);
  requireScore(record, "urgencyScore", path, issues);
  requireScore(record, "contradictionLevelScore", path, issues);
  requireEnum(record, "crisisTypeHint", CrisisTypeSchema, path, issues);
  const payload = requireRecord(record, "payload", path, issues);
  requireStringArray(record, "dataQualityFlags", path, issues);
  const expectedTraceEffect = requireRecord(record, "expectedTraceEffect", path, issues);
  if (expectedTraceEffect) {
    validateExpectedTraceEffect(expectedTraceEffect, childPath(path, "expectedTraceEffect"), issues);
  }

  if (source === "optional_real_weather") {
    if (record.synthetic !== false) {
      addIssue(issues, childPath(path, "synthetic"), "invalid_synthetic_flag", "optional real weather signals must set synthetic to false", record.synthetic);
    }
    if (record.optionalRealData !== true) {
      addIssue(issues, childPath(path, "optionalRealData"), "invalid_optional_real_data", "optional real weather signals must set optionalRealData to true", record.optionalRealData);
    }
  } else {
    requireBooleanValue(record, "synthetic", true, path, issues);
    const optionalRealData = optionalBoolean(record, "optionalRealData", path, issues);
    if (optionalRealData === true) {
      addIssue(issues, childPath(path, "optionalRealData"), "invalid_optional_real_data", "optionalRealData is only allowed for optional_real_weather signals", optionalRealData);
    }
  }

  optionalId(record, "relatedIncidentId", "incident", path, issues);
  optionalId(record, "duplicateOfSignalId", "signal", path, issues);
  optionalIdArray(record, "contradictsSignalIds", "signal", path, issues);
  optionalEnumArray(record, "supportsHypothesisTypes", CrisisTypeSchema, path, issues);
  optionalEnumArray(record, "contradictsHypothesisTypes", CrisisTypeSchema, path, issues);
  optionalString(record, "textExcerpt", path, issues);
  optionalStringArray(record, "suspicionFlags", path, issues);
  optionalScore(record, "misinformationRiskScore", path, issues);
  if ("rumorVelocityPerMinute" in record) {
    requireNumber(record, "rumorVelocityPerMinute", path, issues, 0);
  }

  if (scenarioStepId === "step_005_heat_signal") {
    if (source !== "citizen_social") {
      addIssue(issues, childPath(path, "source"), "invalid_heat_signal_source", "step_005_heat_signal must use source citizen_social", source);
    }
    if (record.sourceLabel !== "Synthetic clinic/call report") {
      addIssue(issues, childPath(path, "sourceLabel"), "invalid_heat_signal_source_label", "step_005_heat_signal must use sourceLabel Synthetic clinic/call report", record.sourceLabel);
    }
    if (payload) {
      validateHeatClinicPayload(payload, childPath(path, "payload"), issues);
    }
  }

  return issues;
});

export const SignalClusterSchema = createObjectSchema<SignalCluster>("SignalCluster", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "signalCluster", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireTimestamp(record, "createdAt", path, issues);
  requireTimestamp(record, "updatedAt", path, issues);
  requireId(record, "primaryZoneId", "zone", path, issues);
  requireString(record, "topic", path, issues);
  requireIdArray(record, "signalIds", "signal", path, issues, 1);
  const sourceCounts = requireRecord(record, "sourceCounts", path, issues);
  if (sourceCounts) {
    validateSourceCounts(sourceCounts, childPath(path, "sourceCounts"), issues);
  }
  requireEnumArray(record, "crisisTypeHints", CrisisTypeSchema, path, issues, 1);
  requireTimestamp(record, "firstObservedAt", path, issues);
  requireTimestamp(record, "lastObservedAt", path, issues);
  requireNumber(record, "mentionVelocityPerMinute", path, issues, 0);
  requireInteger(record, "duplicateCount", path, issues, 0);
  requireScore(record, "contradictionLevelScore", path, issues);
  requireScore(record, "confidenceContributionScore", path, issues);
  requireBooleanValue(record, "synthetic", true, path, issues);
  optionalId(record, "relatedIncidentId", "incident", path, issues);
  optionalString(record, "summary", path, issues);
  optionalStringArray(record, "dataQualityFlags", path, issues);
  optionalStringArray(record, "suspicionFlags", path, issues);
  optionalScore(record, "misinformationRiskScore", path, issues);

  return issues;
});
