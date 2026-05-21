import type { PrefixedId } from "@drainguard/contracts";
import { createMockStreamEmission, signalsByIds, type MockStreamEmission } from "./stream-types.js";

export const emitWeatherStream = (stepId: PrefixedId<"scenarioStep">): readonly MockStreamEmission[] => {
  switch (stepId) {
    case "step_003_rainfall_support":
      return [
        createMockStreamEmission({
          scenarioStepId: stepId,
          streamId: "weather",
          signals: signalsByIds(["sig_weather_rain_001"])
        })
      ];
    case "step_006_heat_escalation":
      return [
        createMockStreamEmission({
          scenarioStepId: stepId,
          streamId: "weather",
          signals: signalsByIds(["sig_heat_index_001"])
        })
      ];
    default:
      return [];
  }
};
