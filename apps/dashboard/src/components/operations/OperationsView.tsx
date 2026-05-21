import type { DrainGuardSharedState } from "../../lib/api/drainguard-api.js";
import { ConfidenceMeter } from "../shared/ConfidenceMeter.js";
import {
  alertTitle,
  cleanLabel,
  confidenceDelta,
  crisisLabels,
  plainResourceLabel,
  selectedPlanName
} from "../shared/operational-format.js";

export interface OperationsViewProps {
  readonly currentState: DrainGuardSharedState;
  readonly previousState: DrainGuardSharedState | null;
}

const timelineSummary = (summary: string): string =>
  summary
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export function OperationsView({ currentState, previousState }: OperationsViewProps) {
  const latestReasoning = currentState.latestGeminiReasoningResult;
  const latestAlert = currentState.alertDrafts.at(-1);
  const latestEvents = currentState.actionEventLog.slice(-6).reverse();

  return (
    <div className="dg-view-grid" aria-label="Operations view">
      <section className="dg-card dg-card-wide" aria-label="Current incident state">
        <div className="dg-card-heading">
          <p className="dg-eyebrow">Current incident state</p>
          <h2>{currentState.currentScenarioStep.title}</h2>
        </div>
        <div className="dg-incident-strip">
          {currentState.activeIncidents.length === 0 ? (
            <p className="dg-panel-note">No active incidents yet. Use Next signal to start the scenario.</p>
          ) : (
            currentState.activeIncidents.map((incident) => (
              <article key={incident.id} className={`dg-incident-chip dg-crisis-${incident.primaryCrisisType}`}>
                <span>{crisisLabels[incident.primaryCrisisType]}</span>
                <strong>{incident.title}</strong>
                <small>
                  {cleanLabel(incident.status)} · {incident.confidence.score}% · {cleanLabel(incident.severity.level)} severity
                </small>
              </article>
            ))
          )}
        </div>
      </section>

      <section className="dg-card dg-card-wide" aria-label="System beliefs">
        <div className="dg-card-heading">
          <p className="dg-eyebrow">System belief</p>
          <h2>Confidence movement</h2>
        </div>
        <div className="dg-confidence-grid">
          <ConfidenceMeter
            label="Flood confidence"
            tone="flood"
            value={currentState.floodConfidence.score}
            detail={cleanLabel(currentState.floodConfidence.label)}
            delta={confidenceDelta(currentState.floodConfidence, previousState?.floodConfidence)}
          />
          <ConfidenceMeter
            label="Water-main confidence"
            tone="water-main"
            value={currentState.waterMainConfidence.score}
            detail={cleanLabel(currentState.waterMainConfidence.label)}
            delta={confidenceDelta(currentState.waterMainConfidence, previousState?.waterMainConfidence)}
          />
          <ConfidenceMeter
            label="Heat confidence"
            tone="heat"
            value={currentState.heatConfidence.score}
            detail={`${cleanLabel(currentState.heatConfidence.label)} · ${currentState.heatSeverity.score}% severity`}
            delta={confidenceDelta(currentState.heatConfidence, previousState?.heatConfidence)}
          />
        </div>
      </section>

      <section className="dg-card" aria-label="Resource assignments">
        <div className="dg-card-heading">
          <p className="dg-eyebrow">Resource assignments</p>
          <h2>{selectedPlanName(currentState)}</h2>
        </div>
        {currentState.resourceAssignments.length === 0 ? (
          <p className="dg-panel-note">No resource assignments yet. Confidence is still forming.</p>
        ) : (
          <ul className="dg-compact-list">
            {currentState.resourceAssignments.map((assignment) => (
              <li key={assignment.id}>
                <strong>{plainResourceLabel(assignment)}</strong>
                <span>{cleanLabel(assignment.status)} for {assignment.incidentId?.includes("heat") ? "heat response" : "G-10 response"}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="dg-card" aria-label="Alert draft status">
        <div className="dg-card-heading">
          <p className="dg-eyebrow">Alert draft status</p>
          <h2>{latestAlert ? cleanLabel(latestAlert.status) : "No draft yet"}</h2>
        </div>
        {latestAlert ? (
          <div className="dg-alert-summary">
            <strong>{alertTitle(latestAlert)}</strong>
            <span>Simulated draft, not sent</span>
          </div>
        ) : (
          <p className="dg-panel-note">The system has not drafted a public message.</p>
        )}
      </section>

      <section className="dg-card" aria-label="Signals arrived">
        <div className="dg-card-heading">
          <p className="dg-eyebrow">Signals arrived</p>
          <h2>Event and action timeline</h2>
        </div>
        <ol className="dg-timeline">
          {latestEvents.length === 0 ? (
            <li>No scenario signals have arrived yet.</li>
          ) : (
            latestEvents.map((event) => <li key={event.id}>{timelineSummary(event.summary)}</li>)
          )}
        </ol>
      </section>

      <section className="dg-card" aria-label="Latest Gemini reasoning">
        <div className="dg-card-heading">
          <p className="dg-eyebrow">Latest Gemini reasoning</p>
          <h2>{latestReasoning ? cleanLabel(latestReasoning.classification) : "Not requested yet"}</h2>
        </div>
        {latestReasoning ? (
          <div className="dg-reasoning-box">
            <p>{latestReasoning.summary}</p>
            <ul className="dg-compact-list">
              {latestReasoning.recommendedActions.slice(0, 3).map((action) => (
                <li key={action}>
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="dg-panel-note">Use Ask Gemini to request structured reasoning from the backend.</p>
        )}
      </section>
    </div>
  );
}
