import type { Resource, ResourceInventorySnapshot } from "@drainguard/contracts";

export interface ResourcePoolPanelProps {
  readonly resources: readonly Resource[];
  readonly inventorySnapshot?: ResourceInventorySnapshot;
}

const resourceTypeLabels: Record<string, string> = {
  rescue_team: "Rescue teams",
  medical_outreach: "Medical outreach",
  traffic_police: "Traffic police",
  utility_crew: "Utility crew",
  water_tanker: "Water/cooling support"
};

export function ResourcePoolPanel({ resources, inventorySnapshot }: ResourcePoolPanelProps) {
  const counts = inventorySnapshot?.availableCountsByType ?? {};

  return (
    <section className="dg-panel" aria-label="Resource pool">
      <p className="dg-eyebrow">Resource pool</p>
      <h2>Constrained resources</h2>
      <dl className="dg-ref-list">
        {Object.entries(resourceTypeLabels).map(([type, label]) => (
          <div key={type}>
            <dt>{label}</dt>
            <dd>{counts[type as keyof typeof counts] ?? 0} available in the fixed synthetic pool</dd>
          </div>
        ))}
      </dl>
      <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
        {resources.map((resource) => (
          <article key={resource.id} className="dg-state">
            <strong>{resource.label}</strong>
            <span>
              {resource.resourceType}; ETA {resource.etaMinutes} min; status {resource.status}
            </span>
            {resource.constraints?.length ? <span>Constraints {resource.constraints.join(", ")}</span> : null}
          </article>
        ))}
      </div>
    </section>
  );
}
