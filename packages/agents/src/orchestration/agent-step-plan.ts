import type { AgentOutputType, PrefixedId, TraceEventKind } from "@drainguard/contracts";
import type { AgentRoleId } from "../roles/role-definitions.js";

export const PREFLIGHT_ALLOWED_TASK_IDS = [
  "P3-T01",
  "P3-T02",
  "P3-T03",
  "P3-T04",
  "P3-T05",
  "P3-T06",
  "P3-T07",
  "P3-T08",
  "P3-T09",
  "P3-T10",
  "P3-T11",
  "P3-T12",
  "P3-T13",
  "P3-T14",
  "P3-T15",
  "P3-T16",
  "P3-T17",
  "P3-T18",
  "P3-T19",
  "P3-T20"
] as const;

export type PreflightAllowedTaskId = (typeof PREFLIGHT_ALLOWED_TASK_IDS)[number];

export const AGENT_PREFLIGHT_BASELINE = Object.freeze({
  packageManager: "npm",
  phase2ExecutionAudit: "passed_0_issues",
  phase3ExecutionAudit: "fixed_0_blockers",
  allowedTaskIds: PREFLIGHT_ALLOWED_TASK_IDS,
  completedThroughTaskId: "P3-T20",
  liveCapturedProvenanceStatus: "blocked_pending_antigravity_capture",
  note:
    "Phase 4 agent orchestration implementation is complete through P3-T20; live/captured Antigravity provenance remains blocked pending real capture."
});

export const isPreflightTaskAllowed = (taskId: string): taskId is PreflightAllowedTaskId =>
  (PREFLIGHT_ALLOWED_TASK_IDS as readonly string[]).includes(taskId);

export const assertPreflightTaskAllowed = (taskId: string): void => {
  if (!isPreflightTaskAllowed(taskId)) {
    throw new Error(
      `${taskId} is outside the allowed P3-T01 through P3-T20 execution scope for this agent.`
    );
  }
};

export interface AgentStepTracePlan {
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly roleId: AgentRoleId;
  readonly outputType: AgentOutputType;
  readonly eventKind: TraceEventKind;
  readonly summary: string;
  readonly decision: string;
  readonly noToolCallReason?: string;
}

const observedOnlyReason = (objectLabel: string): string =>
  `Observed existing ${objectLabel} refs only; no state change or external action occurred.`;

