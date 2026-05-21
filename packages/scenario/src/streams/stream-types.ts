import {
  createObjectRef,
  type ActionLedgerEntry,
  type DataQualityStatus,
  type DegradedModeEvent,
  type FieldVerificationReport,
  type FieldVerificationTask,
  type ObjectRef,
  type ObjectRefType,
  type PrefixedId,
  type Resource,
  type ResourceInventorySnapshot,
  type ResponderStatusUpdate,
  type Signal,
  type SignalCluster,
  type SignalSource,
  type Zone,
  type ZoneRiskProfile
} from "@drainguard/contracts";
import { actionLedgerFixtures } from "../fixtures/action-ledger.js";
import { dataQualityStatusFixtures, degradedModeEventFixtures } from "../fixtures/degraded-data-quality.js";
import { canonicalScenarioRun } from "../fixtures/scenario-run.js";
import { signalClusterFixtures } from "../fixtures/signal-clusters.js";
import { signalFixtures } from "../fixtures/signals.js";
import { fieldVerificationReportFixtures, fieldVerificationTaskFixtures, responderStatusUpdateFixtures } from "../fixtures/verification.js";
import { resourceFixtures, resourceInventorySnapshots } from "../fixtures/resources.js";
import { zoneRiskProfileFixtures, zoneFixtures } from "../fixtures/zones.js";

export type MockStreamEmitterId =
  | "citizen_social"
  | "weather"
  | "traffic"
  | "field_utility"
  | "vulnerability_resource";

export interface MockStreamSourceProvenance {
  readonly source: SignalSource;
  readonly objectRefs: readonly ObjectRef[];
  readonly note: string;
}

export interface MockStreamEmission {
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly streamId: MockStreamEmitterId;
  readonly sources: readonly SignalSource[];
  readonly syntheticDataLabel: string;
  readonly signals: readonly Signal[];
  readonly signalClusters: readonly SignalCluster[];
  readonly dataQualityStatuses: readonly DataQualityStatus[];
  readonly degradedModeEvents: readonly DegradedModeEvent[];
  readonly actionLedgerEntries: readonly ActionLedgerEntry[];
  readonly fieldVerificationTasks: readonly FieldVerificationTask[];
  readonly fieldVerificationReports: readonly FieldVerificationReport[];
  readonly responderStatusUpdates: readonly ResponderStatusUpdate[];
  readonly zones: readonly Zone[];
  readonly zoneRiskProfiles: readonly ZoneRiskProfile[];
  readonly resources: readonly Resource[];
  readonly resourceInventorySnapshots: readonly ResourceInventorySnapshot[];
  readonly objectRefs: readonly ObjectRef[];
  readonly fallbackRefs: readonly ObjectRef[];
  readonly sourceProvenance: readonly MockStreamSourceProvenance[];
  readonly synthetic: true;
}

export interface CreateMockStreamEmissionInput {
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly streamId: MockStreamEmitterId;
  readonly signals?: readonly Signal[];
  readonly signalClusters?: readonly SignalCluster[];
  readonly dataQualityStatuses?: readonly DataQualityStatus[];
  readonly degradedModeEvents?: readonly DegradedModeEvent[];
  readonly actionLedgerEntries?: readonly ActionLedgerEntry[];
  readonly fieldVerificationTasks?: readonly FieldVerificationTask[];
  readonly fieldVerificationReports?: readonly FieldVerificationReport[];
  readonly responderStatusUpdates?: readonly ResponderStatusUpdate[];
  readonly zones?: readonly Zone[];
  readonly zoneRiskProfiles?: readonly ZoneRiskProfile[];
  readonly resources?: readonly Resource[];
  readonly resourceInventorySnapshots?: readonly ResourceInventorySnapshot[];
  readonly fallbackRefs?: readonly ObjectRef[];
  readonly sourceProvenance?: readonly MockStreamSourceProvenance[];
}

