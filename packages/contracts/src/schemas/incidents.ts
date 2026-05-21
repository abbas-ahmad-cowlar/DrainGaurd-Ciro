import {
  ConfidenceLabelSchema,
  CrisisTypeSchema,
  IncidentStatusSchema,
  SeverityLevelSchema,
  type ConfidenceLabel,
  type CrisisType,
  type IncidentStatus,
  type SeverityLevel
} from "../enums.js";
import type { PrefixedId } from "../id-prefixes.js";
import { getConfidenceLabel, getSeverityLevel, SEVERITY_FACTOR_WEIGHTS } from "../scales.js";
import { createObjectSchema } from "../schema.js";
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
  requireEnumArray,
  requireId,
  requireIdArray,
  requireInteger,
  requireNumber,
  requireRecord,
  requireRecordArray,
  requireScore,
  requireString,
  requireStringArray,
  requireTimestamp,
  type MutableIssues
} from "../validation/object-validation.js";

export interface Incident {
  readonly id: PrefixedId<"incident">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly title: string;
  readonly status: IncidentStatus;
  readonly primaryCrisisType: CrisisType;
  readonly zoneId: PrefixedId<"zone">;
  readonly locationLabel: string;
  readonly currentClassificationId: PrefixedId<"classification">;
  readonly classificationHistoryIds: readonly PrefixedId<"classification">[];
  readonly currentSeverityAssessmentId: PrefixedId<"severityAssessment">;
  readonly relatedSignalIds: readonly PrefixedId<"signal">[];
  readonly affectedPopulationEstimate: number;
  readonly expectedDurationMinutes: number;
  readonly peakImpactAt: string;
  readonly assignedResourceIds: readonly PrefixedId<"resource">[];
  readonly actionLedgerEntryIds: readonly PrefixedId<"actionLedgerEntry">[];
  readonly traceEventIds: readonly PrefixedId<"agentTraceEvent">[];
  readonly synthetic: true;
  readonly resolvedAt?: string;
  readonly publicAlertIds?: readonly PrefixedId<"publicAlert">[];
  readonly stakeholderMessageIds?: readonly PrefixedId<"stakeholderMessage">[];
  readonly verificationTaskIds?: readonly PrefixedId<"fieldVerificationTask">[];
  readonly verificationReportIds?: readonly PrefixedId<"fieldVerificationReport">[];
  readonly degradedModeEventIds?: readonly PrefixedId<"degradedModeEvent">[];
  readonly latestSimulationResultId?: PrefixedId<"simulationResult">;
  readonly baselineComparisonId?: PrefixedId<"baselineComparison">;
  readonly notes?: string;
}

export interface CrisisHypothesis {
  readonly type: CrisisType;
  readonly confidenceScore: number;
  readonly confidenceLabel: ConfidenceLabel;
  readonly supportingSignalIds: readonly PrefixedId<"signal">[];
  readonly contradictingSignalIds: readonly PrefixedId<"signal">[];
  readonly responseImplication: string;
}

export interface CrisisClassification {
  readonly id: PrefixedId<"classification">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly incidentId: PrefixedId<"incident">;
  readonly createdAt: string;
  readonly primaryType: CrisisType;
  readonly primaryConfidenceScore: number;
  readonly primaryConfidenceLabel: ConfidenceLabel;
  readonly hypotheses: readonly CrisisHypothesis[];
  readonly needsVerification: boolean;
  readonly supportingSignalIds: readonly PrefixedId<"signal">[];
  readonly contradictingSignalIds: readonly PrefixedId<"signal">[];
  readonly rationale: string;
  readonly synthetic: true;
  readonly previousClassificationId?: PrefixedId<"classification">;
  readonly verificationTaskId?: PrefixedId<"fieldVerificationTask">;
  readonly agentTraceEventId?: PrefixedId<"agentTraceEvent">;
}

