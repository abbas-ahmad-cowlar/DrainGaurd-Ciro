import type { SeverityAssessment } from "@drainguard/contracts";

export const severityFixtures = [
  {
    id: "sev_g10_water_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_004_traffic_spike",
    incidentId: "inc_g10_water_001",
    createdAt: "2026-05-17T09:01:02Z",
    severityScore: 62,
    severityLevel: "high",
    factors: {
      affectedPopulationScore: 56,
      urgencyScore: 70,
      vulnerabilityScore: 38,
      spreadRiskScore: 64,
      expectedDurationScore: 58,
      criticalInfrastructureScore: 68,
      confidenceAdjustmentScore: 70
    },
    affectedRadiusMeters: 850,
    affectedPopulationEstimate: 850,
    expectedDurationMinutes: 180,
    peakImpactAt: "2026-05-17T10:15:00Z",
    likelyEvolution: "Water accumulation may continue to disrupt the G-10 corridor until the source is verified.",
    uncertaintyRange: { low: 52, high: 70 },
    synthetic: true,
    agentTraceEventId: "trace_severity_water_001"
  },
  {
    id: "sev_g10_water_002",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_008_mobile_verification",
    incidentId: "inc_g10_water_001",
    createdAt: "2026-05-17T09:03:22Z",
    severityScore: 46,
    severityLevel: "guarded",
    factors: {
      affectedPopulationScore: 44,
      urgencyScore: 54,
      vulnerabilityScore: 30,
      spreadRiskScore: 36,
      expectedDurationScore: 52,
      criticalInfrastructureScore: 58,
      confidenceAdjustmentScore: 90
    },
    affectedRadiusMeters: 420,
    affectedPopulationEstimate: 420,
    expectedDurationMinutes: 150,
    peakImpactAt: "2026-05-17T09:50:00Z",
    likelyEvolution: "Localized water should remain operationally meaningful but narrower once utility repair is primary.",
    uncertaintyRange: { low: 38, high: 54 },
    synthetic: true,
    agentTraceEventId: "trace_recovery_001",
    previousSeverityAssessmentId: "sev_g10_water_001"
  },
  {
    id: "sev_heat_zone_h_001",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_006_heat_escalation",
    incidentId: "inc_heat_zone_h_001",
    createdAt: "2026-05-17T09:01:46Z",
    severityScore: 67,
    severityLevel: "high",
    factors: {
      affectedPopulationScore: 58,
      urgencyScore: 74,
      vulnerabilityScore: 84,
      spreadRiskScore: 48,
      expectedDurationScore: 60,
      criticalInfrastructureScore: 30,
      confidenceAdjustmentScore: 80
    },
    affectedRadiusMeters: 900,
    affectedPopulationEstimate: 1200,
    expectedDurationMinutes: 240,
    peakImpactAt: "2026-05-17T11:30:00Z",
    likelyEvolution: "Heat stress calls may increase over the next two hours without outreach and water support.",
    uncertaintyRange: { low: 58, high: 75 },
    synthetic: true,
    agentTraceEventId: "trace_severity_heat_001"
  }
] as const satisfies readonly SeverityAssessment[];
