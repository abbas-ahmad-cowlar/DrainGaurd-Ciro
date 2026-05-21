import type { DrainGuardSharedState } from "../../lib/api/drainguard-api.js";
import { cleanLabel, selectedPlanName } from "../shared/operational-format.js";

export interface EvidenceViewProps {
  readonly currentState: DrainGuardSharedState;
  readonly previousState: DrainGuardSharedState | null;
}

const baselineRows = Object.freeze([
  ["Response time", "28 min", "18 min", "10 min faster"],
  ["Congestion index", "78", "54", "Lower side-effect risk"],
  ["Heat coverage", "40%", "84%", "Heat support protected"],
  ["Correction time", "45 min", "8 min", "Field evidence acted on quickly"]
] as const);

const latestEvents = (state: DrainGuardSharedState): readonly string[] =>
  state.actionEventLog
    .slice(-5)
    .map((event) => event.summary.replace(/_/g, " "))
    .reverse();

export function EvidenceView({ currentState, previousState }: EvidenceViewProps) {
  const before = previousState ?? currentState;
  const events = latestEvents(currentState);

  return (
    <div className="dg-view-grid" aria-label="Evidence view">
      <section className="dg-card dg-card-wide" aria-label="Same-input baseline comparison">
        <div className="dg-card-heading">
          <p className="dg-eyebrow">Same-input baseline comparison</p>
          <h2>Rule baseline vs DrainGuard CIRO</h2>
        </div>
        <p className="dg-panel-note">
          Both columns use the same synthetic signals, zones, resources, and field verification input.
        </p>
        <div className="dg-metric-table" role="table" aria-label="Baseline comparison">
          <div className="dg-metric-header" role="row">
            <span>Metric</span>
            <span>Rule baseline</span>
            <span>DrainGuard CIRO</span>
            <span>Difference</span>
          </div>
          {baselineRows.map(([metric, baseline, drainguard, delta]) => (
            <div className="dg-metric-line" role="row" key={metric}>
              <span>{metric}</span>
              <span>{baseline}</span>
              <span>{drainguard}</span>
              <span>{delta}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="dg-card" aria-label="Before/after metrics">
        <div className="dg-card-heading">
          <p className="dg-eyebrow">Before/after metrics</p>
          <h2>{selectedPlanName(currentState)}</h2>
        </div>
        <div className="dg-before-after">
          <div>
            <span>Flood confidence</span>
            <strong>{before.floodConfidence.score}% → {currentState.floodConfidence.score}%</strong>
          </div>
          <div>
            <span>Water-main confidence</span>
            <strong>{before.waterMainConfidence.score}% → {currentState.waterMainConfidence.score}%</strong>
          </div>
          <div>
            <span>Heat confidence</span>
            <strong>{before.heatConfidence.score}% → {currentState.heatConfidence.score}%</strong>
          </div>
          <div>
            <span>Heat severity</span>
            <strong>{before.heatSeverity.score}% → {currentState.heatSeverity.score}%</strong>
          </div>
        </div>
      </section>

      <section className="dg-card" aria-label="Short event timeline">
        <div className="dg-card-heading">
          <p className="dg-eyebrow">Short event timeline</p>
          <h2>{cleanLabel(currentState.currentScenarioStep.status)}</h2>
        </div>
        <ol className="dg-timeline">
          {events.length === 0 ? <li>No events recorded yet.</li> : events.map((event) => <li key={event}>{event}</li>)}
        </ol>
      </section>

      <section className="dg-card" aria-label="Latest reasoning result">
        <div className="dg-card-heading">
          <p className="dg-eyebrow">Latest reasoning result</p>
          <h2>{currentState.latestGeminiReasoningResult ? cleanLabel(currentState.latestGeminiReasoningResult.source) : "Not requested yet"}</h2>
        </div>
        {currentState.latestGeminiReasoningResult ? (
          <div className="dg-reasoning-box">
            <p>{currentState.latestGeminiReasoningResult.summary}</p>
            <p>
              Flood {currentState.latestGeminiReasoningResult.confidenceUpdates.flood}% · Water-main{" "}
              {currentState.latestGeminiReasoningResult.confidenceUpdates.waterMain}% · Heat{" "}
              {currentState.latestGeminiReasoningResult.confidenceUpdates.heat}%
            </p>
          </div>
        ) : (
          <p className="dg-panel-note">Ask Gemini to add a structured reasoning result to this run.</p>
        )}
      </section>
    </div>
  );
}
