import type { CrisisClassification, SeverityAssessment } from "@drainguard/contracts";
import { ScoreBadge } from "../shared/index.js";

export interface ConfidenceSeverityPanelProps {
  readonly waterClassification: CrisisClassification;
  readonly waterSeverity: SeverityAssessment;
  readonly heatClassification: CrisisClassification;
  readonly heatSeverity: SeverityAssessment;
}

const sentenceCase = (value: string): string => `${value.slice(0, 1).toUpperCase()}${value.slice(1)}`;

export function ConfidenceSeverityPanel({
  waterClassification,
  waterSeverity,
  heatClassification,
  heatSeverity
}: ConfidenceSeverityPanelProps) {
  return (
    <section className="dg-panel" aria-label="Confidence and severity">
      <p className="dg-eyebrow">Scores</p>
      <h2>Confidence and severity remain separate</h2>
      <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
        <article className="dg-state">
          <strong>G-10 confidence</strong>
          <ScoreBadge
            kind="confidence"
            label={`${waterClassification.primaryConfidenceLabel} ${waterClassification.primaryType}`}
            value={waterClassification.primaryConfidenceScore}
          />
          <span>{waterClassification.rationale}</span>
        </article>
        <article className="dg-state">
          <strong>G-10 severity</strong>
          <ScoreBadge kind="severity" label={`${sentenceCase(waterSeverity.severityLevel)} severity`} value={waterSeverity.severityScore} />
          <span>{waterSeverity.likelyEvolution}</span>
        </article>
        <article className="dg-state">
          <strong>Heat confidence</strong>
          <ScoreBadge
            kind="confidence"
            label={`${heatClassification.primaryConfidenceLabel} ${heatClassification.primaryType}`}
            value={heatClassification.primaryConfidenceScore}
          />
          <span>{heatClassification.rationale}</span>
        </article>
        <article className="dg-state">
          <strong>Heat severity</strong>
          <ScoreBadge kind="severity" label={`${sentenceCase(heatSeverity.severityLevel)} severity`} value={heatSeverity.severityScore} />
          <span>{heatSeverity.likelyEvolution}</span>
        </article>
      </div>
    </section>
  );
}
