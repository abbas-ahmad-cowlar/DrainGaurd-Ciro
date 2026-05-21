import type {
  ActionLedgerEntry,
  AgentOutput,
  AgentRun,
  AgentTraceEvent,
  MobileViewModel
} from "@drainguard/contracts";
import {
  actionLedgerFixtures,
  agentOutputFixtures,
  agentRunFixtures,
  agentTraceEventFixtures,
  buildMobileViewModel,
  fullScenarioFixtureSet
} from "@drainguard/scenario";
import {
  createTraceTimeline,
  selectMobileEvidenceFeed,
  type AgentTraceTimeline,
  type EvidenceFeed
} from "@drainguard/agents";
import { mobileA11yLabels } from "../accessibility/labels.js";

export const REQUIRED_FIELD_REPORT_FIELDS = [
  "waterDepthCm",
  "waterSource",
  "visiblePipeLeakage",
  "roadBlockageLevel",
  "drainOverflowVisible",
  "flowDirection",
  "simulatedPhotoAttached",
  "locationConfidenceScore",
  "responderConfidenceScore"
] as const;

export type RequiredFieldReportField = (typeof REQUIRED_FIELD_REPORT_FIELDS)[number];

export interface MobileEvidenceLabels {
  readonly syntheticDataLabel: string;
  readonly simulatedAlertLabel: string;
  readonly antigravityEvidenceLabel: string;
}

export interface MobileResponderReadModel {
  readonly viewModel: MobileViewModel;
  readonly traceTimeline: AgentTraceTimeline;
  readonly evidenceFeed: EvidenceFeed;
  readonly labels: MobileEvidenceLabels;
  readonly requiredFieldReportFields: readonly RequiredFieldReportField[];
}

export const createPlannedTraceTimeline = (): AgentTraceTimeline =>
  createTraceTimeline({
    agentRuns: agentRunFixtures as readonly AgentRun[],
    agentOutputs: agentOutputFixtures as readonly AgentOutput[],
    traceEvents: agentTraceEventFixtures as readonly AgentTraceEvent[],
    actionLedgerEntries: actionLedgerFixtures as readonly ActionLedgerEntry[]
  });

export const createPlannedMobileEvidenceFeed = (): EvidenceFeed => selectMobileEvidenceFeed(createPlannedTraceTimeline());

export const createMobileResponderReadModel = (
  viewModel: MobileViewModel,
  traceTimeline: AgentTraceTimeline
): MobileResponderReadModel => {
  const evidenceFeed = selectMobileEvidenceFeed(traceTimeline);

  return Object.freeze({
    viewModel,
    traceTimeline,
    evidenceFeed,
    labels: Object.freeze({
      syntheticDataLabel: viewModel.syntheticDataLabel,
      simulatedAlertLabel: mobileA11yLabels.simulatedAlert,
      antigravityEvidenceLabel:
        "Gemini interpretation captured from prior agent run. mobile web screenshot captured during Phase 4 verification walk-through. native-device evidence and final trace export remain pending for Phase 5 and beyond."
    }),
    requiredFieldReportFields: Object.freeze([...REQUIRED_FIELD_REPORT_FIELDS])
  });
};

export const createDefaultMobileResponderReadModel = (): MobileResponderReadModel =>
  createMobileResponderReadModel(buildMobileViewModel(fullScenarioFixtureSet), createPlannedTraceTimeline());
