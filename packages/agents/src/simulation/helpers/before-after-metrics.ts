import type { PrefixedId } from "@drainguard/contracts";
import {
  createDeterministicMetricPoint,
  recomputeDeterministicMetricValue,
  ref,
  type DeterministicMetricInput,
  type DeterministicMetricPoint
} from "../provenance/metric-provenance.js";

export { recomputeDeterministicMetricValue };

export const PHASE6_REQUIRED_BEFORE_AFTER_METRIC_NAMES = [
  "responseTimeMinutes",
  "congestionIndex",
  "affectedPopulationEstimate",
  "affectedRadiusMeters",
  "waterSeverityScore",
  "heatSeverityScore",
  "resourceUtilizationPct",
  "heatVulnerabilityCoveragePct",
  "alertSideEffectRiskScore",
  "correctionTimeMinutes"
] as const;

export type Phase6BeforeAfterMetricName = (typeof PHASE6_REQUIRED_BEFORE_AFTER_METRIC_NAMES)[number];

export interface Phase6BeforeAfterMetricRow {
  readonly metricName: Phase6BeforeAfterMetricName;
  readonly before: DeterministicMetricPoint<Phase6BeforeAfterMetricName>;
  readonly after: DeterministicMetricPoint<Phase6BeforeAfterMetricName>;
  readonly delta: number | null;
}

export interface Phase6BeforeAfterMetricSet {
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly label: "Scenario estimates";
  readonly metrics: readonly Phase6BeforeAfterMetricRow[];
}

const scenarioStepId = "step_010_simulation_update" as const;
const defaultInputRefs = Object.freeze([
  ref("AllocationPlan", "plan_recovery_001"),
  ref("FieldVerificationReport", "vr_g10_water_001"),
  ref("PublicAlert", "alert_g10_corrected_001"),
  ref("ActionLedgerEntry", "act_simulation_update_001")
]);
const defaultAssumptionRefs = Object.freeze([
  ref("AllocationPlan", "plan_recovery_001"),
  ref("FieldVerificationReport", "vr_g10_water_001"),
  ref("ResourceInventorySnapshot", "ris_step_006")
]);
const limitationNotes = Object.freeze([
  "Scenario estimates only; no hydrology, traffic, or real dispatch prediction model is used.",
  "Deterministic helper arithmetic is not Antigravity interpretation or final trace evidence."
]);

const point = (
  metricName: Phase6BeforeAfterMetricName,
  phase: "before" | "after",
  unit: string,
  formulaLabel: string,
  formulaSummary: string,
  inputs: readonly DeterministicMetricInput[],
  assumptionValues: Readonly<Record<string, string | number | boolean>>,
  helperMetricRef: string
): DeterministicMetricPoint<Phase6BeforeAfterMetricName> =>
  createDeterministicMetricPoint({
    helperMetricRef,
    metricName,
    phase,
    value: inputs.reduce((total, input) => total + input.value, 0),
    unit,
    formulaLabel,
    formulaSummary,
    scenarioStepId,
    inputRefs: defaultInputRefs,
    assumptionRefs: defaultAssumptionRefs,
    assumptionValues,
    limitationNotes,
    recompute: {
      operation: "sum",
      inputs
    }
  });

const notApplicablePoint = (
  metricName: Phase6BeforeAfterMetricName,
  unit: string,
  helperMetricRef: string
): DeterministicMetricPoint<Phase6BeforeAfterMetricName> =>
  createDeterministicMetricPoint({
    helperMetricRef,
    metricName,
    phase: "before",
    value: null,
    unit,
    formulaLabel: "not_applicable_pre_verification",
    formulaSummary: "Correction time is not applicable before accepted mobile verification starts the correction timer.",
    scenarioStepId,
    inputRefs: [ref("ScenarioStep", "step_008_mobile_verification")],
    assumptionRefs: [ref("FieldVerificationReport", "vr_g10_water_001")],
    assumptionValues: {
      acceptedFieldVerificationRequired: true
    },
    limitationNotes,
    recompute: {
      operation: "not_applicable",
      inputs: []
    },
    notApplicableReason: "Correction time is not applicable before accepted mobile verification."
  });