export interface SeverityAssessment {
  readonly id: PrefixedId<"severityAssessment">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly incidentId: PrefixedId<"incident">;
  readonly createdAt: string;
  readonly severityScore: number;
  readonly severityLevel: SeverityLevel;
  readonly factors: Record<keyof typeof SEVERITY_FACTOR_WEIGHTS, number>;
  readonly affectedRadiusMeters: number;
  readonly affectedPopulationEstimate: number;
  readonly expectedDurationMinutes: number;
  readonly peakImpactAt: string;
  readonly likelyEvolution: string;
  readonly uncertaintyRange: {
    readonly low: number;
    readonly high: number;
  };
  readonly synthetic: true;
  readonly agentTraceEventId?: PrefixedId<"agentTraceEvent">;
  readonly previousSeverityAssessmentId?: PrefixedId<"severityAssessment">;
}

const validateHypothesis = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  requireEnum(record, "type", CrisisTypeSchema, path, issues);
  const confidenceScore = requireScore(record, "confidenceScore", path, issues);
  const confidenceLabel = requireEnum(record, "confidenceLabel", ConfidenceLabelSchema, path, issues);
  requireIdArray(record, "supportingSignalIds", "signal", path, issues);
  requireIdArray(record, "contradictingSignalIds", "signal", path, issues);
  requireString(record, "responseImplication", path, issues);

  if (confidenceScore !== undefined && confidenceLabel !== undefined && getConfidenceLabel(confidenceScore) !== confidenceLabel) {
    addIssue(issues, childPath(path, "confidenceLabel"), "confidence_label_mismatch", "hypothesis confidenceLabel must match confidenceScore", confidenceLabel);
  }
};

const validateSeverityFactors = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  for (const key of Object.keys(SEVERITY_FACTOR_WEIGHTS)) {
    requireScore(record, key, path, issues);
  }
};

export const IncidentSchema = createObjectSchema<Incident>("Incident", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "incident", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireTimestamp(record, "createdAt", path, issues);
  requireTimestamp(record, "updatedAt", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireString(record, "title", path, issues);
  const status = requireEnum(record, "status", IncidentStatusSchema, path, issues);
  requireEnum(record, "primaryCrisisType", CrisisTypeSchema, path, issues);
  requireId(record, "zoneId", "zone", path, issues);
  requireString(record, "locationLabel", path, issues);
  const currentClassificationId = requireId(record, "currentClassificationId", "classification", path, issues);
  const classificationHistoryIds = requireIdArray(record, "classificationHistoryIds", "classification", path, issues, 1);
  if (currentClassificationId && classificationHistoryIds && !classificationHistoryIds.includes(currentClassificationId)) {
    addIssue(issues, childPath(path, "classificationHistoryIds"), "missing_current_classification", "classificationHistoryIds must include currentClassificationId", classificationHistoryIds);
  }
  requireId(record, "currentSeverityAssessmentId", "severityAssessment", path, issues);
  requireIdArray(record, "relatedSignalIds", "signal", path, issues);
  requireInteger(record, "affectedPopulationEstimate", path, issues, 0);
  requireInteger(record, "expectedDurationMinutes", path, issues, 0);
  requireTimestamp(record, "peakImpactAt", path, issues);
  requireIdArray(record, "assignedResourceIds", "resource", path, issues);
  requireIdArray(record, "actionLedgerEntryIds", "actionLedgerEntry", path, issues);
  requireIdArray(record, "traceEventIds", "agentTraceEvent", path, issues);
  requireBooleanValue(record, "synthetic", true, path, issues);
  if (status === "resolved" && !("resolvedAt" in record)) {
    addIssue(issues, childPath(path, "resolvedAt"), "missing_resolved_at", "resolved incidents must include resolvedAt", record.resolvedAt);
  }
  optionalTimestamp(record, "resolvedAt", path, issues);
  optionalIdArray(record, "publicAlertIds", "publicAlert", path, issues);
  optionalIdArray(record, "stakeholderMessageIds", "stakeholderMessage", path, issues);
  optionalIdArray(record, "verificationTaskIds", "fieldVerificationTask", path, issues);
  optionalIdArray(record, "verificationReportIds", "fieldVerificationReport", path, issues);
  optionalIdArray(record, "degradedModeEventIds", "degradedModeEvent", path, issues);
  optionalId(record, "latestSimulationResultId", "simulationResult", path, issues);
  optionalId(record, "baselineComparisonId", "baselineComparison", path, issues);
  optionalString(record, "notes", path, issues);

  return issues;
});

