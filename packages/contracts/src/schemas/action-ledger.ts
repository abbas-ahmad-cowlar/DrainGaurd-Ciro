import { ActionTypeSchema, AgentNameSchema, StakeholderTypeSchema, type ActionType, type AgentName, type StakeholderType } from "../enums.js";
import type { PrefixedId } from "../id-prefixes.js";
import type { ObjectRef } from "../object-refs.js";
import { OBJECT_REF_ID_TYPES } from "../object-refs.js";
import { createEnumSchema, createObjectSchema } from "../schema.js";
import type { ValidationIssue } from "../schema.js";
import {
  addIssue,
  childPath,
  optionalEnum,
  optionalId,
  optionalIdArray,
  optionalTimestamp,
  requireBooleanValue,
  requireEnum,
  requireId,
  requireRecord,
  requireString,
  requireTimestamp,
  type MutableIssues
} from "../validation/object-validation.js";
import { ID_PREFIXES } from "../id-prefixes.js";

export const ACTION_LEDGER_STATUSES = ["proposed", "pending_approval", "approved_for_simulation", "simulated", "updated", "retracted", "released", "archived"] as const;
export type ActionLedgerStatus = (typeof ACTION_LEDGER_STATUSES)[number];
export const ActionLedgerStatusSchema = createEnumSchema("ActionLedgerStatus", ACTION_LEDGER_STATUSES);

export interface ActionLedgerEntry {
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
  readonly simulated: true;
  readonly synthetic: true;
  readonly updatedAt?: string;
  readonly approvedAt?: string;
  readonly stakeholderType?: StakeholderType;
  readonly relatedResourceAllocationIds?: readonly PrefixedId<"resourceAllocation">[];
  readonly relatedMessageId?: PrefixedId<"stakeholderMessage">;
  readonly relatedAlertId?: PrefixedId<"publicAlert">;
  readonly relatedSimulationResultId?: PrefixedId<"simulationResult">;
  readonly relatedTraceEventIds?: readonly PrefixedId<"agentTraceEvent">[];
}

export const validateObjectRefShape = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  const type = requireString(record, "type", path, issues);
  const id = requireString(record, "id", path, issues);
  if (!type || !id) {
    return;
  }

  if (!(type in OBJECT_REF_ID_TYPES)) {
    addIssue(issues, childPath(path, "type"), "invalid_object_ref_type", "object ref type must be a known contract object type", type);
    return;
  }

  const idPrefixType = OBJECT_REF_ID_TYPES[type as keyof typeof OBJECT_REF_ID_TYPES];
  if (!id.startsWith(ID_PREFIXES[idPrefixType])) {
    addIssue(issues, childPath(path, "id"), "invalid_object_ref_id", `object ref id must match ${type} prefix`, id);
  }
};

export const ActionLedgerEntrySchema = createObjectSchema<ActionLedgerEntry>("ActionLedgerEntry", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "actionLedgerEntry", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireId(record, "incidentId", "incident", path, issues);
  requireEnum(record, "actionType", ActionTypeSchema, path, issues);
  requireEnum(record, "status", ActionLedgerStatusSchema, path, issues);
  requireTimestamp(record, "createdAt", path, issues);
  requireEnum(record, "createdByAgent", AgentNameSchema, path, issues);
  const triggerRef = requireRecord(record, "triggerRef", path, issues);
  if (triggerRef) {
    validateObjectRefShape(triggerRef, childPath(path, "triggerRef"), issues);
  }
  const targetRef = requireRecord(record, "targetRef", path, issues);
  if (targetRef) {
    validateObjectRefShape(targetRef, childPath(path, "targetRef"), issues);
  }
  requireString(record, "summary", path, issues);
  requireBooleanValue(record, "simulated", true, path, issues);
  requireBooleanValue(record, "synthetic", true, path, issues);
  optionalTimestamp(record, "updatedAt", path, issues);
  optionalTimestamp(record, "approvedAt", path, issues);
  optionalEnum(record, "stakeholderType", StakeholderTypeSchema, path, issues);
  optionalIdArray(record, "relatedResourceAllocationIds", "resourceAllocation", path, issues);
  optionalId(record, "relatedMessageId", "stakeholderMessage", path, issues);
  optionalId(record, "relatedAlertId", "publicAlert", path, issues);
  optionalId(record, "relatedSimulationResultId", "simulationResult", path, issues);
  optionalIdArray(record, "relatedTraceEventIds", "agentTraceEvent", path, issues);

  return issues;
});