const freezeDeep = <T>(value: T): T => {
  if (typeof value !== "object" || value === null) {
    return value;
  }

  for (const key of Object.keys(value as Record<string, unknown>)) {
    freezeDeep((value as Record<string, unknown>)[key]);
  }

  return Object.freeze(value);
};

export const cloneFixture = <T>(value: T): T => freezeDeep(JSON.parse(JSON.stringify(value)) as T);

export const cloneFixtures = <T>(values: readonly T[]): readonly T[] =>
  Object.freeze(values.map((value) => cloneFixture(value)));

const unique = <T>(values: readonly T[]): readonly T[] => {
  const seen = new Set<T>();
  const uniqueValues: T[] = [];

  for (const value of values) {
    if (!seen.has(value)) {
      seen.add(value);
      uniqueValues.push(value);
    }
  }

  return Object.freeze(uniqueValues);
};

export const fixtureRefs = <TType extends ObjectRefType>(
  type: TType,
  ids: readonly string[]
): readonly ObjectRef<TType>[] =>
  Object.freeze(ids.map((id) => freezeDeep(createObjectRef(type, id))));

const refsFromItems = <TType extends ObjectRefType, TItem extends { readonly id: string }>(
  type: TType,
  items: readonly TItem[]
): readonly ObjectRef<TType>[] => fixtureRefs(type, items.map((item) => item.id));

const refsBySource = (signals: readonly Signal[]): readonly MockStreamSourceProvenance[] => {
  const grouped = new Map<SignalSource, Signal[]>();

  for (const signal of signals) {
    grouped.set(signal.source, [...(grouped.get(signal.source) ?? []), signal]);
  }

  return Object.freeze(
    [...grouped.entries()].map(([source, sourceSignals]) =>
      freezeDeep({
        source,
        objectRefs: refsFromItems("Signal", sourceSignals),
        note: `Fixture-backed ${source} stream contribution.`
      })
    )
  );
};

export const createMockStreamEmission = (input: CreateMockStreamEmissionInput): MockStreamEmission => {
  const signals = cloneFixtures(input.signals ?? []);
  const signalClusters = cloneFixtures(input.signalClusters ?? []);
  const dataQualityStatuses = cloneFixtures(input.dataQualityStatuses ?? []);
  const degradedModeEvents = cloneFixtures(input.degradedModeEvents ?? []);
  const actionLedgerEntries = cloneFixtures(input.actionLedgerEntries ?? []);
  const fieldVerificationTasks = cloneFixtures(input.fieldVerificationTasks ?? []);
  const fieldVerificationReports = cloneFixtures(input.fieldVerificationReports ?? []);
  const responderStatusUpdates = cloneFixtures(input.responderStatusUpdates ?? []);
  const zones = cloneFixtures(input.zones ?? []);
  const zoneRiskProfiles = cloneFixtures(input.zoneRiskProfiles ?? []);
  const resources = cloneFixtures(input.resources ?? []);
  const resourceInventorySnapshots = cloneFixtures(input.resourceInventorySnapshots ?? []);
  const sourceProvenance = cloneFixtures(input.sourceProvenance ?? refsBySource(signals));
  const objectRefs = Object.freeze([
    ...refsFromItems("Signal", signals),
    ...refsFromItems("SignalCluster", signalClusters),
    ...refsFromItems("DataQualityStatus", dataQualityStatuses),
    ...refsFromItems("DegradedModeEvent", degradedModeEvents),
    ...refsFromItems("ActionLedgerEntry", actionLedgerEntries),
    ...refsFromItems("FieldVerificationTask", fieldVerificationTasks),
    ...refsFromItems("FieldVerificationReport", fieldVerificationReports),
    ...refsFromItems("ResponderStatusUpdate", responderStatusUpdates),
    ...refsFromItems("Zone", zones),
    ...refsFromItems("ZoneRiskProfile", zoneRiskProfiles),
    ...refsFromItems("Resource", resources),
    ...refsFromItems("ResourceInventorySnapshot", resourceInventorySnapshots)
  ]);

  return freezeDeep({
    scenarioRunId: canonicalScenarioRun.id,
    scenarioStepId: input.scenarioStepId,
    streamId: input.streamId,
    sources: unique(signals.map((signal) => signal.source)),
    syntheticDataLabel: canonicalScenarioRun.syntheticDataLabel,
    signals,
    signalClusters,
    dataQualityStatuses,
    degradedModeEvents,
    actionLedgerEntries,
    fieldVerificationTasks,
    fieldVerificationReports,
    responderStatusUpdates,
    zones,
    zoneRiskProfiles,
    resources,
    resourceInventorySnapshots,
    objectRefs,
    fallbackRefs: cloneFixtures(input.fallbackRefs ?? []),
    sourceProvenance,
    synthetic: true as const
  });
};

