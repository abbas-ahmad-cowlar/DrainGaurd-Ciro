import {
  PHASE6_REQUIRED_BEFORE_AFTER_METRIC_NAMES,
  buildPhase6BeforeAfterMetricSet,
  recomputeDeterministicMetricValue
} from "../helpers/before-after-metrics.js";

const assert = (condition: unknown, message: string): void => {
  if (!condition) {
    throw new Error(message);
  }
};

const assertEqual = <T>(actual: T, expected: T, message: string): void => {
  if (actual !== expected) {
    throw new Error(`${message}. Expected ${String(expected)}, received ${String(actual)}.`);
  }
};

const metricSet = buildPhase6BeforeAfterMetricSet();
const metricByName = new Map(metricSet.metrics.map((metric) => [metric.metricName, metric]));

for (const metricName of PHASE6_REQUIRED_BEFORE_AFTER_METRIC_NAMES) {
  const metric = metricByName.get(metricName);
  if (!metric) {
    throw new Error(`${metricName} should be present in the Phase 6 before/after metric set`);
  }

  for (const point of [metric.before, metric.after]) {
    assertEqual(point.metricName, metricName, `${metricName} provenance should preserve metric name`);
    assert(point.helperMetricRef.startsWith("helper_metric_"), `${metricName} should expose a helper metric ref`);
    assert(point.unit.length > 0, `${metricName} should include a unit`);
    assert(point.formulaLabel.length > 0, `${metricName} should include formula label`);
    assert(point.formulaSummary.length > 0, `${metricName} should include formula summary`);
    assertEqual(point.scenarioStepId, "step_010_simulation_update", `${metricName} should link to simulation step`);
    assert(point.inputRefs.length > 0, `${metricName} should include input refs`);
    assert(point.assumptionRefs.length > 0, `${metricName} should include assumption refs`);
    assert(Object.keys(point.assumptionValues).length > 0, `${metricName} should include assumption values`);
    assert(point.limitationNotes.length > 0, `${metricName} should include limitation notes`);
    assertEqual(point.provenance, "deterministic_helper", `${metricName} should use deterministic helper provenance`);

    if (point.value !== null) {
      assertEqual(
        recomputeDeterministicMetricValue(point),
        point.value,
        `${metricName} ${point.phase} value should recompute from helper inputs`
      );
    } else {
      assert(
        point.notApplicableReason?.includes("before accepted mobile verification"),
        `${metricName} null value should explain the not-applicable state`
      );
    }
  }
}

assertEqual(metricByName.get("responseTimeMinutes")?.before.value, 32, "before response time should match phase plan");
assertEqual(metricByName.get("responseTimeMinutes")?.after.value, 18, "after response time should match phase plan");
assertEqual(metricByName.get("congestionIndex")?.before.value, 82, "before congestion should match phase plan");
assertEqual(metricByName.get("congestionIndex")?.after.value, 54, "after congestion should match phase plan");
assertEqual(metricByName.get("affectedPopulationEstimate")?.before.value, 2400, "before population should match phase plan");
assertEqual(metricByName.get("affectedPopulationEstimate")?.after.value, 1600, "after population should match phase plan");
assertEqual(metricByName.get("affectedRadiusMeters")?.before.value, 850, "before radius should match phase plan");
assertEqual(metricByName.get("affectedRadiusMeters")?.after.value, 550, "after radius should match phase plan");
assertEqual(metricByName.get("waterSeverityScore")?.before.value, 68, "before water severity should match phase plan");
assertEqual(metricByName.get("waterSeverityScore")?.after.value, 44, "after water severity should match phase plan");
assertEqual(metricByName.get("heatSeverityScore")?.before.value, 72, "before heat severity should match phase plan");
assertEqual(metricByName.get("heatSeverityScore")?.after.value, 46, "after heat severity should match phase plan");
assertEqual(metricByName.get("resourceUtilizationPct")?.before.value, 0, "before utilization should match phase plan");
assertEqual(metricByName.get("resourceUtilizationPct")?.after.value, 72, "after utilization should match phase plan");
assertEqual(metricByName.get("heatVulnerabilityCoveragePct")?.before.value, 20, "before heat coverage should match phase plan");
assertEqual(metricByName.get("heatVulnerabilityCoveragePct")?.after.value, 84, "after heat coverage should match phase plan");
assertEqual(metricByName.get("alertSideEffectRiskScore")?.before.value, 70, "before alert risk should match phase plan");
assertEqual(metricByName.get("alertSideEffectRiskScore")?.after.value, 34, "after alert risk should match phase plan");
assertEqual(metricByName.get("correctionTimeMinutes")?.before.value, null, "before correction time should be not applicable");
assertEqual(metricByName.get("correctionTimeMinutes")?.after.value, 8, "after correction time should match phase plan");
