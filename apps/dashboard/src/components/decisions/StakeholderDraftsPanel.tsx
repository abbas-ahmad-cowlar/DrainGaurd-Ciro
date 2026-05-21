import type { StakeholderMessage, StakeholderType } from "@drainguard/contracts";
import { SimulatedDraftLabel } from "../shared/index.js";

export interface StakeholderDraftsPanelProps {
  readonly messages: readonly StakeholderMessage[];
}

const stakeholderTypes = [
  "public",
  "traffic_police",
  "rescue_team",
  "field_responder",
  "health_hospital",
  "water_utility",
  "command_center",
  "media_summary"
] as const satisfies readonly StakeholderType[];

export function StakeholderDraftsPanel({ messages }: StakeholderDraftsPanelProps) {
  return (
    <section className="dg-panel" aria-label="Stakeholder drafts">
      <p className="dg-eyebrow">Messages</p>
      <h2>Stakeholder drafts</h2>
      <SimulatedDraftLabel />
      <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", marginTop: 12 }}>
        {stakeholderTypes.map((stakeholderType) => {
          const stakeholderMessages = messages.filter((message) => message.stakeholderType === stakeholderType);
          return (
            <article key={stakeholderType} className="dg-state">
              <strong>{stakeholderType}</strong>
              {stakeholderMessages.length ? (
                stakeholderMessages.map((message) => (
                  <span key={message.id}>
                    {message.title}: {message.body} Trace {message.traceEventId ?? "pending_trace_ref"}
                  </span>
                ))
              ) : (
                <span>Pending until canonical scenario data provides this stakeholder draft.</span>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
