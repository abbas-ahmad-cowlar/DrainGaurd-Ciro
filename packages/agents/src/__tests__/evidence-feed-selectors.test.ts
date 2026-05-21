import { runFullScenarioEngine } from "@drainguard/scenario";
import { createTestOnlyExecutor } from "../adapters/test-only-executor.js";
import { runAgentOrchestration } from "../orchestration/agent-orchestrator.js";
import {
  selectDashboardEvidenceFeed,
  selectMobileEvidenceFeed,
  type EvidenceFeedItem
} from "../evidence/evidence-feed-selectors.js";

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

const hasRef = (item: EvidenceFeedItem, type: string, id: string): boolean =>
  item.refs.some((ref) => ref.type === type && ref.id === id);

const scenarioRun = runFullScenarioEngine();
const orchestration = await runAgentOrchestration({
  scenarioRun,
  executor: createTestOnlyExecutor("selector-test")
});

{
  const feed = selectMobileEvidenceFeed(orchestration);

  assertEqual(feed.scenarioRunId, "sr_dg_demo_001", "mobile feed should preserve scenario run");
  assert(
    feed.items.some((item) => item.slot === "verification_task" && hasRef(item, "FieldVerificationTask", "task_verify_g10_water_001")),
    "mobile feed should expose the canonical verification task ref"
  );
  assert(
    feed.items.some((item) => item.slot === "verification_report" && hasRef(item, "FieldVerificationReport", "vr_g10_water_001")),
    "mobile feed should expose the canonical accepted verification report ref"
  );
  assert(
    feed.items.some((item) => item.slot === "replan_result" && hasRef(item, "CrisisClassification", "cls_g10_water_003")),
    "mobile feed should expose the canonical replan classification ref"
  );
  assert(
    feed.items.some((item) => item.slot === "degraded_notice" && hasRef(item, "DegradedModeEvent", "deg_traffic_stale_001")),
    "mobile feed should expose the canonical degraded-mode ref"
  );
  assert(
    feed.items.every((item) => !("businessObject" in item) && !("uiState" in item)),
    "mobile feed should return refs and labels only, not copied UI state"
  );
}

{
  const feed = selectDashboardEvidenceFeed(orchestration);

  assertEqual(feed.scenarioRunId, "sr_dg_demo_001", "dashboard feed should preserve scenario run");
  assert(
    feed.items.some((item) => item.slot === "trace_timeline" && item.traceEventIds.length > 0),
    "dashboard feed should expose trace ids for future rendering"
  );
  assert(
    feed.items.some((item) => item.slot === "simulation" && hasRef(item, "SimulationResult", "sim_after_recovery_001")),
    "dashboard feed should expose simulation refs"
  );
  assert(
    feed.items.some((item) => item.slot === "baseline" && hasRef(item, "BaselineComparison", "base_rule_vs_dg_001")),
    "dashboard feed should expose baseline refs"
  );
  assert(
    feed.items.some((item) => item.slot === "secondary_robustness" && hasRef(item, "DataQualityStatus", "dqs_r01_duplicate_social_001")),
    "dashboard feed should expose secondary robustness refs"
  );
  assert(
    feed.items.every((item) => !("businessObject" in item) && !("uiState" in item)),
    "dashboard feed should return refs and labels only, not copied UI state"
  );
}
