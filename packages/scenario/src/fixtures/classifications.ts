import type { CrisisClassification } from "@drainguard/contracts";

export const waterClassificationHistory = [
  {
    id: "cls_g10_water_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_003_rainfall_support",
    incidentId: "inc_g10_water_001",
    createdAt: "2026-05-17T09:00:42Z",
    primaryType: "urban_flood",
    primaryConfidenceScore: 70,
    primaryConfidenceLabel: "probable",
    hypotheses: [
      {
        type: "urban_flood",
        confidenceScore: 70,
        confidenceLabel: "probable",
        supportingSignalIds: ["sig_g10_social_001", "sig_g10_social_002", "sig_weather_rain_001"],
        contradictingSignalIds: [],
        responseImplication: "Prepare cautious traffic and rescue posture while preserving uncertainty."
      },
      {
        type: "water_main_burst",
        confidenceScore: 30,
        confidenceLabel: "possible",
        supportingSignalIds: [],
        contradictingSignalIds: ["sig_weather_rain_001"],
        responseImplication: "Keep as a competing cause until utility or field evidence appears."
      }
    ],
    needsVerification: true,
    supportingSignalIds: ["sig_g10_social_001", "sig_g10_social_002", "sig_weather_rain_001"],
    contradictingSignalIds: [],
    rationale: "Multiple water reports and heavy rainfall make urban flooding probable, but the source is not verified.",
    synthetic: true,
    agentTraceEventId: "trace_classification_initial_001"
  },
  {
    id: "cls_g10_water_002",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_007_utility_clue",
    incidentId: "inc_g10_water_001",
    createdAt: "2026-05-17T09:02:42Z",
    primaryType: "urban_flood",
    primaryConfidenceScore: 68,
    primaryConfidenceLabel: "probable",
    hypotheses: [
      {
        type: "urban_flood",
        confidenceScore: 68,
        confidenceLabel: "probable",
        supportingSignalIds: ["sig_g10_social_001", "sig_g10_social_002", "sig_weather_rain_001", "sig_traffic_g10_001"],
        contradictingSignalIds: ["sig_utility_leak_001"],
        responseImplication: "Keep flood alert drafting cautious and avoid overcommitting resources until verification."
      },
      {
        type: "water_main_burst",
        confidenceScore: 64,
        confidenceLabel: "probable",
        supportingSignalIds: ["sig_utility_leak_001", "sig_traffic_g10_001"],
        contradictingSignalIds: ["sig_weather_rain_001"],
        responseImplication: "Prepare utility response and request mobile field verification."
      }
    ],
    needsVerification: true,
    supportingSignalIds: ["sig_g10_social_001", "sig_weather_rain_001", "sig_traffic_g10_001"],
    contradictingSignalIds: ["sig_utility_leak_001"],
    rationale: "Rain and social evidence still support flooding, but the utility clue makes water-main burst a strong competing hypothesis.",
    synthetic: true,
    previousClassificationId: "cls_g10_water_001",
    verificationTaskId: "task_verify_g10_water_001",
    agentTraceEventId: "trace_verify_request_001"
  },
  {
    id: "cls_g10_water_003",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_008_mobile_verification",
    incidentId: "inc_g10_water_001",
    createdAt: "2026-05-17T09:03:20Z",
    primaryType: "water_main_burst",
    primaryConfidenceScore: 90,
    primaryConfidenceLabel: "confirmed",
    hypotheses: [
      {
        type: "urban_flood",
        confidenceScore: 42,
        confidenceLabel: "possible",
        supportingSignalIds: ["sig_weather_rain_001", "sig_g10_social_001"],
        contradictingSignalIds: ["sig_utility_leak_001", "sig_field_verify_001"],
        responseImplication: "Narrow flood framing; keep traffic caution only where water still affects the road."
      },
      {
        type: "water_main_burst",
        confidenceScore: 90,
        confidenceLabel: "confirmed",
        supportingSignalIds: ["sig_utility_leak_001", "sig_field_verify_001"],
        contradictingSignalIds: [],
        responseImplication: "Make utility repair primary and release unnecessary flood-oriented rescue capacity in later allocation fixtures."
      }
    ],
    needsVerification: false,
    supportingSignalIds: ["sig_utility_leak_001", "sig_field_verify_001"],
    contradictingSignalIds: ["sig_weather_rain_001"],
    rationale: "Accepted synthetic field verification reports shallow localized water and visible pipe leakage, correcting the wider flood hypothesis.",
    synthetic: true,
    previousClassificationId: "cls_g10_water_002",
    verificationTaskId: "task_verify_g10_water_001",
    agentTraceEventId: "trace_recovery_001"
  }
] as const satisfies readonly CrisisClassification[];

export const heatClassificationHistory = [
  {
    id: "cls_heat_zone_h_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_005_heat_signal",
    incidentId: "inc_heat_zone_h_001",
    createdAt: "2026-05-17T09:01:22Z",
    primaryType: "heat_emergency",
    primaryConfidenceScore: 42,
    primaryConfidenceLabel: "possible",
    hypotheses: [
      {
        type: "heat_emergency",
        confidenceScore: 42,
        confidenceLabel: "possible",
        supportingSignalIds: ["sig_heat_clinic_001"],
        contradictingSignalIds: [],
        responseImplication: "Monitor and look for corroborating heat index or vulnerability evidence."
      }
    ],
    needsVerification: false,
    supportingSignalIds: ["sig_heat_clinic_001"],
    contradictingSignalIds: [],
    rationale: "Early aggregate clinic/call subtype suggests heat stress but should not over-escalate by itself.",
    synthetic: true
  },
  {
    id: "cls_heat_zone_h_002",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_006_heat_escalation",
    incidentId: "inc_heat_zone_h_001",
    createdAt: "2026-05-17T09:01:44Z",
    primaryType: "heat_emergency",
    primaryConfidenceScore: 80,
    primaryConfidenceLabel: "likely",
    hypotheses: [
      {
        type: "heat_emergency",
        confidenceScore: 80,
        confidenceLabel: "likely",
        supportingSignalIds: ["sig_heat_clinic_001", "sig_heat_index_001", "sig_heat_vulnerability_001"],
        contradictingSignalIds: [],
        responseImplication: "Protect medical outreach and water/cooling support during resource allocation."
      }
    ],
    needsVerification: false,
    supportingSignalIds: ["sig_heat_clinic_001", "sig_heat_index_001", "sig_heat_vulnerability_001"],
    contradictingSignalIds: [],
    rationale: "Heat index and aggregate vulnerability corroborate the early clinic/call subtype signal.",
    synthetic: true,
    previousClassificationId: "cls_heat_zone_h_001",
    agentTraceEventId: "trace_heat_escalation_001"
  }
] as const satisfies readonly CrisisClassification[];

export const classificationFixtures = [...waterClassificationHistory, ...heatClassificationHistory] as const satisfies readonly CrisisClassification[];
