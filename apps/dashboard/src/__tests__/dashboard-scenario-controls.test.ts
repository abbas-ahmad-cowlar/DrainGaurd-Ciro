import {
  DRAINGUARD_DEFAULT_API_BASE_URL,
  createDrainGuardApiClient
} from "../lib/api/drainguard-api.js";
import { assert, assertEqual, initialApiState, recoveryApiState } from "./dashboard-test-helpers.js";

const calls: Array<{ url: string; method: string }> = [];

const fetchImpl: typeof fetch = async (input, init) => {
  const url = input.toString();
  const method = init?.method ?? "GET";
  calls.push({ url, method });

  if (url.endsWith("/state")) {
    return new Response(JSON.stringify(initialApiState()), { status: 200 });
  }

  if (url.endsWith("/scenario/advance")) {
    return new Response(JSON.stringify(recoveryApiState()), { status: 200 });
  }

  if (url.endsWith("/scenario/reset")) {
    return new Response(JSON.stringify(initialApiState()), { status: 200 });
  }

  if (url.endsWith("/agent/reason")) {
    const state = recoveryApiState();
    return new Response(
      JSON.stringify({
        latestGeminiReasoningResult: state.latestGeminiReasoningResult,
        state
      }),
      { status: 200 }
    );
  }

  return new Response(JSON.stringify({ error: "unexpected_url" }), { status: 500 });
};

const client = createDrainGuardApiClient({
  baseUrl: "http://127.0.0.1:9999",
  fetchImpl
});

const fetched = await client.getState();
assertEqual(fetched.currentScenarioStep.title, "Citizen water reports arrive", "dashboard client fetches API state");

const advanced = await client.advanceScenario();
assertEqual(advanced.currentScenarioStep.id, "step_008_mobile_verification", "advance control consumes API state response");

const reset = await client.resetScenario();
assertEqual(reset.currentScenarioStep.id, "step_001_social_water", "reset control consumes API reset response");

const reasoned = await client.runGeminiReasoning();
assertEqual(
  reasoned.state.latestGeminiReasoningResult?.classification,
  "water_main_burst",
  "Gemini control consumes structured API reasoning response"
);

assertEqual(DRAINGUARD_DEFAULT_API_BASE_URL, "http://127.0.0.1:4100", "default API base URL is the local backend");
assert(
  calls.some((call) => call.url === "http://127.0.0.1:9999/state" && call.method === "GET"),
  "state fetch calls GET /state"
);
assert(
  calls.some((call) => call.url === "http://127.0.0.1:9999/scenario/advance" && call.method === "POST"),
  "Next signal calls POST /scenario/advance"
);
assert(
  calls.some((call) => call.url === "http://127.0.0.1:9999/scenario/reset" && call.method === "POST"),
  "Reset scenario calls POST /scenario/reset"
);
assert(
  calls.some((call) => call.url === "http://127.0.0.1:9999/agent/reason" && call.method === "POST"),
  "Ask Gemini calls POST /agent/reason"
);
