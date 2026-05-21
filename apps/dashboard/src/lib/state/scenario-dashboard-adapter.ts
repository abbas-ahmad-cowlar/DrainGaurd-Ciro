import type { PrefixedId } from "@drainguard/contracts";
import {
  createDashboardReadModel,
  createPlannedDashboardTraceTimeline,
  type DashboardReadModel
} from "../view-model/dashboard-view-model-adapter.js";
import { buildDashboardViewModel, fullScenarioFixtureSet, type ScenarioControlState } from "@drainguard/scenario";

export const createScenarioDashboardReadModel = (controlState?: ScenarioControlState): DashboardReadModel => {
  const completedStepIds = (controlState?.mainCompletedStepIds ?? []) as readonly PrefixedId<"scenarioStep">[];
  const replayProvenance = controlState?.mobileVerificationReplay?.provenanceLabel;

  return createDashboardReadModel(
    buildDashboardViewModel(fullScenarioFixtureSet),
    createPlannedDashboardTraceTimeline(),
    completedStepIds,
    replayProvenance
  );
};
