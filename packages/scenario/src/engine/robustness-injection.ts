import type {
  ActionLedgerEntry,
  DataQualityStatus,
  DegradedModeEvent,
  ObjectRef,
  PrefixedId,
  Signal,
  SignalCluster
} from "@drainguard/contracts";
import { emitCitizenSocialStream } from "../streams/citizen-social-stream.js";
import { emitTrafficStream } from "../streams/traffic-stream.js";
import {
  actionLedgerEntriesByIds,
  cloneFixtures,
  dataQualityStatusesByIds,
  degradedModeEventsByIds,
  fixtureRefs,
  signalClustersByIds,
  signalsByIds,
  type MockStreamEmission
} from "../streams/stream-types.js";

export type SecondaryRobustnessStepId =
  | "step_r01_duplicate_social_downweight"
  | "step_r02_low_location_confidence"
  | "step_r03_rate_limit_fallback";

export interface SecondaryRobustnessInjectionResult {
  readonly scenarioStepId: SecondaryRobustnessStepId;
  readonly supported: boolean;
  readonly unsupportedReason?: string;
  readonly mainTimelineMutation: false;
  readonly signals: readonly Signal[];
  readonly signalClusters: readonly SignalCluster[];
  readonly dataQualityStatuses: readonly DataQualityStatus[];
  readonly degradedModeEvents: readonly DegradedModeEvent[];
  readonly actionLedgerEntries: readonly ActionLedgerEntry[];
  readonly objectRefs: readonly ObjectRef[];
  readonly streamEmissions: readonly MockStreamEmission[];
  readonly synthetic: true;
}

const secondaryStepIds = new Set<string>([
  "step_r01_duplicate_social_downweight",
  "step_r02_low_location_confidence",
  "step_r03_rate_limit_fallback"
]);

const assertSecondaryRobustnessStepId = (stepId: string): SecondaryRobustnessStepId => {
  if (!secondaryStepIds.has(stepId)) {
    throw new RangeError(`${stepId} is not a secondary robustness step.`);
  }

  return stepId as SecondaryRobustnessStepId;
};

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

const createResult = (input: {
  readonly scenarioStepId: SecondaryRobustnessStepId;
  readonly supported: boolean;
  readonly unsupportedReason?: string;
  readonly signals: readonly Signal[];
  readonly signalClusters?: readonly SignalCluster[];
  readonly dataQualityStatuses?: readonly DataQualityStatus[];
  readonly degradedModeEvents?: readonly DegradedModeEvent[];
  readonly actionLedgerEntries?: readonly ActionLedgerEntry[];
  readonly streamEmissions: readonly MockStreamEmission[];
}): SecondaryRobustnessInjectionResult => {
  const signalClusters = input.signalClusters ?? [];
  const dataQualityStatuses = input.dataQualityStatuses ?? [];
  const degradedModeEvents = input.degradedModeEvents ?? [];
  const actionLedgerEntries = input.actionLedgerEntries ?? [];

  return Object.freeze({
    scenarioStepId: input.scenarioStepId,
    supported: input.supported,
    ...(input.unsupportedReason ? { unsupportedReason: input.unsupportedReason } : {}),
    mainTimelineMutation: false as const,
    signals: cloneFixtures(input.signals),
    signalClusters: cloneFixtures(signalClusters),
    dataQualityStatuses: cloneFixtures(dataQualityStatuses),
    degradedModeEvents: cloneFixtures(degradedModeEvents),
    actionLedgerEntries: cloneFixtures(actionLedgerEntries),
    objectRefs: uniqueRefs([
      ...fixtureRefs("Signal", input.signals.map((signal) => signal.id)),
      ...fixtureRefs("SignalCluster", signalClusters.map((cluster) => cluster.id)),
      ...fixtureRefs("DataQualityStatus", dataQualityStatuses.map((status) => status.id)),
      ...fixtureRefs("DegradedModeEvent", degradedModeEvents.map((event) => event.id)),
      ...fixtureRefs("ActionLedgerEntry", actionLedgerEntries.map((entry) => entry.id))
    ]),
    streamEmissions: input.streamEmissions,
    synthetic: true as const
  });
};

export const injectSecondaryRobustnessStep = (stepId: string): SecondaryRobustnessInjectionResult => {
  const scenarioStepId = assertSecondaryRobustnessStepId(stepId);

  switch (scenarioStepId) {
    case "step_r01_duplicate_social_downweight":
      return createResult({
        scenarioStepId,
        supported: true,
        signals: signalsByIds(["sig_r01_social_duplicate_001"]),
        signalClusters: signalClustersByIds(["clu_g10_duplicate_001"]),
        dataQualityStatuses: dataQualityStatusesByIds(["dqs_r01_duplicate_social_001"]),
        streamEmissions: emitCitizenSocialStream(scenarioStepId)
      });
    case "step_r02_low_location_confidence":
      return createResult({
        scenarioStepId,
        supported: true,
        signals: signalsByIds(["sig_r02_low_location_001"]),
        dataQualityStatuses: dataQualityStatusesByIds(["dqs_r02_low_location_001"]),
        streamEmissions: emitCitizenSocialStream(scenarioStepId)
      });
    case "step_r03_rate_limit_fallback": {
      const signals = signalsByIds(["sig_r03_traffic_rate_limit_001"]);
      const dataQualityStatuses = dataQualityStatusesByIds(["dqs_r03_rate_limit_001"]);
      const degradedModeEvents = degradedModeEventsByIds(["deg_r03_rate_limit_001"]);
      const actionLedgerEntries = actionLedgerEntriesByIds(["act_rate_limit_fallback_001"]);
      const supported = signals.length > 0 && dataQualityStatuses.length > 0 && degradedModeEvents.length > 0;

      return createResult({
        scenarioStepId,
        supported,
        ...(supported
          ? {}
          : {
              unsupportedReason:
                "step_r03_rate_limit_fallback lacks complete fixture-backed signal/data-quality/degraded-mode support."
            }),
        signals,
        dataQualityStatuses,
        degradedModeEvents,
        actionLedgerEntries,
        streamEmissions: supported ? emitTrafficStream(scenarioStepId) : []
      });
    }
  }
};
