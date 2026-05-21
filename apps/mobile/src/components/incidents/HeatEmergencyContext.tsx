import {
  createHeatEmergencyContextModel,
  type HeatEmergencyContextModel
} from "../../lib/view-model/mobile-supporting-view-model.js";

export const renderHeatEmergencyContext = (): HeatEmergencyContextModel =>
  createHeatEmergencyContextModel();
