import type {
  FieldVerificationReport,
  FieldVerificationTask,
  Incident,
  MobileAssignmentFeedItem,
  MobileViewModel,
  PrefixedId,
  PublicAlert,
  ResourceAssignment,
  SeverityAssessment,
  StakeholderMessage
} from "@drainguard/contracts";
import type { FullScenarioFixtureSet } from "../fixtures/fixture-set.js";

const DEFAULT_GENERATED_AT = "2026-05-17T09:04:40Z";

const byId = <T extends { readonly id: string }>(items: readonly T[], id: string | undefined): T | undefined =>
  id ? items.find((item) => item.id === id) : undefined;

const stepOrder = (fixtureSet: FullScenarioFixtureSet, stepId: string): number => {
  const index = fixtureSet.scenarioStepRegistry.findIndex((step) => step.id === stepId);
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
};

const findTaskResourceAssignment = (
  fixtureSet: FullScenarioFixtureSet,
  task: FieldVerificationTask
): ResourceAssignment | undefined => {
  const candidates = fixtureSet.resourceAssignments.filter(
    (assignment) => assignment.incidentId === task.incidentId && assignment.resourceId === task.assignedResourceId
  );
  const taskStepOrder = stepOrder(fixtureSet, task.scenarioStepId);

  return (
    candidates
      .filter((assignment) => assignment.status !== "released" && stepOrder(fixtureSet, assignment.scenarioStepId) <= taskStepOrder)
      .sort((left, right) => stepOrder(fixtureSet, right.scenarioStepId) - stepOrder(fixtureSet, left.scenarioStepId))[0] ?? candidates[0]
  );
};

const currentSeverityForIncident = (fixtureSet: FullScenarioFixtureSet, incident: Incident): SeverityAssessment =>
  ((byId(fixtureSet.severityAssessments, incident.currentSeverityAssessmentId) ?? fixtureSet.severityAssessments[0]) as SeverityAssessment);

const buildAssignmentFeedItem = (fixtureSet: FullScenarioFixtureSet, task: FieldVerificationTask): MobileAssignmentFeedItem => {
  const incident = (byId(fixtureSet.incidents, task.incidentId) ?? fixtureSet.incidents[0]) as Incident;
  const severity = currentSeverityForIncident(fixtureSet, incident);
  const resourceAssignment = findTaskResourceAssignment(fixtureSet, task);

  return {
    taskId: task.id,
    incidentId: task.incidentId,
    title: incident.title,
    status: task.status,
    severityLevel: severity.severityLevel,
    etaMinutes: resourceAssignment?.etaMinutes ?? byId(fixtureSet.resources, task.assignedResourceId)?.etaMinutes ?? 0,
    ...(resourceAssignment
      ? {
          resourceAssignmentId: resourceAssignment.id,
          resourceAllocationId: resourceAssignment.resourceAllocationId,
          resourceId: resourceAssignment.resourceId
        }
      : { resourceId: task.assignedResourceId }),
    ...(task.traceEventId ? { traceEventId: task.traceEventId } : {})
  };
};

const mobileRelevantMessages = (messages: readonly StakeholderMessage[], incidentId: string): readonly StakeholderMessage[] => {
  const responderVisibleStakeholders = new Set(["field_responder", "rescue_team", "traffic_police", "public", "command_center", "water_utility"]);

  return messages.filter((message) => message.incidentId === incidentId && responderVisibleStakeholders.has(message.stakeholderType));
};

