import { actionLedgerFixtures, type ScenarioEngineRun } from "@drainguard/scenario";
import type {
  ActionLedgerEntry,
  AgentOutput,
  AgentRun,
  AgentTraceEvent,
  ObjectRef,
  PrefixedId,
  ToolCallRef
} from "@drainguard/contracts";
import type { AgentExecutor, ExecutorRequest, ExecutorResult } from "../adapters/executor-types.js";
import { buildAgentRun } from "../trace/agent-run-builder.js";
import { buildAgentOutput } from "../trace/agent-output-builder.js";
import { buildAgentTraceEvent } from "../trace/trace-event-builder.js";
import { createTraceTimeline, type AgentTraceTimeline } from "../trace/trace-timeline.js";
import { validateTracePackage } from "../trace/trace-validation.js";
import { createAgentStateDeltaPackage, type AgentStateDeltaPackage } from "./agent-state-router.js";
import { getAgentStepTracePlans, type AgentStepTracePlan } from "./agent-step-plan.js";
import { readScenarioSnapshot, type AgentScenarioSnapshot } from "./scenario-snapshot-reader.js";

export interface RunAgentOrchestrationInput {
  readonly scenarioRun: ScenarioEngineRun;
  readonly executor: AgentExecutor;
}

export interface AgentOrchestrationResult {
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly completedStepIds: readonly PrefixedId<"scenarioStep">[];
  readonly evidenceMode: AgentExecutor["mode"];
  readonly traceTimeline: AgentTraceTimeline;
  readonly stateDeltaPackage: AgentStateDeltaPackage;
  readonly synthetic: true;
}

const compactIdSegment = (value: string): string => value.replace(/^step_/, "").replace(/[^A-Za-z0-9]+/g, "_");

const objectRefsByType = (snapshot: AgentScenarioSnapshot, type: ObjectRef["type"]): readonly ObjectRef[] =>
  snapshot.objectRefs.filter((ref) => ref.type === type);

const fallbackIncidentRefs = (snapshot: AgentScenarioSnapshot): readonly ObjectRef[] =>
  snapshot.incidentIds.length > 0
    ? snapshot.incidentIds.map((id) => ({ type: "Incident", id }) as ObjectRef)
    : [{ type: "Incident", id: "inc_g10_water_001" }];

const refsForOutput = (snapshot: AgentScenarioSnapshot, plan: AgentStepTracePlan): readonly ObjectRef[] => {
  const signalRefs = objectRefsByType(snapshot, "Signal");

  switch (plan.outputType) {
    case "signal_fusion":
      return [
        ...signalRefs,
        ...objectRefsByType(snapshot, "SignalCluster"),
        ...objectRefsByType(snapshot, "DataQualityStatus"),
        ...fallbackIncidentRefs(snapshot)
      ];
    case "classification":
      return [...objectRefsByType(snapshot, "CrisisClassification"), ...signalRefs].slice(0, 4);
    case "severity":
      return [...objectRefsByType(snapshot, "SeverityAssessment"), ...signalRefs].slice(0, 4);
    case "allocation":
      return [
        ...objectRefsByType(snapshot, "AllocationPlan"),
        ...objectRefsByType(snapshot, "ResourceAllocation"),
        ...objectRefsByType(snapshot, "ResourceAssignment"),
        ...objectRefsByType(snapshot, "CandidatePlanScore")
      ].slice(0, 5);
    case "alert_sequence":
      return [...objectRefsByType(snapshot, "PublicAlert"), ...objectRefsByType(snapshot, "StakeholderMessage")].slice(0, 5);
    case "verification_task":
      return [...objectRefsByType(snapshot, "FieldVerificationTask"), ...objectRefsByType(snapshot, "StakeholderMessage")].slice(0, 4);
    case "recovery":
      return [
        ...objectRefsByType(snapshot, "FieldVerificationReport"),
        ...objectRefsByType(snapshot, "CrisisClassification"),
        ...objectRefsByType(snapshot, "AllocationPlan"),
        ...objectRefsByType(snapshot, "PublicAlert"),
        ...objectRefsByType(snapshot, "StakeholderMessage")
      ].slice(0, 6);
    case "degraded_mode":
      return [...objectRefsByType(snapshot, "DegradedModeEvent"), ...objectRefsByType(snapshot, "DataQualityStatus"), ...signalRefs].slice(0, 5);
    case "simulation":
      return objectRefsByType(snapshot, "SimulationResult");
    case "baseline":
      return objectRefsByType(snapshot, "BaselineComparison");
  }
};

