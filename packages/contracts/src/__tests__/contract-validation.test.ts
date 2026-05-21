import {
  ACTION_TYPES,
  AGENT_NAMES,
  AGENT_OUTPUT_TYPES,
  ALERT_STATUSES,
  CRISIS_TYPES,
  CONFIDENCE_BANDS,
  ID_PREFIXES,
  INCIDENT_STATUSES,
  RESOURCE_TYPES,
  SCENARIO_EVENT_TYPES,
  SIGNAL_SOURCES,
  STAKEHOLDER_TYPES,
  assertIdForType,
  assertScore,
  assertUtcTimestamp,
  createObjectRef,
  getConfidenceLabel,
  getSeverityLevel,
  getSourceCredibilityLabel,
  isAgentOutputType,
  isCrisisType,
  parseAgentName,
  parseSignalSource,
  toSourceDataQualityScore
} from "../index.js";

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

const assertDeepEqual = (actual: readonly unknown[], expected: readonly unknown[], message: string): void => {
  assertEqual(JSON.stringify(actual), JSON.stringify(expected), message);
};

const assertThrows = (fn: () => unknown, message: string): void => {
  let didThrow = false;

  try {
    fn();
  } catch {
    didThrow = true;
  }

  assert(didThrow, message);
};

assertDeepEqual(CRISIS_TYPES, ["urban_flood", "water_main_burst", "heat_emergency", "unknown"], "crisis types match data contract");
assertDeepEqual(
  SIGNAL_SOURCES,
  [
    "citizen_social",
    "weather_feed",
    "traffic_feed",
    "field_responder",
    "utility_report",
    "vulnerability_profile",
    "drain_risk_map",
    "resource_inventory",
    "scenario_control",
    "optional_real_weather"
  ],
  "signal sources match data contract"
);
assertDeepEqual(RESOURCE_TYPES, ["rescue_team", "medical_outreach", "traffic_police", "utility_crew", "water_tanker"], "resource types match data contract");
assertDeepEqual(
  STAKEHOLDER_TYPES,
  ["public", "traffic_police", "rescue_team", "health_hospital", "water_utility", "command_center", "field_responder", "media_summary"],
  "stakeholder types match data contract"
);
assertDeepEqual(
  ACTION_TYPES,
  [
    "traffic_reroute",
    "responder_dispatch",
    "hospital_prepare",
    "utility_ticket",
    "public_alert_draft",
    "resource_release",
    "resource_reallocation",
    "verification_task",
    "alert_correction",
    "degraded_mode_fallback"
  ],
  "action types match data contract"
);
assertDeepEqual(
  INCIDENT_STATUSES,
  ["detected", "classified", "action_proposed", "dispatched", "awaiting_verification", "verified", "reclassified_or_confirmed", "recovering", "resolved"],
  "incident statuses match data contract"
);
assertDeepEqual(
  ALERT_STATUSES,
  ["drafted", "awaiting_approval", "approved_for_simulation", "simulated_sent", "narrowed", "corrected", "retracted", "superseded"],
  "alert statuses match data contract"
);
assertDeepEqual(
  SCENARIO_EVENT_TYPES,
  [
    "scenario_started",
    "signal_emitted",
    "signals_clustered",
    "incident_detected",
    "classification_updated",
    "severity_assessed",
    "allocation_proposed",
    "allocation_selected",
    "alert_drafted",
    "stakeholder_message_drafted",
    "verification_task_created",
    "responder_status_updated",
    "verification_report_submitted",
    "incident_reclassified",
    "resource_reallocated",
    "degraded_mode_triggered",
    "simulation_updated",
    "baseline_compared",
    "scenario_completed"
  ],
  "scenario event types match data contract"
);
assertDeepEqual(
  AGENT_NAMES,
  ["signal_fusion", "classification_confidence", "severity_evolution", "resource_allocation", "communication_alerting", "verification_recovery_robustness"],
  "agent names match data contract"
);
assertDeepEqual(
  AGENT_OUTPUT_TYPES,
  ["signal_fusion", "classification", "severity", "allocation", "alert_sequence", "verification_task", "recovery", "degraded_mode", "simulation", "baseline"],
  "agent output types match data contract"
);

assert(isCrisisType("urban_flood"), "valid crisis type is accepted");
assert(!isCrisisType("flash_flood"), "unapproved crisis type is rejected");
assertEqual(parseSignalSource("citizen_social"), "citizen_social", "valid signal source parses");
assertThrows(() => parseSignalSource("clinic_call"), "clinic_call is rejected as a top-level signal source");
assertEqual(parseAgentName("signal_fusion"), "signal_fusion", "valid agent name parses");
assert(isAgentOutputType("signal_fusion"), "signal_fusion is available as an agent output type");

assertEqual(ID_PREFIXES.incident, "inc_", "incident id prefix matches data contract");
assertEqual(assertIdForType("inc_g10_water_001", "incident"), "inc_g10_water_001", "incident ids validate by prefix");
assertThrows(() => assertIdForType("sig_g10_water_001", "incident"), "wrong id prefix is rejected");
assertEqual(createObjectRef("Signal", "sig_g10_social_001").type, "Signal", "object refs keep canonical type");

assertEqual(assertUtcTimestamp("2026-05-17T09:04:20Z"), "2026-05-17T09:04:20Z", "UTC timestamp with Z is accepted");
assertThrows(() => assertUtcTimestamp("2026-05-17T09:04:20+05:00"), "offset timestamp is rejected");
assertThrows(() => assertUtcTimestamp("2026-02-31T09:04:20Z"), "invalid calendar timestamp is rejected");

assertEqual(assertScore(0), 0, "score lower bound accepted");
assertEqual(assertScore(100), 100, "score upper bound accepted");
assertThrows(() => assertScore(101), "score above 100 is rejected");
assertThrows(() => assertScore(40.5), "non-integer score is rejected");

assertEqual(getConfidenceLabel(49), "possible", "confidence 49 is possible");
assertEqual(getConfidenceLabel(50), "probable", "confidence 50 is probable");
assertEqual(getConfidenceLabel(75), "likely", "confidence 75 is likely");
assertEqual(getConfidenceLabel(90), "confirmed", "confidence 90 is confirmed");
assertEqual(CONFIDENCE_BANDS.confirmed.min, 90, "confirmed confidence band starts at 90");

assertEqual(getSeverityLevel(24), "low", "severity 24 is low");
assertEqual(getSeverityLevel(25), "guarded", "severity 25 is guarded");
assertEqual(getSeverityLevel(50), "high", "severity 50 is high");
assertEqual(getSeverityLevel(75), "critical", "severity 75 is critical");

assertEqual(getSourceCredibilityLabel(39), "low", "source credibility 39 is low");
assertEqual(getSourceCredibilityLabel(40), "moderate", "source credibility 40 is moderate");
assertEqual(getSourceCredibilityLabel(70), "high", "source credibility 70 is high");
assertEqual(getSourceCredibilityLabel(90), "verified", "source credibility 90 is verified");
assertEqual(toSourceDataQualityScore(-35), 65, "source data quality score applies confidence impact");
assertEqual(toSourceDataQualityScore(30), 100, "source data quality score clamps above 100");
