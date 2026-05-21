import type { PrefixedId } from "../id-prefixes.js";
import { createEnumSchema, createObjectSchema } from "../schema.js";
import type { ValidationIssue } from "../schema.js";
import {
  addIssue,
  childPath,
  optionalId,
  requireBooleanValue,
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

export const SIMULATION_METRIC_NAMES = [
  "responseTimeMinutes",
  "congestionIndex",
  "affectedPopulation",
  "affectedRadiusMeters",
  "severityScore",
  "resourceUtilizationPct",
  "alertSideEffectRiskScore",
  "correctionTimeMinutes",
  "heatVulnerabilityCoveragePct"
] as const;
export type SimulationMetricName = (typeof SIMULATION_METRIC_NAMES)[number];

export const SIMULATION_SCORE_METRICS = [
  "congestionIndex",
  "severityScore",
  "resourceUtilizationPct",
  "alertSideEffectRiskScore",
  "heatVulnerabilityCoveragePct"
] as const satisfies readonly SimulationMetricName[];

export const METRIC_COMPUTATION_PROVENANCES = ["antigravity_reviewed_helper_computed"] as const;
export type MetricComputationProvenance = (typeof METRIC_COMPUTATION_PROVENANCES)[number];
export const MetricComputationProvenanceSchema = createEnumSchema("MetricComputationProvenance", METRIC_COMPUTATION_PROVENANCES);

export type SimulationMetrics = Record<SimulationMetricName, number>;

export interface SimulationResult {
  readonly id: PrefixedId<"simulationResult">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly createdAt: string;
  readonly incidentIds: readonly PrefixedId<"incident">[];
  readonly inputPlanId: PrefixedId<"allocationPlan">;
  readonly actionLedgerEntryIds: readonly PrefixedId<"actionLedgerEntry">[];
  readonly modelLabel: string;
  readonly beforeMetrics: SimulationMetrics;
  readonly afterMetrics: SimulationMetrics;
  readonly deltaMetrics: Partial<SimulationMetrics>;
  readonly assumptions: readonly string[];
  readonly estimated: true;
  readonly synthetic: true;
  readonly baselineComparisonId?: PrefixedId<"baselineComparison">;
  readonly confidenceRange?: {
    readonly low: number;
    readonly high: number;
  };
  readonly traceEventId?: PrefixedId<"agentTraceEvent">;
  readonly agentOutputId?: PrefixedId<"agentOutput">;
  readonly metricComputationProvenance?: MetricComputationProvenance;
}

export type BaselineMetricComparison = Partial<Record<SimulationMetricName, { readonly baseline: number; readonly drainguard: number }>>;

export interface BaselineComparison {
  readonly id: PrefixedId<"baselineComparison">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly createdAt: string;
  readonly baselineName: string;
  readonly sameInputSignalIds: readonly PrefixedId<"signal">[];
  readonly sameResourceIds: readonly PrefixedId<"resource">[];
  readonly sameZoneIds: readonly PrefixedId<"zone">[];
  readonly agentPlanId: PrefixedId<"allocationPlan">;
  readonly baselinePlanSummary: string;
  readonly drainguardPlanSummary: string;
  readonly metricComparison: BaselineMetricComparison;
  readonly fairnessNotes: readonly string[];
  readonly synthetic: true;
  readonly simulationResultId?: PrefixedId<"simulationResult">;
  readonly traceEventId?: PrefixedId<"agentTraceEvent">;
  readonly agentOutputId?: PrefixedId<"agentOutput">;
}

const metricNameSet = new Set<string>(SIMULATION_METRIC_NAMES);
const scoreMetricSet = new Set<string>(SIMULATION_SCORE_METRICS);

const validateMetricValue = (record: Record<string, unknown>, key: string, path: string, issues: MutableIssues, allowNegative = false): void => {
  if (scoreMetricSet.has(key) && !allowNegative) {
    requireScore(record, key, path, issues);
    return;
  }

  const minimum = allowNegative ? undefined : 0;
  const value = record[key];
  if (["affectedPopulation", "affectedRadiusMeters"].includes(key)) {
    requireInteger(record, key, path, issues, minimum);
    return;
  }

  requireNumber(record, key, path, issues, minimum);
};

const validateSimulationMetrics = (
  record: Record<string, unknown>,
  path: string,
  issues: MutableIssues,
  options: { readonly requireAll: boolean; readonly allowNegative: boolean }
): void => {
  if (options.requireAll) {
    for (const key of SIMULATION_METRIC_NAMES) {
      validateMetricValue(record, key, path, issues, options.allowNegative);
    }
  }

  if (!options.requireAll && Object.keys(record).length === 0) {
    addIssue(issues, path, "empty_metrics", "deltaMetrics must include at least one approved metric", record);
  }

  for (const key of Object.keys(record)) {
    if (!metricNameSet.has(key)) {
      addIssue(issues, `${path}.${key}`, "unknown_metric", "metric names must match SimulationResult metrics", key);
      continue;
    }
    if (!options.requireAll) {
      validateMetricValue(record, key, path, issues, options.allowNegative);
    }
  }
};

const validateMetricComparison = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  if (Object.keys(record).length === 0) {
    addIssue(issues, path, "empty_metric_comparison", "metricComparison must include at least one approved metric", record);
  }

  for (const [key, value] of Object.entries(record)) {
    if (!metricNameSet.has(key)) {
      addIssue(issues, `${path}.${key}`, "unknown_metric", "metric names must match SimulationResult metrics", key);
      continue;
    }

    if (typeof value !== "object" || value === null || Array.isArray(value)) {
      addIssue(issues, `${path}.${key}`, "invalid_metric_comparison", "metric comparison values must be objects", value);
      continue;
    }

    const comparison = value as Record<string, unknown>;
    requireNumber(comparison, "baseline", `${path}.${key}`, issues, 0);
    requireNumber(comparison, "drainguard", `${path}.${key}`, issues, 0);
  }
};

