import { SIGNAL_SOURCES, type Signal, type SignalSource } from "@drainguard/contracts";
import {
  canonicalScenarioStepIds,
  fullScenarioFixtureSet,
  signalFixtures
} from "../../index.js";
import { emitCitizenSocialStream } from "../../streams/citizen-social-stream.js";
import { emitFieldUtilityStream } from "../../streams/field-utility-stream.js";
import {
  emitMockStreamStep,
  getMockStreamRegistryEntry,
  isMockStreamStepId,
  mockStreamRegistry,
  type MockStreamEmission
} from "../../streams/mock-stream-registry.js";
import { emitTrafficStream } from "../../streams/traffic-stream.js";
import { emitVulnerabilityResourceStream } from "../../streams/vulnerability-resource-stream.js";
import { signalsByIds } from "../../streams/stream-types.js";
import { emitWeatherStream } from "../../streams/weather-stream.js";

const assert = (condition: unknown, message: string): void => {
  if (!condition) {
    throw new Error(message);
  }
};

const assertEqual = <T>(actual: T, expected: T, message: string): void => {
  if (actual !== expected) {
    throw new Error(`${message}: expected ${String(expected)}, received ${String(actual)}`);
  }
};

const assertDeepEqual = (actual: unknown, expected: unknown, message: string): void => {
  const actualJson = JSON.stringify(actual);
  const expectedJson = JSON.stringify(expected);
  if (actualJson !== expectedJson) {
    throw new Error(`${message}: expected ${expectedJson}, received ${actualJson}`);
  }
};

const assertRangeError = (action: () => void, expectedMessage: string, message: string): void => {
  try {
    action();
  } catch (error) {
    assert(error instanceof RangeError, `${message}: expected RangeError`);
    assert(String((error as Error).message).includes(expectedMessage), `${message}: error message names the missing fixture id`);
    return;
  }

  throw new Error(`${message}: expected rejection`);
};

const signalsFrom = (emissions: readonly MockStreamEmission[]): readonly Signal[] =>
  emissions.flatMap((emission) => emission.signals);

const sourcesFrom = (emissions: readonly MockStreamEmission[]): Set<SignalSource> =>
  new Set(signalsFrom(emissions).map((signal) => signal.source));

const signalIdsFrom = (emissions: readonly MockStreamEmission[]): readonly string[] =>
  signalsFrom(emissions).map((signal) => signal.id);

const fixtureSignalById = (id: string): Signal | undefined =>
  (signalFixtures as readonly Signal[]).find((signal) => signal.id === id);

const assertAllSources = (
  emissions: readonly MockStreamEmission[],
  expectedSources: readonly SignalSource[],
  message: string
): void => {
  for (const signal of signalsFrom(emissions)) {
    assertDeepEqual([signal.source], expectedSources, `${message}: ${signal.id} uses the expected source`);
  }
};

const assertNoUnsafeText = (emissions: readonly MockStreamEmission[]): void => {
  const unsafePattern = /@[A-Za-z0-9_]{3,}|\+?\d[\d\s-]{9,}|house|home|flat|apartment/i;
  for (const signal of signalsFrom(emissions)) {
    assert(!unsafePattern.test(signal.textExcerpt ?? ""), `${signal.id} avoids personal text or exact homes`);
    assertEqual(signal.synthetic, true, `${signal.id} is synthetic`);
    assert(signal.dataQualityFlags.includes("synthetic"), `${signal.id} keeps synthetic data-quality label`);
  }
};

const fixtureJsonBefore = JSON.stringify(fullScenarioFixtureSet);

const citizenWater = emitCitizenSocialStream("step_001_social_water");
assertDeepEqual(signalIdsFrom(citizenWater), ["sig_g10_social_001"], "citizen stream emits first water report");
assertAllSources(citizenWater, ["citizen_social"], "citizen water stream");

const citizenCluster = emitCitizenSocialStream("step_002_social_cluster");
assertDeepEqual(
  signalIdsFrom(citizenCluster),
  ["sig_g10_social_002", "sig_g10_social_003"],
  "citizen stream emits clustered social reports"
);
assert(
  citizenCluster.some((emission) => emission.signalClusters.some((cluster) => cluster.id === "clu_g10_water_001")),
  "citizen stream exposes the G-10 social cluster ref"
);
assertAllSources(citizenCluster, ["citizen_social"], "citizen cluster stream");

const heatClinic = emitCitizenSocialStream("step_005_heat_signal");
assertDeepEqual(signalIdsFrom(heatClinic), ["sig_heat_clinic_001"], "citizen stream emits early heat clinic/call subtype");
const heatClinicSignal = signalsFrom(heatClinic)[0];
assertEqual(heatClinicSignal?.source, "citizen_social", "heat clinic signal remains citizen_social");
assertEqual(heatClinicSignal?.sourceLabel, "Synthetic clinic/call report", "heat clinic source label is preserved");
assertEqual(heatClinicSignal?.payload.signalSubtype, "clinic_call", "clinic_call remains a payload subtype");

