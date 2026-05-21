import type { SignalCluster } from "@drainguard/contracts";

export const signalClusterFixtures = [
  {
    id: "clu_g10_water_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_004_traffic_spike",
    createdAt: "2026-05-17T09:00:23Z",
    updatedAt: "2026-05-17T09:01:00Z",
    primaryZoneId: "zone_g10_service_road",
    topic: "g10_water_accumulation",
    signalIds: ["sig_g10_social_001", "sig_g10_social_002", "sig_g10_social_003", "sig_weather_rain_001", "sig_traffic_g10_001"],
    sourceCounts: {
      citizen_social: 3,
      weather_feed: 1,
      traffic_feed: 1
    },
    crisisTypeHints: ["urban_flood"],
    firstObservedAt: "2026-05-17T09:00:00Z",
    lastObservedAt: "2026-05-17T09:00:58Z",
    mentionVelocityPerMinute: 2.4,
    duplicateCount: 1,
    contradictionLevelScore: 10,
    confidenceContributionScore: 70,
    synthetic: true,
    relatedIncidentId: "inc_g10_water_001",
    summary: "Synthetic G-10 water reports cluster with rainfall and traffic support.",
    dataQualityFlags: ["synthetic", "duplicate_downweighted"],
    suspicionFlags: ["duplicate_text"],
    misinformationRiskScore: 18
  },
  {
    id: "clu_heat_zone_h_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_006_heat_escalation",
    createdAt: "2026-05-17T09:01:20Z",
    updatedAt: "2026-05-17T09:01:43Z",
    primaryZoneId: "zone_h_synthetic_heat",
    topic: "heat_stress_zone_h",
    signalIds: ["sig_heat_clinic_001", "sig_heat_index_001", "sig_heat_vulnerability_001"],
    sourceCounts: {
      citizen_social: 1,
      weather_feed: 1,
      vulnerability_profile: 1
    },
    crisisTypeHints: ["heat_emergency"],
    firstObservedAt: "2026-05-17T09:01:18Z",
    lastObservedAt: "2026-05-17T09:01:38Z",
    mentionVelocityPerMinute: 1.2,
    duplicateCount: 0,
    contradictionLevelScore: 4,
    confidenceContributionScore: 80,
    synthetic: true,
    relatedIncidentId: "inc_heat_zone_h_001",
    summary: "Clinic/call subtype is corroborated by heat index and aggregate vulnerability."
  },
  {
    id: "clu_g10_duplicate_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_r01_duplicate_social_downweight",
    createdAt: "2026-05-17T09:05:05Z",
    updatedAt: "2026-05-17T09:05:08Z",
    primaryZoneId: "zone_g10_service_road",
    topic: "g10_duplicate_social_downweight",
    signalIds: ["sig_g10_social_001", "sig_r01_social_duplicate_001"],
    sourceCounts: {
      citizen_social: 2
    },
    crisisTypeHints: ["urban_flood"],
    firstObservedAt: "2026-05-17T09:00:00Z",
    lastObservedAt: "2026-05-17T09:05:00Z",
    mentionVelocityPerMinute: 3.1,
    duplicateCount: 1,
    contradictionLevelScore: 15,
    confidenceContributionScore: 38,
    synthetic: true,
    relatedIncidentId: "inc_g10_water_001",
    summary: "Evidence-only duplicate cluster for downweight robustness.",
    dataQualityFlags: ["synthetic", "duplicate_downweighted"],
    suspicionFlags: ["duplicate_text"],
    misinformationRiskScore: 35
  }
] as const satisfies readonly SignalCluster[];
