import {
  createBlockedExecutorResult,
  createRealEvidenceExecutorResult,
  validateRealExecutorProvenance,
  type AgentExecutor,
  type RealExecutorProvenance
} from "./executor-types.js";

export const createAntigravityExecutor = (provenance?: RealExecutorProvenance): AgentExecutor => ({
  mode: "live_antigravity",
  execute: async (request) => {
    const provenanceError = validateRealExecutorProvenance(provenance, "live_antigravity_gemini");
    if (provenanceError || !provenance) {
      return createBlockedExecutorResult(request, provenanceError ?? "Live executor requires real provenance.");
    }

    return createRealEvidenceExecutorResult(request, "live_antigravity", provenance);
  }
});
