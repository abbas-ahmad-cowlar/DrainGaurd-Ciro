import type { DrainGuardSharedState } from "./state.js";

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

export type GeminiReasoner = (state: DrainGuardSharedState) => Promise<AgentReasoningResult>;

interface GeminiGenerateContentResponse {
  readonly candidates?: Array<{
    readonly content?: {
      readonly parts?: Array<{
        readonly text?: string;
      }>;
    };
  }>;
}

const DEFAULT_GEMINI_MODEL = "gemini-3.5-flash";

const clampScore = (value: unknown): number => {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return 0;
  }

  return Math.max(0, Math.min(100, Math.round(value)));
};

const cleanError = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message.replace(/AIza[0-9A-Za-z_-]+/g, "[redacted]");
  }

  return "Gemini unavailable";
};

const fallbackReasoning = (state: DrainGuardSharedState, error?: string): AgentReasoningResult =>
  Object.freeze({
    source: "local_fallback" as const,
    summary: error
      ? `Local fallback used because Gemini was unavailable: ${error}.`
      : "Local fallback used because GOOGLE_API_KEY is not set.",
    classification:
      state.waterMainConfidence.score >= state.floodConfidence.score ? "water_main_burst" : "urban_flood",
    confidenceUpdates: Object.freeze({
      flood: state.floodConfidence.score,
      waterMain: state.waterMainConfidence.score,
      heat: state.heatConfidence.score
    }),
    recommendedActions: Object.freeze([
      state.waterMainConfidence.score >= 75
        ? "Keep utility repair primary and hold rescue in released or standby posture."
        : "Keep the verification task active before narrowing flood response.",
      "Keep heat medical outreach and water support protected.",
      "Keep all public alerts as simulated drafts requiring human approval."
    ]),
    alertDraft: Object.freeze({
      title:
        state.waterMainConfidence.score >= 75
          ? "G-10 localized water-main update draft"
          : "Cautious G-10 water advisory draft",
      body:
        state.waterMainConfidence.score >= 75
          ? "Simulated draft, not sent: Field evidence supports localized pipe leakage near the G-10 service road. Avoid the immediate work area."
          : "Simulated draft, not sent: Water is affecting the G-10 service road while responders verify the source.",
      simulated: true as const
    }),
    ...(error ? { error } : {})
  });

const promptForState = (state: DrainGuardSharedState): string =>
  [
    "You are the DrainGuard CIRO local backend reasoning adapter.",
    "Use only the synthetic scenario state below. Do not claim real dispatch, real public alert sending, or real social scraping.",
    "Return strict JSON only with keys: summary, classification, confidenceUpdates, recommendedActions, alertDraft.",
    "classification must be one of: urban_flood, water_main_burst, heat_emergency, unknown.",
    "confidenceUpdates must have integer fields flood, waterMain, heat.",
    "alertDraft must have title, body, simulated=true. Keep the body clearly marked as simulated draft, not sent.",
    JSON.stringify({
      currentScenarioStep: state.currentScenarioStep,
      activeIncidents: state.activeIncidents,
      floodConfidence: state.floodConfidence,
      waterMainConfidence: state.waterMainConfidence,
      heatConfidence: state.heatConfidence,
      heatSeverity: state.heatSeverity,
      resourceAssignments: state.resourceAssignments.map((assignment) => ({
        resourceType: assignment.resourceType,
        status: assignment.status,
        actionType: assignment.actionType
      })),
      latestAlertDrafts: state.alertDrafts.map((alert) => ({
        crisisType: alert.crisisType,
        status: alert.status,
        title: alert.messageTitle,
        body: alert.messageBody
      }))
    })
  ].join("\n");

const extractText = (response: GeminiGenerateContentResponse): string =>
  response.candidates
    ?.flatMap((candidate) => candidate.content?.parts ?? [])
    .map((part) => part.text ?? "")
    .join("\n")
    .trim() ?? "";

const parseJsonText = (text: string): unknown => {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const jsonText = fenced?.[1]?.trim() ?? text.trim();
  return JSON.parse(jsonText) as unknown;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const requireStructuredReasoning = (value: unknown, model: string): AgentReasoningResult => {
  if (!isRecord(value)) {
    throw new Error("Gemini response was not a JSON object.");
  }

  const confidenceUpdates = isRecord(value.confidenceUpdates) ? value.confidenceUpdates : {};
  const alertDraft = isRecord(value.alertDraft) ? value.alertDraft : {};
  const recommendedActions = Array.isArray(value.recommendedActions)
    ? value.recommendedActions.filter((action): action is string => typeof action === "string")
    : [];

  if (typeof value.summary !== "string" || typeof value.classification !== "string") {
    throw new Error("Gemini response missed required summary or classification fields.");
  }

  if (typeof alertDraft.title !== "string" || typeof alertDraft.body !== "string") {
    throw new Error("Gemini response missed required alert draft fields.");
  }

  return Object.freeze({
    source: "gemini" as const,
    model,
    summary: value.summary,
    classification: value.classification,
    confidenceUpdates: Object.freeze({
      flood: clampScore(confidenceUpdates.flood),
      waterMain: clampScore(confidenceUpdates.waterMain),
      heat: clampScore(confidenceUpdates.heat)
    }),
    recommendedActions: Object.freeze(recommendedActions),
    alertDraft: Object.freeze({
      title: alertDraft.title,
      body: alertDraft.body,
      simulated: true as const
    })
  });
};

export const createGeminiReasoner = (input: {
  readonly apiKey?: string;
  readonly model?: string;
  readonly fetchImpl?: typeof fetch;
} = {}): GeminiReasoner => {
  const apiKey = input.apiKey ?? process.env.GOOGLE_API_KEY;
  const model = input.model ?? process.env.GOOGLE_GEMINI_MODEL ?? DEFAULT_GEMINI_MODEL;
  const fetchImpl = input.fetchImpl ?? fetch;

  return async (state: DrainGuardSharedState): Promise<AgentReasoningResult> => {
    if (!apiKey) {
      return fallbackReasoning(state);
    }

    try {
      const response = await fetchImpl(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-goog-api-key": apiKey
          },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [{ text: promptForState(state) }]
              }
            ],
            generationConfig: {
              temperature: 0.2,
              responseMimeType: "application/json"
            }
          })
        }
      );

      if (!response.ok) {
        return fallbackReasoning(state, `Gemini HTTP ${response.status}`);
      }

      const json = (await response.json()) as GeminiGenerateContentResponse;
      const text = extractText(json);
      if (!text) {
        return fallbackReasoning(state, "Gemini returned no text candidate");
      }

      return requireStructuredReasoning(parseJsonText(text), model);
    } catch (error) {
      return fallbackReasoning(state, cleanError(error));
    }
  };
};
