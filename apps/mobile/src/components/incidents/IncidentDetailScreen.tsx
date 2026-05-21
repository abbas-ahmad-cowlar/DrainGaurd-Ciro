import {
  assertCanonicalIncidentId,
  createIncidentDetailModel,
  type IncidentDetailScreenModel,
  type IncidentDetailStage
} from "../../lib/view-model/mobile-core-view-model.js";

export interface RenderIncidentDetailScreenOptions {
  readonly incidentId: string;
  readonly stage?: IncidentDetailStage;
}

export const renderIncidentDetailScreen = (
  options: RenderIncidentDetailScreenOptions
): IncidentDetailScreenModel => {
  assertCanonicalIncidentId(options.incidentId);
  return createIncidentDetailModel(options.stage ?? "before_verification");
};
