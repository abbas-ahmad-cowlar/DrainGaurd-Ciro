import type { PrefixedId } from "@drainguard/contracts";
import {
  createDeterministicMetricPoint,
  ref,
  type DeterministicMetricInput,
  type DeterministicMetricPoint
} from "../provenance/metric-provenance.js";

export const PHASE6_REQUIRED_BASELINE_METRIC_NAMES = [
  "responseTimeMinutes",
  "congestionIndex",
  "resourceUtilizationPct",
  "heatVulnerabilityCoveragePct",
  "alertSideEffectRiskScore",
  "correctionTimeMinutes"
] as const;

export type Phase6BaselineMetricName = (typeof PHASE6_REQUIRED_BASELINE_METRIC_NAMES)[number];

export interface Phase6BaselineMetricRow {
  readonly metricName: Phase6BaselineMetricName;
  readonly baseline: DeterministicMetricPoint<Phase6BaselineMetricName>;
  readonly drainguard: DeterministicMetricPoint<Phase6BaselineMetricName>;
  readonly delta: number;
}

export interface Phase6BaselineMetricSet {
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly baselineName: "rule_based_threshold_v1";
  readonly metrics: readonly Phase6BaselineMetricRow[];
}

const scenarioStepId = "step_011_baseline_compare" as const;
const inputRefs = Object.freeze([
  ref("Signal", "sig_field_verify_001"),
  ref("ResourceInventorySnapshot", "ris_step_006"),
  ref("Zone", "zone_g10_service_road"),
  ref("Zone", "zone_h_synthetic_heat"),
  ref("BaselineComparison", "base_rule_vs_dg_001")
]);
const assumptionRefs = Object.freeze([
  ref("FieldVerificationReport", "vr_g10_water_001"),
  ref("AllocationPlan", "plan_recovery_001"),
  ref("BaselineComparison", "base_rule_vs_dg_001")
]);
const limitationNotes = Object.freeze([
  "Rule-based baseline is intentionally simple but uses the same synthetic data availability, resources, zones, and metric definitions.",
  "The 45-minute correction delay is an assumed scenario delay, not measured real-world performance."
]);

const point = (
  metricName: Phase6BaselineMetricName,
  phase: "baseline" | "drainguard",
  value: number,
  unit: string,
  formulaLabel: string,
  formulaSummary: string,
  inputs: readonly DeterministicMetricInput[],
  assumptionValues: Readonly<Record<string, string | number | boolean>>,
  helperMetricRef: string
): DeterministicMetricPoint<Phase6BaselineMetricName> =>
  createDeterministicMetricPoint({
    helperMetricRef,
    metricName,
    phase,
    value,
    unit,
    formulaLabel,
    formulaSummary,
    scenarioStepId,
    inputRefs,
    assumptionRefs,
    assumptionValues,
    limitationNotes,
    recompute: {
      operation: "sum",
      inputs
    }
  });

const row = (
  metricName: Phase6BaselineMetricName,
  baseline: DeterministicMetricPoint<Phase6BaselineMetricName>,
  drainguard: DeterministicMetricPoint<Phase6BaselineMetricName>
): Phase6BaselineMetricRow =>
  Object.freeze({
    metricName,
    baseline,
    drainguard,
    delta: drainguard.value === null || baseline.value === null ? 0 : drainguard.value - baseline.value
  });

