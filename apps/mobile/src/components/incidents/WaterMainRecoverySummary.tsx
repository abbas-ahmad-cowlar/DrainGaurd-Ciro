import {
  createWaterMainRecoveryDisplayModel,
  type WaterMainRecoveryDisplayModel
} from "../../lib/view-model/mobile-supporting-view-model.js";

export const renderWaterMainRecoverySummary = (): WaterMainRecoveryDisplayModel =>
  createWaterMainRecoveryDisplayModel();
