import type { AllocationPlan, Resource, ResourceAllocation } from "@drainguard/contracts";

export interface SelectedPlanRationalePanelProps {
  readonly selectedPlan: AllocationPlan;
  readonly resourceAllocations: readonly ResourceAllocation[];
  readonly resources: readonly Resource[];
}

const resourceLabel = (resources: readonly Resource[], resourceId: string): string =>
  resources.find((resource) => resource.id === resourceId)?.label ?? resourceId;

export function SelectedPlanRationalePanel({ selectedPlan, resourceAllocations, resources }: SelectedPlanRationalePanelProps) {
  const selectedAllocations = resourceAllocations.filter((allocation) => selectedPlan.allocationIds.includes(allocation.id));
  const recoveryUtility = selectedAllocations.find((allocation) => allocation.resourceType === "utility_crew");
  const releaseOrReassignments = selectedAllocations.filter((allocation) => allocation.status === "released" || allocation.status === "reassigned");

  return (
    <section className="dg-panel" aria-label="Selected plan rationale">
      <p className="dg-eyebrow">Selected plan</p>
      <h2>Selected plan rationale</h2>
      <dl className="dg-ref-list">
        <div>
          <dt>Selected plan</dt>
          <dd>
            <code>{selectedPlan.id}</code> - {selectedPlan.strategyLabel}; score {selectedPlan.totalScore}%
          </dd>
        </div>
        <div>
          <dt>Rationale</dt>
          <dd>{selectedPlan.rationale}</dd>
        </div>
        <div>
          <dt>Trade-offs</dt>
          <dd>{selectedPlan.tradeOffs.join(" ")}</dd>
        </div>
        <div>
          <dt>Post-verification utility crew priority</dt>
          <dd>{recoveryUtility ? `${recoveryUtility.resourceType}: ${recoveryUtility.reason}` : "Pending accepted mobile verification."}</dd>
        </div>
        <div>
          <dt>Resource release/reassignment</dt>
          <dd>
            {releaseOrReassignments.length
              ? releaseOrReassignments
                  .map((allocation) => `${allocation.status}: ${resourceLabel(resources, allocation.resourceId)} - ${allocation.expectedEffect}`)
                  .join(" ")
              : "No recovery release or reassignment until canonical mobile verification is present."}
          </dd>
        </div>
      </dl>
    </section>
  );
}
