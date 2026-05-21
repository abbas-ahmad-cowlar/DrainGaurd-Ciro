import {
  CrisisTypeSchema,
  IncidentStatusSchema,
  ScenarioEventTypeSchema,
  SeverityLevelSchema,
  StakeholderTypeSchema,
  type CrisisType,
  type IncidentStatus,
  type SeverityLevel,
  type StakeholderType
} from "../enums.js";
import type { PrefixedId } from "../id-prefixes.js";
import { createEnumSchema, createObjectSchema } from "../schema.js";
import type { ValidationIssue } from "../schema.js";
import { FieldVerificationTaskStatusSchema, type FieldVerificationTaskStatus } from "./verification.js";
import {
  addIssue,
  childPath,
  optionalId,
  requireEnum,
  requireId,
  requireIdArray,
  requireInteger,
  requireRecord,
  requireRecordArray,
  requireString,
  requireTimestamp,
  type MutableIssues
} from "../validation/object-validation.js";

export const MOBILE_SYNC_STATUSES = ["synced", "pending_sync", "sync_failed"] as const;
export type MobileSyncStatus = (typeof MOBILE_SYNC_STATUSES)[number];
export const MobileSyncStatusSchema = createEnumSchema("MobileSyncStatus", MOBILE_SYNC_STATUSES);

export interface DashboardViewModel {
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly generatedAt: string;
  readonly currentStepId: PrefixedId<"scenarioStep">;
  readonly syntheticDataLabel: string;
  readonly operations: Record<string, unknown>;
  readonly decisions: Record<string, unknown>;
  readonly evidence: Record<string, unknown>;
  readonly banners: readonly Record<string, unknown>[];
  readonly demoControls?: readonly Record<string, unknown>[];
  readonly exportRefs?: readonly Record<string, unknown>[];
}

export interface MobileAssignmentFeedItem {
  readonly taskId: PrefixedId<"fieldVerificationTask">;
  readonly incidentId: PrefixedId<"incident">;
  readonly title: string;
  readonly status: FieldVerificationTaskStatus;
  readonly severityLevel: SeverityLevel;
  readonly etaMinutes: number;
  readonly resourceAssignmentId?: PrefixedId<"resourceAssignment">;
  readonly resourceAllocationId?: PrefixedId<"resourceAllocation">;
  readonly resourceId?: PrefixedId<"resource">;
  readonly traceEventId?: PrefixedId<"agentTraceEvent">;
}

export interface MobileViewModel {
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly generatedAt: string;
  readonly responderId: PrefixedId<"syntheticResponder">;
  readonly syntheticDataLabel: string;
  readonly assignmentFeed: readonly MobileAssignmentFeedItem[];
  readonly activeTask: Record<string, unknown> | null;
  readonly incidentDetail: Record<string, unknown> | null;
  readonly messagePreview: readonly Record<string, unknown>[];
  readonly degradedNotices: readonly Record<string, unknown>[];
  readonly postSubmitResult?: Record<string, unknown>;
  readonly localSyncStatus?: MobileSyncStatus;
}

const FORBIDDEN_DASHBOARD_KEYS = ["citywideSearch", "productionDispatchControls", "userManagement", "allHazards", "arbitraryIncidentCreation"];

const validateBanner = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  requireString(record, "type", path, issues);
  requireString(record, "message", path, issues);
};

const validateDashboardOperations = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  requireIdArray(record, "incidentIds", "incident", path, issues);
  requireIdArray(record, "activeZoneIds", "zone", path, issues);
  requireIdArray(record, "resourceIds", "resource", path, issues);
  if ("degradedModeEventIds" in record) {
    requireIdArray(record, "degradedModeEventIds", "degradedModeEvent", path, issues);
  }
};

const validateDashboardDecisions = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  if ("selectedPlanId" in record) {
    requireId(record, "selectedPlanId", "allocationPlan", path, issues);
  }
  requireIdArray(record, "candidatePlanIds", "allocationPlan", path, issues);
  requireIdArray(record, "publicAlertIds", "publicAlert", path, issues);
  requireIdArray(record, "stakeholderMessageIds", "stakeholderMessage", path, issues);
  requireIdArray(record, "actionLedgerEntryIds", "actionLedgerEntry", path, issues);
};

