import { buildPhase6ActionLedgerIntegration } from "../results/action-ledger-integration-builder.js";
import { buildPhase6SimulationBaselineOutcomes } from "../simulation-baseline-orchestrator.js";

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

const outcomes = buildPhase6SimulationBaselineOutcomes();
const integration = buildPhase6ActionLedgerIntegration(outcomes);

assertEqual(integration.scenarioRunId, "sr_dg_demo_001", "ledger integration uses canonical scenario run");
assert(
  integration.requiredActionTypesCovered.includes("traffic_reroute") &&
    integration.requiredActionTypesCovered.includes("hospital_prepare") &&
    integration.requiredActionTypesCovered.includes("utility_ticket") &&
    integration.requiredActionTypesCovered.includes("public_alert_draft") &&
    integration.requiredActionTypesCovered.includes("alert_correction") &&
    integration.requiredActionTypesCovered.includes("resource_release") &&
    integration.requiredActionTypesCovered.includes("resource_reallocation") &&
    integration.requiredActionTypesCovered.includes("degraded_mode_fallback"),
  "ledger integration covers the Phase 6 action types needed by outcomes"
);
assertEqual(integration.missingRequiredActionTypes.length, 0, "no required Phase 6 action types should be missing");

for (const link of integration.metricLedgerLinks) {
  assert(link.scenarioStepIds.length > 0, `${link.metricName} should link scenario steps`);
  assert(link.helperMetricRefs.length > 0, `${link.metricName} should link helper metric refs`);
  assert(link.actionLedgerRefs.length > 0, `${link.metricName} should link action ledger refs`);
  assert(link.traceRefs.length > 0, `${link.metricName} should link trace refs`);
}

const correctionLink = integration.metricLedgerLinks.find((link) => link.metricName === "correctionTimeMinutes");
if (!correctionLink) {
  throw new Error("correctionTimeMinutes metric link should exist");
}
assert(
  correctionLink.actionLedgerRefs.some((ref) => ref.id === "act_verify_submit_001") &&
    correctionLink.actionLedgerRefs.some((ref) => ref.id === "act_alert_correct_001") &&
    correctionLink.actionLedgerRefs.some((ref) => ref.id === "act_release_rescue_001"),
  "correction-time metric links verification acceptance, alert correction, and rescue release"
);

const heatLink = integration.metricLedgerLinks.find((link) => link.metricName === "heatVulnerabilityCoveragePct");
if (!heatLink) {
  throw new Error("heatVulnerabilityCoveragePct metric link should exist");
}
assert(
  heatLink.actionLedgerRefs.some((ref) => ref.id === "act_assign_medical_001") &&
    heatLink.actionLedgerRefs.some((ref) => ref.id === "act_reassign_utility_001"),
  "heat metric links protected heat allocation before and after recovery"
);

assert(
  outcomes.recovery.actionLedgerRefs.every((ref) => integration.allOutcomeActionLedgerRefs.some((candidate) => candidate.id === ref.id)),
  "integration should include every recovery ledger ref"
);
assert(
  outcomes.degraded.actionLedgerRefs.every((ref) => integration.allOutcomeActionLedgerRefs.some((candidate) => candidate.id === ref.id)),
  "integration should include degraded fallback ledger refs"
);
