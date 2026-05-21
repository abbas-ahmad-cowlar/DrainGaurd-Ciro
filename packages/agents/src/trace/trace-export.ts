import type {
  ActionLedgerEntry,
  AgentOutput,
  AgentRun,
  AgentTraceEvent,
  PrefixedId
} from "@drainguard/contracts";
import type { AgentTraceTimeline } from "./trace-timeline.js";
import { validateTracePackage } from "./trace-validation.js";

export interface AntigravityTraceExportPackage {
  readonly schema: "drainguard.antigravity_trace.v1";
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly createdAt: string;
  readonly exportProvenance: "live_antigravity" | "captured_replay" | "mixed";
  readonly manifestMetadata: {
    readonly runProvenanceSummary: Record<string, number>;
    readonly rawTraceRefs: readonly string[];
    readonly capturedReplayRepresentedBy: "agent_run_and_output_provenance";
    readonly traceEventProvenancePolicy: "AgentTraceEvent.provenance remains contract-valid";
    readonly excludedTestOnlyRows: number;
  };
  readonly agentRuns: readonly AgentRun[];
  readonly agentOutputs: readonly AgentOutput[];
  readonly traceEvents: readonly AgentTraceEvent[];
  readonly actionLedgerEntries: readonly ActionLedgerEntry[];
  readonly synthetic: true;
}

export type AntigravityTraceExportResult =
  | {
      readonly status: "ready";
      readonly exportPackage: AntigravityTraceExportPackage;
    }
  | {
      readonly status: "blocked";
      readonly reason: string;
      readonly excludedTestOnlyRows: number;
    };

export type TraceExportWriteResult =
  | {
      readonly status: "written";
      readonly outputPath: string;
      readonly exportPackage: AntigravityTraceExportPackage;
    }
  | {
      readonly status: "blocked";
      readonly reason: string;
      readonly outputPath: string;
      readonly excludedTestOnlyRows: number;
    };

export interface WriteAntigravityTraceExportInput {
  readonly timeline: AgentTraceTimeline;
  readonly outputPath: string;
  readonly writeTextFile: (path: string, contents: string) => Promise<void>;
  readonly ensureDirectory?: (directoryPath: string) => Promise<void>;
  readonly createdAt?: string;
}

const isEligibleRun = (run: AgentRun): boolean =>
  !run.testOnly &&
  run.demoEvidenceEligible === true &&
  !!run.rawTraceRef &&
  ((run.status === "succeeded" && run.provenance === "antigravity_generated") ||
    (run.status === "captured_replay" && run.provenance === "captured_replay"));

const isEligibleOutput = (output: AgentOutput, eligibleRunIds: ReadonlySet<string>): boolean =>
  !output.testOnly &&
  output.demoEvidenceEligible === true &&
  eligibleRunIds.has(output.agentRunId) &&
  (output.provenance === "antigravity_generated" || output.provenance === "captured_replay");

const isEligibleTraceEvent = (
  event: AgentTraceEvent,
  eligibleRunIds: ReadonlySet<string>,
  eligibleOutputIds: ReadonlySet<string>
): boolean =>
  eligibleRunIds.has(event.agentRunId) &&
  event.exportable === true &&
  event.provenance === "antigravity_generated" &&
  event.agentOutputIds.some((outputId) => eligibleOutputIds.has(outputId));

const exportProvenanceForRuns = (runs: readonly AgentRun[]): AntigravityTraceExportPackage["exportProvenance"] => {
  const provenances = new Set(runs.map((run) => run.provenance));
  if (provenances.size > 1) {
    return "mixed";
  }

  return provenances.has("captured_replay") ? "captured_replay" : "live_antigravity";
};

const countByProvenance = (runs: readonly AgentRun[]): Record<string, number> => {
  const counts: Record<string, number> = {};
  for (const run of runs) {
    counts[run.provenance] = (counts[run.provenance] ?? 0) + 1;
  }
  return counts;
};

