import { ScenarioEventTypeSchema, SignalSourceSchema, type ScenarioEventType, type SignalSource } from "../enums.js";
import type { PrefixedId } from "../id-prefixes.js";
import type { ObjectRef } from "../object-refs.js";
import { createObjectSchema } from "../schema.js";
import type { ValidationIssue } from "../schema.js";
import { validateObjectRefShape } from "./action-ledger.js";
import {
  childPath,
  optionalIdArray,
  optionalString,
  requireBoolean,
  requireBooleanValue,
  requireEnum,
  requireId,
  requireInteger,
  requireRecordArray,
  requireString,
  requireTimestamp,
  type MutableIssues
} from "../validation/object-validation.js";

export interface ScenarioTimelineEvent {
  readonly id: PrefixedId<"scenarioTimelineEvent">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly type: ScenarioEventType;
  readonly occurredAt: string;
  readonly scenarioTimeSeconds: number;
  readonly title: string;
  readonly description: string;
  readonly source: SignalSource;
  readonly objectRefs: readonly ObjectRef[];
  readonly stateDeltaSummary: string;
  readonly visibleInDemo: boolean;
  readonly synthetic: true;
  readonly manualControlLabel?: string;
  readonly traceEventIds?: readonly PrefixedId<"agentTraceEvent">[];
}

export const ScenarioTimelineEventSchema = createObjectSchema<ScenarioTimelineEvent>("ScenarioTimelineEvent", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "scenarioTimelineEvent", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireEnum(record, "type", ScenarioEventTypeSchema, path, issues);
  requireTimestamp(record, "occurredAt", path, issues);
  requireInteger(record, "scenarioTimeSeconds", path, issues, 0);
  requireString(record, "title", path, issues);
  requireString(record, "description", path, issues);
  requireEnum(record, "source", SignalSourceSchema, path, issues);
  const objectRefs = requireRecordArray(record, "objectRefs", path, issues);
  if (objectRefs) {
    for (const [index, ref] of objectRefs.entries()) {
      validateObjectRefShape(ref, `${childPath(path, "objectRefs")}[${index}]`, issues);
    }
  }
  requireString(record, "stateDeltaSummary", path, issues);
  requireBoolean(record, "visibleInDemo", path, issues);
  requireBooleanValue(record, "synthetic", true, path, issues);
  optionalString(record, "manualControlLabel", path, issues);
  optionalIdArray(record, "traceEventIds", "agentTraceEvent", path, issues);

  return issues;
});