const duplicateSocial = emitCitizenSocialStream("step_r01_duplicate_social_downweight");
assertDeepEqual(signalIdsFrom(duplicateSocial), ["sig_r01_social_duplicate_001"], "duplicate robustness social signal emits");
assert(
  duplicateSocial.some((emission) =>
    emission.dataQualityStatuses.some((status) => status.id === "dqs_r01_duplicate_social_001")
  ),
  "duplicate social stream preserves data-quality refs"
);

const lowLocation = emitCitizenSocialStream("step_r02_low_location_confidence");
assertDeepEqual(signalIdsFrom(lowLocation), ["sig_r02_low_location_001"], "low-location robustness social signal emits");
assert(
  lowLocation.some((emission) =>
    emission.dataQualityStatuses.some((status) => status.status === "low_confidence_location")
  ),
  "low-location social stream preserves low-confidence location status"
);

const rainfall = emitWeatherStream("step_003_rainfall_support");
assertDeepEqual(signalIdsFrom(rainfall), ["sig_weather_rain_001"], "weather stream emits offline rainfall support");
assertAllSources(rainfall, ["weather_feed"], "rainfall stream");
assert(!signalsFrom(rainfall).some((signal) => signal.optionalRealData), "weather stream does not enable optional real weather");

const heatWeather = emitWeatherStream("step_006_heat_escalation");
assertDeepEqual(signalIdsFrom(heatWeather), ["sig_heat_index_001"], "weather stream emits heat index under canonical heat step");
assertAllSources(heatWeather, ["weather_feed"], "heat-index weather stream");

const trafficSpike = emitTrafficStream("step_004_traffic_spike");
assertDeepEqual(signalIdsFrom(trafficSpike), ["sig_traffic_g10_001"], "traffic stream emits congestion spike");
assertAllSources(trafficSpike, ["traffic_feed"], "traffic spike stream");

const staleTraffic = emitTrafficStream("step_009_traffic_stale");
assertDeepEqual(signalIdsFrom(staleTraffic), ["sig_traffic_stale_001"], "traffic stream emits stale traffic signal");
assert(
  staleTraffic.some((emission) =>
    emission.dataQualityStatuses.some(
      (status) =>
        status.id === "dqs_traffic_stale_001" &&
        status.status === "stale" &&
        status.sourceDataQualityScore === 88 &&
        status.fallbackMode === "conservative_alerting"
    )
  ),
  "traffic stale stream emits source-quality fallback status"
);
assert(
  staleTraffic.some((emission) =>
    emission.degradedModeEvents.some(
      (event) => event.id === "deg_traffic_stale_001" && event.eventType === "stale_data"
    )
  ),
  "traffic stale stream emits degraded-mode event"
);
assert(
  staleTraffic.some((emission) =>
    emission.fallbackRefs.some((ref) => ref.type === "Signal" && ref.id === "sig_traffic_g10_001") &&
    emission.fallbackRefs.some((ref) => ref.type === "Signal" && ref.id === "sig_field_verify_001") &&
    emission.fallbackRefs.some((ref) => ref.type === "ActionLedgerEntry" && ref.id === "act_degraded_fallback_001")
  ),
  "traffic stale stream exposes cached traffic, field report, and fallback action refs"
);

const rateLimitTraffic = emitTrafficStream("step_r03_rate_limit_fallback");
assertDeepEqual(signalIdsFrom(rateLimitTraffic), ["sig_r03_traffic_rate_limit_001"], "traffic stream emits rate-limit fixture support");
assert(
  rateLimitTraffic.some((emission) =>
    emission.dataQualityStatuses.some((status) => status.status === "rate_limited") &&
    emission.degradedModeEvents.some((event) => event.eventType === "rate_limited") &&
    emission.fallbackRefs.some((ref) => ref.type === "ActionLedgerEntry" && ref.id === "act_rate_limit_fallback_001")
  ),
  "traffic rate-limit stream emits fixture-backed fallback evidence"
);

const utilityClue = emitFieldUtilityStream("step_007_utility_clue");
assertDeepEqual(signalIdsFrom(utilityClue), ["sig_utility_leak_001"], "field/utility stream emits utility clue");
assertAllSources(utilityClue, ["utility_report"], "utility clue stream");
assert(
  utilityClue.some((emission) => emission.fieldVerificationTasks.some((task) => task.id === "task_verify_g10_water_001")),
  "utility clue exposes verification task fixture without mobile UI"
);

