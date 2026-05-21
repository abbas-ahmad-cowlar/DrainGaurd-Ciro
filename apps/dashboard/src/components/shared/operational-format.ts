import type {
  ConfidenceState,
  CrisisType,
  DrainGuardSharedState,
  ResourceAssignmentState
} from "../../lib/api/drainguard-api.js";

export const crisisLabels: Record<CrisisType, string> = {
  urban_flood: "Flood",
  water_main_burst: "Water-main",
  heat_emergency: "Heat",
  unknown: "Unknown"
};

export const resourceLabels: Record<string, string> = {
  rescue_team: "rescue team",
  medical_outreach: "medical outreach",
  traffic_police: "traffic police",
  utility_crew: "utility crew",
  water_tanker: "water/cooling support"
};

export const cleanLabel = (value: string | undefined): string =>
  value ? value.replace(/_/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()) : "Pending";

export const plainResourceLabel = (assignment: ResourceAssignmentState): string =>
  resourceLabels[assignment.resourceType] ?? assignment.resourceType.replace(/_/g, " ");

export const confidenceDelta = (
  current: ConfidenceState,
  previous?: ConfidenceState | null
): number | null => (previous ? current.score - previous.score : null);

export const deltaLabel = (delta: number | null): string => {
  if (delta === null || delta === 0) {
    return "No change";
  }

  return `${delta > 0 ? "+" : ""}${delta}`;
};

export const metricWidth = (value: number): string => `${Math.max(0, Math.min(100, value))}%`;

export const isRecoveryState = (state: DrainGuardSharedState): boolean =>
  state.waterMainConfidence.score > state.floodConfidence.score &&
  state.currentScenarioStep.completedStepIds.includes("step_008_mobile_verification");

export const selectedPlanName = (state: DrainGuardSharedState): string => {
  const planIds = new Set(state.resourceAssignments.map((assignment) => assignment.planId));
  if (planIds.has("plan_recovery_001") || isRecoveryState(state)) {
    return "Recovery plan";
  }
  if (planIds.has("plan_balanced_001") || state.resourceAssignments.length > 0) {
    return "Balanced split response";
  }
  return "Monitoring plan";
};

export const selectedPlanSummary = (state: DrainGuardSharedState): string => {
  const plan = selectedPlanName(state);
  if (plan === "Recovery plan") {
    return "Utility repair primary, rescue held in standby, traffic support retained, heat outreach protected.";
  }
  if (plan === "Balanced split response") {
    return "G-10 traffic and rescue response stay active while heat medical outreach and water support are protected.";
  }
  return "The system is collecting enough signals before committing scarce field resources.";
};

export const alertTitle = (alert: { readonly messageTitle?: string; readonly title?: string }): string =>
  alert.messageTitle ?? alert.title ?? "Alert draft";

export const alertBody = (alert: { readonly messageBody?: string; readonly body?: string }): string =>
  alert.messageBody ?? alert.body ?? "Simulated draft, not sent.";