const nonEmptyRefs = (refs: readonly ObjectRef[], snapshot: AgentScenarioSnapshot): readonly ObjectRef[] =>
  refs.length > 0 ? refs : snapshot.objectRefs.slice(0, 1);

const actionLedgerIdsForPlan = (
  snapshot: AgentScenarioSnapshot,
  refs: readonly ObjectRef[]
): readonly PrefixedId<"actionLedgerEntry">[] => {
  const refIds = new Set(refs.map((ref) => ref.id));
  const related = snapshot.agentLinkage.agentOutputs
    .filter((output) => output.stateDeltaRefs.some((ref) => refIds.has(ref.id)))
    .flatMap((output) => output.actionLedgerEntryIds);

  return Object.freeze([...new Set([...related, ...snapshot.actionLedgerEntryIds])]);
};

const assumptionRefsForPlan = (plan: AgentStepTracePlan, refs: readonly ObjectRef[]): readonly ObjectRef[] | undefined => {
  if (plan.outputType !== "simulation" && plan.outputType !== "baseline") {
    return undefined;
  }

  return refs.length > 0 ? refs : undefined;
};

const metricRefsForPlan = (plan: AgentStepTracePlan, refs: readonly ObjectRef[]): readonly ObjectRef[] | undefined => {
  if (plan.outputType !== "simulation" && plan.outputType !== "baseline") {
    return undefined;
  }

  return refs.length > 0 ? refs : undefined;
};

const confidenceDeltaForPlan = (plan: AgentStepTracePlan): Record<string, number> | undefined =>
  plan.scenarioStepId === "step_008_mobile_verification"
    ? { urban_flood: -26, water_main_burst: 26 }
    : plan.outputType === "classification" && plan.scenarioStepId === "step_006_heat_escalation"
      ? { heat_emergency: 38 }
      : undefined;

const severityDeltaForPlan = (plan: AgentStepTracePlan): Record<string, number> | undefined =>
  plan.outputType === "severity" ? { scenario_estimate: plan.scenarioStepId === "step_006_heat_escalation" ? 67 : 62 } : undefined;

const resourceTradeOffForPlan = (plan: AgentStepTracePlan): string | undefined =>
  plan.outputType === "allocation" || plan.outputType === "recovery"
    ? "Test-only orchestration preserves heat response while adapting G-10 resources from flood readiness to utility-focused recovery."
    : undefined;

const idsForRun = (snapshot: AgentScenarioSnapshot, plan: AgentStepTracePlan): {
  readonly runId: PrefixedId<"agentRun">;
  readonly outputId: PrefixedId<"agentOutput">;
  readonly traceId: PrefixedId<"agentTraceEvent">;
} => {
  const segment = compactIdSegment(snapshot.scenarioStepId);
  const roleSegment = plan.roleId.replace(/[^A-Za-z0-9]+/g, "_");
  const outputSegment = plan.outputType.replace(/[^A-Za-z0-9]+/g, "_");

  return {
    runId: `run_${roleSegment}_${segment}_test_001`,
    outputId: `out_${outputSegment}_${segment}_${roleSegment}_test_001`,
    traceId: `trace_${roleSegment}_${segment}_${plan.eventKind}_test_001`
  };
};

const actionLedgerEntriesForIds = (ids: readonly PrefixedId<"actionLedgerEntry">[]): readonly ActionLedgerEntry[] => {
  const idSet = new Set(ids);
  return Object.freeze((actionLedgerFixtures as readonly ActionLedgerEntry[]).filter((entry) => idSet.has(entry.id)));
};

