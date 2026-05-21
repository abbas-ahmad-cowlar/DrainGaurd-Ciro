import type { AgentOutputType, ObjectRef, ToolCallRef } from "@drainguard/contracts";
import type { ExecutorMode, ExecutorResultProvenance } from "../adapters/executor-types.js";
import { assertValidNoToolCallReason } from "./no-tool-call-policy.js";

export interface ToolPolicySubject {
  readonly mode?: ExecutorMode;
  readonly provenance: ExecutorResultProvenance;
  readonly outputType?: AgentOutputType;
  readonly outputObjectRefs?: readonly ObjectRef[];
  readonly stateDeltaRefs?: readonly ObjectRef[];
  readonly actionLedgerEntryIds?: readonly string[];
  readonly toolCallRefs?: readonly ToolCallRef[];
  readonly noToolCallReason?: string;
}

const STATE_CHANGING_OUTPUT_TYPES = new Set<AgentOutputType>([
  "classification",
  "allocation",
  "alert_sequence",
  "verification_task",
  "recovery",
  "degraded_mode"
]);

export const isStateChangingSubject = (subject: ToolPolicySubject): boolean => {
  if ((subject.actionLedgerEntryIds?.length ?? 0) > 0) {
    return true;
  }

  if ((subject.outputObjectRefs?.length ?? 0) > 0) {
    return true;
  }

  if (subject.outputType && STATE_CHANGING_OUTPUT_TYPES.has(subject.outputType)) {
    return true;
  }

  return false;
};

export const requiresToolCallRefs = (subject: ToolPolicySubject): boolean =>
  (subject.provenance === "antigravity_generated" || subject.provenance === "captured_replay") &&
  isStateChangingSubject(subject);

export const assertToolCallPolicy = (subject: ToolPolicySubject): void => {
  const toolCallCount = subject.toolCallRefs?.length ?? 0;

  if (requiresToolCallRefs(subject) && toolCallCount === 0) {
    throw new Error("State-changing live or captured Antigravity records require tool/action refs.");
  }

  if (!requiresToolCallRefs(subject) && toolCallCount === 0 && subject.noToolCallReason) {
    assertValidNoToolCallReason(subject.noToolCallReason);
  }

  if (requiresToolCallRefs(subject) && subject.noToolCallReason) {
    throw new Error("noToolCallReason cannot replace tool/action refs for state-changing records.");
  }
};
