import { buildPhase6HeatOutcome } from "../results/heat-outcome-builder.js";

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

const heat = buildPhase6HeatOutcome();

assertEqual(heat.id, "outcome_phase6_heat_emergency_001", "heat outcome id should be stable");
assertEqual(heat.incidentId, "inc_heat_zone_h_001", "heat outcome should stay on the compact heat incident");
assert(heat.scenarioStepIds.includes("step_006_heat_escalation"), "heat outcome links heat escalation step");
assert(heat.scenarioStepIds.includes("step_010_simulation_update"), "heat outcome links simulation step");
assert(heat.scenarioStepIds.includes("step_011_baseline_compare"), "heat outcome links baseline comparison step");
assertEqual(heat.heatMetric.metricName, "heatVulnerabilityCoveragePct", "heat outcome exposes explicit heat metric");
assertEqual(heat.heatMetric.beforeCoveragePct, 20, "before heat coverage should come from Phase 6 helper values");
assertEqual(heat.heatMetric.afterCoveragePct, 84, "DrainGuard heat coverage should match demo plan");
assertEqual(heat.heatMetric.baselineCoveragePct, 40, "baseline heat coverage should match demo plan");
assertEqual(heat.heatMetric.drainguardCoveragePct, 84, "DrainGuard baseline-table heat coverage should match demo plan");
assert(
  heat.protectedResourceAllocationRefs.some((ref) => ref.id === "alloc_recovery_medical_01") &&
    heat.protectedResourceAllocationRefs.some((ref) => ref.id === "alloc_recovery_water_01"),
  "heat outcome protects medical outreach and water/cooling resources"
);
assert(
  heat.stakeholderMessageRefs.some((ref) => ref.id === "msg_health_001") &&
    heat.stakeholderMessageRefs.some((ref) => ref.id === "msg_public_heat_001") &&
    heat.stakeholderMessageRefs.some((ref) => ref.id === "msg_command_001"),
  "heat outcome links health, public heat, and command summary messages"
);
assert(
  heat.actionLedgerRefs.some((ref) => ref.id === "act_assign_medical_001") &&
    heat.actionLedgerRefs.some((ref) => ref.id === "act_alert_heat_stage_001"),
  "heat outcome links protected-resource and heat-alert ledger refs"
);
assert(heat.helperMetricRefs.includes("helper_metric_phase6_heatVulnerabilityCoveragePct_after"), "heat outcome links helper metric refs");
assert(heat.traceRefs.some((ref) => ref.id === "trace_heat_escalation_001"), "heat outcome links heat escalation trace");
assertEqual(heat.ownershipReadiness.finalReady, false, "planned heat outcome remains blocked until Antigravity provenance exists");
