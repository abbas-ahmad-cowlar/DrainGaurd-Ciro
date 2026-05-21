import type { ObjectRef, PrefixedId } from "@drainguard/contracts";
import {
  actionLedgerEntriesByIds,
  createMockStreamEmission,
  dataQualityStatusesByIds,
  degradedModeEventsByIds,
  fixtureRefs,
  signalsByIds,
  type MockStreamEmission
} from "./stream-types.js";

const staleTrafficFallbackRefs = (): readonly ObjectRef[] => [
  ...fixtureRefs("Signal", ["sig_traffic_g10_001", "sig_field_verify_001"]),
  ...fixtureRefs("ActionLedgerEntry", ["act_degraded_fallback_001"])
];

const rateLimitFallbackRefs = (): readonly ObjectRef[] => [
  ...fixtureRefs("Signal", ["sig_traffic_g10_001"]),
  ...fixtureRefs("ActionLedgerEntry", ["act_rate_limit_fallback_001"])
];

export const emitTrafficStream = (stepId: PrefixedId<"scenarioStep">): readonly MockStreamEmission[] => {
  switch (stepId) {
    case "step_004_traffic_spike":
      return [
        createMockStreamEmission({
          scenarioStepId: stepId,
          streamId: "traffic",
          signals: signalsByIds(["sig_traffic_g10_001"])
        })
      ];
    case "step_009_traffic_stale":
      return [
        createMockStreamEmission({
          scenarioStepId: stepId,
          streamId: "traffic",
          signals: signalsByIds(["sig_traffic_stale_001"]),
          dataQualityStatuses: dataQualityStatusesByIds(["dqs_traffic_stale_001"]),
          degradedModeEvents: degradedModeEventsByIds(["deg_traffic_stale_001"]),
          actionLedgerEntries: actionLedgerEntriesByIds(["act_degraded_fallback_001"]),
          fallbackRefs: staleTrafficFallbackRefs()
        })
      ];
    case "step_r03_rate_limit_fallback":
      return [
        createMockStreamEmission({
          scenarioStepId: stepId,
          streamId: "traffic",
          signals: signalsByIds(["sig_r03_traffic_rate_limit_001"]),
          dataQualityStatuses: dataQualityStatusesByIds(["dqs_r03_rate_limit_001"]),
          degradedModeEvents: degradedModeEventsByIds(["deg_r03_rate_limit_001"]),
          actionLedgerEntries: actionLedgerEntriesByIds(["act_rate_limit_fallback_001"]),
          fallbackRefs: rateLimitFallbackRefs()
        })
      ];
    default:
      return [];
  }
};
