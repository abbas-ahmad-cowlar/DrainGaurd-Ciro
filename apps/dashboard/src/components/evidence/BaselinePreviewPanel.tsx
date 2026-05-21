import type { DashboardEvidenceData } from "../../lib/view-model/dashboard-view-model-adapter.js";
import { EmptyState } from "../shared/index.js";

export interface BaselinePreviewPanelProps {
  readonly data: DashboardEvidenceData;
  readonly completedStepIds: readonly string[];
}

const formatMetricValue = (value: number | null): string => (value === null ? "not applicable" : String(value));

export function BaselinePreviewPanel({ data, completedStepIds }: BaselinePreviewPanelProps) {
  const baseline = data.phase6Outcomes.foundation.baseline;
  const baselineComparison = baseline.baselineComparison;

  if (!completedStepIds.includes("step_011_baseline_compare")) {
    return (
      <section className="dg-panel" aria-label="Baseline comparison">
        <p className="dg-eyebrow">Baseline comparison</p>
        <h2>Baseline comparison</h2>
        <EmptyState
          title="Baseline comparison appears at the end"
          detail="Use the demo controls to reveal the same-input comparison after recovery."
          actionImpact="action affected: baseline table stays hidden"
          safeNextStep="safe next step: continue the scenario"
        />
        <dl className="dg-ref-list">
          <div>
            <dt>Baseline status</dt>
            <dd>
              Waiting for baseline step
            </dd>
          </div>
          <div>
            <dt>Scenario result</dt>
            <dd>
              <code>{baselineComparison.id}</code>
            </dd>
          </div>
        </dl>
      </section>
    );
  }

  return (
    <section className="dg-panel" aria-label="Baseline comparison">
      <p className="dg-eyebrow">Baseline comparison</p>
      <h2>Same-input baseline comparison</h2>
      <p className="dg-panel-note">
        Same-input comparison shows what the deterministic baseline would do with the same scenario information.
      </p>
      <dl className="dg-ref-list">
        <div>
          <dt>Baseline status</dt>
          <dd>
            Ready for demo review
          </dd>
        </div>
        <div>
          <dt>BaselineComparison</dt>
          <dd>
            <code>{baselineComparison.id}</code>; {baselineComparison.baselineName}
          </dd>
        </div>
        <div>
          <dt>Trace link</dt>
          <dd>
            <code>{baselineComparison.traceEventId}</code>; simulation <code>{baselineComparison.simulationResultId}</code>
          </dd>
        </div>
        <div>
          <dt>Same-input rule</dt>
          <dd>
            sameScenarioInputs {String(baseline.sameInputRule.sameScenarioInputs)}; sameResources{" "}
            {String(baseline.sameInputRule.sameResources)}; sameZones {String(baseline.sameInputRule.sameZones)};
            sameMetricDefinitions {String(baseline.sameInputRule.sameMetricDefinitions)}; field verification{" "}
            <code>{baseline.sameInputRule.fieldVerificationScenarioStepId}</code>
          </dd>
        </div>
        <div>
          <dt>Fairness</dt>
          <dd>{baselineComparison.fairnessNotes.join(" ")}</dd>
        </div>
        <div>
          <dt>Manual review caveat</dt>
          <dd>{baseline.manualReviewDelay.assumptionSummary}</dd>
        </div>
      </dl>
      <div className="dg-metric-table" role="table" aria-label="Baseline comparison metrics">
        <div role="row" className="dg-metric-header">
          <span role="columnheader">Metric</span>
          <span role="columnheader">Rule baseline</span>
          <span role="columnheader">DrainGuard</span>
          <span role="columnheader">Helper refs</span>
        </div>
        {baseline.metricSet.metrics.map((metric) => (
          <div role="row" className="dg-metric-line" key={metric.metricName}>
            <span role="cell">{metric.metricName}</span>
            <span role="cell">
              {formatMetricValue(metric.baseline.value)} {metric.baseline.unit}
            </span>
            <span role="cell">
              {formatMetricValue(metric.drainguard.value)} {metric.drainguard.unit}
            </span>
            <span role="cell">
              <code>{metric.baseline.helperMetricRef}</code>; <code>{metric.drainguard.helperMetricRef}</code>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
