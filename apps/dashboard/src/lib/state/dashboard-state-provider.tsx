"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode
} from "react";
import {
  createDrainGuardApiClient,
  type ApiConnectionStatus,
  type DrainGuardApiClient,
  type DrainGuardSharedState
} from "../api/drainguard-api.js";
import type { DashboardPrimaryViewId } from "../view-model/dashboard-view-model-adapter.js";

export const DASHBOARD_PRIMARY_VIEW_IDS = Object.freeze(["operations", "decisions", "evidence"] as const);
export const DASHBOARD_STATE_POLL_INTERVAL_MS = 2500;
export type DashboardPrimaryViewIdFromState = (typeof DASHBOARD_PRIMARY_VIEW_IDS)[number];

export interface DashboardUiState {
  readonly activeViewId: DashboardPrimaryViewIdFromState;
  readonly connectionStatus: ApiConnectionStatus;
  readonly currentState: DrainGuardSharedState | null;
  readonly previousState: DrainGuardSharedState | null;
  readonly errorMessage?: string;
  readonly isBusy: boolean;
  readonly lastActionLabel?: string;
}

export type DashboardUiAction =
  | { readonly type: "select_view"; readonly viewId: DashboardPrimaryViewId }
  | { readonly type: "load_start" }
  | { readonly type: "busy_start"; readonly label: string }
  | { readonly type: "api_success"; readonly state: DrainGuardSharedState; readonly label?: string }
  | { readonly type: "api_failure"; readonly message: string; readonly label?: string };

export const isDashboardPrimaryViewId = (value: string): value is DashboardPrimaryViewIdFromState =>
  (DASHBOARD_PRIMARY_VIEW_IDS as readonly string[]).includes(value);

export const createInitialDashboardUiState = (): DashboardUiState =>
  Object.freeze({
    activeViewId: "operations" as const,
    connectionStatus: "loading" as const,
    currentState: null,
    previousState: null,
    isBusy: false
  });

export const dashboardUiReducer = (state: DashboardUiState, action: DashboardUiAction): DashboardUiState => {
  switch (action.type) {
    case "select_view":
      return Object.freeze({
        ...state,
        activeViewId: action.viewId
      });
    case "load_start":
      return Object.freeze({
        ...state,
        connectionStatus: state.currentState ? "online" : "loading",
        errorMessage: undefined,
        isBusy: false
      });
    case "busy_start":
      return Object.freeze({
        ...state,
        isBusy: true,
        lastActionLabel: action.label,
        errorMessage: undefined
      });
    case "api_success":
      return Object.freeze({
        ...state,
        connectionStatus: "online" as const,
        previousState: state.currentState,
        currentState: action.state,
        errorMessage: undefined,
        isBusy: false,
        lastActionLabel: action.label ?? state.lastActionLabel
      });
    case "api_failure":
      return Object.freeze({
        ...state,
        connectionStatus: "offline" as const,
        errorMessage: action.message,
        isBusy: false,
        lastActionLabel: action.label ?? state.lastActionLabel
      });
  }
};

export interface DashboardStateContextValue {
  readonly state: DashboardUiState;
  readonly apiBaseUrl: string;
  readonly selectView: (viewId: DashboardPrimaryViewId) => void;
  readonly refreshState: () => Promise<void>;
  readonly advanceScenario: () => Promise<void>;
  readonly resetScenario: () => Promise<void>;
  readonly askGemini: () => Promise<void>;
}

const DashboardStateContext = createContext<DashboardStateContextValue | null>(null);

const errorMessageFor = (error: unknown): string =>
  error instanceof Error ? error.message : "Could not reach the DrainGuard local API.";

export function DashboardStateProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [state, dispatch] = useReducer(dashboardUiReducer, undefined, createInitialDashboardUiState);
  const client: DrainGuardApiClient = useMemo(() => createDrainGuardApiClient(), []);

  const runStateRequest = useCallback(
    async (label: string | undefined, request: () => Promise<DrainGuardSharedState>) => {
      if (label) {
        dispatch({ type: "busy_start", label });
      } else {
        dispatch({ type: "load_start" });
      }

      try {
        const nextState = await request();
        dispatch({ type: "api_success", state: nextState, label });
      } catch (error) {
        dispatch({ type: "api_failure", message: errorMessageFor(error), label });
      }
    },
    []
  );

  const refreshState = useCallback(
    () => runStateRequest(undefined, () => client.getState()),
    [client, runStateRequest]
  );
  const advanceScenario = useCallback(
    () => runStateRequest("Next signal", () => client.advanceScenario()),
    [client, runStateRequest]
  );
  const resetScenario = useCallback(
    () => runStateRequest("Reset scenario", () => client.resetScenario()),
    [client, runStateRequest]
  );
  const askGemini = useCallback(
    async () =>
      runStateRequest("Ask Gemini", async () => {
        const result = await client.runGeminiReasoning();
        return result.state;
      }),
    [client, runStateRequest]
  );

  useEffect(() => {
    void refreshState();
  }, [refreshState]);

  useEffect(() => {
    const pollId = window.setInterval(() => {
      void refreshState();
    }, DASHBOARD_STATE_POLL_INTERVAL_MS);

    return () => window.clearInterval(pollId);
  }, [refreshState]);

  const value = useMemo(
    () => ({
      state,
      apiBaseUrl: client.baseUrl,
      selectView: (viewId: DashboardPrimaryViewId) => dispatch({ type: "select_view", viewId }),
      refreshState,
      advanceScenario,
      resetScenario,
      askGemini
    }),
    [advanceScenario, askGemini, client.baseUrl, refreshState, resetScenario, state]
  );

  return <DashboardStateContext.Provider value={value}>{children}</DashboardStateContext.Provider>;
}

export const useDashboardState = (): DashboardStateContextValue => {
  const value = useContext(DashboardStateContext);
  if (!value) {
    throw new Error("useDashboardState must be used within DashboardStateProvider.");
  }
  return value;
};
