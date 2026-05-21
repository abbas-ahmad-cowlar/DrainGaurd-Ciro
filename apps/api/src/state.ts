import {
  actionLedgerFixtures,
  advanceScenarioEngine,
  createScenarioEngineRun,
  publicAlertFixtures,
  resourceAllocationFixtures,
  scenarioStepRegistry,
  severityFixtures,
  stakeholderMessageFixtures,
  waterClassificationHistory,
  heatClassificationHistory,
  type ScenarioEngineRun
} from "@drainguard/scenario";
import {
  getConfidenceLabel,
  getSeverityLevel,
  type ActionLedgerEntry,
  type CrisisClassification,
  type CrisisType,
  type PrefixedId,
  type PublicAlert,
  type ResourceAllocation,
  type SeverityAssessment,
  type StakeholderMessage
} from "@drainguard/contracts";
import type { AgentReasoningResult } from "./gemini.js";

export interface ConfidenceState {
  readonly score: number;
  readonly label: string;
  readonly crisisType: CrisisType;
}

export interface SeverityState {
  readonly score: number;
  readonly level: string;
}

export interface CurrentScenarioStepState {
  readonly id: PrefixedId<"scenarioStep"> | null;
  readonly title: string;
  readonly index: number;
  readonly completedStepIds: readonly PrefixedId<"scenarioStep">[];
  readonly status: ScenarioEngineRun["status"];
}

export interface ActiveIncidentState {
  readonly id: PrefixedId<"incident">;
  readonly title: string;
  readonly primaryCrisisType: CrisisType;
  readonly status: string;
  readonly confidence: ConfidenceState;
  readonly severity: SeverityState;
}

export interface ActionEventLogEntry {
  readonly id: string;
  readonly scenarioStepId: PrefixedId<"scenarioStep"> | null;
  readonly kind: "scenario_event" | "action_ledger" | "mobile_command" | "agent_reasoning";
  readonly summary: string;
  readonly cause?: "scenario_advance" | "mobile_verification" | "agent_reasoning";
}

export interface DrainGuardSharedState {
  readonly dataMode: "scenario";
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly currentScenarioStep: CurrentScenarioStepState;
  readonly activeIncidents: readonly ActiveIncidentState[];
  readonly floodConfidence: ConfidenceState;
  readonly waterMainConfidence: ConfidenceState;
  readonly heatConfidence: ConfidenceState;
  readonly heatSeverity: SeverityState;
  readonly resourceAssignments: readonly ResourceAllocation[];
  readonly alertDrafts: readonly PublicAlert[];
  readonly stakeholderMessages: readonly StakeholderMessage[];
  readonly actionEventLog: readonly ActionEventLogEntry[];
  readonly latestGeminiReasoningResult: AgentReasoningResult | null;
  readonly safety: {
    readonly syntheticData: true;
    readonly realDispatch: false;
    readonly realPublicAlerts: false;
    readonly realSocialScraping: false;
  };
}

export interface DrainGuardStateStore {
  readonly getState: () => DrainGuardSharedState;
  readonly getRun: () => ScenarioEngineRun;
  readonly advance: () => DrainGuardSharedState;
  readonly reset: () => DrainGuardSharedState;
  readonly applyMobileVerification: (input?: unknown) => DrainGuardSharedState;
  readonly recordAgentReasoning: (result: AgentReasoningResult) => DrainGuardSharedState;
}

const mainScenarioStepIds = scenarioStepRegistry
  .map((step) => step.id)
  .filter((stepId) => !stepId.startsWith("step_r")) as readonly PrefixedId<"scenarioStep">[];

const stepIndex = (stepId: string | undefined): number =>
  stepId ? (mainScenarioStepIds as readonly string[]).indexOf(stepId) : -1;

const isVisibleThroughStep = (stepId: string, completedIndex: number): boolean => {
  const index = stepIndex(stepId);
  return index >= 0 && index <= completedIndex;
};

