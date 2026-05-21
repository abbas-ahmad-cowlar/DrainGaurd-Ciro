import type { ScenarioTimelineEvent } from "@drainguard/contracts";

export interface IncidentLifecycleTimelineProps {
  readonly events: readonly ScenarioTimelineEvent[];
  readonly completedStepIds: readonly string[];
}

export function IncidentLifecycleTimeline({ events, completedStepIds }: IncidentLifecycleTimelineProps) {
  const completed = new Set(completedStepIds);
  const visibleEvents = events.filter((event) => event.visibleInDemo);

  return (
    <section className="dg-panel" aria-label="Incident lifecycle timeline">
      <p className="dg-eyebrow">Lifecycle timeline</p>
      <h2>Timeline rows</h2>
      <div style={{ display: "grid", gap: 10 }}>
        {visibleEvents.map((event) => {
          const isComplete = completed.has(event.scenarioStepId);
          return (
            <article key={event.id} className="dg-state">
              <div className="dg-label-row">
                <span className="dg-status-label">{isComplete ? "Completed" : "Pending"}</span>
                <span className="dg-status-label">{event.scenarioStepId}</span>
                <span className="dg-status-label">{event.type}</span>
              </div>
              <strong>{event.title}</strong>
              <span>{event.description}</span>
              {event.traceEventIds?.length ? <span>Trace refs {event.traceEventIds.join(", ")}</span> : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
