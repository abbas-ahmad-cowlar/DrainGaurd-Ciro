import type { Resource, ResourceInventorySnapshot } from "@drainguard/contracts";

export const resourceFixtures = [
  {
    id: "res_rescue_01",
    scenarioRunId: "sr_dg_demo_001",
    resourceType: "rescue_team",
    label: "Synthetic rescue team 1",
    homeZoneId: "zone_command_center",
    currentZoneId: "zone_command_center",
    status: "available",
    capacity: 4,
    etaMinutes: 14,
    lastStatusAt: "2026-05-17T09:00:00Z",
    synthetic: true,
    constraints: ["demo_resource_pool"]
  },
  {
    id: "res_rescue_02",
    scenarioRunId: "sr_dg_demo_001",
    resourceType: "rescue_team",
    label: "Synthetic rescue team 2",
    homeZoneId: "zone_command_center",
    currentZoneId: "zone_command_center",
    status: "available",
    capacity: 4,
    etaMinutes: 16,
    lastStatusAt: "2026-05-17T09:00:00Z",
    synthetic: true,
    constraints: ["scarce_rescue_capacity"]
  },
  {
    id: "res_medical_01",
    scenarioRunId: "sr_dg_demo_001",
    resourceType: "medical_outreach",
    label: "Synthetic medical outreach 1",
    homeZoneId: "zone_command_center",
    currentZoneId: "zone_command_center",
    status: "available",
    capacity: 3,
    etaMinutes: 18,
    lastStatusAt: "2026-05-17T09:00:00Z",
    synthetic: true,
    constraints: ["heat_response_capable"]
  },
  {
    id: "res_medical_02",
    scenarioRunId: "sr_dg_demo_001",
    resourceType: "medical_outreach",
    label: "Synthetic medical outreach 2",
    homeZoneId: "zone_command_center",
    currentZoneId: "zone_command_center",
    status: "available",
    capacity: 3,
    etaMinutes: 20,
    lastStatusAt: "2026-05-17T09:00:00Z",
    synthetic: true,
    constraints: ["heat_response_capable"]
  },
  {
    id: "res_traffic_01",
    scenarioRunId: "sr_dg_demo_001",
    resourceType: "traffic_police",
    label: "Synthetic traffic unit 1",
    homeZoneId: "zone_g10_corridor",
    currentZoneId: "zone_g10_corridor",
    status: "available",
    capacity: 2,
    etaMinutes: 8,
    lastStatusAt: "2026-05-17T09:00:00Z",
    synthetic: true,
    constraints: ["corridor_control"]
  },
  {
    id: "res_traffic_02",
    scenarioRunId: "sr_dg_demo_001",
    resourceType: "traffic_police",
    label: "Synthetic traffic unit 2",
    homeZoneId: "zone_g10_corridor",
    currentZoneId: "zone_g10_corridor",
    status: "available",
    capacity: 2,
    etaMinutes: 10,
    lastStatusAt: "2026-05-17T09:00:00Z",
    synthetic: true,
    constraints: ["corridor_control"]
  },
  {
    id: "res_utility_01",
    scenarioRunId: "sr_dg_demo_001",
    resourceType: "utility_crew",
    label: "Synthetic utility repair crew 1",
    homeZoneId: "zone_utility_depot",
    currentZoneId: "zone_utility_depot",
    status: "available",
    capacity: 1,
    etaMinutes: 12,
    lastStatusAt: "2026-05-17T09:00:00Z",
    synthetic: true,
    constraints: ["single_utility_crew"]
  },
  {
    id: "res_water_01",
    scenarioRunId: "sr_dg_demo_001",
    resourceType: "water_tanker",
    label: "Synthetic water and cooling support 1",
    homeZoneId: "zone_command_center",
    currentZoneId: "zone_command_center",
    status: "available",
    capacity: 1,
    etaMinutes: 22,
    lastStatusAt: "2026-05-17T09:00:00Z",
    synthetic: true,
    constraints: ["heat_support_capable"]
  }
] as const satisfies readonly Resource[];

export const resourceInventorySnapshots = [
  {
    id: "ris_step_006",
    scenarioRunId: "sr_dg_demo_001",
    scenarioStepId: "step_006_heat_escalation",
    createdAt: "2026-05-17T09:01:42Z",
    resourceIds: resourceFixtures.map((resource) => resource.id),
    availableCountsByType: {
      rescue_team: 2,
      medical_outreach: 2,
      traffic_police: 2,
      utility_crew: 1,
      water_tanker: 1
    },
    assignedCountsByType: {
      rescue_team: 0,
      medical_outreach: 0,
      traffic_police: 0,
      utility_crew: 0,
      water_tanker: 0
    },
    constrainedResourceTypes: ["rescue_team", "medical_outreach", "utility_crew", "water_tanker"],
    synthetic: true
  }
] as const satisfies readonly ResourceInventorySnapshot[];
