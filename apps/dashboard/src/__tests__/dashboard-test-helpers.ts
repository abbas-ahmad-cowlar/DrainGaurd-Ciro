import type { DrainGuardSharedState } from "../lib/api/drainguard-api.js";

export const forbiddenProductStrings = Object.freeze([
  "blocked_trace_evidence",
  "provenance",
  "capture screenshot",
  "final-ready",
  "planned/test-only",
  "planned/test only",
  "test-only"
] as const);

export const assert = (condition: unknown, message: string): void => {
  if (!condition) {
    throw new Error(message);
  }
};

export const assertIncludes = (haystack: string, needle: string, message: string): void => {
  assert(haystack.includes(needle), `${message}. Missing ${needle}.`);
};

export const assertExcludes = (haystack: string, needle: string, message: string): void => {
  assert(!haystack.toLowerCase().includes(needle.toLowerCase()), `${message}. Found ${needle}.`);
};

export const assertEqual = <T>(actual: T, expected: T, message: string): void => {
  if (actual !== expected) {
    throw new Error(`${message}. Expected ${String(expected)}, received ${String(actual)}.`);
  }
};

const baseState = (overrides: Partial<DrainGuardSharedState> = {}): DrainGuardSharedState =>
  ({
    dataMode: "scenario",
    scenarioRunId: "sr_dg_demo_001",
    currentScenarioStep: {
      id: "step_001_social_water",
      title: "Citizen water reports arrive",
      index: 0,
      completedStepIds: ["step_001_social_water"],
      status: "running"
    },
    activeIncidents: [
      {
        id: "inc_g10_water_001",
        title: "G-10 water accumulation",
        primaryCrisisType: "urban_flood",
        status: "detected",
        confidence: { score: 38, label: "possible", crisisType: "urban_flood" },
        severity: { score: 25, level: "guarded" }
      }
    ],
    floodConfidence: { score: 38, label: "possible", crisisType: "urban_flood" },
    waterMainConfidence: { score: 18, label: "possible", crisisType: "water_main_burst" },
    heatConfidence: { score: 0, label: "possible", crisisType: "heat_emergency" },
    heatSeverity: { score: 0, level: "low" },
    resourceAssignments: [],
    alertDrafts: [],
    stakeholderMessages: [],
    actionEventLog: [
      {
        id: "event_001",
        scenarioStepId: "step_001_social_water",
        kind: "scenario_event",
        cause: "scenario_advance",
        summary: "Citizen water reports arrive: first G-10 service road water signal"
      }
    ],
    latestGeminiReasoningResult: null,
    safety: {
      syntheticData: true,
      realDispatch: false,
      realPublicAlerts: false,
      realSocialScraping: false
    },
    ...overrides
  }) as DrainGuardSharedState;

export const initialApiState = (): DrainGuardSharedState => baseState();

export const advancedApiState = (): DrainGuardSharedState =>
  baseState({
    currentScenarioStep: {
      id: "step_006_heat_escalation",
      title: "Heat risk escalates",
      index: 5,
      completedStepIds: [
        "step_001_social_water",
        "step_002_social_cluster",
        "step_003_rainfall_support",
        "step_004_traffic_spike",
        "step_005_heat_signal",
        "step_006_heat_escalation"
      ],
      status: "running"
    },
    activeIncidents: [
      {
        id: "inc_g10_water_001",
        title: "G-10 water accumulation",
        primaryCrisisType: "urban_flood",
        status: "action_proposed",
        confidence: { score: 72, label: "probable", crisisType: "urban_flood" },
        severity: { score: 66, level: "high" }
      },
      {
        id: "inc_heat_zone_h_001",
        title: "Heat emergency in Zone H",
        primaryCrisisType: "heat_emergency",
        status: "classified",
        confidence: { score: 81, label: "likely", crisisType: "heat_emergency" },
        severity: { score: 78, level: "high" }
      }
    ],
    floodConfidence: { score: 72, label: "probable", crisisType: "urban_flood" },
    waterMainConfidence: { score: 32, label: "possible", crisisType: "water_main_burst" },
    heatConfidence: { score: 81, label: "likely", crisisType: "heat_emergency" },
    heatSeverity: { score: 78, level: "high" },
    resourceAssignments: [
      {
        id: "alloc_rescue_001",
        scenarioStepId: "step_006_heat_escalation",
        planId: "plan_balanced_001",
        resourceId: "res_rescue_001",
        resourceType: "rescue_team",
        incidentId: "inc_g10_water_001",
        actionType: "assigned",
        status: "assigned"
      },
      {
        id: "alloc_heat_001",
        scenarioStepId: "step_006_heat_escalation",
        planId: "plan_balanced_001",
        resourceId: "res_water_001",
        resourceType: "water_tanker",
        incidentId: "inc_heat_zone_h_001",
        actionType: "protected",
        status: "assigned"
      }
    ],
    alertDrafts: [
      {
        id: "alert_g10_stage_001",
        scenarioStepId: "step_007_utility_clue",
        crisisType: "urban_flood",
        status: "awaiting_approval",
        messageTitle: "G-10 staged water advisory",
        messageBody: "Simulated draft, not sent: Avoid the service road while responders verify the source."
      }
    ],
    stakeholderMessages: [
      {
        id: "msg_health_001",
        scenarioStepId: "step_006_heat_escalation",
        stakeholderType: "health",
        title: "Protect heat outreach",
        body: "Keep medical outreach and water support assigned to Zone H.",
        status: "drafted"
      }
    ],
    actionEventLog: [
      {
        id: "event_001",
        scenarioStepId: "step_001_social_water",
        kind: "scenario_event",
        cause: "scenario_advance",
        summary: "Citizen water reports arrive: first G-10 service road water signal"
      },
      {
        id: "event_006",
        scenarioStepId: "step_006_heat_escalation",
        kind: "action_ledger",
        summary: "Balanced plan protects heat outreach while keeping G-10 traffic control active"
      }
    ]
  });

