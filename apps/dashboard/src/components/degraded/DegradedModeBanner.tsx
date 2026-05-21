import type { ActionLedgerEntry, DataQualityStatus, DegradedModeEvent, Signal } from "@drainguard/contracts";

export interface DegradedModeBannerProps {
  readonly event: DegradedModeEvent;
  readonly dataQualityStatus?: DataQualityStatus;
  readonly staleSignal?: Signal;
  readonly fallbackAction?: ActionLedgerEntry;
}

export function DegradedModeBanner({ event, dataQualityStatus, staleSignal, fallbackAction }: DegradedModeBannerProps) {
  return (
    <section className="dg-panel" aria-label="Degraded mode stale traffic banner">
      <p className="dg-eyebrow">Degraded mode</p>
      <h2>Traffic feed stale</h2>
      <div className="dg-label-row">
        <span className="dg-status-label">Using cached traffic plus field reports</span>
        <span className="dg-status-label">Conservative alert timing</span>
      </div>
      <p>{event.userVisibleMessage}</p>
      <dl className="dg-ref-list">
        <div>
          <dt>Fallback source</dt>
          <dd>Cached traffic plus accepted field reports</dd>
        </div>
        <div>
          <dt>Last updated</dt>
          <dd>{event.createdAt}</dd>
        </div>
        <div>
          <dt>Freshness</dt>
          <dd>Freshness {staleSignal?.freshnessSeconds ?? "unknown"}s</dd>
        </div>
        <div>
          <dt>Source quality</dt>
          <dd>{dataQualityStatus?.sourceDataQualityScore ?? "unknown"}%</dd>
        </div>
        <div>
          <dt>Confidence impact</dt>
          <dd>Confidence impact {event.confidenceImpactScore}</dd>
        </div>
        <div>
          <dt>Trace ref</dt>
          <dd>{event.traceEventId} - fallback action recorded for this demo scenario</dd>
        </div>
        <div>
          <dt>Fallback action ref</dt>
          <dd>{fallbackAction?.id ?? event.actionLedgerEntryId ?? "pending_action_ref"}</dd>
        </div>
      </dl>
    </section>
  );
}
