import type { PrefixedId } from "@drainguard/contracts";
import {
  createMockStreamEmission,
  dataQualityStatusesByIds,
  signalClustersByIds,
  signalsByIds,
  type MockStreamEmission
} from "./stream-types.js";

export const emitCitizenSocialStream = (stepId: PrefixedId<"scenarioStep">): readonly MockStreamEmission[] => {
  switch (stepId) {
    case "step_001_social_water":
      return [
        createMockStreamEmission({
          scenarioStepId: stepId,
          streamId: "citizen_social",
          signals: signalsByIds(["sig_g10_social_001"])
        })
      ];
    case "step_002_social_cluster":
      return [
        createMockStreamEmission({
          scenarioStepId: stepId,
          streamId: "citizen_social",
          signals: signalsByIds(["sig_g10_social_002", "sig_g10_social_003"]),
          signalClusters: signalClustersByIds(["clu_g10_water_001"])
        })
      ];
    case "step_005_heat_signal":
      return [
        createMockStreamEmission({
          scenarioStepId: stepId,
          streamId: "citizen_social",
          signals: signalsByIds(["sig_heat_clinic_001"])
        })
      ];
    case "step_r01_duplicate_social_downweight":
      return [
        createMockStreamEmission({
          scenarioStepId: stepId,
          streamId: "citizen_social",
          signals: signalsByIds(["sig_r01_social_duplicate_001"]),
          signalClusters: signalClustersByIds(["clu_g10_duplicate_001"]),
          dataQualityStatuses: dataQualityStatusesByIds(["dqs_r01_duplicate_social_001"])
        })
      ];
    case "step_r02_low_location_confidence":
      return [
        createMockStreamEmission({
          scenarioStepId: stepId,
          streamId: "citizen_social",
          signals: signalsByIds(["sig_r02_low_location_001"]),
          dataQualityStatuses: dataQualityStatusesByIds(["dqs_r02_low_location_001"])
        })
      ];
    default:
      return [];
  }
};
