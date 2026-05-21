import type { RuntimeSchema, ValidationIssue, ValidationResult } from "../schema.js";
import { validationFailures, validationSuccess } from "../schema.js";
import { ActionLedgerEntrySchema } from "../schemas/action-ledger.js";
import { AgentOutputSchema, AgentRunSchema, AgentTraceEventSchema } from "../schemas/agent-evidence.js";
import { StakeholderMessageSchema, PublicAlertSchema } from "../schemas/communications.js";
import { BaselineComparisonSchema, SimulationResultSchema } from "../schemas/simulation-baseline.js";
import { DataQualityStatusSchema, DegradedModeEventSchema } from "../schemas/degraded-data-quality.js";
import { CrisisClassificationSchema, IncidentSchema, SeverityAssessmentSchema } from "../schemas/incidents.js";
import {
  AllocationPlanSchema,
  CandidatePlanScoreSchema,
  ResourceAllocationSchema,
  ResourceAssignmentSchema,
  ResourceInventorySnapshotSchema,
  ResourceSchema
} from "../schemas/resources.js";
import { ScenarioTimelineEventSchema } from "../schemas/scenario.js";
import { SignalClusterSchema, SignalSchema } from "../schemas/signals.js";
import { FieldVerificationReportSchema, FieldVerificationTaskSchema, ResponderStatusUpdateSchema } from "../schemas/verification.js";
import { DashboardViewModelSchema, MobileViewModelSchema } from "../schemas/view-models.js";
import { ZoneRiskProfileSchema, ZoneSchema } from "../schemas/zones.js";
import { collectSyntheticSafetyIssues } from "./synthetic-safety-validation.js";
import { validateRelationshipRefs, type ContractFixtureCollections } from "./relationship-validation.js";

type SchemaRecord = {
  readonly key: keyof ContractFixtureCollections;
  readonly schema: RuntimeSchema<unknown>;
};

const FIXTURE_SCHEMAS: readonly SchemaRecord[] = [
  { key: "scenarioTimelineEvents", schema: ScenarioTimelineEventSchema },
  { key: "signals", schema: SignalSchema },
  { key: "signalClusters", schema: SignalClusterSchema },
  { key: "incidents", schema: IncidentSchema },
  { key: "classifications", schema: CrisisClassificationSchema },
  { key: "severityAssessments", schema: SeverityAssessmentSchema },
  { key: "resources", schema: ResourceSchema },
  { key: "resourceAllocations", schema: ResourceAllocationSchema },
  { key: "allocationPlans", schema: AllocationPlanSchema },
  { key: "resourceInventorySnapshots", schema: ResourceInventorySnapshotSchema },
  { key: "resourceAssignments", schema: ResourceAssignmentSchema },
  { key: "candidatePlanScores", schema: CandidatePlanScoreSchema },
  { key: "stakeholderMessages", schema: StakeholderMessageSchema },
  { key: "publicAlerts", schema: PublicAlertSchema },
  { key: "fieldVerificationTasks", schema: FieldVerificationTaskSchema },
  { key: "fieldVerificationReports", schema: FieldVerificationReportSchema },
  { key: "responderStatusUpdates", schema: ResponderStatusUpdateSchema },
  { key: "actionLedgerEntries", schema: ActionLedgerEntrySchema },
  { key: "degradedModeEvents", schema: DegradedModeEventSchema },
  { key: "dataQualityStatuses", schema: DataQualityStatusSchema },
  { key: "simulationResults", schema: SimulationResultSchema },
  { key: "baselineComparisons", schema: BaselineComparisonSchema },
  { key: "agentRuns", schema: AgentRunSchema },
  { key: "agentOutputs", schema: AgentOutputSchema },
  { key: "agentTraceEvents", schema: AgentTraceEventSchema },
  { key: "zones", schema: ZoneSchema },
  { key: "zoneRiskProfiles", schema: ZoneRiskProfileSchema },
  { key: "dashboardViewModels", schema: DashboardViewModelSchema },
  { key: "mobileViewModels", schema: MobileViewModelSchema }
];

const prefixIssues = (issues: readonly ValidationIssue[], prefix: string): readonly ValidationIssue[] =>
  issues.map((issue) => ({
    ...issue,
    path: `${prefix}.${issue.path}`
  }));

export const validateFixtureSet = (collections: ContractFixtureCollections): ValidationResult<ContractFixtureCollections> => {
  const issues: ValidationIssue[] = [];

  for (const { key, schema } of FIXTURE_SCHEMAS) {
    const values = collections[key];
    if (!values) {
      continue;
    }

    for (const [index, value] of values.entries()) {
      const result = schema.safeParse(value);
      if (!result.success) {
        issues.push(...prefixIssues(result.issues, `${String(key)}[${index}]`));
      }
    }
  }

  issues.push(...collectSyntheticSafetyIssues(collections, "fixtures"));
  issues.push(...validateRelationshipRefs(collections));

  return issues.length > 0 ? validationFailures(issues) : validationSuccess(collections);
};

export type FixtureValidationInput = ContractFixtureCollections;