const metricRow = (
  metricName: Phase6BeforeAfterMetricName,
  before: DeterministicMetricPoint<Phase6BeforeAfterMetricName>,
  after: DeterministicMetricPoint<Phase6BeforeAfterMetricName>
): Phase6BeforeAfterMetricRow =>
  Object.freeze({
    metricName,
    before,
    after,
    delta: before.value === null || after.value === null ? null : after.value - before.value
  });

export const buildPhase6BeforeAfterMetricSet = (): Phase6BeforeAfterMetricSet =>
  Object.freeze({
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId,
    label: "Scenario estimates",
    metrics: Object.freeze([
      metricRow(
        "responseTimeMinutes",
        point(
          "responseTimeMinutes",
          "before",
          "minutes",
          "base_travel_plus_congestion_plus_triage",
          "Base travel time plus congestion delay plus uncoordinated triage delay.",
          [
            { label: "baseTravelMinutes", value: 12 },
            { label: "congestionDelayMinutes", value: 10 },
            { label: "uncoordinatedTriageDelayMinutes", value: 10 }
          ],
          { baseTravelMinutes: 12, congestionDelayMinutes: 10, uncoordinatedTriageDelayMinutes: 10 },
          "helper_metric_phase6_responseTimeMinutes_before"
        ),
        point(
          "responseTimeMinutes",
          "after",
          "minutes",
          "targeted_travel_plus_staged_routing",
          "Base travel time plus reduced routing delay after staged alerts and targeted utility/traffic response.",
          [
            { label: "baseTravelMinutes", value: 12 },
            { label: "stagedRoutingDelayMinutes", value: 4 },
            { label: "agentCoordinationDelayMinutes", value: 2 }
          ],
          { baseTravelMinutes: 12, stagedRoutingDelayMinutes: 4, agentCoordinationDelayMinutes: 2 },
          "helper_metric_phase6_responseTimeMinutes_after"
        )
      ),
      metricRow(
        "congestionIndex",
        point(
          "congestionIndex",
          "before",
          "0-100 index",
          "base_congestion_plus_broad_alert_pressure",
          "Existing congestion plus broad alert side-effect pressure.",
          [
            { label: "baseCongestionIndex", value: 52 },
            { label: "broadAlertPressure", value: 30 }
          ],
          { baseCongestionIndex: 52, broadAlertPressure: 30 },
          "helper_metric_phase6_congestionIndex_before"
        ),
        point(
          "congestionIndex",
          "after",
          "0-100 index",
          "base_congestion_plus_staged_alert_pressure",
          "Existing congestion plus reduced pressure from staged alert sequencing.",
          [
            { label: "baseCongestionIndex", value: 52 },
            { label: "stagedAlertPressure", value: 2 }
          ],
          { baseCongestionIndex: 52, stagedAlertPressure: 2 },
          "helper_metric_phase6_congestionIndex_after"
        )
      ),
      metricRow(
        "affectedPopulationEstimate",
        point(
          "affectedPopulationEstimate",
          "before",
          "people",
          "water_plus_heat_exposed_population",
          "Aggregate synthetic affected population before coordinated response.",
          [
            { label: "g10ExposedPopulation", value: 1350 },
            { label: "heatZoneExposedPopulation", value: 1050 }
          ],
          { g10ExposedPopulation: 1350, heatZoneExposedPopulation: 1050 },
          "helper_metric_phase6_affectedPopulationEstimate_before"
        ),
        point(
          "affectedPopulationEstimate",
          "after",
          "people",
          "reduced_water_plus_heat_exposed_population",
          "Aggregate synthetic affected population after utility escalation and protected heat response.",
          [
            { label: "g10RemainingExposure", value: 950 },
            { label: "heatZoneRemainingExposure", value: 650 }
          ],
          { g10RemainingExposure: 950, heatZoneRemainingExposure: 650 },
          "helper_metric_phase6_affectedPopulationEstimate_after"
        )
      ),
      metricRow(
        "affectedRadiusMeters",
        point(
          "affectedRadiusMeters",
          "before",
          "meters",
          "water_radius_plus_corridor_impact",
          "G-10 water impact radius plus secondary corridor pressure before correction.",
          [
            { label: "waterImpactRadiusMeters", value: 650 },
            { label: "corridorImpactMeters", value: 200 }
          ],
          { waterImpactRadiusMeters: 650, corridorImpactMeters: 200 },
          "helper_metric_phase6_affectedRadiusMeters_before"
        ),
        point(
          "affectedRadiusMeters",
          "after",
          "meters",
          "localized_water_radius_plus_remaining_corridor_impact",
          "Localized water-main response radius plus remaining road-impact buffer.",
          [
            { label: "localizedWaterRadiusMeters", value: 400 },
            { label: "remainingCorridorImpactMeters", value: 150 }
          ],
          { localizedWaterRadiusMeters: 400, remainingCorridorImpactMeters: 150 },
          "helper_metric_phase6_affectedRadiusMeters_after"
        )
      ),
      metricRow(
        "waterSeverityScore",
        point(
          "waterSeverityScore",
          "before",
          "0-100 score",
          "water_impact_plus_road_plus_uncertainty",
          "Water incident impact, road blockage, and pre-verification uncertainty.",
          [
            { label: "waterImpactScore", value: 38 },
            { label: "roadBlockageScore", value: 18 },
            { label: "uncertaintyPenaltyScore", value: 12 }
          ],
          { waterImpactScore: 38, roadBlockageScore: 18, uncertaintyPenaltyScore: 12 },
          "helper_metric_phase6_waterSeverityScore_before"
        ),
        point(
          "waterSeverityScore",
          "after",
          "0-100 score",
          "localized_water_plus_utility_escalation",
          "Reduced water incident severity after water-main correction and utility escalation.",
          [
            { label: "localizedWaterImpactScore", value: 26 },
            { label: "remainingRoadImpactScore", value: 10 },
            { label: "utilityEscalationResidualScore", value: 8 }
          ],
          { localizedWaterImpactScore: 26, remainingRoadImpactScore: 10, utilityEscalationResidualScore: 8 },
          "helper_metric_phase6_waterSeverityScore_after"
        )
      ),
      metricRow(
        "heatSeverityScore",
        point(
          "heatSeverityScore",
          "before",
          "0-100 score",
          "heat_index_plus_vulnerability_plus_delay",
          "Heat index, synthetic vulnerability, and delayed outreach risk.",
          [
            { label: "heatIndexRiskScore", value: 42 },
            { label: "vulnerabilityScore", value: 20 },
            { label: "outreachDelayScore", value: 10 }
          ],
          { heatIndexRiskScore: 42, vulnerabilityScore: 20, outreachDelayScore: 10 },
          "helper_metric_phase6_heatSeverityScore_before"
        ),
        point(
          "heatSeverityScore",
          "after",
          "0-100 score",
          "protected_heat_response_residual",
          "Residual heat severity after protected medical outreach and water/cooling support.",
          [
            { label: "remainingHeatIndexRiskScore", value: 30 },
            { label: "coveredVulnerabilityResidualScore", value: 10 },
            { label: "outreachResidualDelayScore", value: 6 }
          ],
          { remainingHeatIndexRiskScore: 30, coveredVulnerabilityResidualScore: 10, outreachResidualDelayScore: 6 },
          "helper_metric_phase6_heatSeverityScore_after"
        )
      ),
      metricRow(
        "resourceUtilizationPct",
        point(
          "resourceUtilizationPct",
          "before",
          "percent",
          "no_coordinated_allocation_yet",
          "No coordinated allocation has been selected before the response.",
          [{ label: "coordinatedResourceUsePct", value: 0 }],
          { coordinatedResourceUsePct: 0 },
          "helper_metric_phase6_resourceUtilizationPct_before"
        ),
        createDeterministicMetricPoint({
          helperMetricRef: "helper_metric_phase6_resourceUtilizationPct_after",
          metricName: "resourceUtilizationPct",
          phase: "after",
          value: 72,
          unit: "percent",
          formulaLabel: "assigned_resource_points_ratio",
          formulaSummary: "Assigned recovery resource points divided by maximum available scenario resource points.",
          scenarioStepId,
          inputRefs: defaultInputRefs,
          assumptionRefs: defaultAssumptionRefs,
          assumptionValues: {
            assignedResourcePoints: 18,
            maximumResourcePoints: 25
          },
          limitationNotes,
          recompute: {
            operation: "ratio_percent",
            inputs: [
              { label: "assignedResourcePoints", value: 18 },
              { label: "maximumResourcePoints", value: 25 }
            ]
          }
        })
      ),
      metricRow(
        "heatVulnerabilityCoveragePct",
        point(
          "heatVulnerabilityCoveragePct",
          "before",
          "percent",
          "initial_heat_contact_plus_water_access",
          "Initial heat outreach contact plus water/cooling access before protected allocation.",
          [
            { label: "initialOutreachCoveragePct", value: 10 },
            { label: "initialWaterAccessCoveragePct", value: 10 }
          ],
          { initialOutreachCoveragePct: 10, initialWaterAccessCoveragePct: 10 },
          "helper_metric_phase6_heatVulnerabilityCoveragePct_before"
        ),
        point(
          "heatVulnerabilityCoveragePct",
          "after",
          "percent",
          "protected_medical_plus_water_coverage",
          "Protected medical outreach plus water/cooling support coverage.",
          [
            { label: "medicalOutreachCoveragePct", value: 54 },
            { label: "waterCoolingCoveragePct", value: 30 }
          ],
          { medicalOutreachCoveragePct: 54, waterCoolingCoveragePct: 30 },
          "helper_metric_phase6_heatVulnerabilityCoveragePct_after"
        )
      ),
      metricRow(
        "alertSideEffectRiskScore",
        point(
          "alertSideEffectRiskScore",
          "before",
          "0-100 score",
          "broad_alert_risk_plus_congestion_amplifier",
          "Broad alert risk plus congestion amplifier before staged alerting.",
          [
            { label: "broadAlertRiskScore", value: 45 },
            { label: "congestionAmplifierScore", value: 25 }
          ],
          { broadAlertRiskScore: 45, congestionAmplifierScore: 25 },
          "helper_metric_phase6_alertSideEffectRiskScore_before"
        ),
        point(
          "alertSideEffectRiskScore",
          "after",
          "0-100 score",
          "staged_alert_risk_plus_correction_residual",
          "Staged alert risk plus residual correction risk after water-main clarification.",
          [
            { label: "stagedAlertRiskScore", value: 22 },
            { label: "correctionResidualRiskScore", value: 12 }
          ],
          { stagedAlertRiskScore: 22, correctionResidualRiskScore: 12 },
          "helper_metric_phase6_alertSideEffectRiskScore_after"
        )
      ),
      metricRow(
        "correctionTimeMinutes",
        notApplicablePoint("correctionTimeMinutes", "minutes", "helper_metric_phase6_correctionTimeMinutes_before"),
        point(
          "correctionTimeMinutes",
          "after",
          "minutes",
          "accepted_report_review_plus_replan_apply",
          "Accepted mobile verification review time plus deterministic replan application time.",
          [
            { label: "acceptedReportReviewMinutes", value: 3 },
            { label: "replanApplyMinutes", value: 5 }
          ],
          { acceptedReportReviewMinutes: 3, replanApplyMinutes: 5 },
          "helper_metric_phase6_correctionTimeMinutes_after"
        )
      )
    ])
  });
