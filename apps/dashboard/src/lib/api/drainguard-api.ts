export const DRAINGUARD_DEFAULT_API_BASE_URL = "http://127.0.0.1:4100";
export const API_START_COMMAND = "npm run api:dev";

export type ApiConnectionStatus = "loading" | "online" | "offline";

export type CrisisType = "urban_flood" | "water_main_burst" | "heat_emergency" | "unknown";

export interface ConfidenceState {
  readonly score: number;
  readonly label: string;
  readonly crisisType: CrisisType;
}

export interface SeverityState {
  readonly score: number;
  readonly level: string;
}

export interface CurrentScenarioStepState {
  readonly id: string | null;
  readonly title: string;
  readonly index: number;
  readonly completedStepIds: readonly string[];
  readonly status: string;
}

export interface ActiveIncidentState {
  readonly id: string;
  readonly title: string;
  readonly primaryCrisisType: CrisisType;
  readonly status: string;
  readonly confidence: ConfidenceState;
  readonly severity: SeverityState;
}

export interface ResourceAssignmentState {
  readonly id: string;
  readonly scenarioStepId?: string;
  readonly planId?: string;
  readonly resourceId?: string;
  readonly resourceType: string;
  readonly incidentId?: string;
  readonly actionType?: string;
  readonly status: string;
  readonly etaMinutes?: number;
  readonly assignmentSummary?: string;
}

export interface AlertDraftState {
  readonly id: string;
  readonly scenarioStepId?: string;
  readonly crisisType: CrisisType;
  readonly status: string;
  readonly messageTitle?: string;
  readonly messageBody?: string;
  readonly title?: string;
  readonly body?: string;
}

export interface StakeholderMessageState {
  readonly id: string;
  readonly scenarioStepId?: string;
  readonly stakeholderType?: string;
  readonly title: string;
  readonly body: string;
  readonly status?: string;
}

export interface ActionEventLogEntryState {
  readonly id: string;
  readonly scenarioStepId: string | null;
  readonly kind: "scenario_event" | "action_ledger" | "mobile_command" | "agent_reasoning";
  readonly summary: string;
  readonly cause?: "scenario_advance" | "mobile_verification" | "agent_reasoning";
}

export type AgentReasoningSource = "gemini" | "local_fallback";

export interface AgentReasoningResult {
  readonly source: AgentReasoningSource;
  readonly model?: string;
  readonly summary: string;
  readonly classification: string;
  readonly confidenceUpdates: {
    readonly flood: number;
    readonly waterMain: number;
    readonly heat: number;
  };
  readonly recommendedActions: readonly string[];
  readonly alertDraft: {
    readonly title: string;
    readonly body: string;
    readonly simulated: true;
  };
  readonly error?: string;
}

export interface DrainGuardSharedState {
  readonly dataMode: "scenario";
  readonly scenarioRunId: string;
  readonly currentScenarioStep: CurrentScenarioStepState;
  readonly activeIncidents: readonly ActiveIncidentState[];
  readonly floodConfidence: ConfidenceState;
  readonly waterMainConfidence: ConfidenceState;
  readonly heatConfidence: ConfidenceState;
  readonly heatSeverity: SeverityState;
  readonly resourceAssignments: readonly ResourceAssignmentState[];
  readonly alertDrafts: readonly AlertDraftState[];
  readonly stakeholderMessages: readonly StakeholderMessageState[];
  readonly actionEventLog: readonly ActionEventLogEntryState[];
  readonly latestGeminiReasoningResult: AgentReasoningResult | null;
  readonly safety: {
    readonly syntheticData: true;
    readonly realDispatch: false;
    readonly realPublicAlerts: false;
    readonly realSocialScraping: false;
  };
}

export interface AgentReasoningApiResponse {
  readonly latestGeminiReasoningResult: AgentReasoningResult;
  readonly state: DrainGuardSharedState;
}

export interface DrainGuardApiClient {
  readonly baseUrl: string;
  readonly getState: () => Promise<DrainGuardSharedState>;
  readonly advanceScenario: () => Promise<DrainGuardSharedState>;
  readonly resetScenario: () => Promise<DrainGuardSharedState>;
  readonly runGeminiReasoning: () => Promise<AgentReasoningApiResponse>;
}

export interface CreateDrainGuardApiClientOptions {
  readonly baseUrl?: string;
  readonly fetchImpl?: typeof fetch;
}

export class DrainGuardApiError extends Error {
  constructor(
    message: string,
    readonly status?: number
  ) {
    super(message);
    this.name = "DrainGuardApiError";
  }
}

const normalizeBaseUrl = (baseUrl: string): string => baseUrl.replace(/\/+$/, "");

export const getDrainGuardApiBaseUrl = (): string =>
  normalizeBaseUrl(process.env.NEXT_PUBLIC_DRAINGUARD_API_URL ?? DRAINGUARD_DEFAULT_API_BASE_URL);

const requestJson = async <T>(
  baseUrl: string,
  path: string,
  init: RequestInit,
  fetchImpl: typeof fetch
): Promise<T> => {
  const response = await fetchImpl(`${baseUrl}${path}`, {
    cache: "no-store",
    ...init,
    headers: {
      "content-type": "application/json",
      ...(init.headers ?? {})
    }
  });

  if (!response.ok) {
    throw new DrainGuardApiError(`DrainGuard API returned HTTP ${response.status} for ${path}.`, response.status);
  }

  return (await response.json()) as T;
};

export const createDrainGuardApiClient = (
  options: CreateDrainGuardApiClientOptions = {}
): DrainGuardApiClient => {
  const baseUrl = normalizeBaseUrl(options.baseUrl ?? getDrainGuardApiBaseUrl());
  const fetchImpl = options.fetchImpl ?? fetch;

  return Object.freeze({
    baseUrl,
    getState: () => requestJson<DrainGuardSharedState>(baseUrl, "/state", { method: "GET" }, fetchImpl),
    advanceScenario: () =>
      requestJson<DrainGuardSharedState>(baseUrl, "/scenario/advance", { method: "POST" }, fetchImpl),
    resetScenario: () =>
      requestJson<DrainGuardSharedState>(baseUrl, "/scenario/reset", { method: "POST" }, fetchImpl),
    runGeminiReasoning: () =>
      requestJson<AgentReasoningApiResponse>(baseUrl, "/agent/reason", { method: "POST" }, fetchImpl)
  });
};
