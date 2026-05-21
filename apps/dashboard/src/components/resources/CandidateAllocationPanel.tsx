import type {
  AllocationPlan,
  CandidatePlanScore,
  Resource,
  ResourceAllocation,
  ResourceInventorySnapshot
} from "@drainguard/contracts";
import { ScoreBadge } from "../shared/index.js";

export interface CandidateAllocationPanelProps {
  readonly candidatePlans: readonly AllocationPlan[];
  readonly candidatePlanScores: readonly CandidatePlanScore[];
  readonly resourceAllocations: readonly ResourceAllocation[];
  readonly resources: readonly Resource[];
  readonly inventorySnapshot?: ResourceInventorySnapshot;
}

const resourceLabel = (resources: readonly Resource[], resourceId: string): string =>
  resources.find((resource) => resource.id === resourceId)?.label ?? resourceId;

export function CandidateAllocationPanel({
  candidatePlans,
  candidatePlanScores,
  resourceAllocations,
  resources,
  inventorySnapshot
}: CandidateAllocationPanelProps) {
  const g10Assignments = resourceAllocations.filter((allocation) => allocation.incidentId === "inc_g10_water_001");
  const heatAssignments = resourceAllocations.filter((allocation) => allocation.incidentId === "inc_heat_zone_h_001");

  return (
    <section className="dg-panel" aria-label="Candidate allocation plans">
      <p className="dg-eyebrow">Allocation</p>
      <h2>Candidate allocation plans</h2>
      <dl className="dg-ref-list">
        <div>
          <dt>Resource scarcity</dt>
          <dd>{inventorySnapshot?.constrainedResourceTypes.join(", ") ?? "Canonical resource inventory pending"}</dd>
        </div>
        <div>
          <dt>Heat protection</dt>
          <dd>{heatAssignments.map((allocation) => `${allocation.resourceType}: ${allocation.expectedEffect}`).join(" ")}</dd>
        </div>
        <div>
          <dt>G-10 assignments</dt>
          <dd>{g10Assignments.map((allocation) => `${resourceLabel(resources, allocation.resourceId)} ${allocation.status}`).join(", ")}</dd>
        </div>
      </dl>
      <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", marginTop: 12 }}>
        {candidatePlans.map((plan) => {
          const score = candidatePlanScores.find((candidate) => candidate.planId === plan.id);
          return (
            <article key={plan.id} className="dg-state">
              <div className="dg-label-row">
                <span className="dg-status-label">{plan.status}</span>
                <span className="dg-status-label">{plan.strategyLabel}</span>
              </div>
              <strong>{plan.id}</strong>
              <ScoreBadge kind="confidence" label="Plan score" value={score?.totalScore ?? plan.totalScore} />
              <span>{plan.rationale}</span>
              <span>Trade-offs: {plan.tradeOffs.join(" ")}</span>
              <span>Trace ref {score?.traceEventId ?? plan.agentTraceEventId ?? "pending_trace_ref"}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
