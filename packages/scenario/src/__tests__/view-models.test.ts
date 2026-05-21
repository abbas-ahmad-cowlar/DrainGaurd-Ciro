import {
  DashboardViewModelSchema,
  MobileViewModelSchema,
  validateFixtureSet,
  type AgentRun,
  type AgentTraceEvent,
  type DashboardViewModel,
  type FieldVerificationTask,
  type MobileViewModel,
  type PublicAlert,
  type ResourceAssignment,
  type StakeholderMessage,
  type ContractFixtureCollections
} from "@drainguard/contracts";
import { buildDashboardViewModel } from "../selectors/dashboard-view-model.js";
import { buildMobileViewModel } from "../selectors/mobile-view-model.js";
import {
  agentRunFixtures,
  agentTraceEventFixtures,
  fieldVerificationTaskFixtures,
  fullScenarioFixtureCollections,
  fullScenarioFixtureSet,
  publicAlertFixtures,
  resourceAssignmentFixtures,
  stakeholderMessageFixtures
} from "../index.js";

const assert = (condition: unknown, message: string): void => {
  if (!condition) {
    throw new Error(message);
  }
};

const assertEqual = <T>(actual: T, expected: T, message: string): void => {
  if (actual !== expected) {
    throw new Error(`${message}: expected ${String(expected)}, received ${String(actual)}`);
  }
};

const assertDeepEqual = (actual: unknown, expected: unknown, message: string): void => {
  const actualJson = JSON.stringify(actual);
  const expectedJson = JSON.stringify(expected);
  if (actualJson !== expectedJson) {
    throw new Error(`${message}: expected ${expectedJson}, received ${actualJson}`);
  }
};

const ids = <T extends { readonly id: string }>(items: readonly T[]): readonly string[] => items.map((item) => item.id);
const byId = <T extends { readonly id: string }>(items: readonly T[], id: string): T | undefined => items.find((item) => item.id === id);

const mobileViewModel: MobileViewModel = buildMobileViewModel(fullScenarioFixtureSet);
const dashboardViewModel: DashboardViewModel = buildDashboardViewModel(fullScenarioFixtureSet);

const mobileValidation = MobileViewModelSchema.safeParse(mobileViewModel);
assert(mobileValidation.success, `mobile selector output validates: ${JSON.stringify(mobileValidation)}`);

const dashboardValidation = DashboardViewModelSchema.safeParse(dashboardViewModel);
assert(dashboardValidation.success, `dashboard selector output validates: ${JSON.stringify(dashboardValidation)}`);

const relationshipCollections = {
  ...fullScenarioFixtureCollections,
  mobileViewModels: [mobileViewModel as unknown as Record<string, unknown>],
  dashboardViewModels: [dashboardViewModel as unknown as Record<string, unknown>]
} as unknown as ContractFixtureCollections;
const relationshipValidation = validateFixtureSet(relationshipCollections);
assert(relationshipValidation.success, `selector view models preserve fixture relationships: ${JSON.stringify(relationshipValidation)}`);

const beforeJson = JSON.stringify(fullScenarioFixtureSet);
assertDeepEqual(buildMobileViewModel(fullScenarioFixtureSet), mobileViewModel, "mobile selector is deterministic");
assertDeepEqual(buildDashboardViewModel(fullScenarioFixtureSet), dashboardViewModel, "dashboard selector is deterministic");
assertEqual(JSON.stringify(fullScenarioFixtureSet), beforeJson, "selectors do not mutate canonical fixtures");

assertEqual(mobileViewModel.scenarioRunId, "sr_dg_demo_001", "mobile model uses canonical scenario run");
assertEqual(mobileViewModel.responderId, "resp_field_01", "mobile model uses the synthetic assigned responder");
assert(mobileViewModel.syntheticDataLabel.includes("Synthetic demo data"), "mobile model carries synthetic-data label");
assertEqual(mobileViewModel.localSyncStatus, "synced", "static fixture mobile model is locally synced");