const directoryName = (path: string): string => {
  const normalized = path.replace(/\\/g, "/");
  const index = normalized.lastIndexOf("/");
  return index >= 0 ? normalized.slice(0, index) : ".";
};

export const createAntigravityTraceExport = (
  timeline: AgentTraceTimeline,
  createdAt = "2026-05-17T09:05:00Z"
): AntigravityTraceExportResult => {
  const excludedTestOnlyRows =
    timeline.agentRuns.filter((run) => run.testOnly).length +
    timeline.agentOutputs.filter((output) => output.testOnly).length +
    timeline.traceEvents.filter((event) => timeline.agentRuns.some((run) => run.id === event.agentRunId && run.testOnly)).length;
  const agentRuns = timeline.agentRuns.filter(isEligibleRun);
  const eligibleRunIds = new Set(agentRuns.map((run) => run.id));
  const agentOutputs = timeline.agentOutputs.filter((output) => isEligibleOutput(output, eligibleRunIds));
  const eligibleOutputIds = new Set(agentOutputs.map((output) => output.id));
  const traceEvents = timeline.traceEvents.filter((event) => isEligibleTraceEvent(event, eligibleRunIds, eligibleOutputIds));

  if (agentRuns.length === 0 || agentOutputs.length === 0 || traceEvents.length === 0) {
    return Object.freeze({
      status: "blocked" as const,
      reason: "No live or captured Antigravity trace rows with validated export provenance are available.",
      excludedTestOnlyRows
    });
  }

  const actionLedgerIds = new Set(traceEvents.flatMap((event) => event.actionLedgerEntryIds ?? []));
  const actionLedgerEntries = timeline.actionLedgerEntries.filter((entry) => actionLedgerIds.has(entry.id));
  const validation = validateTracePackage({ agentRuns, agentOutputs, traceEvents, actionLedgerEntries });

  if (!validation.success) {
    return Object.freeze({
      status: "blocked" as const,
      reason: `Exportable Antigravity trace package failed validation: ${validation.issues[0]?.message ?? "unknown issue"}`,
      excludedTestOnlyRows
    });
  }

  const exportPackage = Object.freeze({
    schema: "drainguard.antigravity_trace.v1" as const,
    scenarioRunId: agentRuns[0].scenarioRunId,
    createdAt,
    exportProvenance: exportProvenanceForRuns(agentRuns),
    manifestMetadata: Object.freeze({
      runProvenanceSummary: Object.freeze(countByProvenance(agentRuns)),
      rawTraceRefs: Object.freeze(agentRuns.map((run) => run.rawTraceRef).filter((value): value is string => Boolean(value))),
      capturedReplayRepresentedBy: "agent_run_and_output_provenance" as const,
      traceEventProvenancePolicy: "AgentTraceEvent.provenance remains contract-valid" as const,
      excludedTestOnlyRows
    }),
    agentRuns: Object.freeze([...agentRuns]),
    agentOutputs: Object.freeze([...agentOutputs]),
    traceEvents: Object.freeze([...traceEvents]),
    actionLedgerEntries: Object.freeze([...actionLedgerEntries]),
    synthetic: true as const
  });

  return Object.freeze({
    status: "ready" as const,
    exportPackage
  });
};

export const writeAntigravityTraceExport = async (
  input: WriteAntigravityTraceExportInput
): Promise<TraceExportWriteResult> => {
  const exportResult = createAntigravityTraceExport(input.timeline, input.createdAt);

  if (exportResult.status === "blocked") {
    return Object.freeze({
      status: "blocked" as const,
      reason: exportResult.reason,
      outputPath: input.outputPath,
      excludedTestOnlyRows: exportResult.excludedTestOnlyRows
    });
  }

  if (input.ensureDirectory) {
    await input.ensureDirectory(directoryName(input.outputPath));
  }

  await input.writeTextFile(input.outputPath, `${JSON.stringify(exportResult.exportPackage, null, 2)}\n`);

  return Object.freeze({
    status: "written" as const,
    outputPath: input.outputPath,
    exportPackage: exportResult.exportPackage
  });
};
