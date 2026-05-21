"use client";

import type { DashboardPrimaryView, DashboardPrimaryViewId } from "../../lib/view-model/dashboard-view-model-adapter.js";

export interface DashboardViewTabsProps {
  readonly activeViewId: DashboardPrimaryViewId;
  readonly views: readonly DashboardPrimaryView[];
  readonly onSelectView: (viewId: DashboardPrimaryViewId) => void;
}

export function DashboardViewTabs({ activeViewId, views, onSelectView }: DashboardViewTabsProps) {
  return (
    <nav className="dg-tabs" role="tablist" aria-label="Dashboard primary views">
      {views.map((view) => (
        <button
          key={view.id}
          id={`dg-tab-${view.id}`}
          type="button"
          role="tab"
          aria-selected={activeViewId === view.id}
          aria-controls={`dg-panel-${view.id}`}
          className={activeViewId === view.id ? "dg-tab dg-tab-active" : "dg-tab"}
          onClick={() => onSelectView(view.id)}
          title={view.purpose}
        >
          {view.label}
        </button>
      ))}
    </nav>
  );
}
