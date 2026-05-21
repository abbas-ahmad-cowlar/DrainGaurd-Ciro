import type {
  ActionLedgerEntry,
  DataQualityStatus,
  DegradedModeEvent,
  ObjectRef,
  PrefixedId,
  Signal
} from "@drainguard/contracts";
import { emitTrafficStream } from "../streams/traffic-stream.js";
import {
  actionLedgerEntriesByIds,
  cloneFixtures,
  dataQualityStatusesByIds,
  degradedModeEventsByIds,
  fixtureRefs,
  signalsByIds,
  type MockStreamEmission
} from "../streams/stream-types.js";

export interface DegradedTrafficInjectionResult {
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly supported: true;
  readonly sourceQualityLabel: "source_quality";
  readonly signals: readonly Signal[];
  readonly dataQualityStatuses: readonly DataQualityStatus[];
  readonly degradedModeEvents: readonly DegradedModeEvent[];
  readonly actionLedgerEntries: readonly ActionLedgerEntry[];
  readonly affectedSignalRefs: readonly ObjectRef<"Signal">[];
  readonly cachedTrafficRefs: readonly ObjectRef<"Signal">[];
  readonly fieldReportFallbackRefs: readonly ObjectRef<"Signal">[];
  readonly fallbackActionRefs: readonly ObjectRef<"ActionLedgerEntry">[];
  readonly fallbackRefs: readonly ObjectRef[];
  readonly objectRefs: readonly ObjectRef[];
  readonly streamEmissions: readonly MockStreamEmission[];
  readonly synthetic: true;
}

const uniqueRefs = (refs: readonly ObjectRef[]): readonly ObjectRef[] => {
  const seen = new Set<string>();
  const unique: ObjectRef[] = [];

  for (const ref of refs) {
    const key = `${ref.type}:${ref.id}`;
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(ref);
    }
  }

  return Object.freeze(unique);
};

export const injectDegradedTrafficFallback = (): DegradedTrafficInjectionResult => {
  const scenarioStepId = "step_009_traffic_stale";
  const signals = signalsByIds(["sig_traffic_stale_001"]);
  const dataQualityStatuses = dataQualityStatusesByIds(["dqs_traffic_stale_001"]);
  const degradedModeEvents = degradedModeEventsByIds(["deg_traffic_stale_001"]);
  const actionLedgerEntries = actionLedgerEntriesByIds(["act_degraded_fallback_001"]);
  const affectedSignalRefs = fixtureRefs("Signal", ["sig_traffic_stale_001"]);
  const cachedTrafficRefs = fixtureRefs("Signal", ["sig_traffic_g10_001"]);
  const fieldReportFallbackRefs = fixtureRefs("Signal", ["sig_field_verify_001"]);
  const fallbackActionRefs = fixtureRefs("ActionLedgerEntry", ["act_degraded_fallback_001"]);
  const streamEmissions = emitTrafficStream(scenarioStepId);
  const fallbackRefs = uniqueRefs([
    ...cachedTrafficRefs,
    ...fieldReportFallbackRefs,
    ...fallbackActionRefs
  ]);
  const objectRefs = uniqueRefs([
    ...fixtureRefs("Signal", signals.map((signal) => signal.id)),
    ...fixtureRefs("DataQualityStatus", dataQualityStatuses.map((status) => status.id)),
    ...fixtureRefs("DegradedModeEvent", degradedModeEvents.map((event) => event.id)),
    ...fallbackActionRefs,
    ...fallbackRefs
  ]);

  return Object.freeze({
    scenarioStepId,
    supported: true,
    sourceQualityLabel: "source_quality",
    signals: cloneFixtures(signals),
    dataQualityStatuses: cloneFixtures(dataQualityStatuses),
    degradedModeEvents: cloneFixtures(degradedModeEvents),
    actionLedgerEntries: cloneFixtures(actionLedgerEntries),
    affectedSignalRefs,
    cachedTrafficRefs,
    fieldReportFallbackRefs,
    fallbackActionRefs,
    fallbackRefs,
    objectRefs,
    streamEmissions,
    synthetic: true as const
  });
};
