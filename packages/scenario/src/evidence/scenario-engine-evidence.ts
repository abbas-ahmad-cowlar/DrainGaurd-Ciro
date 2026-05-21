import type { ObjectRef, PrefixedId } from "@drainguard/contracts";
import type {
  ScenarioEngineRun,
  ScenarioEngineScopeGuardrails
} from "../engine/scenario-engine.js";
import type {
  FutureAgentLinkageRefs,
  FutureAgentLinkageStatus
} from "../engine/scenario-event-log.js";
import type { ScenarioSnapshotId } from "../engine/scenario-snapshots.js";

export type ScenarioEngineEvidenceKind = "scenario_engine_evidence";
export type ScenarioEngineEvidenceLabel =
  | "scenario_engine_ready"
  | "mock_stream_ready"
  | "engine_evidence_ready"
  | "offline_backbone_ready";

export interface ScenarioEngineStepEvidence {
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly eventLogRowId: `engine_event_${string}`;
  readonly timelineEventId: PrefixedId<"scenarioTimelineEvent">;
  readonly snapshotId: ScenarioSnapshotId;
  readonly streamIds: readonly string[];
  readonly objectRefs: readonly ObjectRef[];
  readonly matrixRefs: readonly string[];
  readonly futureAgentLinkageStatus: FutureAgentLinkageStatus;
  readonly futureAgentLinkageRefs: FutureAgentLinkageRefs;
}

export interface ScenarioEngineDegradedSupportEvidence {
  readonly scenarioStepId: "step_009_traffic_stale";
  readonly supported: boolean;
  readonly sourceQualityLabel: "source_quality";
  readonly dataQualityStatusIds: readonly string[];
  readonly degradedModeEventIds: readonly string[];
  readonly fallbackRefs: readonly ObjectRef[];
  readonly matrixRefs: readonly string[];
}

export interface ScenarioEngineRobustnessSupportEvidence {
  readonly scenarioStepId:
    | "step_r01_duplicate_social_downweight"
    | "step_r02_low_location_confidence"
    | "step_r03_rate_limit_fallback";
  readonly supported: boolean;
  readonly unsupportedReason?: string;
  readonly objectRefs: readonly ObjectRef[];
  readonly matrixRefs: readonly string[];
}

export interface ScenarioEngineEvidenceExport {
  readonly evidenceKind: ScenarioEngineEvidenceKind;
  readonly notAntigravityTraceEvidence: true;
  readonly phaseSource: "planning/phases/phase3.md";
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly labels: readonly ScenarioEngineEvidenceLabel[];
  readonly mainStepEvidence: readonly ScenarioEngineStepEvidence[];
  readonly degradedModeSupport: readonly ScenarioEngineDegradedSupportEvidence[];
  readonly secondaryRobustnessSupport: readonly ScenarioEngineRobustnessSupportEvidence[];
  readonly guardrails: ScenarioEngineScopeGuardrails;
  readonly limitations: readonly string[];
  readonly synthetic: true;
}

const matrixRefsByStep: Record<string, readonly string[]> = {
  step_001_social_water: ["VM-004", "VM-024", "VM-033"],
  step_002_social_cluster: ["VM-004", "VM-024", "VM-033"],
  step_003_rainfall_support: ["VM-004", "VM-033"],
  step_004_traffic_spike: ["VM-004", "VM-033"],
  step_005_heat_signal: ["VM-004", "VM-017", "VM-024", "VM-033"],
  step_006_heat_escalation: ["VM-004", "VM-017", "VM-031", "VM-033"],
  step_007_utility_clue: ["VM-004", "VM-018", "VM-033"],
  step_008_mobile_verification: ["VM-004", "VM-018", "VM-024", "VM-033"],
  step_009_traffic_stale: ["VM-019", "VM-022", "VM-024", "VM-033"],
  step_010_simulation_update: ["VM-033"],
  step_011_baseline_compare: ["VM-033"],
  step_r01_duplicate_social_downweight: ["VM-020", "VM-024"],
  step_r02_low_location_confidence: ["VM-021", "VM-024"],
  step_r03_rate_limit_fallback: ["VM-022", "VM-024"]
};

const freezeArray = <T>(values: readonly T[]): readonly T[] => Object.freeze([...values]);

const uniqueRefs = (refs: readonly ObjectRef[]): readonly ObjectRef[] => {
  const seen = new Set<string>();
  const output: ObjectRef[] = [];

  for (const ref of refs) {
    const key = `${ref.type}:${ref.id}`;
    if (!seen.has(key)) {
      seen.add(key);
      output.push(Object.freeze({ ...ref }) as ObjectRef);
    }
  }

  return freezeArray(output);
};

export const matrixRefsForScenarioStep = (stepId: string): readonly string[] =>
  freezeArray(matrixRefsByStep[stepId] ?? ["VM-033"]);