export const SimulationResultSchema = createObjectSchema<SimulationResult>("SimulationResult", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "simulationResult", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireTimestamp(record, "createdAt", path, issues);
  requireIdArray(record, "incidentIds", "incident", path, issues, 1);
  requireId(record, "inputPlanId", "allocationPlan", path, issues);
  requireIdArray(record, "actionLedgerEntryIds", "actionLedgerEntry", path, issues, 1);
  requireString(record, "modelLabel", path, issues);
  const beforeMetrics = requireRecord(record, "beforeMetrics", path, issues);
  if (beforeMetrics) {
    validateSimulationMetrics(beforeMetrics, childPath(path, "beforeMetrics"), issues, { requireAll: true, allowNegative: false });
  }
  const afterMetrics = requireRecord(record, "afterMetrics", path, issues);
  if (afterMetrics) {
    validateSimulationMetrics(afterMetrics, childPath(path, "afterMetrics"), issues, { requireAll: true, allowNegative: false });
  }
  const deltaMetrics = requireRecord(record, "deltaMetrics", path, issues);
  if (deltaMetrics) {
    validateSimulationMetrics(deltaMetrics, childPath(path, "deltaMetrics"), issues, { requireAll: false, allowNegative: true });
  }
  requireStringArray(record, "assumptions", path, issues, 1);
  requireBooleanValue(record, "estimated", true, path, issues);
  requireBooleanValue(record, "synthetic", true, path, issues);
  optionalId(record, "baselineComparisonId", "baselineComparison", path, issues);
  const confidenceRange = "confidenceRange" in record ? requireRecord(record, "confidenceRange", path, issues) : undefined;
  if (confidenceRange) {
    const low = requireScore(confidenceRange, "low", childPath(path, "confidenceRange"), issues);
    const high = requireScore(confidenceRange, "high", childPath(path, "confidenceRange"), issues);
    if (low !== undefined && high !== undefined && low > high) {
      addIssue(issues, childPath(path, "confidenceRange"), "invalid_confidence_range", "confidenceRange.low must be less than or equal to high", confidenceRange);
    }
  }
  optionalId(record, "traceEventId", "agentTraceEvent", path, issues);
  optionalId(record, "agentOutputId", "agentOutput", path, issues);
  if ("metricComputationProvenance" in record) {
    const result = MetricComputationProvenanceSchema.safeParse(record.metricComputationProvenance, childPath(path, "metricComputationProvenance"));
    if (!result.success) {
      issues.push(...result.issues);
    }
  }

  return issues;
});

export const BaselineComparisonSchema = createObjectSchema<BaselineComparison>("BaselineComparison", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "baselineComparison", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireTimestamp(record, "createdAt", path, issues);
  const baselineName = requireString(record, "baselineName", path, issues);
  if (baselineName !== undefined && baselineName !== "rule_based_threshold_v1") {
    addIssue(issues, childPath(path, "baselineName"), "invalid_baseline_name", "baselineName must be rule_based_threshold_v1", baselineName);
  }
  requireIdArray(record, "sameInputSignalIds", "signal", path, issues, 1);
  requireIdArray(record, "sameResourceIds", "resource", path, issues, 1);
  requireIdArray(record, "sameZoneIds", "zone", path, issues, 1);
  requireId(record, "agentPlanId", "allocationPlan", path, issues);
  requireString(record, "baselinePlanSummary", path, issues);
  requireString(record, "drainguardPlanSummary", path, issues);
  const metricComparison = requireRecord(record, "metricComparison", path, issues);
  if (metricComparison) {
    validateMetricComparison(metricComparison, childPath(path, "metricComparison"), issues);
  }
  const fairnessNotes = requireStringArray(record, "fairnessNotes", path, issues, 1);
  if (fairnessNotes && !fairnessNotes.some((note) => note.includes("step_008_mobile_verification"))) {
    addIssue(issues, childPath(path, "fairnessNotes"), "missing_verification_fairness_note", "fairnessNotes must state that both systems receive step_008_mobile_verification", fairnessNotes);
  }
  requireBooleanValue(record, "synthetic", true, path, issues);
  optionalId(record, "simulationResultId", "simulationResult", path, issues);
  optionalId(record, "traceEventId", "agentTraceEvent", path, issues);
  optionalId(record, "agentOutputId", "agentOutput", path, issues);

  return issues;
});
