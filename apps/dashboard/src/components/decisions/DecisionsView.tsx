import type { DrainGuardSharedState } from "../../lib/api/drainguard-api.js";
import {
  alertBody,
  alertTitle,
  cleanLabel,
  plainResourceLabel,
  selectedPlanName,
  selectedPlanSummary
} from "../shared/operational-format.js";

export interface DecisionsViewProps {
  readonly currentState: DrainGuardSharedState;
}

const tradeOffLine = (state: DrainGuardSharedState): string => {
  const utilityAssigned = state.resourceAssignments.some((assignment) => assignment.resourceType === "utility_crew");
  const heatProtected = state.resourceAssignments.some((assignment) => assignment.incidentId?.includes("heat"));

  if (utilityAssigned) {
    return heatProtected
      ? "Utility repair primary while heat support stays protected."
      : "Utility repair primary while rescue is reduced.";
  }

  if (heatProtected) {
    return "Heat outreach is protected instead of sending every unit to the water incident.";
  }

  return "Resource trade-off will appear after confidence and severity are high enough.";
};

export function DecisionsView({ currentState }: DecisionsViewProps) {
  const latestReasoning = currentState.latestGeminiReasoningResult;
  const latestAlert = currentState.alertDrafts.at(-1);
  const latestMessages = currentState.stakeholderMessages.slice(-3);

  return (
    <div className="dg-view-grid" aria-label="Decisions view">
      <section className="dg-card dg-card-wide" aria-label="Selected response plan">
        <div className="dg-card-heading">
          <p className="dg-eyebrow">Selected response plan</p>
          <h2>{selectedPlanName(currentState)}</h2>
        </div>
        <p className="dg-decision-lead">{selectedPlanSummary(currentState)}</p>
      </section>

      <section className="dg-card" aria-label="Resource trade-off">
        <div className="dg-card-heading">
          <p className="dg-eyebrow">Resource trade-off</p>
          <h2>{tradeOffLine(currentState)}</h2>
        </div>
        {currentState.resourceAssignments.length === 0 ? (
          <p className="dg-panel-note">Assignments will appear when the scenario reaches allocation.</p>
        ) : (
          <ul className="dg-compact-list">
            {currentState.resourceAssignments.map((assignment) => (
              <li key={assignment.id}>
                <strong>{plainResourceLabel(assignment)}</strong>
                <span>{cleanLabel(assignment.actionType ?? assignment.status)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="dg-card" aria-label="Alert draft">
        <div className="dg-card-heading">
          <p className="dg-eyebrow">Alert draft</p>
          <h2>{latestAlert ? alertTitle(latestAlert) : "No alert draft yet"}</h2>
        </div>
        {latestAlert ? (
          <div className="dg-alert-summary">
            <span>Simulated draft, not sent</span>
            <p>{alertBody(latestAlert)}</p>
          </div>
        ) : (
          <p className="dg-panel-note">The system has not drafted a public alert for approval.</p>
        )}
      </section>

      <section className="dg-card" aria-label="Gemini recommends">
        <div className="dg-card-heading">
          <p className="dg-eyebrow">Gemini recommends</p>
          <h2>{latestReasoning ? cleanLabel(latestReasoning.classification) : "Awaiting request"}</h2>
        </div>
        {latestReasoning ? (
          <div className="dg-reasoning-box">
            <p>{latestReasoning.summary}</p>
            <ul className="dg-compact-list">
              {latestReasoning.recommendedActions.map((action) => (
                <li key={action}>
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="dg-panel-note">Use Ask Gemini to call the local backend and show the structured result here.</p>
        )}
      </section>

      <section className="dg-card dg-card-wide" aria-label="Stakeholder drafts">
        <div className="dg-card-heading">
          <p className="dg-eyebrow">Stakeholder drafts</p>
          <h2>{latestMessages.length} active draft{latestMessages.length === 1 ? "" : "s"}</h2>
        </div>
        {latestMessages.length === 0 ? (
          <p className="dg-panel-note">No stakeholder messages have been drafted yet.</p>
        ) : (
          <ul className="dg-compact-list dg-compact-list-two">
            {latestMessages.map((message) => (
              <li key={message.id}>
                <strong>{message.title}</strong>
                <span>{message.body}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