const verificationTask = byId(fieldVerificationTaskFixtures as readonly FieldVerificationTask[], "task_verify_g10_water_001");
assert(verificationTask, "canonical verification task exists");
const assignment = mobileViewModel.assignmentFeed.find((item) => item.taskId === verificationTask?.id);
assert(assignment, "mobile assignment feed includes the verification task");
assertEqual(assignment?.incidentId, verificationTask?.incidentId, "assignment incident is derived from the verification task");
assertEqual(assignment?.status, verificationTask?.status, "assignment status is derived from the verification task");
assertEqual(assignment?.traceEventId, verificationTask?.traceEventId, "assignment keeps verification task trace linkage");

const relatedResourceAssignment = byId(resourceAssignmentFixtures as readonly ResourceAssignment[], assignment?.resourceAssignmentId ?? "");
assert(relatedResourceAssignment, "assignment references a canonical ResourceAssignment");
assertEqual(assignment?.resourceAllocationId, relatedResourceAssignment?.resourceAllocationId, "assignment resource allocation id derives from ResourceAssignment");
assertEqual(assignment?.resourceId, relatedResourceAssignment?.resourceId, "assignment resource id derives from ResourceAssignment");

const activeTask = mobileViewModel.activeTask;
assert(activeTask, "mobile model exposes an active verification task");
assertEqual(activeTask?.taskId, "task_verify_g10_water_001", "active task references canonical task id");
assertDeepEqual(
  activeTask?.requiredEvidence,
  verificationTask?.requiredEvidence,
  "active task exposes canonical required evidence fields"
);

const incidentDetail = mobileViewModel.incidentDetail;
assert(incidentDetail, "mobile model exposes incident detail");
assertEqual(incidentDetail?.incidentId, "inc_g10_water_001", "mobile incident detail is centered on G-10 verification incident");
assertEqual(incidentDetail?.primaryCrisisType, "water_main_burst", "mobile detail reflects post-verification water-main recovery");
assertEqual(incidentDetail?.classificationId, "cls_g10_water_003", "mobile detail references current canonical classification");
assertEqual(incidentDetail?.severityAssessmentId, "sev_g10_water_002", "mobile detail references current canonical severity");
const hypotheses = incidentDetail?.hypotheses as readonly { readonly type: string }[] | undefined;
assert(
  Array.isArray(hypotheses) &&
    hypotheses.some((hypothesis) => hypothesis.type === "urban_flood") &&
    hypotheses.some((hypothesis) => hypothesis.type === "water_main_burst"),
  "mobile detail preserves competing hypotheses"
);

assert(
  mobileViewModel.messagePreview.some((message) => message.messageId === "msg_field_responder_001" && message.stakeholderType === "field_responder"),
  "mobile message preview includes responder-specific message"
);
assert(
  mobileViewModel.messagePreview.some((message) => typeof message.body === "string" && message.body.includes("Simulated draft")),
  "mobile message preview keeps simulated-message label"
);
assert(
  mobileViewModel.degradedNotices.some((notice) => notice.degradedModeEventId === "deg_traffic_stale_001"),
  "mobile model includes stale-traffic degraded notice"
);
const postSubmitResult = mobileViewModel.postSubmitResult;
assert(postSubmitResult, "mobile model exposes post-submit recovery summary");
assertEqual(postSubmitResult?.fieldVerificationReportId, "vr_g10_water_001", "post-submit result references accepted report");
assertEqual(postSubmitResult?.resultingSignalId, "sig_field_verify_001", "post-submit result references resulting field_responder signal");
assertEqual(postSubmitResult?.traceEventId, "trace_recovery_001", "post-submit result references recovery trace beat");
const releasedResourceAssignmentIds = postSubmitResult?.releasedResourceAssignmentIds as readonly string[] | undefined;
assert(
  Array.isArray(releasedResourceAssignmentIds) && releasedResourceAssignmentIds.includes("ra_release_rescue_01"),
  "post-submit result surfaces flood-oriented resource release"
);

assertEqual(dashboardViewModel.scenarioRunId, "sr_dg_demo_001", "dashboard model uses canonical scenario run");
assertEqual(dashboardViewModel.currentStepId, "step_011_baseline_compare", "dashboard model points at the latest static evidence step");
assert(dashboardViewModel.syntheticDataLabel.includes("Synthetic demo data"), "dashboard model carries synthetic-data label");

