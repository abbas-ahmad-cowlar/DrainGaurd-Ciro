import type { MobileCoreLoopStage } from "../../lib/view-model/mobile-core-view-model.js";
import { createG10AssignmentCard } from "../../lib/view-model/mobile-core-view-model.js";

export type { AssignmentCardModel } from "../../lib/view-model/mobile-core-view-model.js";

export const renderAssignmentCard = (stage: Exclude<MobileCoreLoopStage, "opening">) =>
  createG10AssignmentCard(stage);
