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
  buildPhase6BaselineComparisonRecord,
  type Phase6BaselineComparisonRecord
} from "./results/baseline-comparison-builder.js";
import {
  buildPhase6ActionLedgerIntegration,
  type Phase6ActionLedgerIntegration
} from "./results/action-ledger-integration-builder.js";
import {
  buildPhase6StaleTrafficDegradedOutcome,
  type Phase6StaleTrafficDegradedOutcome
} from "./results/degraded-mode-outcome-builder.js";
import {
  buildPhase6HeatOutcome,
  type Phase6HeatOutcome
} from "./results/heat-outcome-builder.js";
import {
  buildPhase6PublicAlertOutcome,
  type Phase6PublicAlertOutcome
} from "./results/public-alert-outcome-builder.js";
import {
  buildPhase6RecoveryOutcome,
  type Phase6RecoveryOutcome
} from "./results/recovery-outcome-builder.js";
import {
  buildPhase6RobustnessOutcomes,
  type Phase6RobustnessOutcomes
} from "./results/robustness-outcome-builder.js";
import {
  buildPhase6SimulationResultRecord,
  type Phase6SimulationResultRecord
} from "./results/simulation-result-builder.js";
import type { Phase6OutcomeReadiness } from "./results/outcome-readiness.js";

export interface Phase6SimulationBaselineFoundation {
  readonly simulation: Phase6SimulationResultRecord;
  readonly baseline: Phase6BaselineComparisonRecord;
  readonly finalReady: false;
  readonly antigravityOwnershipStatus: "blocked";
}

export interface Phase6VisibleOutcome {
  readonly id: string;
  readonly scenarioStepIds: readonly string[];
  readonly traceRefs: readonly unknown[];
  readonly ownershipReadiness: Phase6OutcomeReadiness;
}

export interface Phase6SimulationBaselineOutcomes {
  readonly foundation: Phase6SimulationBaselineFoundation;
  readonly recovery: Phase6RecoveryOutcome;
  readonly heat: Phase6HeatOutcome;
  readonly publicAlert: Phase6PublicAlertOutcome;
  readonly degraded: Phase6StaleTrafficDegradedOutcome;
  readonly robustness: Phase6RobustnessOutcomes;
  readonly actionLedgerIntegration: Phase6ActionLedgerIntegration;
  readonly visibleOutcomes: readonly Phase6VisibleOutcome[];
  readonly finalReady: false;
  readonly antigravityOwnershipStatus: "blocked";
}

const outputById = new Map((agentOutputFixtures as readonly AgentOutput[]).map((output) => [output.id, output]));
const runById = new Map((agentRunFixtures as readonly AgentRun[]).map((run) => [run.id, run]));
const traceById = new Map((agentTraceEventFixtures as readonly AgentTraceEvent[]).map((trace) => [trace.id, trace]));

const getOutputBundle = (outputId: "out_simulation_001" | "out_baseline_001", traceId: "trace_simulation_001" | "trace_baseline_001") => {
  const agentOutput = outputById.get(outputId);
  const traceEvent = traceById.get(traceId);

  if (!agentOutput || !traceEvent) {
    throw new Error(`Missing foundation ownership fixture refs for ${outputId}.`);
  }

  const agentRun = runById.get(agentOutput.agentRunId);
  if (!agentRun) {
    throw new Error(`Missing foundation AgentRun fixture for ${agentOutput.agentRunId}.`);
  }

  return { agentOutput, agentRun, traceEvent };
};

export const buildPhase6SimulationBaselineFoundation = (): Phase6SimulationBaselineFoundation => {
  const simulation = buildPhase6SimulationResultRecord(getOutputBundle("out_simulation_001", "trace_simulation_001"));
  const baseline = buildPhase6BaselineComparisonRecord(getOutputBundle("out_baseline_001", "trace_baseline_001"));

  return Object.freeze({
    simulation,
    baseline,
    finalReady: false as const,
    antigravityOwnershipStatus: "blocked" as const
  });
};

export const buildPhase6SimulationBaselineOutcomes = (): Phase6SimulationBaselineOutcomes => {
  const foundation = buildPhase6SimulationBaselineFoundation();
  const recovery = buildPhase6RecoveryOutcome({
    metricSet: foundation.simulation.metricSet
  });
  const heat = buildPhase6HeatOutcome({
    beforeAfterMetricSet: foundation.simulation.metricSet,
    baselineMetricSet: foundation.baseline.metricSet
  });
  const publicAlert = buildPhase6PublicAlertOutcome({
    beforeAfterMetricSet: foundation.simulation.metricSet,
    baselineMetricSet: foundation.baseline.metricSet
  });
  const degraded = buildPhase6StaleTrafficDegradedOutcome();
  const robustness = buildPhase6RobustnessOutcomes();
  const partial = {
    foundation,
    recovery,
    heat,
    publicAlert,
    degraded,
    robustness
  };
  const actionLedgerIntegration = buildPhase6ActionLedgerIntegration(partial);
  const visibleOutcomes: readonly Phase6VisibleOutcome[] = Object.freeze([
    recovery,
    heat,
    publicAlert,
    degraded,
    robustness.duplicate,
    robustness.lowLocation,
    robustness.rateLimit
  ]);

  return Object.freeze({
    ...partial,
    actionLedgerIntegration,
    visibleOutcomes,
    finalReady: false as const,
    antigravityOwnershipStatus: "blocked" as const
  });
};