const itemsByIds = <T extends { readonly id: string }>(
  items: readonly T[],
  ids: readonly string[],
  fixtureLabel: string
): readonly T[] => {
  const itemById = new Map(items.map((item) => [item.id, item] as const));

  return Object.freeze(
    ids.map((id) => {
      const item = itemById.get(id);
      if (!item) {
        throw new RangeError(`Missing DrainGuard ${fixtureLabel} fixture id: ${id}`);
      }

      return item;
    })
  );
};

export const signalsByIds = (ids: readonly string[]): readonly Signal[] =>
  itemsByIds(signalFixtures as readonly Signal[], ids, "Signal");

export const signalClustersByIds = (ids: readonly string[]): readonly SignalCluster[] =>
  itemsByIds(signalClusterFixtures as readonly SignalCluster[], ids, "SignalCluster");

export const dataQualityStatusesByIds = (ids: readonly string[]): readonly DataQualityStatus[] =>
  itemsByIds(dataQualityStatusFixtures as readonly DataQualityStatus[], ids, "DataQualityStatus");

export const degradedModeEventsByIds = (ids: readonly string[]): readonly DegradedModeEvent[] =>
  itemsByIds(degradedModeEventFixtures as readonly DegradedModeEvent[], ids, "DegradedModeEvent");

export const actionLedgerEntriesByIds = (ids: readonly string[]): readonly ActionLedgerEntry[] =>
  itemsByIds(actionLedgerFixtures as readonly ActionLedgerEntry[], ids, "ActionLedgerEntry");

export const fieldVerificationTasksByIds = (ids: readonly string[]): readonly FieldVerificationTask[] =>
  itemsByIds(fieldVerificationTaskFixtures as readonly FieldVerificationTask[], ids, "FieldVerificationTask");

export const fieldVerificationReportsByIds = (ids: readonly string[]): readonly FieldVerificationReport[] =>
  itemsByIds(fieldVerificationReportFixtures as readonly FieldVerificationReport[], ids, "FieldVerificationReport");

export const responderStatusUpdatesByIds = (ids: readonly string[]): readonly ResponderStatusUpdate[] =>
  itemsByIds(responderStatusUpdateFixtures as readonly ResponderStatusUpdate[], ids, "ResponderStatusUpdate");

export const zonesByIds = (ids: readonly string[]): readonly Zone[] =>
  itemsByIds(zoneFixtures as readonly Zone[], ids, "Zone");

export const zoneRiskProfilesByIds = (ids: readonly string[]): readonly ZoneRiskProfile[] =>
  itemsByIds(zoneRiskProfileFixtures as readonly ZoneRiskProfile[], ids, "ZoneRiskProfile");

export const resourcesByIds = (ids: readonly string[]): readonly Resource[] =>
  itemsByIds(resourceFixtures as readonly Resource[], ids, "Resource");

export const resourceInventorySnapshotsByIds = (ids: readonly string[]): readonly ResourceInventorySnapshot[] =>
  itemsByIds(resourceInventorySnapshots as readonly ResourceInventorySnapshot[], ids, "ResourceInventorySnapshot");
