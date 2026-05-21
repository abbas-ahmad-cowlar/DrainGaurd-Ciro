import { AlertStatusSchema, CrisisTypeSchema, SeverityLevelSchema, StakeholderTypeSchema, type AlertStatus, type CrisisType, type SeverityLevel, type StakeholderType } from "../enums.js";
import type { PrefixedId } from "../id-prefixes.js";
import { createEnumSchema, createObjectSchema } from "../schema.js";
import type { ValidationIssue } from "../schema.js";
import {
  optionalId,
  optionalTimestamp,
  requireBooleanValue,
  requireEnum,
  requireId,
  requireIdArray,
  requireInteger,
  requireScore,
  requireString,
  requireTimestamp,
  type MutableIssues
} from "../validation/object-validation.js";

export const MESSAGE_CHANNELS = ["in_app", "sms_draft", "radio_note", "dashboard_note", "press_summary"] as const;
export type MessageChannel = (typeof MESSAGE_CHANNELS)[number];
export const MessageChannelSchema = createEnumSchema("MessageChannel", MESSAGE_CHANNELS);

export const STAKEHOLDER_MESSAGE_STATUSES = ["drafted", "updated", "superseded", "retracted", "simulated_sent"] as const;
export type StakeholderMessageStatus = (typeof STAKEHOLDER_MESSAGE_STATUSES)[number];
export const StakeholderMessageStatusSchema = createEnumSchema("StakeholderMessageStatus", STAKEHOLDER_MESSAGE_STATUSES);

export interface StakeholderMessage {
  readonly id: PrefixedId<"stakeholderMessage">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly incidentId: PrefixedId<"incident">;
  readonly stakeholderType: StakeholderType;
  readonly channel: MessageChannel;
  readonly status: StakeholderMessageStatus;
  readonly title: string;
  readonly body: string;
  readonly createdAt: string;
  readonly audienceZoneIds: readonly PrefixedId<"zone">[];
  readonly humanApprovalRequired: boolean;
  readonly simulated: true;
  readonly synthetic: true;
  readonly relatedAlertId?: PrefixedId<"publicAlert">;
  readonly supersedesMessageId?: PrefixedId<"stakeholderMessage">;
  readonly approvedAt?: string;
  readonly actionLedgerEntryId?: PrefixedId<"actionLedgerEntry">;
  readonly traceEventId?: PrefixedId<"agentTraceEvent">;
}

export interface PublicAlert {
  readonly id: PrefixedId<"publicAlert">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly incidentId: PrefixedId<"incident">;
  readonly status: AlertStatus;
  readonly createdAt: string;
  readonly audienceZoneIds: readonly PrefixedId<"zone">[];
  readonly crisisType: CrisisType;
  readonly severityLevel: SeverityLevel;
  readonly messageTitle: string;
  readonly messageBody: string;
  readonly recommendedSendAt: string;
  readonly sequenceOrder: number;
  readonly stagingRationale: string;
  readonly delayReason: string;
  readonly safetyOverrideApplied: boolean;
  readonly approvalStateReason: string;
  readonly sideEffectRiskScore: number;
  readonly humanApprovalRequired: true;
  readonly simulated: true;
  readonly synthetic: true;
  readonly approvedAt?: string;
  readonly approvedByRole?: string;
  readonly supersedesAlertId?: PrefixedId<"publicAlert">;
  readonly correctionOfAlertId?: PrefixedId<"publicAlert">;
  readonly actionLedgerEntryId?: PrefixedId<"actionLedgerEntry">;
  readonly traceEventId?: PrefixedId<"agentTraceEvent">;
}

export const StakeholderMessageSchema = createObjectSchema<StakeholderMessage>("StakeholderMessage", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "stakeholderMessage", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireId(record, "incidentId", "incident", path, issues);
  requireEnum(record, "stakeholderType", StakeholderTypeSchema, path, issues);
  requireEnum(record, "channel", MessageChannelSchema, path, issues);
  requireEnum(record, "status", StakeholderMessageStatusSchema, path, issues);
  requireString(record, "title", path, issues);
  requireString(record, "body", path, issues);
  requireTimestamp(record, "createdAt", path, issues);
  requireIdArray(record, "audienceZoneIds", "zone", path, issues);
  requireBooleanValue(record, "simulated", true, path, issues);
  requireBooleanValue(record, "synthetic", true, path, issues);
  if (typeof record.humanApprovalRequired !== "boolean") {
    requireBooleanValue(record, "humanApprovalRequired", true, path, issues);
  }
  optionalId(record, "relatedAlertId", "publicAlert", path, issues);
  optionalId(record, "supersedesMessageId", "stakeholderMessage", path, issues);
  optionalTimestamp(record, "approvedAt", path, issues);
  optionalId(record, "actionLedgerEntryId", "actionLedgerEntry", path, issues);
  optionalId(record, "traceEventId", "agentTraceEvent", path, issues);

  return issues;
});

export const PublicAlertSchema = createObjectSchema<PublicAlert>("PublicAlert", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "publicAlert", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireId(record, "incidentId", "incident", path, issues);
  requireEnum(record, "status", AlertStatusSchema, path, issues);
  requireTimestamp(record, "createdAt", path, issues);
  requireIdArray(record, "audienceZoneIds", "zone", path, issues);
  requireEnum(record, "crisisType", CrisisTypeSchema, path, issues);
  requireEnum(record, "severityLevel", SeverityLevelSchema, path, issues);
  requireString(record, "messageTitle", path, issues);
  requireString(record, "messageBody", path, issues);
  requireTimestamp(record, "recommendedSendAt", path, issues);
  requireInteger(record, "sequenceOrder", path, issues, 1);
  requireString(record, "stagingRationale", path, issues);
  requireString(record, "delayReason", path, issues);
  requireBooleanValue(record, "safetyOverrideApplied", record.safetyOverrideApplied === true, path, issues);
  requireString(record, "approvalStateReason", path, issues);
  requireScore(record, "sideEffectRiskScore", path, issues);
  requireBooleanValue(record, "humanApprovalRequired", true, path, issues);
  requireBooleanValue(record, "simulated", true, path, issues);
  requireBooleanValue(record, "synthetic", true, path, issues);
  optionalTimestamp(record, "approvedAt", path, issues);
  optionalId(record, "supersedesAlertId", "publicAlert", path, issues);
  optionalId(record, "correctionOfAlertId", "publicAlert", path, issues);
  optionalId(record, "actionLedgerEntryId", "actionLedgerEntry", path, issues);
  optionalId(record, "traceEventId", "agentTraceEvent", path, issues);
  if ("approvedByRole" in record) {
    requireString(record, "approvedByRole", path, issues);
  }

  return issues;
});
