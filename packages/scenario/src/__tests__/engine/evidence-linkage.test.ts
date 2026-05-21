import type { AgentRun } from "@drainguard/contracts";
import { agentRunFixtures, canonicalScenarioStepIds } from "../../index.js";
import {
  runFullScenarioEngine,
  triggerScenarioEngineRobustness
} from "../../engine/scenario-engine.js";
import {
  createScenarioEngineEvidenceExport,
  renderScenarioEngineEvidenceMarkdown
} from "../../evidence/scenario-engine-evidence.js";

const assert = (condition: unknown, message: string): void => {
  if (!condition) {
    throw new Error(message);
  }
};

const assertEqual = <T>(actual: T, expected: T, message: string): void => {
  if (actual !== expected) {
    throw new Error(`${message}: expected ${String(expected)}, received ${String(actual)}`);
  }
};

const assertDeepEqual = (actual: unknown, expected: unknown, message: string): void => {
  const actualJson = JSON.stringify(actual);
  const expectedJson = JSON.stringify(expected);
  if (actualJson !== expectedJson) {
    throw new Error(`${message}: expected ${expectedJson}, received ${actualJson}`);
  }
};

const mainStepIds = canonicalScenarioStepIds.filter((stepId) => !stepId.startsWith("step_r"));

let run = runFullScenarioEngine();
for (const robustnessStepId of [
  "step_r01_duplicate_social_downweight",
  "step_r02_low_location_confidence",
  "step_r03_rate_limit_fallback"
] as const) {
  run = triggerScenarioEngineRobustness(run, robustnessStepId);
}

const evidence = createScenarioEngineEvidenceExport(run);
assertEqual(evidence.evidenceKind, "scenario_engine_evidence", "evidence export is scenario-engine evidence");
assertEqual(evidence.notAntigravityTraceEvidence, true, "evidence export is explicitly not Antigravity trace evidence");
assertEqual(evidence.phaseSource, "planning/phases/phase3.md", "evidence export records source phase plan");
assertDeepEqual(
  evidence.mainStepEvidence.map((step) => step.scenarioStepId),
  mainStepIds,
  "evidence export includes all main scenario steps"
);
for (const stepEvidence of evidence.mainStepEvidence) {
  assert(stepEvidence.snapshotId.startsWith("snapshot_"), `${stepEvidence.scenarioStepId} includes snapshot id`);
  assert(stepEvidence.objectRefs.length > 0, `${stepEvidence.scenarioStepId} includes object refs`);
  assert(stepEvidence.matrixRefs.length > 0, `${stepEvidence.scenarioStepId} includes matrix refs`);
  assertDeepEqual(
    stepEvidence.futureAgentLinkageRefs.rawTraceRefs,
    [],
    `${stepEvidence.scenarioStepId} does not invent raw Antigravity trace refs`
  );
}

const degraded = evidence.degradedModeSupport.find((entry) => entry.scenarioStepId === "step_009_traffic_stale");
assert(degraded, "evidence export includes stale-traffic degraded support");
assertEqual(degraded?.supported, true, "stale-traffic support is fixture-backed");
assert(
  degraded?.fallbackRefs.some((ref) => ref.type === "ActionLedgerEntry" && ref.id === "act_degraded_fallback_001"),
  "degraded support includes fallback action ref"
);

assertDeepEqual(
  evidence.secondaryRobustnessSupport.map((entry) => entry.scenarioStepId),
  [
    "step_r01_duplicate_social_downweight",
    "step_r02_low_location_confidence",
    "step_r03_rate_limit_fallback"
  ],
  "evidence export includes all secondary robustness supports"
);
assert(evidence.secondaryRobustnessSupport.every((entry) => entry.supported), "secondary robustness supports are fixture-backed");
assert(
  evidence.secondaryRobustnessSupport.some(
    (entry) =>
      entry.scenarioStepId === "step_r03_rate_limit_fallback" &&
      entry.objectRefs.some((ref) => ref.type === "DegradedModeEvent" && ref.id === "deg_r03_rate_limit_001")
  ),
  "rate-limit fallback support includes degraded-mode event ref"
);

assertEqual(evidence.guardrails.antigravityTraceEvidenceCreated, false, "guardrail says no Antigravity trace evidence was created");
assertEqual(evidence.guardrails.mobileUiCreated, false, "guardrail says no mobile UI was created");
assertEqual(evidence.guardrails.dashboardUiCreated, false, "guardrail says no dashboard UI was created");
assertEqual(evidence.guardrails.simulationCalculationCreated, false, "guardrail says no simulation calculation was created");
assertEqual(evidence.guardrails.baselineCalculationCreated, false, "guardrail says no baseline calculation was created");
assert(
  evidence.labels.includes("offline_backbone_ready") &&
    evidence.labels.includes("engine_evidence_ready") &&
    evidence.labels.includes("mock_stream_ready"),
  "evidence labels stay narrow to scenario engine readiness"
);

const markdown = renderScenarioEngineEvidenceMarkdown(evidence);
assert(markdown.includes("# Phase 2 Scenario Engine Evidence"), "markdown renders Phase 2 engine evidence title");
assert(markdown.includes("scenario engine evidence, not Antigravity trace evidence"), "markdown labels evidence honestly");
assert(markdown.includes("No mobile UI, dashboard UI, simulation calculation, or baseline calculation was created"), "markdown states scope guardrails");
assert(!markdown.includes("Antigravity trace export"), "markdown does not pretend to be an Antigravity trace export");

for (const runFixture of agentRunFixtures as readonly AgentRun[]) {
  assert(runFixture.status !== "succeeded", `${runFixture.id} remains non-succeeded`);
  assert(!runFixture.rawTraceRef, `${runFixture.id} has no fake rawTraceRef`);
}
