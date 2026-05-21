export type ScoreBadgeKind = "confidence" | "severity" | "source_quality";

export interface ScoreBadgeProps {
  readonly kind: ScoreBadgeKind;
  readonly label: string;
  readonly value: number;
}

const kindLabels: Record<ScoreBadgeKind, string> = {
  confidence: "Confidence",
  severity: "Severity",
  source_quality: "Source quality"
};

export function ScoreBadge({ kind, label, value }: ScoreBadgeProps) {
  const kindLabel = kindLabels[kind];

  return (
    <span className={`dg-score-badge dg-score-${kind}`} aria-label={`${kindLabel}: ${label}, ${value}%`}>
      <span className="dg-score-kind">{kindLabel}</span>
      <span className="dg-score-label">{label}</span>
      <span className="dg-score-value">{value}%</span>
    </span>
  );
}