const validateDashboardEvidence = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  optionalId(record, "simulationResultId", "simulationResult", path, issues);
  optionalId(record, "baselineComparisonId", "baselineComparison", path, issues);
  requireIdArray(record, "traceEventIds", "agentTraceEvent", path, issues);
};

const validateDemoControl = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  const label = requireString(record, "label", path, issues);
  requireEnum(record, "eventType", ScenarioEventTypeSchema, path, issues);
  if (typeof label === "string" && /\b(citywide|dispatch|production|user management)\b/i.test(label)) {
    addIssue(issues, childPath(path, "label"), "forbidden_dashboard_control", "demo controls must stay scenario-bounded and non-production", label);
  }
};

const validateExportRef = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  requireString(record, "label", path, issues);
  requireString(record, "ref", path, issues);
};

const validateAssignmentFeedItem = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  requireId(record, "taskId", "fieldVerificationTask", path, issues);
  requireId(record, "incidentId", "incident", path, issues);
  requireString(record, "title", path, issues);
  requireEnum(record, "status", FieldVerificationTaskStatusSchema, path, issues);
  requireEnum(record, "severityLevel", SeverityLevelSchema, path, issues);
  requireInteger(record, "etaMinutes", path, issues, 0);
  optionalId(record, "resourceAssignmentId", "resourceAssignment", path, issues);
  optionalId(record, "resourceAllocationId", "resourceAllocation", path, issues);
  optionalId(record, "resourceId", "resource", path, issues);
  optionalId(record, "traceEventId", "agentTraceEvent", path, issues);
};

const validateActiveTask = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  requireId(record, "taskId", "fieldVerificationTask", path, issues);
  if (!Array.isArray(record.requiredEvidence) || record.requiredEvidence.some((item) => typeof item !== "string")) {
    addIssue(issues, childPath(path, "requiredEvidence"), "invalid_required_evidence", "activeTask.requiredEvidence must be a string array", record.requiredEvidence);
  }
};

const validateIncidentDetail = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  requireId(record, "incidentId", "incident", path, issues);
  requireEnum(record, "primaryCrisisType", CrisisTypeSchema, path, issues);
  requireEnum(record, "status", IncidentStatusSchema, path, issues);
  requireId(record, "classificationId", "classification", path, issues);
  requireId(record, "severityAssessmentId", "severityAssessment", path, issues);
};

const validateMessagePreview = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  requireId(record, "messageId", "stakeholderMessage", path, issues);
  requireEnum(record, "stakeholderType", StakeholderTypeSchema, path, issues);
  requireString(record, "title", path, issues);
};

const validateDegradedNotice = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  requireId(record, "degradedModeEventId", "degradedModeEvent", path, issues);
  requireString(record, "message", path, issues);
};

const validatePostSubmitResult = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  requireString(record, "summary", path, issues);
  requireId(record, "traceEventId", "agentTraceEvent", path, issues);
};

