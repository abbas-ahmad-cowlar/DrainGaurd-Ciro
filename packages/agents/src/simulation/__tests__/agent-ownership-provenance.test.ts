import {
  type AgentOutput,
  type AgentRun,
  type AgentTraceEvent
} from "@drainguard/contracts";
import {
  agentOutputFixtures,
  agentRunFixtures,
  agentTraceEventFixtures
} from "@drainguard/scenario";
import {
  assertPhase6OutcomeFinalReady,
  evaluatePhase6OutcomeReadiness
} from "../results/outcome-readiness.js";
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

const outputs = new Map((agentOutputFixtures as readonly AgentOutput[]).map((output) => [output.id, output]));
const runs = new Map((agentRunFixtures as readonly AgentRun[]).map((run) => [run.id, run]));
const traces = new Map((agentTraceEventFixtures as readonly AgentTraceEvent[]).map((trace) => [trace.id, trace]));

const recoveryOutput = outputs.get("out_recovery_001");
if (!recoveryOutput) {
  throw new Error("recovery AgentOutput fixture should exist");
}
const recoveryRun = runs.get(recoveryOutput.agentRunId);
const recoveryTrace = traces.get("trace_recovery_001");
if (!recoveryRun || !recoveryTrace) {
  throw new Error("recovery run and trace fixtures should exist");
}

const blocked = evaluatePhase6OutcomeReadiness({
  outcomeName: "recovery",
  agentOutput: recoveryOutput,
  agentRun: recoveryRun,
  traceEvents: [recoveryTrace],
  helperMetricRefs: ["helper_metric_phase6_correctionTimeMinutes_after"],
  helperMetricRefsRequired: true
});

assertEqual(blocked.status, "blocked_antigravity_ownership", "planned recovery fixture remains blocked");
assertEqual(blocked.finalReady, false, "planned recovery fixture is not final-ready");
assert(
  blocked.reasons.some((reason) => reason.includes("real or captured")) &&
    blocked.reasons.some((reason) => reason.includes("not marked demo-evidence eligible")),
  "blocked readiness should state provenance and demo eligibility blockers"
);

const outcomes = buildPhase6SimulationBaselineOutcomes();
assertEqual(outcomes.finalReady, false, "composed Phase 6 outcome layer remains non-ready while ownership is blocked");
assertEqual(outcomes.antigravityOwnershipStatus, "blocked", "composed outcome layer exposes blocked ownership");
for (const visibleOutcome of outcomes.visibleOutcomes) {
  assert(visibleOutcome.scenarioStepIds.length > 0, `${visibleOutcome.id} should link scenario steps`);
  assert(visibleOutcome.traceRefs.length > 0, `${visibleOutcome.id} should link trace refs`);
  assertEqual(visibleOutcome.ownershipReadiness.finalReady, false, `${visibleOutcome.id} should remain non-ready`);
}

let threw = false;
try {
  assertPhase6OutcomeFinalReady({
    id: "bad_final_ready_outcome",
    finalReady: true,
    ownershipReadiness: blocked,
    helperMetricRefs: ["helper_metric_phase6_correctionTimeMinutes_after"]
  });
} catch (error) {
  threw = true;
  assert(
    error instanceof Error && error.message.includes("blocked_antigravity_ownership"),
    "final-ready guard should explain blocked ownership"
  );
}
assert(threw, "final-ready guard must reject blocked ownership");

const capturedRun: AgentRun = {
  ...recoveryRun,
  status: "captured_replay",
  provenance: "captured_replay",
  rawTraceRef: "evidence/traces/captured-recovery-outcome-unit-test.json",
  demoEvidenceEligible: true,
  evidenceBlockedReason: undefined,
  toolCallRefs: [{ name: "capturedAntigravityRecoveryReview", id: "tool_recovery_review_001" }]
};
const capturedOutput: AgentOutput = {
  ...recoveryOutput,
  provenance: "captured_replay",
  demoEvidenceEligible: true,
  toolCallRefs: [{ name: "capturedAntigravityRecoveryReview", id: "tool_recovery_review_001" }]
};
const capturedTrace: AgentTraceEvent = {
  ...recoveryTrace,
  provenance: "antigravity_generated",
  exportable: true,
  rawTraceRef: "evidence/traces/captured-recovery-outcome-unit-test.json",
  toolCallRefs: [{ name: "capturedAntigravityRecoveryReview", id: "tool_recovery_review_001" }]
};

const finalReady = evaluatePhase6OutcomeReadiness({
  outcomeName: "recovery",
  agentOutput: capturedOutput,
  agentRun: capturedRun,
  traceEvents: [capturedTrace],
  helperMetricRefs: ["helper_metric_phase6_correctionTimeMinutes_after"],
  helperMetricRefsRequired: true
});
assertEqual(finalReady.status, "final_ready", "captured replay with helper refs can become final-ready");
assertEqual(finalReady.finalReady, true, "captured replay readiness should be true");

const missingHelper = evaluatePhase6OutcomeReadiness({
  outcomeName: "recovery",
  agentOutput: capturedOutput,
  agentRun: capturedRun,
  traceEvents: [capturedTrace],
  helperMetricRefs: [],
  helperMetricRefsRequired: true
});
assertEqual(missingHelper.finalReady, false, "final metric outcomes require helper metric refs even with captured replay");
