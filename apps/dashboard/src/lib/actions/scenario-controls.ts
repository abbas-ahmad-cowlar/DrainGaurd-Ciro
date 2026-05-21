import type { PrefixedId } from "@drainguard/contracts";
import {
  advanceNextScenarioControl,
  replayCapturedMobileVerification,
  resetScenarioControls,
  startScenarioControls,
  triggerDegradedTrafficControl,
  type ScenarioControlState
} from "@drainguard/scenario";

export type DashboardScenarioControlActionId =
  | "start_scenario"
  | "advance_next_signal"
  | "trigger_heat_escalation"
  | "trigger_utility_clue"
  | "trigger_stale_traffic"
  | "reveal_baseline_preview"
  | "replay_captured_mobile_verification";

export interface DashboardScenarioControlDefinition {
  readonly id: DashboardScenarioControlActionId;
  readonly label: string;
  readonly description: string;
  readonly focusViewId: "operations" | "decisions" | "evidence";
  readonly kind: "deterministic_demo_control";
}

export interface DashboardControlState {
  readonly controlState: ScenarioControlState;
  readonly baselinePreviewRevealed: boolean;
}

export const DASHBOARD_SCENARIO_CONTROL_DEFINITIONS = Object.freeze([
  {
    id: "start_scenario",
    label: "Start scenario",
    description: "Deterministic demo control for the DrainGuard scenario run.",
    focusViewId: "operations",
    kind: "deterministic_demo_control"
  },
  {
    id: "advance_next_signal",
    label: "Advance next signal",
    description: "Deterministic demo control that advances the canonical scenario timeline.",
    focusViewId: "operations",
    kind: "deterministic_demo_control"
  },
  {
    id: "trigger_heat_escalation",
    label: "Trigger heat escalation",
    description: "Deterministic demo control that advances through the canonical heat step.",
    focusViewId: "operations",
    kind: "deterministic_demo_control"
  },
  {
    id: "trigger_utility_clue",
    label: "Trigger utility clue",
    description: "Deterministic demo control that advances through the canonical utility contradiction.",
    focusViewId: "operations",
    kind: "deterministic_demo_control"
  },
  {
    id: "replay_captured_mobile_verification",
    label: "Apply mobile verification",
    description: "Demo control that applies the accepted responder verification and shows the resulting replan.",
    focusViewId: "decisions",
    kind: "deterministic_demo_control"
  },
  {
    id: "trigger_stale_traffic",
    label: "Trigger stale traffic fallback",
    description: "Deterministic demo control for the canonical stale-traffic degraded mode.",
    focusViewId: "operations",
    kind: "deterministic_demo_control"
  },
  {
    id: "reveal_baseline_preview",
    label: "Reveal baseline preview",
    description: "Deterministic demo control that advances to and reveals the canonical baseline comparison slot.",
    focusViewId: "evidence",
    kind: "deterministic_demo_control"
  }
] as const satisfies readonly DashboardScenarioControlDefinition[]);

export const dashboardScenarioControlFocusView = (
  actionId: DashboardScenarioControlActionId
): DashboardScenarioControlDefinition["focusViewId"] => {
  const definition = DASHBOARD_SCENARIO_CONTROL_DEFINITIONS.find((control) => control.id === actionId);
  if (!definition) {
    throw new RangeError(`Unsupported dashboard scenario control: ${actionId}.`);
  }
  return definition.focusViewId;
};

const MAIN_STEP_ORDER = Object.freeze([
  "step_001_social_water",
  "step_002_social_cluster",
  "step_003_rainfall_support",
  "step_004_traffic_spike",
  "step_005_heat_signal",
  "step_006_heat_escalation",
  "step_007_utility_clue",
  "step_008_mobile_verification",
  "step_009_traffic_stale",
  "step_010_simulation_update",
  "step_011_baseline_compare"
] as const satisfies readonly PrefixedId<"scenarioStep">[]);

const advanceThroughStep = (
  controlState: ScenarioControlState,
  targetStepId: PrefixedId<"scenarioStep">
): ScenarioControlState => {
  let nextState = controlState;
  const targetIndex = (MAIN_STEP_ORDER as readonly string[]).indexOf(targetStepId);

  if (targetIndex < 0) {
    throw new RangeError(`Unsupported dashboard scenario step: ${targetStepId}.`);
  }

  while (!nextState.mainCompletedStepIds.includes(targetStepId)) {
    const completedCount = nextState.mainCompletedStepIds.length;
    if (completedCount > targetIndex) {
      break;
    }
    nextState = advanceNextScenarioControl(nextState);
  }

  return nextState;
};

export const createInitialDashboardControlState = (): DashboardControlState =>
  Object.freeze({
    controlState: startScenarioControls(),
    baselinePreviewRevealed: false
  });

export const runDashboardScenarioControlAction = (
  state: DashboardControlState,
  actionId: DashboardScenarioControlActionId
): DashboardControlState => {
  switch (actionId) {
    case "start_scenario":
      return Object.freeze({
        controlState: resetScenarioControls(state.controlState),
        baselinePreviewRevealed: false
      });
    case "advance_next_signal":
      return Object.freeze({
        ...state,
        controlState: advanceNextScenarioControl(state.controlState)
      });
    case "trigger_heat_escalation":
      return Object.freeze({
        ...state,
        controlState: advanceThroughStep(state.controlState, "step_006_heat_escalation")
      });
    case "trigger_utility_clue":
      return Object.freeze({
        ...state,
        controlState: advanceThroughStep(state.controlState, "step_007_utility_clue")
      });
    case "replay_captured_mobile_verification":
      return Object.freeze({
        ...state,
        controlState: replayCapturedMobileVerification(state.controlState)
      });
    case "trigger_stale_traffic":
      return Object.freeze({
        ...state,
        controlState: triggerDegradedTrafficControl(state.controlState)
      });
    case "reveal_baseline_preview":
      return Object.freeze({
        controlState: advanceThroughStep(state.controlState, "step_011_baseline_compare"),
        baselinePreviewRevealed: true
      });
  }
};
