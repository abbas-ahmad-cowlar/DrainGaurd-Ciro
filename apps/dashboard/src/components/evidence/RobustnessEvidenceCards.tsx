import type { DashboardEvidenceData } from "../../lib/view-model/dashboard-view-model-adapter.js";

export interface RobustnessEvidenceCardsProps {
  readonly data: DashboardEvidenceData;
}

const refIds = (refs: readonly { readonly id: string }[]): string => refs.map((item) => item.id).join(", ");

export function RobustnessEvidenceCards({ data }: RobustnessEvidenceCardsProps) {
  const degraded = data.phase6Outcomes.degraded;
  const { duplicate, lowLocation, rateLimit } = data.phase6Outcomes.robustness;

  const cards = [
    {
      title: "Stale traffic degraded proof",
      status: degraded.dataQualityStatusRef.id,
      detail:
        `source/data quality score ${degraded.sourceDataQualityScore}; confidence impact ${degraded.confidenceImpactScore}; ` +
        `not incident confidence; fallback ${degraded.fallbackSources.join(" + ")}; action ${refIds(degraded.actionLedgerRefs)}.`,
      trace: refIds(degraded.traceRefs)
    },
    {
      title: "Duplicate proof outcome",
      status: duplicate.dataQualityStatusRef.id,
      detail:
        `downweighted contribution ${duplicate.confidenceTreatment.downweightedContributionScore}; ` +
        `confidence inflated ${String(duplicate.confidenceTreatment.confidenceInflated)}; new incidents ${duplicate.createdIncidentIds.length}.`,
      trace: refIds(duplicate.traceRefs)
    },
    {
      title: "Low-location proof outcome",
      status: lowLocation.dataQualityStatusRef.id,
      detail:
        `max classification confidence ${lowLocation.confidenceTreatment.maxClassificationConfidence}; ` +
        `field-report fallback ${lowLocation.escalationGuidance.fallbackMode}; task ${lowLocation.escalationGuidance.verificationTaskRef.id}.`,
      trace: refIds(lowLocation.traceRefs)
    },
    {
      title: "Rate-limit fallback drill",
      status: `${rateLimit.dataQualityStatusRef.id}; ${rateLimit.degradedModeEventRef.id}`,
      detail: "Synthetic fallback drill showing how the system stays conservative during API limits.",
      trace: refIds(rateLimit.traceRefs)
    }
  ];

  return (
    <section className="dg-panel" aria-label="Robustness evidence">
      <p className="dg-eyebrow">Robustness evidence</p>
      <h2>Robustness evidence</h2>
      <p className="dg-panel-note">
        Robustness checks show how DrainGuard handles stale traffic, duplicate reports, low-location confidence, and rate-limit fallback.
      </p>
      <div className="dg-evidence-card-grid">
        {cards.map((card) => (
          <article className="dg-evidence-card" key={card.title}>
            <h3>{card.title}</h3>
            <p>{card.detail}</p>
            <dl className="dg-ref-list dg-ref-list-compact">
              <div>
                <dt>Canonical state</dt>
                <dd>
                  <code>{card.status}</code>
                </dd>
              </div>
              <div>
                <dt>Trace ref</dt>
                <dd>
                  <code>{card.trace}</code>
                </dd>
              </div>
              <div>
                <dt>Demo status</dt>
                <dd>
                  Ready for review
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