const currentStepTitle = (stepId: PrefixedId<"scenarioStep"> | null): string => {
  if (!stepId) {
    return "Scenario not started";
  }

  return scenarioStepRegistry.find((step) => step.id === stepId)?.title ?? stepId;
};

const labelConfidence = (score: number, crisisType: CrisisType): ConfidenceState =>
  Object.freeze({
    score,
    label: getConfidenceLabel(score),
    crisisType
  });

const labelSeverity = (score: number): SeverityState =>
  Object.freeze({
    score,
    level: getSeverityLevel(score)
  });

const currentStepIndex = (run: ScenarioEngineRun): number => {
  const currentStepId = run.mainCompletedStepIds[run.mainCompletedStepIds.length - 1];
  return stepIndex(currentStepId);
};

const latestByStep = <T extends { readonly scenarioStepId: string }>(
  values: readonly T[],
  completedIndex: number
): T | undefined =>
  values
    .filter((value) => stepIndex(value.scenarioStepId) <= completedIndex)
    .sort((left, right) => stepIndex(right.scenarioStepId) - stepIndex(left.scenarioStepId))[0];

const waterClassificationFor = (completedIndex: number): CrisisClassification | undefined =>
  latestByStep(waterClassificationHistory as readonly CrisisClassification[], completedIndex);

const heatClassificationFor = (completedIndex: number): CrisisClassification | undefined =>
  latestByStep(heatClassificationHistory as readonly CrisisClassification[], completedIndex);

const waterSeverityFor = (completedIndex: number): SeverityAssessment | undefined =>
  latestByStep(
    (severityFixtures as readonly SeverityAssessment[]).filter((severity) => severity.incidentId === "inc_g10_water_001"),
    completedIndex
  );

const heatSeverityFor = (completedIndex: number): SeverityAssessment | undefined =>
  latestByStep(
    (severityFixtures as readonly SeverityAssessment[]).filter((severity) => severity.incidentId === "inc_heat_zone_h_001"),
    completedIndex
  );

const hypothesisScore = (
  classification: CrisisClassification | undefined,
  crisisType: CrisisType,
  fallbackScore: number
): ConfidenceState => {
  const hypothesis = classification?.hypotheses.find((candidate) => candidate.type === crisisType);
  return labelConfidence(hypothesis?.confidenceScore ?? fallbackScore, crisisType);
};

const earlyFloodConfidence = (completedIndex: number): number => {
  if (completedIndex < 0) {
    return 0;
  }
  if (completedIndex === 0) {
    return 38;
  }
  if (completedIndex === 1) {
    return 56;
  }
  return 0;
};

const earlyWaterMainConfidence = (completedIndex: number): number => {
  if (completedIndex < 0) {
    return 0;
  }
  if (completedIndex === 0) {
    return 18;
  }
  if (completedIndex === 1) {
    return 26;
  }
  return 0;
};

const resourceAssignmentsFor = (completedIndex: number): readonly ResourceAllocation[] => {
  if (completedIndex < stepIndex("step_006_heat_escalation")) {
    return Object.freeze([]);
  }

  const planId = completedIndex >= stepIndex("step_008_mobile_verification")
    ? "plan_recovery_001"
    : "plan_balanced_001";

  return Object.freeze(
    (resourceAllocationFixtures as readonly ResourceAllocation[]).filter(
      (allocation) => allocation.planId === planId && isVisibleThroughStep(allocation.scenarioStepId, completedIndex)
    )
  );
};

const alertsFor = (completedIndex: number): readonly PublicAlert[] =>
  Object.freeze(
    (publicAlertFixtures as readonly PublicAlert[]).filter((alert) =>
      isVisibleThroughStep(alert.scenarioStepId, completedIndex)
    )
  );

const messagesFor = (completedIndex: number): readonly StakeholderMessage[] =>
  Object.freeze(
    (stakeholderMessageFixtures as readonly StakeholderMessage[]).filter(
      (message) => isVisibleThroughStep(message.scenarioStepId, completedIndex)
    )
  );

