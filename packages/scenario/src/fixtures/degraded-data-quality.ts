import type { DataQualityStatus, DegradedModeEvent } from "@drainguard/contracts";

export const degradedModeEventFixtures = [
  {
    id: "deg_traffic_stale_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_009_traffic_stale",
    createdAt: "2026-05-17T09:03:50Z",
    source: "traffic_feed",
    eventType: "stale_data",
    affectedSignalIds: ["sig_traffic_stale_001"],
    severity: "warning",
    fallbackMode: "conservative_alerting",
    confidenceImpactScore: -12,
    userVisibleMessage: "Traffic feed stale. Using cached traffic plus field verification for conservative alert sequencing.",
    traceEventId: "trace_degraded_traffic_001",
    synthetic: true,
    relatedIncidentIds: ["inc_g10_water_001"],
    actionLedgerEntryId: "act_degraded_fallback_001"
  },
  {
    id: "deg_r03_rate_limit_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_r03_rate_limit_fallback",
    createdAt: "2026-05-17T09:05:42Z",
    source: "traffic_feed",
    eventType: "rate_limited",
    affectedSignalIds: ["sig_r03_traffic_rate_limit_001"],
    severity: "warning",
    fallbackMode: "manual_escalation",
    confidenceImpactScore: -20,
    userVisibleMessage: "Traffic source is rate-limited in this fixture. Manual escalation and cached context are recommended.",
    traceEventId: "trace_rate_limit_fallback_001",
    synthetic: true,
    relatedIncidentIds: ["inc_g10_water_001"],
    actionLedgerEntryId: "act_rate_limit_fallback_001"
  }
] as const satisfies readonly DegradedModeEvent[];

export const dataQualityStatusFixtures = [
  {
    id: "dqs_traffic_stale_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_009_traffic_stale",
    source: "traffic_feed",
    status: "stale",
    affectedSignalIds: ["sig_traffic_stale_001"],
    confidenceImpactScore: -12,
    sourceDataQualityScore: 88,
    fallbackMode: "conservative_alerting",
    userVisibleMessage: "Traffic source quality reduced; alert sequencing should stay conservative.",
    traceEventId: "trace_degraded_traffic_001",
    synthetic: true
  },
  {
    id: "dqs_r01_duplicate_social_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_r01_duplicate_social_downweight",
    source: "citizen_social",
    status: "duplicate",
    affectedSignalIds: ["sig_r01_social_duplicate_001", "sig_g10_social_001"],
    confidenceImpactScore: -35,
    sourceDataQualityScore: 65,
    fallbackMode: "downweight_duplicates",
    userVisibleMessage: "Duplicate synthetic report downweighted so confidence is not inflated.",
    traceEventId: "trace_duplicate_downweight_001",
    synthetic: true
  },
  {
    id: "dqs_r02_low_location_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_r02_low_location_confidence",
    source: "citizen_social",
    status: "low_confidence_location",
    affectedSignalIds: ["sig_r02_low_location_001"],
    confidenceImpactScore: -28,
    sourceDataQualityScore: 72,
    fallbackMode: "field_reports",
    userVisibleMessage: "Low location confidence caps classification impact and supports verification guidance.",
    traceEventId: "trace_low_location_001",
    synthetic: true
  },
  {
    id: "dqs_r03_rate_limit_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_r03_rate_limit_fallback",
    source: "traffic_feed",
    status: "rate_limited",
    affectedSignalIds: ["sig_r03_traffic_rate_limit_001"],
    confidenceImpactScore: -20,
    sourceDataQualityScore: 80,
    fallbackMode: "manual_escalation",
    userVisibleMessage: "Rate-limited traffic fixture uses cached context and manual escalation guidance.",
    traceEventId: "trace_rate_limit_fallback_001",
    synthetic: true
  }
] as const satisfies readonly DataQualityStatus[];
