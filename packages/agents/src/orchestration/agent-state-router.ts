import type { ActionLedgerEntry, AgentOutput, AgentTraceEvent, ObjectRef, PrefixedId } from "@drainguard/contracts";

export interface AgentStateDeltaPackage {
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly stateDeltaRefs: readonly ObjectRef[];
  readonly actionLedgerEntryIds: readonly PrefixedId<"actionLedgerEntry">[];
  readonly traceEventIds: readonly PrefixedId<"agentTraceEvent">[];
  readonly synthetic: true;
}

const uniqueObjectRefs = (refs: readonly ObjectRef[]): readonly ObjectRef[] => {
  const seen = new Set<string>();
  const unique: ObjectRef[] = [];

  for (const ref of refs) {
    const key = `${ref.type}:${ref.id}`;
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(Object.freeze({ ...ref }) as ObjectRef);
    }
  }

  return Object.freeze(unique);
};

const uniqueIds = <T extends string>(ids: readonly T[]): readonly T[] => Object.freeze([...new Set(ids)]);

export const createAgentStateDeltaPackage = (input: {
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly agentOutputs: readonly AgentOutput[];
  readonly traceEvents: readonly AgentTraceEvent[];
  readonly actionLedgerEntries: readonly ActionLedgerEntry[];
}): AgentStateDeltaPackage =>
  Object.freeze({
    scenarioRunId: input.scenarioRunId,
    stateDeltaRefs: uniqueObjectRefs([
      ...input.agentOutputs.flatMap((output) => output.stateDeltaRefs),
      ...input.traceEvents.flatMap((event) => event.outputObjectRefs)
    ]),
    actionLedgerEntryIds: uniqueIds([
      ...input.agentOutputs.flatMap((output) => output.actionLedgerEntryIds),
      ...input.traceEvents.flatMap((event) => event.actionLedgerEntryIds ?? []),
      ...input.actionLedgerEntries.map((entry) => entry.id)
    ]),
    traceEventIds: uniqueIds(input.traceEvents.map((event) => event.id)),
    synthetic: true as const
  });
