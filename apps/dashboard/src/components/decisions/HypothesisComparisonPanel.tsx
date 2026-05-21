import type { CrisisClassification, Incident, Signal } from "@drainguard/contracts";
import { ScoreBadge } from "../shared/index.js";

export interface HypothesisComparisonPanelProps {
  readonly incident: Incident;
  readonly currentClassification: CrisisClassification;
  readonly classificationHistory: readonly CrisisClassification[];
  readonly signals: readonly Signal[];
}

const signalLabel = (signals: readonly Signal[], signalId: string): string => {
  const signal = signals.find((item) => item.id === signalId);
  return signal ? `${signal.id} (${signal.sourceLabel})` : signalId;
};

export function HypothesisComparisonPanel({
  incident,
  currentClassification,
  classificationHistory,
  signals
}: HypothesisComparisonPanelProps) {
  return (
    <section className="dg-panel" aria-label="Competing hypotheses">
      <p className="dg-eyebrow">Hypotheses</p>
      <h2>Competing hypotheses</h2>
      <p>
        {incident.title} remains one water-accumulation incident while DrainGuard compares cause hypotheses. Current
        classification ref <code>{currentClassification.id}</code>.
      </p>
      <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
        {currentClassification.hypotheses.map((hypothesis) => (
          <article key={hypothesis.type} className="dg-state">
            <div className="dg-metric-row" style={{ marginBottom: 0 }}>
              <ScoreBadge kind="confidence" label={`${hypothesis.confidenceLabel} ${hypothesis.type}`} value={hypothesis.confidenceScore} />
            </div>
            <strong>{hypothesis.type}</strong>
            <span>{hypothesis.responseImplication}</span>
            <dl className="dg-ref-list">
              <div>
                <dt>Supporting signals</dt>
                <dd>{hypothesis.supportingSignalIds.map((id) => signalLabel(signals, id)).join(", ") || "None yet"}</dd>
              </div>
              <div>
                <dt>Contradicting signals</dt>
                <dd>{hypothesis.contradictingSignalIds.map((id) => signalLabel(signals, id)).join(", ") || "None yet"}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
      <dl className="dg-ref-list" style={{ marginTop: 12 }}>
        <div>
          <dt>Current rationale</dt>
          <dd>{currentClassification.rationale}</dd>
        </div>
        <div>
          <dt>Previous classification history</dt>
          <dd>{classificationHistory.map((classification) => classification.id).join(", ")}</dd>
        </div>
      </dl>
    </section>
  );
}