const isRealEvidenceResult = (executorResult: ExecutorResult): boolean =>
  !executorResult.testOnly &&
  executorResult.mode !== "blocked_no_evidence" &&
  executorResult.demoEvidenceEligible &&
  executorResult.exportableAsDemoEvidence;

const toolCallRefsForResult = (
  executorResult: ExecutorResult,
  snapshot: AgentScenarioSnapshot,
  plan: AgentStepTracePlan,
  actionLedgerEntryIds: readonly PrefixedId<"actionLedgerEntry">[]
): readonly ToolCallRef[] | undefined => {
  if (!isRealEvidenceResult(executorResult)) {
    return undefined;
  }

  const segment = compactIdSegment(snapshot.scenarioStepId).toLowerCase();
  const roleSegment = plan.roleId.replace(/[^A-Za-z0-9]+/g, "_");
  const outputSegment = plan.outputType.replace(/[^A-Za-z0-9]+/g, "_");
  const linkedActionRefs =
    actionLedgerEntryIds.length > 0
      ? actionLedgerEntryIds.map((id, index) => ({
          name: "antigravityActionLedgerRef",
          id: `tool_${roleSegment}_${segment}_${outputSegment}_action_${index + 1}_${id}`
        }))
      : [];

  return Object.freeze([
    {
      name: "antigravityTraceHandoff",
      id: `tool_${roleSegment}_${segment}_${outputSegment}_trace_001`
    },
    ...linkedActionRefs
  ]);
};

const noToolCallReasonForResult = (
  executorResult: ExecutorResult,
  plan: AgentStepTracePlan
): string | undefined => (isRealEvidenceResult(executorResult) ? undefined : plan.noToolCallReason);

const traceProvenanceForResult = (
  executorResult: ExecutorResult
): "antigravity_generated" | "deterministic_helper" =>
  isRealEvidenceResult(executorResult) ? "antigravity_generated" : "deterministic_helper";

const runNotesForResult = (executorResult: ExecutorResult): string =>
  executorResult.mode === "blocked_no_evidence"
    ? `Blocked live/captured orchestration handoff; no exportable Antigravity evidence is available: ${
        executorResult.blockedReason ?? "unknown blocker"
      }`
    : executorResult.testOnly
      ? "Internal test-only orchestration record; not exportable as Antigravity demo evidence."
      : "Verified live/captured Antigravity orchestration record eligible for export packaging.";

