import {
  assertCanonicalTaskId,
  createAcceptedReplanModel,
  createNonAcceptedReplanModel,
  type ReplanConfirmationScreenModel,
  type ReplanOutcome
} from "../lib/view-model/mobile-core-view-model.js";

export interface RenderReplanConfirmationScreenOptions {
  readonly taskId: string;
  readonly outcome: ReplanOutcome;
}

export const renderReplanConfirmationScreen = (
  options: RenderReplanConfirmationScreenOptions
): ReplanConfirmationScreenModel => {
  const taskId = assertCanonicalTaskId(options.taskId);

  if (options.outcome === "accepted") {
    return createAcceptedReplanModel();
  }

  return createNonAcceptedReplanModel(taskId, options.outcome);
};
