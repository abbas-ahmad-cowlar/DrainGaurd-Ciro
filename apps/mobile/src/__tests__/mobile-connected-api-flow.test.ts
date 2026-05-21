import {
  DRAINGUARD_DEFAULT_API_BASE_URL,
  createDrainGuardMobileApiClient,
  normalizeApiBaseUrl,
  type DrainGuardSharedState
} from "../lib/api/drainguard-api.js";
import {
  buildConnectedAssignmentFeedModel,
  buildConnectedIncidentDetailModel,
  buildPostSubmitResultModel,
  collectMobileVisibleText,
  findForbiddenMobileJargon
} from "../lib/view-model/connected-responder-view-model.js";

const assert = (condition: unknown, message: string): void => {
  if (!condition) {
    throw new Error(message);
  }
};

const assertEqual = <T>(actual: T, expected: T, message: string): void => {
  if (actual !== expected) {
    throw new Error(`${message}. Expected ${String(expected)}, received ${String(actual)}.`);
  }
};

const createState = (input: {
  readonly completedStepIds: readonly string[];
  readonly floodScore: number;
  readonly floodLabel?: string;
  readonly waterMainScore: number;
  readonly waterMainLabel?: string;
  readonly primaryCrisisType?: "urban_flood" | "water_main_burst";
  readonly heatActive?: boolean;
}): DrainGuardSharedState => ({
  dataMode: "scenario",
  scenarioRunId: "sr_test_001",
  currentScenarioStep: {
    id: input.completedStepIds[input.completedStepIds.length - 1] ?? null,
    title: "Test scenario step",
    index: input.completedStepIds.length - 1,
    completedStepIds: input.completedStepIds,
    status: "running"
  },
  activeIncidents: [
    {
      id: "inc_g10_water_001",
      title: "G-10 water accumulation",
      primaryCrisisType: input.primaryCrisisType ?? "urban_flood",
      status: input.primaryCrisisType === "water_main_burst" ? "reclassified_or_confirmed" : "awaiting_verification",
      confidence: {
        score: input.primaryCrisisType === "water_main_burst" ? input.waterMainScore : input.floodScore,
        label: input.primaryCrisisType === "water_main_burst" ? (input.waterMainLabel ?? "likely") : (input.floodLabel ?? "probable"),
        crisisType: input.primaryCrisisType ?? "urban_flood"
      },
      severity: {
        score: 72,
        level: "high"
      }
    },
    ...(input.heatActive
      ? [
          {
            id: "inc_heat_zone_h_001",
            title: "Synthetic heat emergency in zone H",
            primaryCrisisType: "heat_emergency" as const,
            status: "classified",
            confidence: {
              score: 82,
              label: "likely",
              crisisType: "heat_emergency" as const
            },
            severity: {
              score: 76,
              level: "high"
            }
          }
        ]
      : [])
  ],
  floodConfidence: {
    score: input.floodScore,
    label: input.floodLabel ?? "probable",
    crisisType: "urban_flood"
  },
  waterMainConfidence: {
    score: input.waterMainScore,
    label: input.waterMainLabel ?? "probable",
    crisisType: "water_main_burst"
  },
  heatConfidence: {
    score: input.heatActive ? 82 : 0,
    label: input.heatActive ? "likely" : "possible",
    crisisType: "heat_emergency"
  },
  heatSeverity: {
    score: input.heatActive ? 76 : 0,
    level: input.heatActive ? "high" : "low"
  },
  resourceAssignments: [
    {
      id: "ra_test_traffic",
      incidentId: "inc_g10_water_001",
      resourceType: "traffic_police",
      status: "assigned",
      etaMinutes: 9,
      assignmentSummary: "Traffic police hold the affected service road."
    },
    {
      id: "ra_test_utility",
      incidentId: "inc_g10_water_001",
      resourceType: "utility_repair_crew",
      status: input.primaryCrisisType === "water_main_burst" ? "assigned" : "proposed",
      etaMinutes: 16,
      assignmentSummary: "Utility repair crew checks pipe leakage."
    },
    {
      id: "ra_test_rescue",
      incidentId: "inc_g10_water_001",
      resourceType: "rescue_team",
      status: input.primaryCrisisType === "water_main_burst" ? "released" : "assigned",
      etaMinutes: 12,
      assignmentSummary: "Rescue team stands by unless water level rises."
    }
  ],
  alertDrafts: [],
  stakeholderMessages: [],
  actionEventLog: [],
  latestGeminiReasoningResult: null,
  safety: {
    syntheticData: true,
    realDispatch: false,
    realPublicAlerts: false,
    realSocialScraping: false
  }
});