const fieldVerification = emitFieldUtilityStream("step_008_mobile_verification");
assertDeepEqual(signalIdsFrom(fieldVerification), ["sig_field_verify_001"], "field/utility stream emits field responder evidence");
assertAllSources(fieldVerification, ["field_responder"], "field verification stream");
assert(
  fieldVerification.some((emission) =>
    emission.fieldVerificationReports.some((report) => report.id === "vr_g10_water_001") &&
    emission.responderStatusUpdates.some((update) => update.id === "rsu_submitted_001") &&
    !("mobileUi" in emission)
  ),
  "field responder stream exposes controlled verification fixtures without mobile UI"
);

const vulnerabilityResource = emitVulnerabilityResourceStream("step_006_heat_escalation");
assertDeepEqual(
  signalIdsFrom(vulnerabilityResource),
  ["sig_heat_vulnerability_001", "sig_drain_risk_001", "sig_resource_inventory_001"],
  "vulnerability/resource stream emits aggregate vulnerability, drain risk, and resource inventory signals"
);
assertDeepEqual(
  [...sourcesFrom(vulnerabilityResource)].sort(),
  ["drain_risk_map", "resource_inventory", "vulnerability_profile"],
  "vulnerability/resource stream preserves fifth-stream source provenance"
);
assert(
  vulnerabilityResource.some((emission) => emission.resourceInventorySnapshots.some((snapshot) => snapshot.id === "ris_step_006")),
  "vulnerability/resource stream exposes fixed resource-pool snapshot"
);
assert(
  vulnerabilityResource.some((emission) =>
    emission.zoneRiskProfiles.some((profile) => profile.id === "zrp_h_synthetic_heat") &&
    emission.zoneRiskProfiles.some((profile) => profile.id === "zrp_g10_service_road")
  ),
  "vulnerability/resource stream exposes heat vulnerability and drain-risk refs"
);

assertDeepEqual(
  mockStreamRegistry.map((entry) => entry.stepId),
  canonicalScenarioStepIds,
  "mock stream registry covers every canonical main and secondary step id exactly once"
);
assertEqual(
  new Set(mockStreamRegistry.map((entry) => entry.stepId)).size,
  canonicalScenarioStepIds.length,
  "registry has no duplicate scenario-step ids"
);
assertDeepEqual(
  getMockStreamRegistryEntry("step_006_heat_escalation").emitterIds,
  ["weather", "vulnerability_resource"],
  "heat escalation routes to multiple emitters under one canonical step id"
);
assertEqual(isMockStreamStepId("step_006_heat_escalation"), true, "known step id is accepted");
assertEqual(isMockStreamStepId("step_006_heat_index_duplicate"), false, "alternate heat step id is rejected");

let unknownStepRejected = false;
try {
  emitMockStreamStep("step_999_unknown");
} catch (error) {
  unknownStepRejected = error instanceof RangeError && String(error.message).includes("Unknown DrainGuard mock stream step id");
}
assert(unknownStepRejected, "registry rejects unknown step ids");

const heatEscalation = emitMockStreamStep("step_006_heat_escalation");
assertDeepEqual(
  signalIdsFrom(heatEscalation),
  ["sig_heat_index_001", "sig_heat_vulnerability_001", "sig_drain_risk_001", "sig_resource_inventory_001"],
  "registry emits multi-source heat escalation under one canonical step"
);
assert(
  signalsFrom(heatEscalation).every((signal) => signal.scenarioStepId === "step_006_heat_escalation"),
  "all heat escalation signals retain the canonical heat step id"
);

const allEmissions = canonicalScenarioStepIds.flatMap((stepId) => emitMockStreamStep(stepId));
const allSources = sourcesFrom(allEmissions);
for (const source of [
  "citizen_social",
  "weather_feed",
  "traffic_feed",
  "utility_report",
  "field_responder",
  "vulnerability_profile",
  "drain_risk_map",
  "resource_inventory"
] as const) {
  assert(allSources.has(source), `registry stream coverage includes ${source}`);
}
for (const source of allSources) {
  assert((SIGNAL_SOURCES as readonly string[]).includes(source), `${source} is an approved contract signal source`);
  assert(source !== ("clinic_call" as SignalSource), "clinic_call was not introduced as a top-level signal source");
  assert(source !== ("emergency_call" as SignalSource), "emergency_call was not introduced as a top-level signal source");
}

assertNoUnsafeText(allEmissions);

assertRangeError(
  () => signalsByIds(["sig_missing_fixture_probe"]),
  "sig_missing_fixture_probe",
  "stream fixture lookup rejects missing ids"
);

for (const signal of signalsFrom(allEmissions)) {
  assert(signal !== fixtureSignalById(signal.id), `${signal.id} is cloned instead of returning the mutable fixture source object`);
}
assertEqual(JSON.stringify(fullScenarioFixtureSet), fixtureJsonBefore, "mock stream emitters do not mutate fixture source objects");
