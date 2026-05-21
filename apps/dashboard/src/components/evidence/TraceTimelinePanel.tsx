import type { AgentTraceEvent } from "@drainguard/contracts";
import type { DashboardEvidenceData } from "../../lib/view-model/dashboard-view-model-adapter.js";

export interface TraceTimelinePanelProps {
  readonly data: DashboardEvidenceData;
  readonly antigravityEvidenceLabel: string;
}

const eventKindOrder = ["observe", "reason", "decide", "act", "evaluate", "adapt"] as const;

const findRun = (data: DashboardEvidenceData, event: AgentTraceEvent) =>
  data.agentRuns.find((run) => run.id === event.agentRunId);

const outputsFor = (data: DashboardEvidenceData, event: AgentTraceEvent) =>
  data.agentOutputs.filter((output) => event.agentOutputIds.includes(output.id));

const provenanceLabelFor = (event: AgentTraceEvent): string =>
  event.exportable ? "ready for review" : "demo trace, reviewed in documentation";

export function TraceTimelinePanel({ data, antigravityEvidenceLabel }: TraceTimelinePanelProps) {
  const traceEvents = [...data.agentTraceEvents].sort((left, right) => Date.parse(left.occurredAt) - Date.parse(right.occurredAt));

  return (
    <section className="dg-panel" aria-label="Trace timeline">
      <p className="dg-eyebrow">Trace timeline</p>
      <h2>Decision trail</h2>
      <p className="dg-panel-note">{antigravityEvidenceLabel}</p>
      <div className="dg-trace-kind-row" aria-label="Trace event kind coverage">
        {eventKindOrder.map((kind) => (
          <span key={kind} className="dg-trace-kind">
            {kind}
          </span>
        ))}
      </div>
      <ol className="dg-trace-list">
        {traceEvents.map((event) => {
          const run = findRun(data, event);
          const outputs = outputsFor(data, event);
          const toolRefs = [...(event.toolCallRefs ?? []), ...(run?.toolCallRefs ?? [])];
          const actionRefs = event.actionLedgerEntryIds ?? [];
          const toolCopy =
            toolRefs.length > 0
              ? toolRefs.map((tool) => `${tool.name}:${tool.id}`).join(", ")
              : "No external tool call for this demo step.";

          return (
            <li key={event.id} className="dg-trace-item">
              <div className="dg-trace-item-header">
                <span>{event.eventKind}</span>
                <code>{event.id}</code>
              </div>
              <p>{event.summary}</p>
              <dl className="dg-ref-list dg-ref-list-compact">
                <div>
                  <dt>Step</dt>
                  <dd>{event.scenarioStepId}</dd>
                </div>
                <div>
                  <dt>Step owner</dt>
                  <dd>
                    <code>{event.agentRunId}</code>
                  </dd>
                </div>
                <div>
                  <dt>Outputs</dt>
                  <dd>{outputs.map((output) => `${output.id} (${output.outputType})`).join(", ") || event.agentOutputIds.join(", ")}</dd>
                </div>
                <div>
                  <dt>Action refs</dt>
                  <dd>{actionRefs.length > 0 ? actionRefs.join(", ") : "no action ref for this trace beat"}</dd>
                </div>
                <div>
                  <dt>Tool status</dt>
                  <dd>{toolCopy}</dd>
                </div>
                <div>
                  <dt>Review status</dt>
                  <dd>{provenanceLabelFor(event)}</dd>
                </div>
              </dl>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
