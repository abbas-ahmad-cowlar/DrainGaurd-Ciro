import {
  ActionLedgerEntrySchema,
  type ActionLedgerEntry,
  type ActionType,
  type AgentName,
  type ObjectRef,
  type PrefixedId,
  type StakeholderType
} from "@drainguard/contracts";
import type { ActionLedgerStatus } from "@drainguard/contracts";

export interface LinkActionLedgerEntryInput {
  readonly id: PrefixedId<"actionLedgerEntry">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly incidentId: PrefixedId<"incident">;
  readonly actionType: ActionType;
  readonly status: ActionLedgerStatus;
  readonly createdAt: string;
  readonly createdByAgent: AgentName;
  readonly triggerRef: ObjectRef;
  readonly targetRef: ObjectRef;
  readonly summary: string;
  readonly updatedAt?: string;
  readonly approvedAt?: string;
  readonly stakeholderType?: StakeholderType;
  readonly relatedResourceAllocationIds?: readonly PrefixedId<"resourceAllocation">[];
  readonly relatedMessageId?: PrefixedId<"stakeholderMessage">;
  readonly relatedAlertId?: PrefixedId<"publicAlert">;
  readonly relatedSimulationResultId?: PrefixedId<"simulationResult">;
  readonly relatedTraceEventIds?: readonly PrefixedId<"agentTraceEvent">[];
}

export const linkActionLedgerEntry = (input: LinkActionLedgerEntryInput): ActionLedgerEntry => {
  const entry = {
    ...input,
    simulated: true as const,
    synthetic: true as const
  };

  const result = ActionLedgerEntrySchema.safeParse(entry);
  if (!result.success) {
    throw new Error(`ActionLedgerEntry validation failed: ${result.issues[0]?.message ?? "unknown issue"}`);
  }

  return result.data;
};
