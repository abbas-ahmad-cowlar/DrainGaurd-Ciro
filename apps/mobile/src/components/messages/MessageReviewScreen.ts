import type { PrefixedId } from "@drainguard/contracts";
import {
  createMessageReviewModel,
  type MessagePreviewStage,
  type MessageReviewScreenModel
} from "../../lib/view-model/mobile-supporting-view-model.js";
import { assertCanonicalIncidentId } from "../../lib/view-model/mobile-core-view-model.js";

export interface RenderMessageReviewScreenOptions {
  readonly incidentId: string;
  readonly stage?: MessagePreviewStage;
}

export const renderMessageReviewScreen = (
  options: RenderMessageReviewScreenOptions
): MessageReviewScreenModel =>
  createMessageReviewModel(
    assertCanonicalIncidentId(options.incidentId) as PrefixedId<"incident">,
    options.stage ?? "pre_verification"
  );
