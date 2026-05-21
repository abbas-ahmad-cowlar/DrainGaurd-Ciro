"use client";

import { API_START_COMMAND, type ApiConnectionStatus, type DrainGuardSharedState } from "../../lib/api/drainguard-api.js";
import { DashboardStateProvider, useDashboardState } from "../../lib/state/dashboard-state-provider.js";
import { DASHBOARD_PRIMARY_VIEWS, type DashboardPrimaryViewId } from "../../lib/view-model/dashboard-view-model-adapter.js";
import { DecisionsView } from "../decisions/DecisionsView.js";
import { EvidenceView } from "../evidence/EvidenceView.js";
import { OperationsView } from "../operations/OperationsView.js";
import { DashboardViewTabs } from "./DashboardViewTabs.js";
import { ScenarioControlBar } from "./ScenarioControlBar.js";

export interface ConnectionPanelProps {
  readonly apiBaseUrl: string;
  readonly connectionStatus: ApiConnectionStatus;
  readonly errorMessage?: string;
  readonly onRetry: () => void;
}

export function ConnectionPanel({ apiBaseUrl, connectionStatus, errorMessage, onRetry }: ConnectionPanelProps) {
  if (connectionStatus !== "offline") {
    return null;
  }

  return (
    <section className="dg-connection-panel" aria-label="API connection help" role="status">
      <div>
        <p className="dg-eyebrow">Local API offline</p>
        <h2>Start the DrainGuard backend</h2>
        <p>
          Run <code>{API_START_COMMAND}</code> and refresh this dashboard. Target API: <code>{apiBaseUrl}</code>.
        </p>
        {errorMessage ? <p className="dg-panel-note">{errorMessage}</p> : null}
      </div>
      <button type="button" className="dg-control-button dg-control-primary" onClick={onRetry}>
        Retry connection
      </button>
    </section>
  );
}

interface DashboardPanelsProps {
  readonly activeViewId: DashboardPrimaryViewId;
  readonly currentState: DrainGuardSharedState;
  readonly previousState: DrainGuardSharedState | null;
}

function DashboardPanels({ activeViewId, currentState, previousState }: DashboardPanelsProps) {
  return (
    <main className="dg-panels">
      <section
        id="dg-panel-operations"
        role="tabpanel"
        hidden={activeViewId !== "operations"}
        aria-labelledby="dg-tab-operations"
      >
        <OperationsView currentState={currentState} previousState={previousState} />
      </section>

      <section
        id="dg-panel-decisions"
        role="tabpanel"
        hidden={activeViewId !== "decisions"}
        aria-labelledby="dg-tab-decisions"
      >
        <DecisionsView currentState={currentState} />
      </section>

      <section
        id="dg-panel-evidence"
        role="tabpanel"
        hidden={activeViewId !== "evidence"}
        aria-labelledby="dg-tab-evidence"
      >
        <EvidenceView currentState={currentState} previousState={previousState} />
      </section>
    </main>
  );
}

export interface DashboardProductSurfaceProps {
  readonly activeViewId: DashboardPrimaryViewId;
  readonly apiBaseUrl: string;
  readonly connectionStatus: ApiConnectionStatus;
  readonly currentState: DrainGuardSharedState | null;
  readonly previousState: DrainGuardSharedState | null;
  readonly errorMessage?: string;
  readonly isBusy: boolean;
  readonly lastActionLabel?: string;
  readonly onAdvance: () => void;
  readonly onAskGemini: () => void;
  readonly onReset: () => void;
  readonly onRetry?: () => void;
  readonly onSelectView: (viewId: DashboardPrimaryViewId) => void;
}

export function DashboardProductSurface({
  activeViewId,
  apiBaseUrl,
  connectionStatus,
  currentState,
  previousState,
  errorMessage,
  isBusy,
  lastActionLabel,
  onAdvance,
  onAskGemini,
  onReset,
  onRetry = () => undefined,
  onSelectView
}: DashboardProductSurfaceProps) {
  return (
    <div className="dg-shell">
      <header className="dg-header">
        <div>
          <p className="dg-eyebrow">DrainGuard CIRO</p>
          <h1>Crisis command dashboard</h1>
        </div>
        <div className="dg-safety-disclosure" role="status">
          Scenario data. No real alerts are sent.
        </div>
      </header>

      <DashboardViewTabs activeViewId={activeViewId} views={DASHBOARD_PRIMARY_VIEWS} onSelectView={onSelectView} />

      <ScenarioControlBar
        apiBaseUrl={apiBaseUrl}
        connectionStatus={connectionStatus}
        currentState={currentState}
        errorMessage={errorMessage}
        isBusy={isBusy}
        lastActionLabel={lastActionLabel}
        onAdvance={onAdvance}
        onAskGemini={onAskGemini}
        onReset={onReset}
      />

      <ConnectionPanel
        apiBaseUrl={apiBaseUrl}
        connectionStatus={connectionStatus}
        errorMessage={errorMessage}
        onRetry={onRetry}
      />

      {currentState ? (
        <DashboardPanels activeViewId={activeViewId} currentState={currentState} previousState={previousState} />
      ) : connectionStatus === "loading" ? (
        <main className="dg-panels">
          <section className="dg-panel dg-state-loading" aria-label="Loading dashboard state">
            <p className="dg-eyebrow">Connecting</p>
            <h2>Loading scenario state</h2>
            <p className="dg-panel-note">Fetching the current DrainGuard state from the local API.</p>
          </section>
        </main>
      ) : null}
    </div>
  );
}

function DashboardShellContent() {
  const {
    apiBaseUrl,
    state,
    selectView,
    refreshState,
    advanceScenario,
    resetScenario,
    askGemini
  } = useDashboardState();

  return (
    <DashboardProductSurface
      activeViewId={state.activeViewId}
      apiBaseUrl={apiBaseUrl}
      connectionStatus={state.connectionStatus}
      currentState={state.currentState}
      previousState={state.previousState}
      errorMessage={state.errorMessage}
      isBusy={state.isBusy}
      lastActionLabel={state.lastActionLabel}
      onAdvance={() => void advanceScenario()}
      onAskGemini={() => void askGemini()}
      onReset={() => void resetScenario()}
      onRetry={() => void refreshState()}
      onSelectView={selectView}
    />
  );
}

export function DashboardShellClient() {
  return (
    <DashboardStateProvider>
      <DashboardShellContent />
    </DashboardStateProvider>
  );
}
