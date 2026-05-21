import {
  createBlockedExecutorResult,
  createRealEvidenceExecutorResult,
  validateRealExecutorProvenance,
  type AgentExecutor,
  type RealExecutorProvenance
} from "./executor-types.js";

export const createCapturedReplayExecutor = (provenance?: RealExecutorProvenance): AgentExecutor => ({
  mode: "captured_replay",
  execute: async (request) => {
    const provenanceError = validateRealExecutorProvenance(provenance, "captured_antigravity_gemini_replay");
    if (provenanceError || !provenance) {
      return createBlockedExecutorResult(request, provenanceError ?? "Captured replay executor requires real provenance.");
    }

    return createRealEvidenceExecutorResult(request, "captured_replay", provenance);
  }
});
