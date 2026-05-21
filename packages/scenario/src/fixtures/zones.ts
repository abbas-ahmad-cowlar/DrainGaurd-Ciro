import type { Zone, ZoneRiskProfile } from "@drainguard/contracts";

export const zoneFixtures = [
  {
    id: "zone_g10_service_road",
    scenarioRunId: "sr_dg_demo_001",
    label: "G-10 service road water zone",
    zoneType: "water_incident",
    adjacentZoneIds: ["zone_g10_corridor", "zone_g10_low_risk"],
    approximateLocation: {
      label: "Synthetic G-10 service-road anchor",
      lat: 33.6844,
      lng: 73.0321,
      shape: "bounded corridor segment"
    },
    synthetic: true,
    riskProfileId: "zrp_g10_service_road",
    notes: "Approximate demo geography only; not an exact emergency or private location."
  },
  {
    id: "zone_h_synthetic_heat",
    scenarioRunId: "sr_dg_demo_001",
    label: "Synthetic heat-vulnerability zone H",
    zoneType: "heat_zone",
    adjacentZoneIds: ["zone_g10_corridor", "zone_command_center"],
    approximateLocation: {
      label: "Anonymized heat-zone anchor",
      lat: 33.6792,
      lng: 73.0258,
      shape: "aggregate neighborhood block"
    },
    synthetic: true,
    riskProfileId: "zrp_h_synthetic_heat",
    notes: "Aggregate synthetic vulnerability context only."
  },
  {
    id: "zone_utility_depot",
    scenarioRunId: "sr_dg_demo_001",
    label: "Synthetic utility crew origin",
    zoneType: "utility_origin",
    adjacentZoneIds: ["zone_g10_corridor", "zone_g10_service_road"],
    approximateLocation: {
      label: "Synthetic utility staging point",
      lat: 33.6811,
      lng: 73.039,
      shape: "staging point"
    },
    synthetic: true,
    riskProfileId: "zrp_utility_depot"
  },
  {
    id: "zone_command_center",
    scenarioRunId: "sr_dg_demo_001",
    label: "Synthetic command center context",
    zoneType: "command_context",
    adjacentZoneIds: ["zone_g10_corridor", "zone_h_synthetic_heat"],
    approximateLocation: {
      label: "Synthetic command context anchor",
      shape: "non-operational dashboard context"
    },
    synthetic: true,
    riskProfileId: "zrp_command_center"
  },
  {
    id: "zone_g10_corridor",
    scenarioRunId: "sr_dg_demo_001",
    label: "G-10 emergency corridor",
    zoneType: "corridor",
    adjacentZoneIds: ["zone_g10_service_road", "zone_h_synthetic_heat", "zone_utility_depot", "zone_command_center", "zone_g10_low_risk"],
    approximateLocation: {
      label: "Synthetic corridor between response zones",
      lat: 33.6824,
      lng: 73.0295,
      shape: "road corridor"
    },
    synthetic: true,
    riskProfileId: "zrp_g10_corridor"
  },
  {
    id: "zone_g10_low_risk",
    scenarioRunId: "sr_dg_demo_001",
    label: "G-10 lower-risk advisory zone",
    zoneType: "low_risk",
    adjacentZoneIds: ["zone_g10_service_road", "zone_g10_corridor"],
    approximateLocation: {
      label: "Synthetic lower-risk advisory area",
      lat: 33.6862,
      lng: 73.0266,
      shape: "advisory polygon"
    },
    synthetic: true,
    riskProfileId: "zrp_g10_low_risk"
  }
] as const satisfies readonly Zone[];

export const zoneRiskProfileFixtures = [
  {
    id: "zrp_g10_service_road",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_004_traffic_spike",
    zoneId: "zone_g10_service_road",
    riskLevel: "high",
    roadCapacityScore: 46,
    affectedPopulationEstimate: 850,
    alertPriority: 1,
    corridorCriticalityScore: 76,
    vulnerabilityScore: 54,
    riskFactors: ["Synthetic road capacity reduced by water accumulation.", "Traffic side-effect risk is elevated."],
    synthetic: true
  },
  {
    id: "zrp_h_synthetic_heat",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_006_heat_escalation",
    zoneId: "zone_h_synthetic_heat",
    riskLevel: "high",
    roadCapacityScore: 64,
    affectedPopulationEstimate: 1200,
    alertPriority: 1,
    corridorCriticalityScore: 52,
    vulnerabilityScore: 84,
    riskFactors: ["Aggregate synthetic vulnerability is high.", "Heat index is near the demo escalation threshold."],
    synthetic: true
  },
  {
    id: "zrp_utility_depot",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_006_heat_escalation",
    zoneId: "zone_utility_depot",
    riskLevel: "low",
    roadCapacityScore: 82,
    affectedPopulationEstimate: 0,
    alertPriority: 4,
    corridorCriticalityScore: 58,
    vulnerabilityScore: 10,
    riskFactors: ["Synthetic staging location for utility crew travel assumptions."],
    synthetic: true
  },
  {
    id: "zrp_command_center",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_001_social_water",
    zoneId: "zone_command_center",
    riskLevel: "low",
    roadCapacityScore: 90,
    affectedPopulationEstimate: 0,
    alertPriority: 5,
    corridorCriticalityScore: 20,
    vulnerabilityScore: 5,
    riskFactors: ["Dashboard context only; no operational public alert target."],
    synthetic: true
  },
  {
    id: "zrp_g10_corridor",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_004_traffic_spike",
    zoneId: "zone_g10_corridor",
    riskLevel: "guarded",
    roadCapacityScore: 55,
    affectedPopulationEstimate: 500,
    alertPriority: 2,
    corridorCriticalityScore: 88,
    vulnerabilityScore: 38,
    riskFactors: ["Emergency corridor needs staged messaging to avoid congestion."],
    synthetic: true
  },
  {
    id: "zrp_g10_low_risk",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_007_utility_clue",
    zoneId: "zone_g10_low_risk",
    riskLevel: "low",
    roadCapacityScore: 76,
    affectedPopulationEstimate: 300,
    alertPriority: 3,
    corridorCriticalityScore: 34,
    vulnerabilityScore: 24,
    riskFactors: ["Lower-risk guidance can be softened or delayed during staged alert sequencing."],
    synthetic: true
  }
] as const satisfies readonly ZoneRiskProfile[];
