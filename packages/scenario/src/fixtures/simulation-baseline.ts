import type { BaselineComparison, SimulationResult } from "@drainguard/contracts";

const beforeMetrics = {
  responseTimeMinutes: 28,
  congestionIndex: 78,
  affectedPopulation: 2050,
  affectedRadiusMeters: 1200,
  severityScore: 70,
  resourceUtilizationPct: 88,
  alertSideEffectRiskScore: 72,
  correctionTimeMinutes: 45,
  heatVulnerabilityCoveragePct: 40
} as const;

const afterMetrics = {
  responseTimeMinutes: 18,
  congestionIndex: 54,
  affectedPopulation: 1620,
  affectedRadiusMeters: 900,
  severityScore: 56,
  resourceUtilizationPct: 74,
  alertSideEffectRiskScore: 34,
  correctionTimeMinutes: 8,
  heatVulnerabilityCoveragePct: 84
} as const;

export const simulationResultFixtures = [
  {
    id: "sim_after_recovery_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_010_simulation_update",
    createdAt: "2026-05-17T09:04:10Z",
    incidentIds: ["inc_g10_water_001", "inc_heat_zone_h_001"],
    inputPlanId: "plan_recovery_001",
    actionLedgerEntryIds: ["act_release_rescue_001", "act_reassign_utility_001", "act_alert_correct_001", "act_simulation_update_001"],
    modelLabel: "static_scenario_estimate_v1",
    beforeMetrics,
    afterMetrics,
    deltaMetrics: {
      responseTimeMinutes: -10,
      congestionIndex: -24,
      affectedPopulation: -430,
      affectedRadiusMeters: -300,
      severityScore: -14,
      resourceUtilizationPct: -14,
      alertSideEffectRiskScore: -38,
      correctionTimeMinutes: -37,
      heatVulnerabilityCoveragePct: 44
    },
    assumptions: [
      "Static fixture-only estimate; no simulation engine or calculation logic is implemented in this phase.",
      "Utility crew becomes primary after accepted mobile verification.",
      "Traffic support remains narrow because partial road impact continues.",
      "Heat outreach and water support remain protected during G-10 recovery."
    ],
    estimated: true,
    synthetic: true,
    baselineComparisonId: "base_rule_vs_dg_001",
    confidenceRange: { low: 62, high: 78 },
    traceEventId: "trace_simulation_001",
    agentOutputId: "out_simulation_001",
    metricComputationProvenance: "antigravity_reviewed_helper_computed"
  }
] as const satisfies readonly SimulationResult[];

export const baselineComparisonFixtures = [
  {
    id: "base_rule_vs_dg_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_011_baseline_compare",
    createdAt: "2026-05-17T09:04:35Z",
    baselineName: "rule_based_threshold_v1",
    sameInputSignalIds: [
      "sig_g10_social_001",
      "sig_g10_social_002",
      "sig_weather_rain_001",
      "sig_traffic_g10_001",
      "sig_heat_clinic_001",
      "sig_heat_index_001",
      "sig_heat_vulnerability_001",
      "sig_utility_leak_001",
      "sig_field_verify_001",
      "sig_traffic_stale_001"
    ],
    sameResourceIds: ["res_rescue_01", "res_rescue_02", "res_medical_01", "res_medical_02", "res_traffic_01", "res_traffic_02", "res_utility_01", "res_water_01"],
    sameZoneIds: ["zone_g10_service_road", "zone_h_synthetic_heat", "zone_g10_corridor", "zone_g10_low_risk", "zone_utility_depot", "zone_command_center"],
    agentPlanId: "plan_recovery_001",
    baselinePlanSummary:
      "Rule-based baseline treats rainfall and social reports as sufficient for a broad flood posture, delays heat support, and waits for manual review after field verification.",
    drainguardPlanSummary:
      "DrainGuard preserves uncertainty, protects heat response, accepts mobile verification, narrows the alert, releases rescue capacity, and makes utility repair primary.",
    metricComparison: {
      responseTimeMinutes: { baseline: 28, drainguard: 18 },
      congestionIndex: { baseline: 78, drainguard: 54 },
      affectedPopulation: { baseline: 2050, drainguard: 1620 },
      affectedRadiusMeters: { baseline: 1200, drainguard: 900 },
      severityScore: { baseline: 70, drainguard: 56 },
      resourceUtilizationPct: { baseline: 88, drainguard: 74 },
      alertSideEffectRiskScore: { baseline: 72, drainguard: 34 },
      correctionTimeMinutes: { baseline: 45, drainguard: 8 },
      heatVulnerabilityCoveragePct: { baseline: 40, drainguard: 84 }
    },
    fairnessNotes: [
      "Both systems use the same synthetic signals, fixed resources, zones, and metric names.",
      "Both systems receive the field verification signal at step_008_mobile_verification; DrainGuard replans immediately while the baseline waits for an assumed manual-review delay.",
      "The 45-minute baseline correction time is an assumed fixture value, not a measured real-world claim."
    ],
    synthetic: true,
    simulationResultId: "sim_after_recovery_001",
    traceEventId: "trace_baseline_001",
    agentOutputId: "out_baseline_001"
  }
] as const satisfies readonly BaselineComparison[];