assertDeepEqual(dashboardViewModel.operations.incidentIds, ids(fullScenarioFixtureSet.incidents), "operations view references canonical incidents");
assertDeepEqual(dashboardViewModel.operations.activeZoneIds, ids(fullScenarioFixtureSet.zones), "operations view references canonical zones");
assertDeepEqual(dashboardViewModel.operations.resourceIds, ids(fullScenarioFixtureSet.resources), "operations view references canonical resources");
assertDeepEqual(
  dashboardViewModel.operations.resourceAssignmentIds,
  ids(fullScenarioFixtureSet.resourceAssignments),
  "operations view references canonical resource assignments"
);

assertEqual(dashboardViewModel.decisions.selectedPlanId, "plan_recovery_001", "decisions view selects the current recovery plan");
assertDeepEqual(dashboardViewModel.decisions.candidatePlanIds, ids(fullScenarioFixtureSet.allocationPlans), "decisions view references all candidate/current plans");
assertDeepEqual(dashboardViewModel.decisions.publicAlertIds, ids(fullScenarioFixtureSet.publicAlerts), "decisions view references canonical alert drafts");
assertDeepEqual(dashboardViewModel.decisions.stakeholderMessageIds, ids(fullScenarioFixtureSet.stakeholderMessages), "decisions view references canonical stakeholder messages");
assertDeepEqual(dashboardViewModel.decisions.actionLedgerEntryIds, ids(fullScenarioFixtureSet.actionLedgerEntries), "decisions view references canonical action ledger");

assertEqual(dashboardViewModel.evidence.simulationResultId, "sim_after_recovery_001", "evidence view references static simulation fixture");
assertEqual(dashboardViewModel.evidence.baselineComparisonId, "base_rule_vs_dg_001", "evidence view references static baseline fixture");
assertDeepEqual(dashboardViewModel.evidence.traceEventIds, ids(fullScenarioFixtureSet.agentTraceEvents), "evidence view references planned trace beats");
assertDeepEqual(dashboardViewModel.evidence.agentRunIds, ids(fullScenarioFixtureSet.agentRuns), "evidence view references planned agent runs");
assertEqual(dashboardViewModel.evidence.agentEvidenceState, "planned_non_executed", "evidence view labels planned evidence as non-executed");

for (const run of agentRunFixtures as readonly AgentRun[]) {
  assert(run.status !== "succeeded", `${run.id} remains non-succeeded planned evidence`);
  assert(!run.rawTraceRef, `${run.id} does not carry a fake rawTraceRef`);
}
for (const trace of agentTraceEventFixtures as readonly AgentTraceEvent[]) {
  assert(!trace.rawTraceRef, `${trace.id} does not carry a fake rawTraceRef`);
}

for (const alert of publicAlertFixtures as readonly PublicAlert[]) {
  assert(alert.simulated, `${alert.id} remains simulated`);
  assert(alert.humanApprovalRequired, `${alert.id} keeps human approval`);
  assert(alert.messageBody.includes("Simulated draft, not sent"), `${alert.id} keeps simulated-alert text`);
}
assert(
  dashboardViewModel.banners.some((banner) => banner.type === "planned_agent_evidence" && typeof banner.message === "string" && banner.message.includes("planned")),
  "dashboard banners do not pretend Phase 3+ trace evidence exists"
);
assert(
  dashboardViewModel.banners.some((banner) => banner.type === "simulated_alerts" && typeof banner.message === "string" && banner.message.includes("Simulated draft, not sent")),
  "dashboard banners preserve simulated-alert label"
);

for (const message of stakeholderMessageFixtures as readonly StakeholderMessage[]) {
  assert(message.simulated, `${message.id} remains a simulated stakeholder draft`);
}

const topLevelDashboardKeys = Object.keys(dashboardViewModel as DashboardViewModel).sort();
assert(
  !topLevelDashboardKeys.some((key) => ["citywideSearch", "productionDispatchControls", "userManagement", "allHazards", "arbitraryIncidentCreation"].includes(key)),
  "dashboard model does not include forbidden production or citywide keys"
);
assert(
  ["operations", "decisions", "evidence"].every((key) => topLevelDashboardKeys.includes(key)),
  "dashboard model exposes the three bounded view groups"
);

const mobileTopLevelKeys = Object.keys(mobileViewModel as MobileViewModel);
assert(mobileTopLevelKeys.includes("assignmentFeed"), "mobile model stays assignment-centered");
assert(mobileTopLevelKeys.includes("activeTask"), "mobile model keeps verification task central");
