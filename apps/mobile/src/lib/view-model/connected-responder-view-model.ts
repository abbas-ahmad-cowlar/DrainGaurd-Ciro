import type {
  ActiveIncidentState,
  DrainGuardSharedState,
  MobileApiConnectionResult,
  ResourceAssignmentState
} from "../api/drainguard-api.js";

export const MOBILE_SCENARIO_DISCLOSURE = "Scenario data. No real alerts sent.";

export const FORBIDDEN_MOBILE_UI_STRINGS = Object.freeze([
  "blocked_trace_evidence",
  "provenance",
  "capture screenshot",
  "final-ready",
  "final_ready",
  "planned/test-only",
  "trace refs planned",
  "Context Cards 1",
  "blocked planned/test-only",
  "blocked_antigravity_ownership",
  "traceRefStatus"
]);

export type ConnectedAssignmentMode = "offline" | "monitoring" | "verification" | "plan_updated";

export interface ConnectedConfidenceMeterModel {
  readonly label: "Flood" | "Water-main" | "Heat";
  readonly score: number;
  readonly band: string;
  readonly tone: "flood" | "waterMain" | "heat";
}

export interface ConnectedResourceModel {
  readonly label: string;
  readonly status: string;
  readonly etaLabel: string;
  readonly summary: string;
}

export interface ConnectedAssignmentCardModel {
  readonly title: string;
  readonly statusLabel: string;
  readonly summary: string;
  readonly primaryActionLabel: "Refresh state" | "Open incident" | "Start verification" | "View result";
  readonly route: "/" | "/incident/inc_g10_water_001" | "/verification/task_verify_g10_water_001" | "/replan/task_verify_g10_water_001";
  readonly tone: "neutral" | "warning" | "success";
}

export interface ConnectedHeatContextModel {
  readonly title: string;
  readonly summary: string;
  readonly confidenceScore: number;
  readonly severityScore: number;
}

export interface ConnectedAssignmentFeedModel {
  readonly screen: "connected_assignment_feed";
  readonly responderName: string | null;
  readonly apiBaseUrl: string;
  readonly connection: MobileApiConnectionResult;
  readonly disclosure: typeof MOBILE_SCENARIO_DISCLOSURE;
  readonly mode: ConnectedAssignmentMode;
  readonly headline: string;
  readonly activeIncident: null | {
    readonly title: string;
    readonly location: "Islamabad G-10";
    readonly primaryHypothesis: string;
    readonly confidenceMeters: readonly ConnectedConfidenceMeterModel[];
  };
  readonly cards: readonly ConnectedAssignmentCardModel[];
  readonly heatContext: ConnectedHeatContextModel | null;
}

export interface ConnectedIncidentDetailModel {
  readonly screen: "connected_incident_detail";
  readonly title: "G-10 water incident";
  readonly location: "Islamabad G-10 service road";
  readonly primaryHypothesis: string;
  readonly currentAction: string;
  readonly confidenceMeters: readonly ConnectedConfidenceMeterModel[];
  readonly heatContext: ConnectedHeatContextModel | null;
  readonly assignedResources: readonly ConnectedResourceModel[];
}

export interface PostSubmitResultChangeModel {
  readonly title: "Utility repair escalated" | "Rescue released / standby" | "Alert corrected";
  readonly summary: string;
}

export interface PostSubmitResultModel {
  readonly screen: "post_submit_result";
  readonly title: "Response plan updated";
  readonly floodConfidence: {
    readonly before: number;
    readonly after: number;
  };
  readonly waterMainConfidence: {
    readonly before: number;
    readonly after: number;
  };
  readonly changes: readonly PostSubmitResultChangeModel[];
}

const stepReached = (state: DrainGuardSharedState | null, stepId: string): boolean =>
  Boolean(state?.currentScenarioStep.completedStepIds.includes(stepId) || state?.currentScenarioStep.id === stepId);

const isRecovered = (state: DrainGuardSharedState | null): boolean =>
  Boolean(
    state &&
      (stepReached(state, "step_008_mobile_verification") ||
        state.activeIncidents.some(
          (incident) => incident.id === "inc_g10_water_001" && incident.primaryCrisisType === "water_main_burst"
        ) ||
        state.actionEventLog.some((entry) => entry.cause === "mobile_verification"))
  );

const isVerificationReady = (state: DrainGuardSharedState | null): boolean =>
  Boolean(state && !isRecovered(state) && stepReached(state, "step_007_utility_clue"));