export const buildPhase6RuleBasedBaselineMetricSet = (): Phase6BaselineMetricSet =>
  Object.freeze({
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId,
    baselineName: "rule_based_threshold_v1",
    metrics: Object.freeze([
      row(
        "responseTimeMinutes",
        point(
          "responseTimeMinutes",
          "baseline",
          28,
          "minutes",
          "threshold_dispatch_plus_manual_routing",
          "Rule threshold dispatch delay plus manual routing delay.",
          [
            { label: "thresholdDispatchDelayMinutes", value: 18 },
            { label: "manualRoutingDelayMinutes", value: 10 }
          ],
          { thresholdDispatchDelayMinutes: 18, manualRoutingDelayMinutes: 10 },
          "helper_metric_phase6_baseline_responseTimeMinutes"
        ),
        point(
          "responseTimeMinutes",
          "drainguard",
          18,
          "minutes",
          "targeted_travel_plus_staged_routing",
          "DrainGuard targeted response time from selected response helpers.",
          [
            { label: "baseTravelMinutes", value: 12 },
            { label: "stagedRoutingDelayMinutes", value: 4 },
            { label: "agentCoordinationDelayMinutes", value: 2 }
          ],
          { baseTravelMinutes: 12, stagedRoutingDelayMinutes: 4, agentCoordinationDelayMinutes: 2 },
          "helper_metric_phase6_drainguard_responseTimeMinutes"
        )
      ),
      row(
        "congestionIndex",
        point(
          "congestionIndex",
          "baseline",
          78,
          "0-100 index",
          "broad_alert_plus_flood_overcommitment",
          "Broad alert pressure plus flood-oriented overcommitment.",
          [
            { label: "broadAlertCongestion", value: 42 },
            { label: "floodOvercommitmentPressure", value: 36 }
          ],
          { broadAlertCongestion: 42, floodOvercommitmentPressure: 36 },
          "helper_metric_phase6_baseline_congestionIndex"
        ),
        point(
          "congestionIndex",
          "drainguard",
          54,
          "0-100 index",
          "base_congestion_plus_staged_alert_pressure",
          "DrainGuard congestion from staged alerting and targeted resource posture.",
          [
            { label: "baseCongestionIndex", value: 52 },
            { label: "stagedAlertPressure", value: 2 }
          ],
          { baseCongestionIndex: 52, stagedAlertPressure: 2 },
          "helper_metric_phase6_drainguard_congestionIndex"
        )
      ),
      row(
        "resourceUtilizationPct",
        point(
          "resourceUtilizationPct",
          "baseline",
          88,
          "percent",
          "flood_heavy_resource_points",
          "Flood-heavy resource use across the fixed resource pool.",
          [
            { label: "floodHeavyResourceUsePct", value: 88 }
          ],
          { floodHeavyResourceUsePct: 88 },
          "helper_metric_phase6_baseline_resourceUtilizationPct"
        ),
        point(
          "resourceUtilizationPct",
          "drainguard",
          72,
          "percent",
          "balanced_resource_points",
          "Balanced DrainGuard resource use after recovery.",
          [
            { label: "balancedResourceUsePct", value: 72 }
          ],
          { balancedResourceUsePct: 72 },
          "helper_metric_phase6_drainguard_resourceUtilizationPct"
        )
      ),
      row(
        "heatVulnerabilityCoveragePct",
        point(
          "heatVulnerabilityCoveragePct",
          "baseline",
          40,
          "percent",
          "limited_heat_support_after_likely_signal",
          "Baseline assigns limited heat support after heat confidence becomes likely.",
          [
            { label: "limitedMedicalHeatCoveragePct", value: 25 },
            { label: "lateWaterSupportCoveragePct", value: 15 }
          ],
          { limitedMedicalHeatCoveragePct: 25, lateWaterSupportCoveragePct: 15 },
          "helper_metric_phase6_baseline_heatVulnerabilityCoveragePct"
        ),
        point(
          "heatVulnerabilityCoveragePct",
          "drainguard",
          84,
          "percent",
          "protected_medical_plus_water_coverage",
          "DrainGuard protects medical outreach and water/cooling support.",
          [
            { label: "medicalOutreachCoveragePct", value: 54 },
            { label: "waterCoolingCoveragePct", value: 30 }
          ],
          { medicalOutreachCoveragePct: 54, waterCoolingCoveragePct: 30 },
          "helper_metric_phase6_drainguard_heatVulnerabilityCoveragePct"
        )
      ),
      row(
        "alertSideEffectRiskScore",
        point(
          "alertSideEffectRiskScore",
          "baseline",
          72,
          "0-100 score",
          "broad_alert_side_effect_risk",
          "Broad public alert side-effect risk plus congestion side effect.",
          [
            { label: "broadAlertRiskScore", value: 52 },
            { label: "congestionSideEffectScore", value: 20 }
          ],
          { broadAlertRiskScore: 52, congestionSideEffectScore: 20 },
          "helper_metric_phase6_baseline_alertSideEffectRiskScore"
        ),
        point(
          "alertSideEffectRiskScore",
          "drainguard",
          34,
          "0-100 score",
          "staged_alert_risk_plus_correction_residual",
          "DrainGuard staged alert and correction residual risk.",
          [
            { label: "stagedAlertRiskScore", value: 22 },
            { label: "correctionResidualRiskScore", value: 12 }
          ],
          { stagedAlertRiskScore: 22, correctionResidualRiskScore: 12 },
          "helper_metric_phase6_drainguard_alertSideEffectRiskScore"
        )
      ),
      row(
        "correctionTimeMinutes",
        point(
          "correctionTimeMinutes",
          "baseline",
          45,
          "minutes",
          "assumed_manual_review_delay",
          "Assumed simple-rule manual review delay after receiving the same field verification signal.",
          [{ label: "manualReviewDelayMinutes", value: 45 }],
          { manualReviewDelayMinutes: 45, measuredRealWorldFact: false },
          "helper_metric_phase6_baseline_correctionTimeMinutes"
        ),
        point(
          "correctionTimeMinutes",
          "drainguard",
          8,
          "minutes",
          "accepted_report_review_plus_replan_apply",
          "DrainGuard correction time after accepted mobile verification.",
          [
            { label: "acceptedReportReviewMinutes", value: 3 },
            { label: "replanApplyMinutes", value: 5 }
          ],
          { acceptedReportReviewMinutes: 3, replanApplyMinutes: 5 },
          "helper_metric_phase6_drainguard_correctionTimeMinutes"
        )
      )
    ])
  });
