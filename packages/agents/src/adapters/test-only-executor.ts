import {
  createTestOnlyExecutorResult,
  type AgentExecutor
} from "./executor-types.js";

export const createTestOnlyExecutor = (_label = "test-only"): AgentExecutor => ({
  mode: "test_only",
  execute: async (request) => createTestOnlyExecutorResult(request)
});
