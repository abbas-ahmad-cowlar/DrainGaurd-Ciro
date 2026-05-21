import type { DataQualityStatus } from "@drainguard/contracts";
import { EmptyState, ScoreBadge } from "../shared/index.js";

export interface DataQualityPanelProps {
  readonly statuses: readonly DataQualityStatus[];
}

export function DataQualityPanel({ statuses }: DataQualityPanelProps) {
  return (
    <section className="dg-panel" aria-label="Data quality">
      <p className="dg-eyebrow">Data quality</p>
      <h2>Source quality and confidence impact</h2>
      {statuses.length === 0 ? (
        <EmptyState title="No degraded source active" detail="Traffic fallback appears only after the stale-traffic scenario step." />
      ) : (
        <div style={{ display: "grid", gap: 10 }}>
          {statuses.map((status) => (
            <article key={status.id} className="dg-state">
              <div className="dg-metric-row" style={{ marginBottom: 0 }}>
                <ScoreBadge kind="source_quality" label={`${status.source} source quality`} value={status.sourceDataQualityScore} />
              </div>
              <strong>{status.userVisibleMessage}</strong>
              <span>
                Status {status.status}; fallback {status.fallbackMode}; Confidence impact {status.confidenceImpactScore}
              </span>
              <span>Trace ref {status.traceEventId}</span>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
