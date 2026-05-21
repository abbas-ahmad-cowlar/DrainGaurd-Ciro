import type { CrisisClassification, Incident, SeverityAssessment } from "@drainguard/contracts";
import { ScoreBadge } from "../shared/index.js";

export interface IncidentStatusPanelProps {
  readonly incident: Incident;
  readonly classification: CrisisClassification;
  readonly severity: SeverityAssessment;
  readonly statusLabel: string;
}

const crisisDisplay: Record<string, string> = {
  heat_emergency: "heat emergency",
  urban_flood: "urban flood",
  water_main_burst: "water-main burst",
  unknown: "unknown"
};

const formatCrisisType = (type: string): string => crisisDisplay[type] ?? type;
const sentenceCase = (value: string): string => `${value.slice(0, 1).toUpperCase()}${value.slice(1)}`;

export function IncidentStatusPanel({ incident, classification, severity, statusLabel }: IncidentStatusPanelProps) {
  return (
    <article className="dg-state" data-testid="operations-incident-card" aria-label={incident.title}>
      <div className="dg-label-row">
        <span className="dg-status-label">{statusLabel}</span>
        <span className="dg-status-label">{incident.locationLabel}</span>
      </div>
      <h3 style={{ fontSize: 18, lineHeight: "24px", margin: "4px 0 0" }}>{incident.title}</h3>
      <div className="dg-metric-row" style={{ marginBottom: 0 }}>
        <ScoreBadge
          kind="confidence"
          label={`${classification.primaryConfidenceLabel} ${formatCrisisType(classification.primaryType)}`}
          value={classification.primaryConfidenceScore}
        />
        <ScoreBadge kind="severity" label={`${sentenceCase(severity.severityLevel)} severity`} value={severity.severityScore} />
      </div>
      <p style={{ margin: 0 }}>{classification.rationale}</p>
      <dl className="dg-ref-list">
        {classification.hypotheses.map((hypothesis) => (
          <div key={hypothesis.type}>
            <dt>{hypothesis.type}</dt>
            <dd>
              {hypothesis.confidenceLabel} {hypothesis.confidenceScore}% - {hypothesis.responseImplication}
            </dd>
          </div>
        ))}
        <div>
          <dt>Likely evolution</dt>
          <dd>{severity.likelyEvolution}</dd>
        </div>
      </dl>
    </article>
  );
}