export const DashboardViewModelSchema = createObjectSchema<DashboardViewModel>("DashboardViewModel", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  for (const key of FORBIDDEN_DASHBOARD_KEYS) {
    if (key in record) {
      addIssue(issues, childPath(path, key), "forbidden_dashboard_field", "DashboardViewModel must not include production or citywide fields", record[key]);
    }
  }

  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireTimestamp(record, "generatedAt", path, issues);
  requireId(record, "currentStepId", "scenarioStep", path, issues);
  const syntheticDataLabel = requireString(record, "syntheticDataLabel", path, issues);
  if (syntheticDataLabel !== undefined && !syntheticDataLabel.toLowerCase().includes("synthetic")) {
    addIssue(issues, childPath(path, "syntheticDataLabel"), "missing_synthetic_label", "syntheticDataLabel must visibly identify synthetic demo data", syntheticDataLabel);
  }
  const operations = requireRecord(record, "operations", path, issues);
  if (operations) {
    validateDashboardOperations(operations, childPath(path, "operations"), issues);
  }
  const decisions = requireRecord(record, "decisions", path, issues);
  if (decisions) {
    validateDashboardDecisions(decisions, childPath(path, "decisions"), issues);
  }
  const evidence = requireRecord(record, "evidence", path, issues);
  if (evidence) {
    validateDashboardEvidence(evidence, childPath(path, "evidence"), issues);
  }
  const banners = requireRecordArray(record, "banners", path, issues);
  if (banners) {
    for (const [index, banner] of banners.entries()) {
      validateBanner(banner, `${childPath(path, "banners")}[${index}]`, issues);
    }
  }
  const demoControls = "demoControls" in record ? requireRecordArray(record, "demoControls", path, issues) : undefined;
  if (demoControls) {
    for (const [index, control] of demoControls.entries()) {
      validateDemoControl(control, `${childPath(path, "demoControls")}[${index}]`, issues);
    }
  }
  const exportRefs = "exportRefs" in record ? requireRecordArray(record, "exportRefs", path, issues) : undefined;
  if (exportRefs) {
    for (const [index, exportRef] of exportRefs.entries()) {
      validateExportRef(exportRef, `${childPath(path, "exportRefs")}[${index}]`, issues);
    }
  }

  return issues;
});

export const MobileViewModelSchema = createObjectSchema<MobileViewModel>("MobileViewModel", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireTimestamp(record, "generatedAt", path, issues);
  requireId(record, "responderId", "syntheticResponder", path, issues);
  const syntheticDataLabel = requireString(record, "syntheticDataLabel", path, issues);
  if (syntheticDataLabel !== undefined && !syntheticDataLabel.toLowerCase().includes("synthetic")) {
    addIssue(issues, childPath(path, "syntheticDataLabel"), "missing_synthetic_label", "syntheticDataLabel must visibly identify synthetic demo data", syntheticDataLabel);
  }
  const assignmentFeed = requireRecordArray(record, "assignmentFeed", path, issues);
  if (assignmentFeed) {
    for (const [index, assignment] of assignmentFeed.entries()) {
      validateAssignmentFeedItem(assignment, `${childPath(path, "assignmentFeed")}[${index}]`, issues);
    }
  }
  if (record.activeTask !== null) {
    const activeTask = requireRecord(record, "activeTask", path, issues);
    if (activeTask) {
      validateActiveTask(activeTask, childPath(path, "activeTask"), issues);
    }
  }
  if (record.incidentDetail !== null) {
    const incidentDetail = requireRecord(record, "incidentDetail", path, issues);
    if (incidentDetail) {
      validateIncidentDetail(incidentDetail, childPath(path, "incidentDetail"), issues);
    }
  }
  const messagePreview = requireRecordArray(record, "messagePreview", path, issues);
  if (messagePreview) {
    for (const [index, message] of messagePreview.entries()) {
      validateMessagePreview(message, `${childPath(path, "messagePreview")}[${index}]`, issues);
    }
  }
  const degradedNotices = requireRecordArray(record, "degradedNotices", path, issues);
  if (degradedNotices) {
    for (const [index, notice] of degradedNotices.entries()) {
      validateDegradedNotice(notice, `${childPath(path, "degradedNotices")}[${index}]`, issues);
    }
  }
  if ("postSubmitResult" in record) {
    const postSubmitResult = requireRecord(record, "postSubmitResult", path, issues);
    if (postSubmitResult) {
      validatePostSubmitResult(postSubmitResult, childPath(path, "postSubmitResult"), issues);
    }
  }
  if ("localSyncStatus" in record) {
    requireEnum(record, "localSyncStatus", MobileSyncStatusSchema, path, issues);
  }

  return issues;
});

export type MobileAssignmentStatus = FieldVerificationTaskStatus;
export type MobileIncidentStatus = IncidentStatus;
export type MobileIncidentCrisisType = CrisisType;
export type MobileMessageStakeholder = StakeholderType;
