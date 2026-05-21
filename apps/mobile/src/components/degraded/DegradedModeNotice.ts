import type { PrefixedId } from "@drainguard/contracts";
import {
  createDegradedModeNoticeModel,
  type DegradedModeNoticeModel
} from "../../lib/view-model/mobile-supporting-view-model.js";

export interface RenderDegradedModeNoticeOptions {
  readonly scenarioStepId?: PrefixedId<"scenarioStep">;
}

export const renderDegradedModeNotice = (
  options: RenderDegradedModeNoticeOptions = {}
): DegradedModeNoticeModel =>
  createDegradedModeNoticeModel(options.scenarioStepId);
