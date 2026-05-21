"use client";

import type { ApiConnectionStatus, DrainGuardSharedState } from "../../lib/api/drainguard-api.js";

export interface ScenarioControlBarProps {
  readonly apiBaseUrl: string;
  readonly connectionStatus: ApiConnectionStatus;
  readonly currentState: DrainGuardSharedState | null;
  readonly errorMessage?: string;
  readonly isBusy: boolean;
  readonly lastActionLabel?: string;
  readonly onAdvance: () => void;
  readonly onAskGemini: () => void;
  readonly onReset: () => void;
}

export function ScenarioControlBar({
  apiBaseUrl,
  connectionStatus,
  currentState,
  errorMessage,
  isBusy,
  lastActionLabel,
  onAdvance,
  onAskGemini,
  onReset
}: ScenarioControlBarProps) {
  const currentStep = currentState?.currentScenarioStep;
  const completedCount = currentStep?.completedStepIds.length ?? 0;
  const controlsDisabled = isBusy || connectionStatus === "loading" || (connectionStatus === "offline" && !currentState);

  return (
    <section className="dg-controls" aria-label="Scenario controls">
      <div className="dg-control-status">
        <p className="dg-eyebrow">Scenario controls</p>
        <dl aria-live="polite">
          <div>
            <dt>Backend</dt>
            <dd>{connectionStatus === "online" ? "Connected" : connectionStatus === "loading" ? "Connecting" : "Offline"}</dd>
          </div>
          <div>
            <dt>API</dt>
            <dd>{apiBaseUrl}</dd>
          </div>
          <div>
            <dt>Current signal</dt>
            <dd>{currentStep?.title ?? "Waiting for backend state"}</dd>
          </div>
          <div>
            <dt>Progress</dt>
            <dd>{completedCount} signals applied</dd>
          </div>
          <div>
            <dt>Last action</dt>
            <dd>{lastActionLabel ?? "None yet"}</dd>
          </div>
          {errorMessage ? (
            <div className="dg-control-blocked">
              <dt>Connection</dt>
              <dd>{errorMessage}</dd>
            </div>
          ) : null}
        </dl>
      </div>

      <div className="dg-control-actions">
        <button type="button" className="dg-control-button dg-control-secondary" disabled={controlsDisabled} onClick={onReset}>
          Reset scenario
        </button>
        <button type="button" className="dg-control-button dg-control-primary" disabled={controlsDisabled} onClick={onAdvance}>
          Next signal
        </button>
        <button type="button" className="dg-control-button dg-control-secondary" disabled={controlsDisabled} onClick={onAskGemini}>
          Ask Gemini
        </button>
      </div>
    </section>
  );
}