const agentStepTracePlans = [
  {
    scenarioStepId: "step_001_social_water",
    roleId: "signal_fusion",
    outputType: "signal_fusion",
    eventKind: "observe",
    summary: "Signal Fusion observes the first synthetic G-10 water report.",
    decision: "Keep the low-confidence water signal available for clustering without creating demo trace evidence.",
    noToolCallReason: observedOnlyReason("Signal")
  },
  {
    scenarioStepId: "step_002_social_cluster",
    roleId: "signal_fusion",
    outputType: "signal_fusion",
    eventKind: "observe",
    summary: "Signal Fusion links clustered G-10 social reports.",
    decision: "Preserve signal and cluster refs for downstream classification.",
    noToolCallReason: observedOnlyReason("Signal and SignalCluster")
  },
  {
    scenarioStepId: "step_003_rainfall_support",
    roleId: "classification_confidence",
    outputType: "classification",
    eventKind: "reason",
    summary: "Classification keeps urban flood probable while retaining water-main uncertainty.",
    decision: "Use rainfall as support without deleting the competing water-main hypothesis.",
    noToolCallReason: observedOnlyReason("Signal and CrisisClassification")
  },
  {
    scenarioStepId: "step_004_traffic_spike",
    roleId: "severity_evolution",
    outputType: "severity",
    eventKind: "reason",
    summary: "Severity reviews traffic impact and side-effect risk for G-10.",
    decision: "Keep severity separate from classification confidence.",
    noToolCallReason: observedOnlyReason("Signal and SeverityAssessment")
  },
  {
    scenarioStepId: "step_005_heat_signal",
    roleId: "signal_fusion",
    outputType: "signal_fusion",
    eventKind: "observe",
    summary: "Signal Fusion observes the early heat-stress clinic/call subtype.",
    decision: "Keep heat concern visible as a signal before corroboration.",
    noToolCallReason: observedOnlyReason("Signal")
  },
  {
    scenarioStepId: "step_005_heat_signal",
    roleId: "classification_confidence",
    outputType: "classification",
    eventKind: "reason",
    summary: "Classification treats the heat signal as possible until corroborated.",
    decision: "Avoid a false negative while waiting for heat index and vulnerability support.",
    noToolCallReason: observedOnlyReason("Signal and CrisisClassification")
  },
  {
    scenarioStepId: "step_006_heat_escalation",
    roleId: "classification_confidence",
    outputType: "classification",
    eventKind: "decide",
    summary: "Classification accepts heat as a real second incident after corroboration.",
    decision: "Escalate the synthetic heat emergency so it competes for scarce resources."
  },
  {
    scenarioStepId: "step_006_heat_escalation",
    roleId: "severity_evolution",
    outputType: "severity",
    eventKind: "decide",
    summary: "Severity separates G-10 water impact from heat-zone vulnerability.",
    decision: "Protect heat severity evidence before allocation compares plans."
  },
  {
    scenarioStepId: "step_006_heat_escalation",
    roleId: "resource_allocation",
    outputType: "allocation",
    eventKind: "decide",
    summary: "Resource Allocation selects the balanced plan for test-only orchestration.",
    decision: "Protect heat response while avoiding premature flood overcommitment."
  },
  {
    scenarioStepId: "step_006_heat_escalation",
    roleId: "communication_alerting",
    outputType: "alert_sequence",
    eventKind: "act",
    summary: "Communication keeps heat guidance as simulated staged messaging.",
    decision: "Represent the health-safety message as a simulated draft only."
  },
  {
    scenarioStepId: "step_007_utility_clue",
    roleId: "classification_confidence",
    outputType: "classification",
    eventKind: "reason",
    summary: "Classification raises water-main likelihood but waits for mobile verification.",
    decision: "Do not confirm water-main burst before accepted field evidence."
  },
  {
    scenarioStepId: "step_007_utility_clue",
    roleId: "communication_alerting",
    outputType: "alert_sequence",
    eventKind: "act",
    summary: "Communication drafts cautious staged G-10 and heat messages.",
    decision: "Keep all public alerts simulated and pending human approval."
  },
  {
    scenarioStepId: "step_007_utility_clue",
    roleId: "verification_recovery_robustness",
    outputType: "verification_task",
    eventKind: "act",
    summary: "Verification creates the targeted mobile task for G-10 water source.",
    decision: "Ask for source, depth, blockage, leakage, and confidence fields."
  },
  {
    scenarioStepId: "step_008_mobile_verification",
    roleId: "verification_recovery_robustness",
    outputType: "recovery",
    eventKind: "adapt",
    summary: "Recovery adapts after accepted mobile field verification.",
    decision: "Use pipe-leakage evidence to trigger reclassification and operational correction."
  },
  {
    scenarioStepId: "step_008_mobile_verification",
    roleId: "classification_confidence",
    outputType: "classification",
    eventKind: "adapt",
    summary: "Classification lowers flood confidence and raises water-main confidence.",
    decision: "Treat accepted mobile evidence as the causal recovery trigger."
  },
  {
    scenarioStepId: "step_008_mobile_verification",
    roleId: "resource_allocation",
    outputType: "allocation",
    eventKind: "adapt",
    summary: "Resource Allocation moves from flood-heavy readiness to utility-focused recovery.",
    decision: "Release flood-oriented rescue while preserving traffic and heat support."
  },
  {
    scenarioStepId: "step_008_mobile_verification",
    roleId: "communication_alerting",
    outputType: "alert_sequence",
    eventKind: "adapt",
    summary: "Communication corrects broad flood wording to localized water-main wording.",
    decision: "Keep correction simulated and linked to previous draft refs."
  },
  {
    scenarioStepId: "step_009_traffic_stale",
    roleId: "verification_recovery_robustness",
    outputType: "degraded_mode",
    eventKind: "evaluate",
    summary: "Robustness evaluates stale traffic data and cached fallback.",
    decision: "Use cached traffic plus field evidence without pretending exact routing is known."
  },
  {
    scenarioStepId: "step_010_simulation_update",
    roleId: "severity_evolution",
    outputType: "simulation",
    eventKind: "evaluate",
    summary: "Severity reviews the static before/after simulation assumption refs.",
    decision: "Keep metric arithmetic deterministic and label this as test-only assumption review."
  },
  {
    scenarioStepId: "step_011_baseline_compare",
    roleId: "resource_allocation",
    outputType: "baseline",
    eventKind: "evaluate",
    summary: "Resource Allocation reviews same-input baseline comparison refs.",
    decision: "Keep baseline fairness linked to the same field verification signal and scenario assumptions."
  }
] as const satisfies readonly AgentStepTracePlan[];

export const getAgentStepTracePlans = (stepId: PrefixedId<"scenarioStep">): readonly AgentStepTracePlan[] =>
  agentStepTracePlans.filter((plan) => plan.scenarioStepId === stepId);