const actionEntriesFor = (completedIndex: number): readonly ActionLedgerEntry[] =>
  Object.freeze(
    (actionLedgerFixtures as readonly ActionLedgerEntry[]).filter((entry) =>
      isVisibleThroughStep(entry.scenarioStepId, completedIndex)
    )
  );

const scenarioEventLog = (run: ScenarioEngineRun): readonly ActionEventLogEntry[] =>
  Object.freeze(
    run.eventLog.map((row) =>
      Object.freeze({
        id: row.id,
        scenarioStepId: row.scenarioStepId,
        kind: "scenario_event" as const,
        cause: "scenario_advance" as const,
        summary: `${currentStepTitle(row.scenarioStepId)}: ${row.eventType}`
      })
    )
  );

const actionLedgerLog = (completedIndex: number): readonly ActionEventLogEntry[] =>
  Object.freeze(
    actionEntriesFor(completedIndex).map((entry) =>
      Object.freeze({
        id: entry.id,
        scenarioStepId: entry.scenarioStepId,
        kind: "action_ledger" as const,
        summary: entry.summary
      })
    )
  );

const deriveActiveIncidents = (
  completedIndex: number,
  floodConfidence: ConfidenceState,
  waterMainConfidence: ConfidenceState,
  heatConfidence: ConfidenceState,
  heatSeverity: SeverityState
): readonly ActiveIncidentState[] => {
  const incidents: ActiveIncidentState[] = [];
  const waterSeverity = waterSeverityFor(completedIndex);

  if (completedIndex >= stepIndex("step_001_social_water")) {
    incidents.push(
      Object.freeze({
        id: "inc_g10_water_001" as PrefixedId<"incident">,
        title: "G-10 water accumulation",
        primaryCrisisType:
          completedIndex >= stepIndex("step_008_mobile_verification") ? "water_main_burst" : "urban_flood",
        status:
          completedIndex >= stepIndex("step_008_mobile_verification")
            ? "reclassified_or_confirmed"
            : completedIndex >= stepIndex("step_007_utility_clue")
              ? "awaiting_verification"
              : completedIndex >= stepIndex("step_006_heat_escalation")
                ? "action_proposed"
                : completedIndex >= stepIndex("step_003_rainfall_support")
                  ? "classified"
                  : "detected",
        confidence:
          completedIndex >= stepIndex("step_008_mobile_verification") ? waterMainConfidence : floodConfidence,
        severity: waterSeverity ? labelSeverity(waterSeverity.severityScore) : labelSeverity(25)
      })
    );
  }

  if (completedIndex >= stepIndex("step_005_heat_signal")) {
    incidents.push(
      Object.freeze({
        id: "inc_heat_zone_h_001" as PrefixedId<"incident">,
        title: "Synthetic heat emergency in zone H",
        primaryCrisisType: "heat_emergency",
        status: completedIndex >= stepIndex("step_006_heat_escalation") ? "classified" : "detected",
        confidence: heatConfidence,
        severity: heatSeverity
      })
    );
  }

  return Object.freeze(incidents);
};

