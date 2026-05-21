import type { ConfidenceLabel, SeverityLevel, SourceCredibilityLabel } from "./enums.js";
import { assertScore, clampScore } from "./validation/score-validation.js";

export interface ScoreBand<TLabel extends string> {
  readonly min: number;
  readonly max: number;
  readonly label: TLabel;
}

export const CONFIDENCE_BANDS = {
  possible: { label: "possible", min: 0, max: 49 },
  probable: { label: "probable", min: 50, max: 74 },
  likely: { label: "likely", min: 75, max: 89 },
  confirmed: { label: "confirmed", min: 90, max: 100 }
} as const satisfies Record<ConfidenceLabel, ScoreBand<ConfidenceLabel>>;

export const SEVERITY_BANDS = {
  low: { label: "low", min: 0, max: 24 },
  guarded: { label: "guarded", min: 25, max: 49 },
  high: { label: "high", min: 50, max: 74 },
  critical: { label: "critical", min: 75, max: 100 }
} as const satisfies Record<SeverityLevel, ScoreBand<SeverityLevel>>;

export const SOURCE_CREDIBILITY_BANDS = {
  low: { label: "low", min: 0, max: 39 },
  moderate: { label: "moderate", min: 40, max: 69 },
  high: { label: "high", min: 70, max: 89 },
  verified: { label: "verified", min: 90, max: 100 }
} as const satisfies Record<SourceCredibilityLabel, ScoreBand<SourceCredibilityLabel>>;

export const SEVERITY_FACTOR_WEIGHTS = {
  affectedPopulationScore: 20,
  urgencyScore: 20,
  vulnerabilityScore: 20,
  spreadRiskScore: 15,
  expectedDurationScore: 10,
  criticalInfrastructureScore: 10,
  confidenceAdjustmentScore: 5
} as const;

export const CONFIDENCE_FACTOR_WEIGHTS = {
  sourceCredibilityScore: 20,
  locationConfidenceScore: 15,
  freshnessScore: 10,
  signalVelocityScore: 10,
  crossSourceCorroborationScore: 20,
  scenarioContextSupportScore: 15,
  fieldVerificationStrengthScore: 10
} as const;

export const ALLOCATION_SCORE_WEIGHTS = {
  impactReductionScore: 25,
  responseTimeScore: 15,
  vulnerabilityCoverageScore: 20,
  resourceScarcityFitScore: 15,
  confidenceRiskManagementScore: 10,
  sideEffectRiskReductionScore: 10,
  roadAccessFeasibilityScore: 5
} as const;

const labelForScore = <TLabel extends string>(score: number, bands: Record<string, ScoreBand<TLabel>>): TLabel => {
  const validScore = assertScore(score);
  const band = Object.values(bands).find((candidate) => validScore >= candidate.min && validScore <= candidate.max);

  if (!band) {
    throw new RangeError(`No score band found for ${validScore}`);
  }

  return band.label;
};

export const getConfidenceLabel = (score: number): ConfidenceLabel => labelForScore(score, CONFIDENCE_BANDS);
export const getSeverityLevel = (score: number): SeverityLevel => labelForScore(score, SEVERITY_BANDS);
export const getSourceCredibilityLabel = (score: number): SourceCredibilityLabel => labelForScore(score, SOURCE_CREDIBILITY_BANDS);
export const toSourceDataQualityScore = (confidenceImpactScore: number): number => clampScore(100 + confidenceImpactScore);