export const buildMobileViewModel = (
  fixtureSet: FullScenarioFixtureSet,
  generatedAt: string = DEFAULT_GENERATED_AT
): MobileViewModel => {
  const task = fixtureSet.fieldVerificationTasks[0] as FieldVerificationTask | undefined;
  const incident = (byId(fixtureSet.incidents, task?.incidentId) ?? fixtureSet.incidents[0]) as Incident;
  const classification = byId(fixtureSet.classifications, incident.currentClassificationId);
  const severity = currentSeverityForIncident(fixtureSet, incident);
  const report = byId(fixtureSet.fieldVerificationReports, task?.reportId) as FieldVerificationReport | undefined;
  const correctedAlert = (fixtureSet.publicAlerts as readonly PublicAlert[]).find((alert) => alert.correctionOfAlertId === "alert_g10_stage_001");
  const utilityMessage = fixtureSet.stakeholderMessages.find((message) => message.stakeholderType === "water_utility");
  const releasedAssignments = fixtureSet.resourceAssignments.filter((assignment) => assignment.status === "released" && assignment.incidentId === incident.id);
  const protectedHeatAssignments = fixtureSet.resourceAssignments.filter(
    (assignment) => assignment.incidentId === "inc_heat_zone_h_001" && assignment.status === "assigned"
  );
  const degradedEvents = fixtureSet.degradedModeEvents.filter((event) => (event.relatedIncidentIds as readonly string[] | undefined)?.includes(incident.id));

  return {
    scenarioRunId: fixtureSet.scenarioRun.id,
    generatedAt,
    responderId: task?.assignedResponderId ?? ("resp_field_01" as PrefixedId<"syntheticResponder">),
    syntheticDataLabel: fixtureSet.scenarioRun.syntheticDataLabel,
    assignmentFeed: fixtureSet.fieldVerificationTasks.map((verificationTask) => buildAssignmentFeedItem(fixtureSet, verificationTask)),
    activeTask: task
      ? {
          taskId: task.id,
          status: task.status,
          reason: task.reason,
          assignedResourceId: task.assignedResourceId,
          requiredEvidence: task.requiredEvidence,
          questionSet: task.questionSet,
          triggeredBySignalIds: task.triggeredBySignalIds,
          statusUpdateIds: task.statusUpdateIds ?? [],
          reportId: task.reportId,
          actionLedgerEntryId: task.actionLedgerEntryId,
          traceEventId: task.traceEventId
        }
      : null,
    incidentDetail: incident
      ? {
          incidentId: incident.id,
          title: incident.title,
          primaryCrisisType: incident.primaryCrisisType,
          status: incident.status,
          zoneId: incident.zoneId,
          locationLabel: incident.locationLabel,
          classificationId: incident.currentClassificationId,
          severityAssessmentId: incident.currentSeverityAssessmentId,
          primaryConfidenceScore: classification?.primaryConfidenceScore,
          primaryConfidenceLabel: classification?.primaryConfidenceLabel,
          severityScore: severity.severityScore,
          severityLevel: severity.severityLevel,
          hypotheses:
            classification?.hypotheses.map((hypothesis) => ({
              type: hypothesis.type,
              confidenceScore: hypothesis.confidenceScore,
              confidenceLabel: hypothesis.confidenceLabel,
              supportingSignalIds: hypothesis.supportingSignalIds,
              contradictingSignalIds: hypothesis.contradictingSignalIds,
              responseImplication: hypothesis.responseImplication
            })) ?? [],
          assignedResourceIds: incident.assignedResourceIds,
          resourceAssignmentIds: fixtureSet.resourceAssignments
            .filter((assignment) => assignment.incidentId === incident.id)
            .map((assignment) => assignment.id),
          publicAlertIds: incident.publicAlertIds ?? [],
          verificationTaskIds: incident.verificationTaskIds ?? [],
          verificationReportIds: incident.verificationReportIds ?? []
        }
      : null,
    messagePreview: mobileRelevantMessages(fixtureSet.stakeholderMessages, incident.id).map((message) => ({
      messageId: message.id,
      stakeholderType: message.stakeholderType,
      title: message.title,
      status: message.status,
      body: message.body,
      simulated: message.simulated,
      actionLedgerEntryId: message.actionLedgerEntryId,
      traceEventId: message.traceEventId
    })),
    degradedNotices: degradedEvents.map((event) => ({
      degradedModeEventId: event.id,
      message: event.userVisibleMessage,
      source: event.source,
      fallbackMode: event.fallbackMode,
      confidenceImpactScore: event.confidenceImpactScore,
      traceEventId: event.traceEventId
    })),
    ...(report
      ? {
          postSubmitResult: {
            summary:
              "Accepted synthetic field verification shifted G-10 to confirmed water-main burst, corrected the public draft, released flood rescue capacity, and kept heat support protected.",
            fieldVerificationReportId: report.id,
            resultingSignalId: report.resultingSignalId,
            reclassificationId: incident.currentClassificationId,
            recoveryPlanId: "plan_recovery_001",
            correctedAlertId: correctedAlert?.id,
            utilityMessageId: utilityMessage?.id,
            releasedResourceAssignmentIds: releasedAssignments.map((assignment) => assignment.id),
            protectedHeatAssignmentIds: protectedHeatAssignments.map((assignment) => assignment.id),
            traceEventId: "trace_recovery_001"
          }
        }
      : {}),
    localSyncStatus: "synced"
  };
};