const deriveState = (
  run: ScenarioEngineRun,
  latestGeminiReasoningResult: AgentReasoningResult | null,
  localLog: readonly ActionEventLogEntry[]
): DrainGuardSharedState => {
  const completedIndex = currentStepIndex(run);
  const currentStepId = run.mainCompletedStepIds[run.mainCompletedStepIds.length - 1] ?? null;
  const waterClassification = waterClassificationFor(completedIndex);
  const heatClassification = heatClassificationFor(completedIndex);
  const heatSeverityAssessment = heatSeverityFor(completedIndex);
  const floodConfidence = hypothesisScore(waterClassification, "urban_flood", earlyFloodConfidence(completedIndex));
  const waterMainConfidence = hypothesisScore(
    waterClassification,
    "water_main_burst",
    earlyWaterMainConfidence(completedIndex)
  );
  const heatConfidence = labelConfidence(
    heatClassification?.primaryConfidenceScore ?? 0,
    "heat_emergency"
  );
  const heatSeverity = labelSeverity(heatSeverityAssessment?.severityScore ?? 0);
  const reasoningLog: readonly ActionEventLogEntry[] = latestGeminiReasoningResult
    ? [
        Object.freeze({
          id: `agent_reason_${latestGeminiReasoningResult.source}`,
          scenarioStepId: currentStepId,
          kind: "agent_reasoning" as const,
          cause: "agent_reasoning" as const,
          summary: `Agent reasoning (${latestGeminiReasoningResult.source}): ${latestGeminiReasoningResult.summary}`
        })
      ]
    : [];

  return Object.freeze({
    dataMode: "scenario" as const,
    scenarioRunId: run.scenarioRunId,
    currentScenarioStep: Object.freeze({
      id: currentStepId,
      title: currentStepTitle(currentStepId),
      index: completedIndex,
      completedStepIds: Object.freeze([...run.mainCompletedStepIds]),
      status: run.status
    }),
    activeIncidents: deriveActiveIncidents(completedIndex, floodConfidence, waterMainConfidence, heatConfidence, heatSeverity),
    floodConfidence,
    waterMainConfidence,
    heatConfidence,
    heatSeverity,
    resourceAssignments: resourceAssignmentsFor(completedIndex),
    alertDrafts: alertsFor(completedIndex),
    stakeholderMessages: messagesFor(completedIndex),
    actionEventLog: Object.freeze([
      ...scenarioEventLog(run),
      ...actionLedgerLog(completedIndex),
      ...localLog,
      ...reasoningLog
    ]),
    latestGeminiReasoningResult,
    safety: Object.freeze({
      syntheticData: true as const,
      realDispatch: false as const,
      realPublicAlerts: false as const,
      realSocialScraping: false as const
    })
  });
};

const mobileVerificationLogEntry = (counter: number): ActionEventLogEntry =>
  Object.freeze({
    id: `mobile_verification_${counter}`,
    scenarioStepId: "step_008_mobile_verification" as PrefixedId<"scenarioStep">,
    kind: "mobile_command",
    cause: "mobile_verification",
    summary:
      "Mobile verification accepted as recovery trigger: flood confidence dropped, water-main confidence rose, utility repair became primary, and flood alert wording was corrected."
  });

export const createInMemoryDrainGuardStateStore = (): DrainGuardStateStore => {
  let run = createScenarioEngineRun();
  let localLog: readonly ActionEventLogEntry[] = Object.freeze([]);
  let latestGeminiReasoningResult: AgentReasoningResult | null = null;
  let mobileVerificationCount = 0;

  const state = (): DrainGuardSharedState => deriveState(run, latestGeminiReasoningResult, localLog);

  const advanceToStep = (targetStepId: PrefixedId<"scenarioStep">): void => {
    while (!run.mainCompletedStepIds.includes(targetStepId)) {
      run = advanceScenarioEngine(run);
    }
  };

  return Object.freeze({
    getState: state,
    getRun: () => run,
    advance: () => {
      run = advanceScenarioEngine(run);
      return state();
    },
    reset: () => {
      run = createScenarioEngineRun();
      localLog = Object.freeze([]);
      latestGeminiReasoningResult = null;
      mobileVerificationCount = 0;
      return state();
    },
    applyMobileVerification: (_input?: unknown) => {
      advanceToStep("step_007_utility_clue" as PrefixedId<"scenarioStep">);
      if (!run.mainCompletedStepIds.includes("step_008_mobile_verification" as PrefixedId<"scenarioStep">)) {
        advanceToStep("step_008_mobile_verification" as PrefixedId<"scenarioStep">);
      }
      mobileVerificationCount += 1;
      localLog = Object.freeze([...localLog, mobileVerificationLogEntry(mobileVerificationCount)]);
      return state();
    },
    recordAgentReasoning: (result: AgentReasoningResult) => {
      latestGeminiReasoningResult = result;
      return state();
    }
  });
};