const formatCrisisType = (value: string): string => {
  switch (value) {
    case "urban_flood":
      return "Urban flood";
    case "water_main_burst":
      return "Water-main burst";
    case "heat_emergency":
      return "Heat emergency";
    default:
      return "Unknown";
  }
};

const formatResourceType = (value: string): string => {
  const known: Record<string, string> = {
    ambulance: "Ambulance",
    field_responder: "Field responder",
    medical_outreach: "Medical outreach",
    rescue_team: "Rescue team",
    traffic_police: "Traffic police",
    utility_repair_crew: "Utility repair",
    water_tanker: "Water support",
    cooling_support: "Cooling support"
  };

  return known[value] ?? value.replace(/_/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
};

const formatStatus = (value: string): string =>
  value.replace(/_/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

const meter = (
  label: ConnectedConfidenceMeterModel["label"],
  score: number,
  band: string,
  tone: ConnectedConfidenceMeterModel["tone"]
): ConnectedConfidenceMeterModel =>
  Object.freeze({
    label,
    score,
    band,
    tone
  });

const confidenceMeters = (state: DrainGuardSharedState): readonly ConnectedConfidenceMeterModel[] =>
  Object.freeze([
    meter("Flood", state.floodConfidence.score, state.floodConfidence.label, "flood"),
    meter("Water-main", state.waterMainConfidence.score, state.waterMainConfidence.label, "waterMain"),
    meter("Heat", state.heatConfidence.score, state.heatConfidence.label, "heat")
  ]);

const g10Incident = (state: DrainGuardSharedState | null): ActiveIncidentState | null =>
  state?.activeIncidents.find((incident) => incident.id === "inc_g10_water_001") ?? null;

const heatContext = (state: DrainGuardSharedState | null): ConnectedHeatContextModel | null => {
  if (!state || state.heatConfidence.score <= 0) {
    return null;
  }

  return Object.freeze({
    title: "Heat context active",
    summary: "Medical outreach and water support stay protected while G-10 is checked.",
    confidenceScore: state.heatConfidence.score,
    severityScore: state.heatSeverity.score
  });
};

const activeIncidentModel = (state: DrainGuardSharedState | null): ConnectedAssignmentFeedModel["activeIncident"] => {
  if (!state) {
    return null;
  }

  const incident = g10Incident(state);
  return Object.freeze({
    title: incident?.title ?? "G-10 monitoring duty",
    location: "Islamabad G-10" as const,
    primaryHypothesis: formatCrisisType(incident?.primaryCrisisType ?? "unknown"),
    confidenceMeters: confidenceMeters(state)
  });
};

const assignmentMode = (state: DrainGuardSharedState | null, connection: MobileApiConnectionResult): ConnectedAssignmentMode => {
  if (connection.status !== "connected" || !state) {
    return "offline";
  }
  if (isRecovered(state)) {
    return "plan_updated";
  }
  if (isVerificationReady(state)) {
    return "verification";
  }
  return "monitoring";
};

const cardsForMode = (mode: ConnectedAssignmentMode, connection: MobileApiConnectionResult): readonly ConnectedAssignmentCardModel[] => {
  if (mode === "offline") {
    return Object.freeze([
      {
        title: connection.label,
        statusLabel: "Action needed",
        summary: connection.actionableHint,
        primaryActionLabel: "Refresh state",
        route: "/",
        tone: "warning"
      }
    ]);
  }

  if (mode === "verification") {
    return Object.freeze([
      {
        title: "Verify G-10 water source",
        statusLabel: "Assigned",
        summary: "Check water depth, pipe leakage, road blockage, and confidence before command replans.",
        primaryActionLabel: "Start verification",
        route: "/verification/task_verify_g10_water_001",
        tone: "warning"
      }
    ]);
  }

  if (mode === "plan_updated") {
    return Object.freeze([
      {
        title: "G-10 verification submitted",
        statusLabel: "Plan updated",
        summary: "Water-main response is now primary. Utility repair is escalated and rescue is released to standby.",
        primaryActionLabel: "View result",
        route: "/replan/task_verify_g10_water_001",
        tone: "success"
      }
    ]);
  }

  return Object.freeze([
    {
      title: "Monitoring duty",
      statusLabel: "On duty",
      summary: "Watch G-10 water signals and heat-resource constraints until command assigns verification.",
      primaryActionLabel: "Open incident",
      route: "/incident/inc_g10_water_001",
      tone: "neutral"
    }
  ]);
};

export const buildConnectedAssignmentFeedModel = (input: {
  readonly state: DrainGuardSharedState | null;
  readonly apiBaseUrl: string;
  readonly connection: MobileApiConnectionResult;
  readonly responderName?: string | null;
}): ConnectedAssignmentFeedModel => {
  const mode = assignmentMode(input.state, input.connection);
  const headlineByMode: Record<ConnectedAssignmentMode, string> = {
    offline: "Connect to command",
    monitoring: "Responder duty",
    verification: "Field verification assigned",
    plan_updated: "Response plan updated"
  };

  return Object.freeze({
    screen: "connected_assignment_feed" as const,
    responderName: input.responderName ?? null,
    apiBaseUrl: input.apiBaseUrl,
    connection: input.connection,
    disclosure: MOBILE_SCENARIO_DISCLOSURE,
    mode,
    headline: headlineByMode[mode],
    activeIncident: activeIncidentModel(input.state),
    cards: cardsForMode(mode, input.connection),
    heatContext: heatContext(input.state)
  });
};

const resourcesForIncident = (state: DrainGuardSharedState, incidentId: string): readonly ConnectedResourceModel[] =>
  Object.freeze(
    state.resourceAssignments
      .filter((assignment: ResourceAssignmentState) => assignment.incidentId === incidentId)
      .slice(0, 5)
      .map((assignment) =>
        Object.freeze({
          label: formatResourceType(assignment.resourceType),
          status: formatStatus(assignment.status),
          etaLabel: typeof assignment.etaMinutes === "number" ? `${assignment.etaMinutes} min` : "ETA pending",
          summary: assignment.assignmentSummary ?? `${formatResourceType(assignment.resourceType)} ${formatStatus(assignment.status).toLowerCase()}`
        })
      )
  );

export const buildConnectedIncidentDetailModel = (input: {
  readonly state: DrainGuardSharedState | null;
}): ConnectedIncidentDetailModel => {
  const state = input.state;
  const incident = g10Incident(state);

  return Object.freeze({
    screen: "connected_incident_detail" as const,
    title: "G-10 water incident" as const,
    location: "Islamabad G-10 service road" as const,
    primaryHypothesis: formatCrisisType(incident?.primaryCrisisType ?? "unknown"),
    currentAction: isRecovered(state)
      ? "Utility repair escalated; rescue released to standby."
      : isVerificationReady(state)
        ? "Responder verification required before recovery."
        : "Monitor water signals until the utility clue creates a verification task.",
    confidenceMeters: state ? confidenceMeters(state) : Object.freeze([]),
    heatContext: heatContext(state),
    assignedResources: state ? resourcesForIncident(state, "inc_g10_water_001") : Object.freeze([])
  });
};

export const buildPostSubmitResultModel = (input: {
  readonly beforeState: DrainGuardSharedState | null;
  readonly afterState: DrainGuardSharedState;
}): PostSubmitResultModel =>
  Object.freeze({
    screen: "post_submit_result" as const,
    title: "Response plan updated" as const,
    floodConfidence: Object.freeze({
      before: input.beforeState?.floodConfidence.score ?? input.afterState.floodConfidence.score,
      after: input.afterState.floodConfidence.score
    }),
    waterMainConfidence: Object.freeze({
      before: input.beforeState?.waterMainConfidence.score ?? input.afterState.waterMainConfidence.score,
      after: input.afterState.waterMainConfidence.score
    }),
    changes: Object.freeze([
      {
        title: "Utility repair escalated" as const,
        summary: "Utility repair becomes the primary G-10 response."
      },
      {
        title: "Rescue released / standby" as const,
        summary: "Flood-oriented rescue capacity is released or held in standby."
      },
      {
        title: "Alert corrected" as const,
        summary: "Flood wording is corrected to localized water-main and traffic caution."
      }
    ])
  });

const primitiveText = (value: unknown): readonly string[] => {
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return Object.freeze([String(value)]);
  }

  return Object.freeze([]);
};

export const collectMobileVisibleText = (value: unknown): readonly string[] => {
  if (Array.isArray(value)) {
    return Object.freeze(value.flatMap((item) => collectMobileVisibleText(item)));
  }

  if (value && typeof value === "object") {
    return Object.freeze(Object.values(value as Record<string, unknown>).flatMap((item) => collectMobileVisibleText(item)));
  }

  return primitiveText(value);
};

export const findForbiddenMobileJargon = (value: unknown): readonly string[] => {
  const visibleText = collectMobileVisibleText(value).join("\n").toLowerCase();

  return Object.freeze(
    FORBIDDEN_MOBILE_UI_STRINGS.filter((forbidden) => visibleText.includes(forbidden.toLowerCase()))
  );
};