const buildStepRecords = async (
  executor: AgentExecutor,
  snapshot: AgentScenarioSnapshot,
  plan: AgentStepTracePlan
): Promise<{
  readonly run: AgentRun;
  readonly output: AgentOutput;
  readonly traceEvent: AgentTraceEvent;
}> => {
  const ids = idsForRun(snapshot, plan);
  const stateDeltaRefs = nonEmptyRefs(refsForOutput(snapshot, plan), snapshot);
  const actionLedgerEntryIds = actionLedgerIdsForPlan(snapshot, stateDeltaRefs);
  const request: ExecutorRequest = {
    roleId: plan.roleId,
    scenarioRunId: snapshot.scenarioRunId,
    scenarioStepId: snapshot.scenarioStepId,
    inputRefs: snapshot.objectRefs,
    requestedOutputTypes: [plan.outputType]
  };
  const executorResult = await executor.execute(request);
  const occurredAt = snapshot.snapshot?.capturedAt ?? "2026-05-17T09:00:00Z";
  const toolCallRefs = toolCallRefsForResult(executorResult, snapshot, plan, actionLedgerEntryIds);
  const noToolCallReason = noToolCallReasonForResult(executorResult, plan);
  const realEvidence = isRealEvidenceResult(executorResult);

  const run = buildAgentRun({
    executorResult,
    agentRunId: ids.runId,
    scenarioStepIds: [snapshot.scenarioStepId],
    inputObjectRefs: snapshot.objectRefs,
    outputObjectRefs: [{ type: "AgentOutput", id: ids.outputId }],
    startedAt: occurredAt,
    completedAt: occurredAt,
    agentOutputIds: [ids.outputId],
    traceEventIds: [ids.traceId],
    toolCallRefs,
    noToolCallReason,
    notes: runNotesForResult(executorResult)
  });
  const output = buildAgentOutput({
    id: ids.outputId,
    scenarioRunId: snapshot.scenarioRunId,
    scenarioStepId: snapshot.scenarioStepId,
    agentRunId: ids.runId,
    agentName: plan.roleId,
    outputType: plan.outputType,
    summary: plan.summary,
    stateDeltaRefs,
    actionLedgerEntryIds,
    traceEventIds: [ids.traceId],
    assumptionRefs: assumptionRefsForPlan(plan, stateDeltaRefs),
    metricComputationRefs: metricRefsForPlan(plan, stateDeltaRefs),
    confidenceDelta: confidenceDeltaForPlan(plan),
    severityDelta: severityDeltaForPlan(plan),
    resourceTradeOff: resourceTradeOffForPlan(plan),
    toolCallRefs,
    noToolCallReason,
    testOnly: executorResult.testOnly,
    demoEvidenceEligible: executorResult.demoEvidenceEligible,
    provenance: executorResult.provenance
  });
  const traceEvent = buildAgentTraceEvent({
    id: ids.traceId,
    scenarioRunId: snapshot.scenarioRunId,
    scenarioStepId: snapshot.scenarioStepId,
    agentRunId: ids.runId,
    occurredAt,
    agentName: plan.roleId,
    eventKind: plan.eventKind,
    inputSignalIds: snapshot.signalIds,
    incidentIds: snapshot.incidentIds.length > 0 ? snapshot.incidentIds : ["inc_g10_water_001"],
    summary: plan.summary,
    decision: plan.decision,
    outputObjectRefs: stateDeltaRefs,
    agentOutputIds: [ids.outputId],
    actionLedgerEntryIds,
    confidenceDelta: confidenceDeltaForPlan(plan),
    severityDelta: severityDeltaForPlan(plan),
    resourceTradeOff: resourceTradeOffForPlan(plan),
    testOnly: executorResult.testOnly,
    rawTraceRef: realEvidence ? executorResult.rawTraceRef : undefined,
    toolCallRefs,
    provenance: traceProvenanceForResult(executorResult),
    exportable: realEvidence
  });

  return { run, output, traceEvent };
};

export const runAgentOrchestration = async (
  input: RunAgentOrchestrationInput
): Promise<AgentOrchestrationResult> => {
  const agentRuns: AgentRun[] = [];
  const agentOutputs: AgentOutput[] = [];
  const traceEvents: AgentTraceEvent[] = [];

  for (const stepId of input.scenarioRun.mainCompletedStepIds) {
    const snapshot = readScenarioSnapshot(input.scenarioRun, stepId);
    const plans = getAgentStepTracePlans(stepId);

    for (const plan of plans) {
      const records = await buildStepRecords(input.executor, snapshot, plan);
      agentRuns.push(records.run);
      agentOutputs.push(records.output);
      traceEvents.push(records.traceEvent);
    }
  }

  const actionLedgerEntryIds = [
    ...agentOutputs.flatMap((output) => output.actionLedgerEntryIds),
    ...traceEvents.flatMap((event) => event.actionLedgerEntryIds ?? [])
  ];
  const actionLedgerEntries = actionLedgerEntriesForIds(actionLedgerEntryIds);
  const traceTimeline = createTraceTimeline({
    agentRuns,
    agentOutputs,
    traceEvents,
    actionLedgerEntries
  });
  const validation = validateTracePackage(traceTimeline);

  if (!validation.success) {
    throw new Error(`Agent orchestration produced invalid trace package: ${validation.issues[0]?.message ?? "unknown issue"}`);
  }

  return Object.freeze({
    scenarioRunId: input.scenarioRun.scenarioRunId,
    completedStepIds: Object.freeze([...input.scenarioRun.mainCompletedStepIds]),
    evidenceMode: input.executor.mode,
    traceTimeline,
    stateDeltaPackage: createAgentStateDeltaPackage({
      scenarioRunId: input.scenarioRun.scenarioRunId,
      agentOutputs,
      traceEvents,
      actionLedgerEntries
    }),
    synthetic: true as const
  });
};