export const recoveryApiState = (): DrainGuardSharedState =>
  baseState({
    currentScenarioStep: {
      id: "step_008_mobile_verification",
      title: "Mobile field verification accepted",
      index: 7,
      completedStepIds: [
        "step_001_social_water",
        "step_002_social_cluster",
        "step_003_rainfall_support",
        "step_004_traffic_spike",
        "step_005_heat_signal",
        "step_006_heat_escalation",
        "step_007_utility_clue",
        "step_008_mobile_verification"
      ],
      status: "running"
    },
    activeIncidents: [
      {
        id: "inc_g10_water_001",
        title: "G-10 water accumulation",
        primaryCrisisType: "water_main_burst",
        status: "reclassified_or_confirmed",
        confidence: { score: 88, label: "likely", crisisType: "water_main_burst" },
        severity: { score: 51, level: "guarded" }
      },
      {
        id: "inc_heat_zone_h_001",
        title: "Heat emergency in Zone H",
        primaryCrisisType: "heat_emergency",
        status: "classified",
        confidence: { score: 83, label: "likely", crisisType: "heat_emergency" },
        severity: { score: 78, level: "high" }
      }
    ],
    floodConfidence: { score: 24, label: "possible", crisisType: "urban_flood" },
    waterMainConfidence: { score: 88, label: "likely", crisisType: "water_main_burst" },
    heatConfidence: { score: 83, label: "likely", crisisType: "heat_emergency" },
    heatSeverity: { score: 78, level: "high" },
    resourceAssignments: [
      {
        id: "alloc_utility_001",
        scenarioStepId: "step_008_mobile_verification",
        planId: "plan_recovery_001",
        resourceId: "res_utility_001",
        resourceType: "utility_crew",
        incidentId: "inc_g10_water_001",
        actionType: "assigned",
        status: "assigned"
      },
      {
        id: "alloc_heat_001",
        scenarioStepId: "step_006_heat_escalation",
        planId: "plan_recovery_001",
        resourceId: "res_water_001",
        resourceType: "water_tanker",
        incidentId: "inc_heat_zone_h_001",
        actionType: "protected",
        status: "assigned"
      }
    ],
    alertDrafts: [
      {
        id: "alert_g10_corrected_001",
        scenarioStepId: "step_008_mobile_verification",
        crisisType: "water_main_burst",
        status: "corrected",
        messageTitle: "G-10 water-main repair update",
        messageBody: "Simulated draft, not sent: Field evidence supports localized pipe leakage. Avoid the immediate work area."
      }
    ],
    stakeholderMessages: [
      {
        id: "msg_utility_001",
        scenarioStepId: "step_008_mobile_verification",
        stakeholderType: "utility",
        title: "Utility repair primary",
        body: "Dispatch repair crew to the localized pipe leak; traffic support remains in place.",
        status: "drafted"
      }
    ],
    actionEventLog: [
      {
        id: "event_008",
        scenarioStepId: "step_008_mobile_verification",
        kind: "mobile_command",
        cause: "mobile_verification",
        summary: "Mobile verification accepted: shallow localized water and visible pipe leakage changed the plan"
      },
      {
        id: "event_recovery",
        scenarioStepId: "step_008_mobile_verification",
        kind: "action_ledger",
        summary: "Utility repair became primary; rescue moved to standby; heat support stayed protected"
      }
    ],
    latestGeminiReasoningResult: {
      source: "local_fallback",
      summary: "Local fallback used because GOOGLE_API_KEY is not set.",
      classification: "water_main_burst",
      confidenceUpdates: { flood: 24, waterMain: 88, heat: 83 },
      recommendedActions: [
        "Keep utility repair primary and rescue on standby.",
        "Keep heat medical outreach and water support protected."
      ],
      alertDraft: {
        title: "G-10 localized water-main update draft",
        body: "Simulated draft, not sent: Field evidence supports localized pipe leakage near the G-10 service road.",
        simulated: true
      }
    }
  });
