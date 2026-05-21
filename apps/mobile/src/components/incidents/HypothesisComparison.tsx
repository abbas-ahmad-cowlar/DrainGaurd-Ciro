import type { IncidentDetailStage, HypothesisModel } from "../../lib/view-model/mobile-core-view-model.js";
import { createIncidentDetailModel } from "../../lib/view-model/mobile-core-view-model.js";

export const renderHypothesisComparison = (
  stage: IncidentDetailStage = "before_verification"
): readonly HypothesisModel[] => createIncidentDetailModel(stage).hypotheses;
