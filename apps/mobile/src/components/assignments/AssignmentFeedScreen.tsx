import {
  CANONICAL_RESPONDER_ID,
  createCoreScreenBanners,
  createG10AssignmentCard,
  createHeatSupportContext,
  createOpeningDutyContext,
  type AssignmentFeedScreenModel,
  type MobileCoreLoopStage
} from "../../lib/view-model/mobile-core-view-model.js";

export interface RenderAssignmentFeedScreenOptions {
  readonly stage?: MobileCoreLoopStage;
}

export const renderAssignmentFeedScreen = (
  options: RenderAssignmentFeedScreenOptions = {}
): AssignmentFeedScreenModel => {
  const stage = options.stage ?? "opening";

  return Object.freeze({
    screen: "assignment_feed" as const,
    stage,
    responderId: CANONICAL_RESPONDER_ID,
    banners: createCoreScreenBanners(),
    dutyContext: createOpeningDutyContext(),
    assignmentCards: Object.freeze(stage === "opening" ? [] : [createG10AssignmentCard(stage)]),
    contextCards: Object.freeze(stage === "opening" ? [] : [createHeatSupportContext()])
  });
};
