import type { PrefixedId } from "@drainguard/contracts";
import { canonicalScenarioStepIds } from "../fixtures/scenario-steps.js";
import { emitCitizenSocialStream } from "./citizen-social-stream.js";
import { emitFieldUtilityStream } from "./field-utility-stream.js";
import { emitTrafficStream } from "./traffic-stream.js";
import { emitVulnerabilityResourceStream } from "./vulnerability-resource-stream.js";
import { emitWeatherStream } from "./weather-stream.js";
import type { MockStreamEmission, MockStreamEmitterId } from "./stream-types.js";

export type { MockStreamEmission, MockStreamEmitterId } from "./stream-types.js";

export interface MockStreamRegistryEntry {
  readonly stepId: PrefixedId<"scenarioStep">;
  readonly emitterIds: readonly MockStreamEmitterId[];
  readonly emit: () => readonly MockStreamEmission[];
}

type Emitter = (stepId: PrefixedId<"scenarioStep">) => readonly MockStreamEmission[];

const emitterById: Record<MockStreamEmitterId, Emitter> = {
  citizen_social: emitCitizenSocialStream,
  weather: emitWeatherStream,
  traffic: emitTrafficStream,
  field_utility: emitFieldUtilityStream,
  vulnerability_resource: emitVulnerabilityResourceStream
};

const emitterIdsForStep = (stepId: PrefixedId<"scenarioStep">): readonly MockStreamEmitterId[] => {
  switch (stepId) {
    case "step_001_social_water":
    case "step_002_social_cluster":
    case "step_005_heat_signal":
    case "step_r01_duplicate_social_downweight":
    case "step_r02_low_location_confidence":
      return ["citizen_social"];
    case "step_003_rainfall_support":
      return ["weather"];
    case "step_004_traffic_spike":
    case "step_009_traffic_stale":
    case "step_r03_rate_limit_fallback":
      return ["traffic"];
    case "step_006_heat_escalation":
      return ["weather", "vulnerability_resource"];
    case "step_007_utility_clue":
    case "step_008_mobile_verification":
      return ["field_utility"];
    case "step_010_simulation_update":
    case "step_011_baseline_compare":
      return [];
    default:
      throw new RangeError(`Unknown DrainGuard mock stream step id: ${stepId}`);
  }
};

const createRegistryEntry = (stepId: PrefixedId<"scenarioStep">): MockStreamRegistryEntry => {
  const emitterIds = emitterIdsForStep(stepId);

  return Object.freeze({
    stepId,
    emitterIds,
    emit: () => Object.freeze(emitterIds.flatMap((emitterId) => emitterById[emitterId](stepId)))
  });
};

export const mockStreamRegistry = Object.freeze(
  canonicalScenarioStepIds.map((stepId) => createRegistryEntry(stepId))
) satisfies readonly MockStreamRegistryEntry[];

export const isMockStreamStepId = (stepId: string): stepId is (typeof canonicalScenarioStepIds)[number] =>
  (canonicalScenarioStepIds as readonly string[]).includes(stepId);

export const getMockStreamRegistryEntry = (stepId: string): MockStreamRegistryEntry => {
  if (!isMockStreamStepId(stepId)) {
    throw new RangeError(`Unknown DrainGuard mock stream step id: ${stepId}`);
  }

  const entry = mockStreamRegistry.find((candidate) => candidate.stepId === stepId);
  if (!entry) {
    throw new RangeError(`Missing DrainGuard mock stream registry entry for step id: ${stepId}`);
  }

  return entry;
};

export const emitMockStreamStep = (stepId: string): readonly MockStreamEmission[] =>
  getMockStreamRegistryEntry(stepId).emit();