const createFetch = (
  handler: (url: string, init?: RequestInit) => Promise<{ readonly ok: boolean; readonly status: number; readonly body: unknown }>
): typeof fetch =>
  (async (url: string | URL | Request, init?: RequestInit) => {
    const requestUrl = typeof url === "string" ? url : url instanceof URL ? url.toString() : url.url;
    const result = await handler(requestUrl, init);

    return {
      ok: result.ok,
      status: result.status,
      json: async () => result.body
    } as Response;
  }) as typeof fetch;

{
  assertEqual(DRAINGUARD_DEFAULT_API_BASE_URL, "http://127.0.0.1:4100", "mobile defaults to local web API URL");
  assertEqual(normalizeApiBaseUrl("http://192.168.1.44:4100/"), "http://192.168.1.44:4100", "connection setting accepts laptop LAN URL");

  const calls: string[] = [];
  const client = createDrainGuardMobileApiClient({
    baseUrl: "http://192.168.1.44:4100/",
    fetchImpl: createFetch(async (url) => {
      calls.push(url);
      return {
        ok: true,
        status: 200,
        body: {
          ok: true,
          service: "drainguard-local-api",
          dataMode: "scenario"
        }
      };
    })
  });

  const health = await client.checkHealth();
  assertEqual(client.baseUrl, "http://192.168.1.44:4100", "client stores normalized custom API URL");
  assertEqual(health.status, "connected", "valid local command server reports connected");
  assert(calls.includes("http://192.168.1.44:4100/health"), "health check calls GET /health on the custom URL");
}

{
  const defaultClient = createDrainGuardMobileApiClient({
    baseUrl: DRAINGUARD_DEFAULT_API_BASE_URL,
    fetchImpl: (async () => {
      throw new TypeError("Failed to fetch");
    }) as typeof fetch
  });
  const defaultStatus = await defaultClient.checkHealth();
  assertEqual(defaultStatus.status, "api_offline", "default unreachable local API reports API offline");
  assert(defaultStatus.message.includes("API offline"), "API offline message is clear");

  const customClient = createDrainGuardMobileApiClient({
    baseUrl: "http://10.0.0.55:4100",
    fetchImpl: (async () => {
      throw new TypeError("Failed to fetch");
    }) as typeof fetch
  });
  const customStatus = await customClient.checkHealth();
  assertEqual(customStatus.status, "wrong_url", "custom unreachable API reports wrong URL or cannot reach command server");
  assert(customStatus.message.includes("Wrong URL"), "wrong URL message is clear");
}

{
  const beforeUtility = createState({
    completedStepIds: ["step_001_social_water", "step_006_heat_escalation"],
    floodScore: 68,
    waterMainScore: 34,
    heatActive: true
  });
  const feed = buildConnectedAssignmentFeedModel({
    state: beforeUtility,
    apiBaseUrl: DRAINGUARD_DEFAULT_API_BASE_URL,
    connection: { status: "connected", label: "Connected", message: "Connected", actionableHint: "Latest command state loaded." },
    responderName: "Ayesha"
  });

  assertEqual(feed.mode, "monitoring", "before utility clue the feed shows general monitoring duty");
  assert(feed.cards.some((card) => card.title.includes("Monitoring")), "monitoring feed includes a responder duty card");
  assert(!feed.cards.some((card) => card.primaryActionLabel === "Start verification"), "verification is not shown before utility clue");
  assert(feed.heatContext?.title.includes("Heat"), "feed shows compact heat context when heat is active");
}

{
  const afterUtility = createState({
    completedStepIds: ["step_001_social_water", "step_006_heat_escalation", "step_007_utility_clue"],
    floodScore: 72,
    waterMainScore: 48,
    heatActive: true
  });
  const feed = buildConnectedAssignmentFeedModel({
    state: afterUtility,
    apiBaseUrl: DRAINGUARD_DEFAULT_API_BASE_URL,
    connection: { status: "connected", label: "Connected", message: "Connected", actionableHint: "Latest command state loaded." },
    responderName: "Ayesha"
  });

  assertEqual(feed.mode, "verification", "after utility clue the assignment feed exposes the verification task");
  assert(feed.cards.some((card) => card.primaryActionLabel === "Start verification"), "verification card has a clear primary action");
  assert(feed.activeIncident?.title.includes("G-10"), "feed includes the active G-10 incident card from API state");
}

