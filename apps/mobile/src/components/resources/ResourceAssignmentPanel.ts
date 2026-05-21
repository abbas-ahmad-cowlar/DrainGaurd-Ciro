import {
  createResourceAssignmentPanelModel,
  type ResourceAssignmentPanelModel,
  type SupportingStage
} from "../../lib/view-model/mobile-supporting-view-model.js";

export interface RenderResourceAssignmentPanelOptions {
  readonly stage?: SupportingStage;
}

export const renderResourceAssignmentPanel = (
  options: RenderResourceAssignmentPanelOptions = {}
): ResourceAssignmentPanelModel =>
  createResourceAssignmentPanelModel(options.stage ?? "step_007_utility_clue");
