export const DRAINGUARD_DEFAULT_API_BASE_URL = "http://127.0.0.1:4100";

export type MobileApiConnectionStatus = "checking" | "connected" | "api_offline" | "wrong_url";
export type CrisisType = "urban_flood" | "water_main_burst" | "heat_emergency" | "unknown";

export interface MobileApiConnectionResult {
  readonly status: MobileApiConnectionStatus;
  readonly label: "Checking" | "Connected" | "API offline" | "Wrong URL / cannot reach command server";
  readonly message: string;
  readonly actionableHint: string;
}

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
  readonly latestGeminiReasoningResult: unknown;
  readonly safety: {
    readonly syntheticData: true;
    readonly realDispatch: false;
    readonly realPublicAlerts: false;
    readonly realSocialScraping: false;
  };
}

export interface MobileVerificationFormPayload {
  readonly taskId: string;
  readonly incidentId: string;
  readonly responderId: string;
  readonly observations: {
    readonly waterDepthCm: number;
    readonly visiblePipeLeakage: boolean;
    readonly roadBlockageLevel: "none" | "partial" | "full";
    readonly locationConfidenceScore: number;
    readonly responderConfidenceScore: number;
    readonly notes?: string;
  };
}

export interface DrainGuardMobileApiClient {
  readonly baseUrl: string;
  readonly checkHealth: () => Promise<MobileApiConnectionResult>;
  readonly getState: () => Promise<DrainGuardSharedState>;
  readonly submitVerification: (payload: MobileVerificationFormPayload) => Promise<DrainGuardSharedState>;
}

export interface CreateDrainGuardMobileApiClientOptions {
  readonly baseUrl?: string;
  readonly fetchImpl?: typeof fetch;
}

interface HealthResponse {
  readonly ok?: boolean;
  readonly service?: string;
  readonly dataMode?: string;
}

export class DrainGuardMobileApiError extends Error {
  constructor(
    message: string,
    readonly status?: number
  ) {
    super(message);
    this.name = "DrainGuardMobileApiError";
  }
}

export const normalizeApiBaseUrl = (baseUrl: string): string => baseUrl.trim().replace(/\/+$/, "");

const isDefaultLocalUrl = (baseUrl: string): boolean => normalizeApiBaseUrl(baseUrl) === DRAINGUARD_DEFAULT_API_BASE_URL;

const connected = (): MobileApiConnectionResult =>
  Object.freeze({
    status: "connected" as const,
    label: "Connected" as const,
    message: "Connected to the DrainGuard command server.",
    actionableHint: "Latest command state loaded."
  });

const apiOffline = (): MobileApiConnectionResult =>
  Object.freeze({
    status: "api_offline" as const,
    label: "API offline" as const,
    message: "API offline. Start the local DrainGuard command server.",
    actionableHint: "Run npm run api:dev, then retry."
  });

const wrongUrl = (): MobileApiConnectionResult =>
  Object.freeze({
    status: "wrong_url" as const,
    label: "Wrong URL / cannot reach command server" as const,
    message: "Wrong URL / cannot reach command server.",
    actionableHint: "Use http://<laptop-ip>:4100 for a phone or http://127.0.0.1:4100 for local web."
  });

export const checkingConnection = (): MobileApiConnectionResult =>
  Object.freeze({
    status: "checking" as const,
    label: "Checking" as const,
    message: "Checking command server connection.",
    actionableHint: "Keep this screen open while the app refreshes."
  });

const assertValidBaseUrl = (baseUrl: string): void => {
  try {
    const url = new URL(baseUrl);
    if (!["http:", "https:"].includes(url.protocol)) {
      throw new Error("unsupported protocol");
    }
  } catch {
    throw new DrainGuardMobileApiError("API URL must be a full http:// or https:// URL.");
  }
};

const requestJson = async <T>(
  baseUrl: string,
  path: string,
  init: RequestInit,
  fetchImpl: typeof fetch
): Promise<T> => {
  assertValidBaseUrl(baseUrl);
  const response = await fetchImpl(`${baseUrl}${path}`, {
    ...init,
    headers: {
      "content-type": "application/json",
      ...(init.headers ?? {})
    }
  });

  if (!response.ok) {
    throw new DrainGuardMobileApiError(`DrainGuard API returned HTTP ${response.status} for ${path}.`, response.status);
  }

  return (await response.json()) as T;
};

export const createDrainGuardMobileApiClient = (
  options: CreateDrainGuardMobileApiClientOptions = {}
): DrainGuardMobileApiClient => {
  const baseUrl = normalizeApiBaseUrl(options.baseUrl ?? DRAINGUARD_DEFAULT_API_BASE_URL);
  const fetchImpl = options.fetchImpl ?? fetch;

  return Object.freeze({
    baseUrl,
    checkHealth: async () => {
      try {
        const health = await requestJson<HealthResponse>(baseUrl, "/health", { method: "GET" }, fetchImpl);
        if (health.ok === true && health.service === "drainguard-local-api" && health.dataMode === "scenario") {
          return connected();
        }

        return wrongUrl();
      } catch (error) {
        if (error instanceof DrainGuardMobileApiError && error.message.includes("API URL")) {
          return wrongUrl();
        }

        return isDefaultLocalUrl(baseUrl) ? apiOffline() : wrongUrl();
      }
    },
    getState: () => requestJson<DrainGuardSharedState>(baseUrl, "/state", { method: "GET" }, fetchImpl),
    submitVerification: (payload: MobileVerificationFormPayload) =>
      requestJson<DrainGuardSharedState>(
        baseUrl,
        "/mobile/verification",
        {
          method: "POST",
          body: JSON.stringify({
            kind: "field_verification_report",
            taskId: payload.taskId,
            incidentId: payload.incidentId,
            responderId: payload.responderId,
            observations: payload.observations
          })
        },
        fetchImpl
      )
  });
};