{
  const beforeSubmit = createState({
    completedStepIds: ["step_001_social_water", "step_006_heat_escalation", "step_007_utility_clue"],
    floodScore: 72,
    waterMainScore: 48,
    heatActive: true
  });
  const afterSubmit = createState({
    completedStepIds: ["step_001_social_water", "step_006_heat_escalation", "step_007_utility_clue", "step_008_mobile_verification"],
    floodScore: 42,
    floodLabel: "possible",
    waterMainScore: 90,
    waterMainLabel: "confirmed",
    primaryCrisisType: "water_main_burst",
    heatActive: true
  });
  const calls: Array<{ readonly url: string; readonly method: string | undefined; readonly body: string | undefined }> = [];
  const client = createDrainGuardMobileApiClient({
    fetchImpl: createFetch(async (url, init) => {
      calls.push({ url, method: init?.method, body: init?.body?.toString() });
      return { ok: true, status: 200, body: afterSubmit };
    })
  });

  const response = await client.submitVerification({
    taskId: "task_verify_g10_water_001",
    incidentId: "inc_g10_water_001",
    responderId: "resp_field_01",
    observations: {
      waterDepthCm: 12,
      visiblePipeLeakage: true,
      roadBlockageLevel: "partial",
      locationConfidenceScore: 88,
      responderConfidenceScore: 92,
      notes: "Shallow localized water near visible pipe leakage."
    }
  });
  const result = buildPostSubmitResultModel({ beforeState: beforeSubmit, afterState: response });

  assert(calls.some((call) => call.url === "http://127.0.0.1:4100/mobile/verification" && call.method === "POST"), "submit calls POST /mobile/verification");
  assert(calls.some((call) => call.body?.includes("\"visiblePipeLeakage\":true")), "submit sends structured form observations");
  assertEqual(result.title, "Response plan updated", "post-submit result uses clean updated-plan title");
  assertEqual(result.floodConfidence.before, 72, "result records flood confidence before submit");
  assertEqual(result.floodConfidence.after, 42, "result records flood confidence after submit");
  assertEqual(result.waterMainConfidence.before, 48, "result records water-main confidence before submit");
  assertEqual(result.waterMainConfidence.after, 90, "result records water-main confidence after submit");
  assert(result.changes.some((change) => change.title === "Utility repair escalated"), "result shows utility repair escalation");
  assert(result.changes.some((change) => change.title === "Rescue released / standby"), "result shows rescue release or standby");
  assert(result.changes.some((change) => change.title === "Alert corrected"), "result shows alert correction");
}

{
  const recovered = createState({
    completedStepIds: ["step_001_social_water", "step_006_heat_escalation", "step_007_utility_clue", "step_008_mobile_verification"],
    floodScore: 42,
    floodLabel: "possible",
    waterMainScore: 90,
    waterMainLabel: "confirmed",
    primaryCrisisType: "water_main_burst",
    heatActive: true
  });
  const feed = buildConnectedAssignmentFeedModel({
    state: recovered,
    apiBaseUrl: DRAINGUARD_DEFAULT_API_BASE_URL,
    connection: { status: "connected", label: "Connected", message: "Connected", actionableHint: "Latest command state loaded." },
    responderName: "Ayesha"
  });
  const detail = buildConnectedIncidentDetailModel({ state: recovered });
  const result = buildPostSubmitResultModel({ beforeState: null, afterState: recovered });
  const visibleText = collectMobileVisibleText({ feed, detail, result }).join("\n").toLowerCase();
  const forbidden = findForbiddenMobileJargon({ feed, detail, result });

  assertEqual(feed.mode, "plan_updated", "after submitted verification the feed shows plan updated state");
  assert(detail.confidenceMeters.some((meter) => meter.label === "Flood" && meter.score === 42), "incident detail shows flood confidence meter");
  assert(detail.confidenceMeters.some((meter) => meter.label === "Water-main" && meter.score === 90), "incident detail shows water-main confidence meter");
  assert(!visibleText.includes("{"), "primary mobile view text is not a raw JSON dump");
  assertEqual(forbidden.length, 0, "primary mobile view hides forbidden audit/evidence/package jargon");
  assert(visibleText.includes("scenario data. no real alerts sent."), "mobile uses exactly the restrained scenario disclosure");
}
