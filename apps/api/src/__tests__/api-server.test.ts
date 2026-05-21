import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import type { AddressInfo } from "node:net";
import {
  createDrainGuardApiServer,
  createInMemoryDrainGuardStateStore,
  type AgentReasoningResult,
  type DrainGuardApiServer
} from "../server.js";

const readJson = async <T>(response: Response): Promise<T> => {
  assert.equal(response.headers.get("content-type")?.startsWith("application/json"), true);
  return (await response.json()) as T;
};

describe("DrainGuard local command server", () => {
  let server: DrainGuardApiServer;
  let baseUrl: string;

  beforeEach(async () => {
    server = createDrainGuardApiServer({
      stateStore: createInMemoryDrainGuardStateStore(),
      geminiReasoner: async (): Promise<AgentReasoningResult> => ({
        source: "gemini",
        model: "test-gemini",
        summary: "Gemini test double reviewed the current DrainGuard state.",
        classification: "water_main_burst",
        confidenceUpdates: {
          flood: 40,
          waterMain: 91,
          heat: 80
        },
        recommendedActions: ["Keep utility repair primary.", "Keep heat outreach protected."],
        alertDraft: {
          title: "G-10 localized water-main update draft",
          body: "Simulated draft, not sent: localized pipe leakage verified.",
          simulated: true
        }
      })
    });
    await server.listen({ host: "127.0.0.1", port: 0 });
    const address = server.address() as AddressInfo;
    baseUrl = `http://${address.address}:${address.port}`;
  });

  afterEach(async () => {
    await server.close();
  });

  it("serves health and advances the shared scenario state over HTTP", async () => {
    const health = await readJson<{ ok: boolean; dataMode: string }>(await fetch(`${baseUrl}/health`));
    assert.deepEqual(health, {
      ok: true,
      service: "drainguard-local-api",
      dataMode: "scenario"
    });

    const before = await readJson<{ currentScenarioStep: { id: string | null }; actionEventLog: unknown[] }>(
      await fetch(`${baseUrl}/state`)
    );
    assert.equal(before.currentScenarioStep.id, null);
    assert.equal(before.actionEventLog.length, 0);

    const advanced = await readJson<{ currentScenarioStep: { id: string | null }; actionEventLog: unknown[] }>(
      await fetch(`${baseUrl}/scenario/advance`, { method: "POST" })
    );

    assert.equal(advanced.currentScenarioStep.id, "step_001_social_water");
    assert.ok(advanced.actionEventLog.length > before.actionEventLog.length);
  });

  it("mobile verification causes recovery state with confidence, resource, alert, and log changes", async () => {
    for (let index = 0; index < 7; index += 1) {
      await fetch(`${baseUrl}/scenario/advance`, { method: "POST" });
    }

    const before = await readJson<{
      currentScenarioStep: { id: string | null };
      floodConfidence: { score: number };
      waterMainConfidence: { score: number };
    }>(await fetch(`${baseUrl}/state`));

    assert.equal(before.currentScenarioStep.id, "step_007_utility_clue");
    assert.equal(before.floodConfidence.score, 68);
    assert.equal(before.waterMainConfidence.score, 64);

    const after = await readJson<{
      currentScenarioStep: { id: string | null };
      floodConfidence: { score: number };
      waterMainConfidence: { score: number };
      resourceAssignments: Array<{ resourceType: string; status: string }>;
      alertDrafts: Array<{ crisisType: string; status: string; messageBody: string }>;
      actionEventLog: Array<{ cause?: string; summary: string }>;
    }>(
      await fetch(`${baseUrl}/mobile/verification`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          observations: {
            waterDepthCm: 12,
            waterSource: "pipe_leakage",
            visiblePipeLeakage: true,
            roadBlockageLevel: "partial",
            drainOverflowVisible: false,
            flowDirection: "from_pipe",
            simulatedPhotoAttached: true
          },
          locationConfidenceScore: 88,
          responderConfidenceScore: 92,
          notes: "Synthetic field responder confirms shallow localized water and visible pipe leakage."
        })
      })
    );

    assert.equal(after.currentScenarioStep.id, "step_008_mobile_verification");
    assert.equal(after.floodConfidence.score, 42);
    assert.equal(after.waterMainConfidence.score, 90);
    assert.ok(after.resourceAssignments.some((assignment) => assignment.resourceType === "utility_crew" && assignment.status === "reassigned"));
    assert.ok(after.resourceAssignments.some((assignment) => assignment.resourceType === "rescue_team" && assignment.status === "released"));
    assert.ok(after.alertDrafts.some((alert) => alert.crisisType === "water_main_burst" && alert.status === "corrected" && alert.messageBody.includes("localized pipe leakage")));
    assert.ok(after.actionEventLog.some((entry) => entry.cause === "mobile_verification" && entry.summary.includes("Mobile verification")));
  });

  it("stores Gemini reasoning when a reasoner is available", async () => {
    const result = await readJson<{ latestGeminiReasoningResult: AgentReasoningResult }>(
      await fetch(`${baseUrl}/agent/reason`, { method: "POST" })
    );

    assert.equal(result.latestGeminiReasoningResult.source, "gemini");
    assert.equal(result.latestGeminiReasoningResult.classification, "water_main_burst");
  });
});