export const CrisisClassificationSchema = createObjectSchema<CrisisClassification>("CrisisClassification", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "classification", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireId(record, "incidentId", "incident", path, issues);
  requireTimestamp(record, "createdAt", path, issues);
  requireEnum(record, "primaryType", CrisisTypeSchema, path, issues);
  const primaryConfidenceScore = requireScore(record, "primaryConfidenceScore", path, issues);
  const primaryConfidenceLabel = requireEnum(record, "primaryConfidenceLabel", ConfidenceLabelSchema, path, issues);
  if (primaryConfidenceScore !== undefined && primaryConfidenceLabel !== undefined && getConfidenceLabel(primaryConfidenceScore) !== primaryConfidenceLabel) {
    addIssue(issues, childPath(path, "primaryConfidenceLabel"), "confidence_label_mismatch", "primaryConfidenceLabel must match primaryConfidenceScore", primaryConfidenceLabel);
  }
  const hypotheses = requireRecordArray(record, "hypotheses", path, issues, 1);
  if (hypotheses) {
    for (const [index, hypothesis] of hypotheses.entries()) {
      validateHypothesis(hypothesis, `${childPath(path, "hypotheses")}[${index}]`, issues);
    }
  }
  requireIdArray(record, "supportingSignalIds", "signal", path, issues);
  requireIdArray(record, "contradictingSignalIds", "signal", path, issues);
  requireString(record, "rationale", path, issues);
  requireBooleanValue(record, "synthetic", true, path, issues);
  requireBoolean(record, "needsVerification", path, issues);
  optionalId(record, "previousClassificationId", "classification", path, issues);
  optionalId(record, "verificationTaskId", "fieldVerificationTask", path, issues);
  optionalId(record, "agentTraceEventId", "agentTraceEvent", path, issues);

  return issues;
});

export const SeverityAssessmentSchema = createObjectSchema<SeverityAssessment>("SeverityAssessment", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "severityAssessment", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireId(record, "incidentId", "incident", path, issues);
  requireTimestamp(record, "createdAt", path, issues);
  const severityScore = requireScore(record, "severityScore", path, issues);
  const severityLevel = requireEnum(record, "severityLevel", SeverityLevelSchema, path, issues);
  if (severityScore !== undefined && severityLevel !== undefined && getSeverityLevel(severityScore) !== severityLevel) {
    addIssue(issues, childPath(path, "severityLevel"), "severity_level_mismatch", "severityLevel must match severityScore", severityLevel);
  }
  const factors = requireRecord(record, "factors", path, issues);
  if (factors) {
    validateSeverityFactors(factors, childPath(path, "factors"), issues);
  }
  requireInteger(record, "affectedRadiusMeters", path, issues, 0);
  requireInteger(record, "affectedPopulationEstimate", path, issues, 0);
  requireInteger(record, "expectedDurationMinutes", path, issues, 0);
  requireTimestamp(record, "peakImpactAt", path, issues);
  requireString(record, "likelyEvolution", path, issues);
  const uncertaintyRange = requireRecord(record, "uncertaintyRange", path, issues);
  if (uncertaintyRange) {
    const low = requireNumber(uncertaintyRange, "low", childPath(path, "uncertaintyRange"), issues, 0);
    const high = requireNumber(uncertaintyRange, "high", childPath(path, "uncertaintyRange"), issues, 0);
    if (low !== undefined && high !== undefined && low > high) {
      addIssue(issues, childPath(path, "uncertaintyRange"), "invalid_uncertainty_range", "uncertaintyRange.low must be less than or equal to high", uncertaintyRange);
    }
  }
  requireBooleanValue(record, "synthetic", true, path, issues);
  optionalId(record, "agentTraceEventId", "agentTraceEvent", path, issues);
  optionalId(record, "previousSeverityAssessmentId", "severityAssessment", path, issues);

  return issues;
});
