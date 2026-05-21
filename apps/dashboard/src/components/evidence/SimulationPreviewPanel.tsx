import type { DashboardEvidenceData } from "../../lib/view-model/dashboard-view-model-adapter.js";
import { EmptyState } from "../shared/index.js";

export interface SimulationPreviewPanelProps {
  readonly data: DashboardEvidenceData;
  readonly completedStepIds: readonly string[];
}

const formatMetricValue = (value: number | null): string => (value === null ? "not applicable" : String(value));

export function SimulationPreviewPanel({ data, completedStepIds }: SimulationPreviewPanelProps) {
  const simulation = data.phase6Outcomes.foundation.simulation;
  const simulationResult = simulation.simulationResult;
  const actionLinksByMetric = new Map(
    data.phase6Outcomes.actionLedgerIntegration.metricLedgerLinks.map((link) => [link.metricName, link.actionLedgerRefs])
  );

  if (!completedStepIds.includes("step_010_simulation_update")) {
    return (
      <section className="dg-panel" aria-label="Simulation results">
        <p className="dg-eyebrow">Simulation results</p>
        <h2>Simulation results</h2>
        <EmptyState
          title="Simulation results appear later in the demo"
          detail="Use the demo controls to reach the recovery and simulation update steps."
          actionImpact="action affected: before/after estimates stay hidden"
          safeNextStep="safe next step: continue the scenario"
        />
        <dl className="dg-ref-list">
          <div>
            <dt>Simulation status</dt>
            <dd>
              Waiting for simulation step
            </dd>
          </div>
          <div>
            <dt>Scenario result</dt>
            <dd>
              <code>{simulationResult.id}</code>
            </dd>
          </div>
        </dl>
      </section>
    );
  }

  return (
    <section className="dg-panel" aria-label="Simulation results">
      <p className="dg-eyebrow">Simulation results</p>
      <h2>Before/after simulation results</h2>
      <p className="dg-panel-note">
        Scenario estimates show how the plan changes after field verification.
      </p>
      <dl className="dg-ref-list">
        <div>
          <dt>Simulation status</dt>
          <dd>
            Ready for demo review
          </dd>
        </div>
        <div>
          <dt>SimulationResult</dt>
          <dd>
            <code>{simulationResult.id}</code>; model {simulationResult.modelLabel}; {simulation.metricSet.label}; estimated{" "}
            {String(simulationResult.estimated)}
          </dd>
        </div>
        <div>
          <dt>Trace link</dt>
          <dd>
            <code>{simulationResult.traceEventId}</code>
          </dd>
        </div>
        <div>
          <dt>Plan and action refs</dt>
          <dd>
            <code>{simulationResult.inputPlanId}</code>; {simulationResult.actionLedgerEntryIds.join(", ")}
          </dd>
        </div>
        <div>
          <dt>Assumption review</dt>
          <dd>
            <code>{simulation.metricComputationRefs.map((item) => item.id).join(", ")}</code>;{" "}
            {simulationResult.metricComputationProvenance}
          </dd>
        </div>
      </dl>
      <div className="dg-metric-table" role="table" aria-label="Simulation result metrics">
        <div role="row" className="dg-metric-header">
          <span role="columnheader">Metric</span>
          <span role="columnheader">Before</span>
          <span role="columnheader">After</span>
          <span role="columnheader">Delta and evidence</span>
        </div>
        {simulation.metricSet.metrics.map((metric) => (
          <div role="row" key={metric.metricName} className="dg-metric-line">
            <span role="cell">{metric.metricName}</span>
            <span role="cell">
              {formatMetricValue(metric.before.value)} {metric.before.unit}
            </span>
            <span role="cell">
              {formatMetricValue(metric.after.value)} {metric.after.unit}
            </span>
            <span role="cell">
              delta {formatMetricValue(metric.delta)}; <code>{metric.before.helperMetricRef}</code>;{" "}
              <code>{metric.after.helperMetricRef}</code>; actions{" "}
              {(actionLinksByMetric.get(metric.metricName) ?? []).map((item) => item.id).join(", ")}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
