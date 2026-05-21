import type {
  ActionLedgerEntry,
  AgentOutput,
  AgentRun,
  AgentTraceEvent,
  AllocationPlan,
  CrisisClassification,
  DataQualityStatus,
  DegradedModeEvent,
  FieldVerificationReport,
  FieldVerificationTask,
  PublicAlert,
  ResourceAllocation,
  StakeholderMessage
} from "@drainguard/contracts";
import {
  actionLedgerFixtures,
  agentOutputFixtures,
  agentRunFixtures,
  agentTraceEventFixtures,
  allocationPlanFixtures,
  classificationFixtures,
  dataQualityStatusFixtures,
  degradedModeEventFixtures,
  fieldVerificationReportFixtures,
  fieldVerificationTaskFixtures,
  publicAlertFixtures,
  resourceAllocationFixtures,
  stakeholderMessageFixtures
} from "@drainguard/scenario";

const byId = <T extends { readonly id: string }>(items: readonly T[]): ReadonlyMap<string, T> =>
  new Map(items.map((item) => [item.id, item]));

export const actionLedgerById = byId(actionLedgerFixtures as readonly ActionLedgerEntry[]);
export const agentOutputById = byId(agentOutputFixtures as readonly AgentOutput[]);
export const agentRunById = byId(agentRunFixtures as readonly AgentRun[]);
export const agentTraceById = byId(agentTraceEventFixtures as readonly AgentTraceEvent[]);
export const allocationPlanById = byId(allocationPlanFixtures as readonly AllocationPlan[]);
export const classificationById = byId(classificationFixtures as readonly CrisisClassification[]);
export const dataQualityStatusById = byId(dataQualityStatusFixtures as readonly DataQualityStatus[]);
export const degradedEventById = byId(degradedModeEventFixtures as readonly DegradedModeEvent[]);
export const fieldReportById = byId(fieldVerificationReportFixtures as readonly FieldVerificationReport[]);
export const fieldTaskById = byId(fieldVerificationTaskFixtures as readonly FieldVerificationTask[]);
export const publicAlertById = byId(publicAlertFixtures as readonly PublicAlert[]);
export const resourceAllocationById = byId(resourceAllocationFixtures as readonly ResourceAllocation[]);
export const stakeholderMessageById = byId(stakeholderMessageFixtures as readonly StakeholderMessage[]);

export const mustGet = <T>(items: ReadonlyMap<string, T>, id: string, label: string): T => {
  const item = items.get(id);
  if (!item) {
    throw new Error(`Missing ${label} fixture ${id}.`);
  }
  return item;
};

export const getOutputBundle = (outputId: string, traceIds: readonly string[]) => {
  const agentOutput = mustGet(agentOutputById, outputId, "AgentOutput");
  const agentRun = mustGet(agentRunById, agentOutput.agentRunId, "AgentRun");
  const traceEvents = traceIds.map((traceId) => mustGet(agentTraceById, traceId, "AgentTraceEvent"));

  return Object.freeze({
    agentOutput,
    agentRun,
    traceEvents: Object.freeze(traceEvents)
  });
};
