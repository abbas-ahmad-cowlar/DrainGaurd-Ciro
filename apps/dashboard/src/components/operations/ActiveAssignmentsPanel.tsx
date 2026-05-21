import type { Incident, Resource, ResourceAssignment } from "@drainguard/contracts";
import { EmptyState } from "../shared/index.js";

export interface ActiveAssignmentsPanelProps {
  readonly assignments: readonly ResourceAssignment[];
  readonly resources: readonly Resource[];
  readonly incidents: readonly Incident[];
}

export function ActiveAssignmentsPanel({ assignments, resources, incidents }: ActiveAssignmentsPanelProps) {
  return (
    <section className="dg-panel" aria-label="Active assignments">
      <p className="dg-eyebrow">Active assignments</p>
      <h2>Current assignments</h2>
      {assignments.length === 0 ? (
        <EmptyState title="No active assignments yet" detail="Advance the deterministic DrainGuard scenario to allocation." />
      ) : (
        <div style={{ display: "grid", gap: 10 }}>
          {assignments.map((assignment) => {
            const resource = resources.find((item) => item.id === assignment.resourceId);
            const incident = incidents.find((item) => item.id === assignment.incidentId);
            return (
              <article key={assignment.id} className="dg-state">
                <div className="dg-label-row">
                  <span className="dg-status-label">{assignment.status}</span>
                  <span className="dg-status-label">{assignment.traceEventId}</span>
                </div>
                <strong>{assignment.assignmentSummary}</strong>
                <span>
                  {resource?.label ?? assignment.resourceId} to {incident?.title ?? assignment.incidentId}; ETA {assignment.etaMinutes} min
                </span>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
