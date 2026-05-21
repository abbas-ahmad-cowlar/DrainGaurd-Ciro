import { buildPhase6StaleTrafficDegradedOutcome } from "../results/degraded-mode-outcome-builder.js";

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

const degraded = buildPhase6StaleTrafficDegradedOutcome();

assertEqual(degraded.id, "outcome_phase6_stale_traffic_degraded_001", "degraded outcome id should be stable");
assertEqual(degraded.scenarioStepIds[0], "step_009_traffic_stale", "degraded outcome links stale traffic step");
assertEqual(degraded.degradedModeEventRef.id, "deg_traffic_stale_001", "degraded outcome cites the stale traffic event");
assertEqual(degraded.dataQualityStatusRef.id, "dqs_traffic_stale_001", "degraded outcome cites traffic data-quality status");
assertEqual(degraded.sourceQualityLabel, "source_data_quality", "degraded score label should be source/data quality");
assertEqual(degraded.confidenceImpactScore, -20, "Phase 6 degraded outcome applies the planned conservative confidence impact");
assertEqual(degraded.sourceDataQualityScore, 80, "source data quality should derive from the Phase 6 impact");
assert(degraded.fallbackSources.includes("cached_traffic"), "degraded outcome includes cached traffic fallback");
assert(degraded.fallbackSources.includes("field_reports"), "degraded outcome includes field reports fallback");
assert(
  degraded.actionLedgerRefs.some((ref) => ref.id === "act_degraded_fallback_001"),
  "degraded outcome links degraded-mode fallback action ledger entry"
);
assertEqual(degraded.actionType, "degraded_mode_fallback", "degraded outcome exposes the contract action type");
assert(degraded.traceRefs.some((ref) => ref.id === "trace_degraded_traffic_001"), "degraded outcome links stale traffic trace");
assert(
  degraded.simulationUncertaintyNote.includes("stale traffic") &&
    degraded.simulationUncertaintyNote.includes("scenario estimates"),
  "degraded outcome explains simulation uncertainty honestly"
);
assertEqual(degraded.ownershipReadiness.finalReady, false, "degraded outcome remains non-ready without real/captured Antigravity provenance");