export const createScenarioEngineEvidenceExport = (
  run: ScenarioEngineRun
): ScenarioEngineEvidenceExport => {
  const mainStepEvidence = run.stepResults.map<ScenarioEngineStepEvidence>((result) =>
    Object.freeze({
      scenarioStepId: result.scenarioStepId,
      eventLogRowId: result.eventLogRow.id,
      timelineEventId: result.eventLogRow.timelineEventId,
      snapshotId: result.snapshot.id,
      streamIds: freezeArray(result.streamEmissions.map((emission) => emission.streamId)),
      objectRefs: uniqueRefs(result.objectRefs),
      matrixRefs: matrixRefsForScenarioStep(result.scenarioStepId),
      futureAgentLinkageStatus: result.eventLogRow.futureAgentLinkageStatus,
      futureAgentLinkageRefs: result.eventLogRow.futureAgentLinkageRefs
    })
  );

  const degradedModeSupport = run.degradedModeInjection
    ? [
        Object.freeze({
          scenarioStepId: "step_009_traffic_stale" as const,
          supported: run.degradedModeInjection.supported,
          sourceQualityLabel: run.degradedModeInjection.sourceQualityLabel,
          dataQualityStatusIds: freezeArray(
            run.degradedModeInjection.dataQualityStatuses.map((status) => status.id)
          ),
          degradedModeEventIds: freezeArray(
            run.degradedModeInjection.degradedModeEvents.map((event) => event.id)
          ),
          fallbackRefs: uniqueRefs(run.degradedModeInjection.fallbackRefs),
          matrixRefs: matrixRefsForScenarioStep("step_009_traffic_stale")
        })
      ]
    : [];

  const secondaryRobustnessSupport = run.robustnessResults.map<ScenarioEngineRobustnessSupportEvidence>((result) =>
    Object.freeze({
      scenarioStepId: result.scenarioStepId,
      supported: result.injection.supported,
      ...(result.injection.unsupportedReason ? { unsupportedReason: result.injection.unsupportedReason } : {}),
      objectRefs: uniqueRefs(result.objectRefs),
      matrixRefs: matrixRefsForScenarioStep(result.scenarioStepId)
    })
  );

  return Object.freeze({
    evidenceKind: "scenario_engine_evidence" as const,
    notAntigravityTraceEvidence: true as const,
    phaseSource: "planning/phases/phase3.md" as const,
    scenarioRunId: run.scenarioRunId,
    labels: freezeArray([
      "scenario_engine_ready",
      "mock_stream_ready",
      "engine_evidence_ready",
      "offline_backbone_ready"
    ] as const),
    mainStepEvidence: freezeArray(mainStepEvidence),
    degradedModeSupport: freezeArray(degradedModeSupport),
    secondaryRobustnessSupport: freezeArray(secondaryRobustnessSupport),
    guardrails: run.scopeGuardrails,
    limitations: freezeArray([
      "Scenario engine evidence is not Antigravity evidence.",
      "Future AgentRun, AgentOutput, and AgentTraceEvent refs are planned linkage only.",
      "Mobile verification is represented by controlled field-responder fixture data or captured/replayed mobile backup provenance, not by a live mobile UI in this phase.",
      "Simulation and baseline objects are static fixture refs only; this phase did not implement calculations."
    ]),
    synthetic: true as const
  });
};

const formatRefs = (refs: readonly ObjectRef[]): string =>
  refs.map((ref) => `${ref.type}:${ref.id}`).join(", ");

export const renderScenarioEngineEvidenceMarkdown = (
  evidence: ScenarioEngineEvidenceExport
): string => {
  const lines = [
    "# Phase 2 Scenario Engine Evidence (implemented from phase3.md)",
    "",
    "This artifact is scenario engine evidence, not Antigravity trace evidence.",
    "",
    `Scenario run: \`${evidence.scenarioRunId}\``,
    `Narrow labels: ${evidence.labels.map((label) => `\`${label}\``).join(", ")}`,
    "",
    "No mobile UI, dashboard UI, simulation calculation, or baseline calculation was created.",
    "No live APIs, public alerts, screenshots, recordings, or Antigravity/Gemini agent runs were created by this phase.",
    "",
    "## Main Step Coverage",
    "",
    "| Step | Snapshot | Matrix refs | Object refs | Future linkage |",
    "| --- | --- | --- | --- | --- |",
    ...evidence.mainStepEvidence.map(
      (step) =>
        `| \`${step.scenarioStepId}\` | \`${step.snapshotId}\` | ${step.matrixRefs.map((ref) => `\`${ref}\``).join(", ")} | ${formatRefs(step.objectRefs)} | ${step.futureAgentLinkageStatus}; raw refs: ${step.futureAgentLinkageRefs.rawTraceRefs.length} |`
    ),
    "",
    "## Degraded And Robustness Support",
    "",
    ...evidence.degradedModeSupport.map(
      (entry) =>
        `- \`${entry.scenarioStepId}\`: supported=${entry.supported}; source label=\`${entry.sourceQualityLabel}\`; fallback refs=${formatRefs(entry.fallbackRefs)}.`
    ),
    ...evidence.secondaryRobustnessSupport.map(
      (entry) =>
        `- \`${entry.scenarioStepId}\`: supported=${entry.supported}; object refs=${formatRefs(entry.objectRefs)}.`
    ),
    "",
    "## Limitations",
    "",
    ...evidence.limitations.map((limitation) => `- ${limitation}`)
  ];

  return `${lines.join("\n")}\n`;
};
