import {
  ActionLedgerEntrySchema,
  AgentOutputSchema,
  AgentRunSchema,
  AgentTraceEventSchema,
  type AgentOutput,
  type AgentRun,
  type AgentTraceEvent,
  type ValidationIssue
} from "@drainguard/contracts";
import type { AgentTraceTimeline } from "./trace-timeline.js";

export interface TracePackageValidationResult {
  readonly success: boolean;
  readonly issues: readonly ValidationIssue[];
}

const issue = (path: string, code: string, message: string, received?: unknown): ValidationIssue => ({
  path,
  code,
  message,
  ...(received !== undefined ? { received } : {})
});

const collectSchemaIssues = (timeline: AgentTraceTimeline): ValidationIssue[] => {
  const issues: ValidationIssue[] = [];

  for (const [index, run] of timeline.agentRuns.entries()) {
    const result = AgentRunSchema.safeParse(run, `agentRuns[${index}]`);
    if (!result.success) {
      issues.push(...result.issues);
    }
  }

  for (const [index, output] of timeline.agentOutputs.entries()) {
    const result = AgentOutputSchema.safeParse(output, `agentOutputs[${index}]`);
    if (!result.success) {
      issues.push(...result.issues);
    }
  }

  for (const [index, event] of timeline.traceEvents.entries()) {
    const result = AgentTraceEventSchema.safeParse(event, `traceEvents[${index}]`);
    if (!result.success) {
      issues.push(...result.issues);
    }
  }

  for (const [index, entry] of timeline.actionLedgerEntries.entries()) {
    const result = ActionLedgerEntrySchema.safeParse(entry, `actionLedgerEntries[${index}]`);
    if (!result.success) {
      issues.push(...result.issues);
    }
  }

  return issues;
};

const validateSignalFusionLinks = (
  traceEvents: readonly AgentTraceEvent[],
  outputsById: ReadonlyMap<string, AgentOutput>,
  runsById: ReadonlyMap<string, AgentRun>
): ValidationIssue[] => {
  const issues: ValidationIssue[] = [];

  for (const event of traceEvents) {
    if (event.agentName !== "signal_fusion") {
      continue;
    }

    if (event.agentOutputIds.length === 0) {
      issues.push(issue(event.id, "missing_signal_fusion_output", "Signal Fusion trace rows must link to signal_fusion AgentOutputs."));
      continue;
    }

    for (const outputId of event.agentOutputIds) {
      const output = outputsById.get(outputId);
      if (!output) {
        issues.push(issue(event.id, "missing_agent_output", "Trace row references an AgentOutput that is not in the package.", outputId));
        continue;
      }

      if (output.outputType !== "signal_fusion") {
        issues.push(issue(event.id, "invalid_signal_fusion_output", "Signal Fusion trace rows must only link to signal_fusion outputs.", output.outputType));
      }

      const run = runsById.get(output.agentRunId);
      if (run && run.agentName !== "signal_fusion") {
        issues.push(issue(event.id, "invalid_signal_fusion_run", "signal_fusion output must belong to a signal_fusion run.", run.agentName));
      }
    }
  }

  return issues;
};

const validateTestOnlyNonExportable = (timeline: AgentTraceTimeline): ValidationIssue[] => {
  const issues: ValidationIssue[] = [];
  const testOnlyRunIds = new Set(timeline.agentRuns.filter((run) => run.testOnly).map((run) => run.id));

  for (const run of timeline.agentRuns) {
    if (run.testOnly && (run.demoEvidenceEligible !== false || run.rawTraceRef)) {
      issues.push(issue(run.id, "test_only_exportable", "Test-only runs must stay demo-ineligible and must not have rawTraceRef."));
    }
  }

  for (const event of timeline.traceEvents) {
    if (testOnlyRunIds.has(event.agentRunId) && event.exportable) {
      issues.push(issue(event.id, "test_only_trace_exportable", "Test-only trace rows must not be exportable as demo evidence."));
    }
  }

  return issues;
};

export const validateTracePackage = (timeline: AgentTraceTimeline): TracePackageValidationResult => {
  const outputsById = new Map(timeline.agentOutputs.map((output) => [output.id, output]));
  const runsById = new Map(timeline.agentRuns.map((run) => [run.id, run]));
  const issues = [
    ...collectSchemaIssues(timeline),
    ...validateSignalFusionLinks(timeline.traceEvents, outputsById, runsById),
    ...validateTestOnlyNonExportable(timeline)
  ];

  return Object.freeze({
    success: issues.length === 0,
    issues: Object.freeze(issues)
  });
};
