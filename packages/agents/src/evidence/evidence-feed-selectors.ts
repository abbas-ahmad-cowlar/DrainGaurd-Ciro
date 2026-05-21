import type {
  AgentTraceEvent,
  ObjectRef,
  PrefixedId
} from "@drainguard/contracts";
import type { AgentOrchestrationResult } from "../orchestration/agent-orchestrator.js";
import type { AgentTraceTimeline } from "../trace/trace-timeline.js";

export type EvidenceFeedSlot =
  | "verification_task"
  | "verification_report"
  | "replan_result"
  | "degraded_notice"
  | "message_awareness"
  | "trace_timeline"
  | "allocation"
  | "simulation"
  | "baseline"
  | "secondary_robustness";

export interface EvidenceFeedItem {
  readonly slot: EvidenceFeedSlot;
  readonly label: string;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly refs: readonly ObjectRef[];
  readonly traceEventIds: readonly PrefixedId<"agentTraceEvent">[];
  readonly actionLedgerEntryIds: readonly PrefixedId<"actionLedgerEntry">[];
}

export interface EvidenceFeed {
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly audience: "mobile_responder" | "dashboard";
  readonly items: readonly EvidenceFeedItem[];
  readonly synthetic: true;
}

type FeedInput = AgentOrchestrationResult | AgentTraceTimeline;

const ref = <TType extends ObjectRef["type"]>(type: TType, id: ObjectRef<TType>["id"]): ObjectRef<TType> =>
  Object.freeze({ type, id });

const toTimeline = (input: FeedInput): AgentTraceTimeline =>
  "traceTimeline" in input ? input.traceTimeline : input;

const scenarioRunIdFor = (input: FeedInput): PrefixedId<"scenarioRun"> => {
  if ("scenarioRunId" in input) {
    return input.scenarioRunId;
  }

  return input.traceEvents[0]?.scenarioRunId ?? "sr_dg_demo_001";
};

const traceIdsForRefs = (
  timeline: AgentTraceTimeline,
  refs: readonly ObjectRef[]
): readonly PrefixedId<"agentTraceEvent">[] => {
  const refKeys = new Set(refs.map((item) => `${item.type}:${item.id}`));
  return Object.freeze(
    timeline.traceEvents
      .filter((event) => event.outputObjectRefs.some((item) => refKeys.has(`${item.type}:${item.id}`)))
      .map((event) => event.id)
  );
};

const actionIdsForTraceIds = (
  timeline: AgentTraceTimeline,
  traceEventIds: readonly PrefixedId<"agentTraceEvent">[]
): readonly PrefixedId<"actionLedgerEntry">[] => {
  const traceIdSet = new Set(traceEventIds);
  const ids = timeline.traceEvents
    .filter((event: AgentTraceEvent) => traceIdSet.has(event.id))
    .flatMap((event) => event.actionLedgerEntryIds ?? []);

  return Object.freeze([...new Set(ids)]);
};

const item = (
  timeline: AgentTraceTimeline,
  slot: EvidenceFeedSlot,
  label: string,
  scenarioStepId: PrefixedId<"scenarioStep">,
  refs: readonly ObjectRef[],
  fallbackTraceIds: readonly PrefixedId<"agentTraceEvent">[] = []
): EvidenceFeedItem => {
  const traceEventIds = traceIdsForRefs(timeline, refs);
  const effectiveTraceIds = traceEventIds.length > 0 ? traceEventIds : fallbackTraceIds;

  return Object.freeze({
    slot,
    label,
    scenarioStepId,
    refs: Object.freeze([...refs]),
    traceEventIds: Object.freeze([...effectiveTraceIds]),
    actionLedgerEntryIds: actionIdsForTraceIds(timeline, effectiveTraceIds)
  });
};

export const selectMobileEvidenceFeed = (input: FeedInput): EvidenceFeed => {
  const timeline = toTimeline(input);

  return Object.freeze({
    scenarioRunId: scenarioRunIdFor(input),
    audience: "mobile_responder" as const,
    items: Object.freeze([
      item(
        timeline,
        "verification_task",
        "Responder verification task",
        "step_007_utility_clue",
        [ref("FieldVerificationTask", "task_verify_g10_water_001"), ref("StakeholderMessage", "msg_field_responder_001")],
        ["trace_verify_request_001"]
      ),
      item(
        timeline,
        "verification_report",
        "Accepted mobile verification",
        "step_008_mobile_verification",
        [
          ref("ResponderStatusUpdate", "rsu_on_scene_001"),
          ref("ResponderStatusUpdate", "rsu_submitted_001"),
          ref("FieldVerificationReport", "vr_g10_water_001")
        ],
        ["trace_mobile_status_001", "trace_report_submit_001"]
      ),
      item(
        timeline,
        "replan_result",
        "Mobile-triggered recovery result",
        "step_008_mobile_verification",
        [
          ref("CrisisClassification", "cls_g10_water_003"),
          ref("AllocationPlan", "plan_recovery_001"),
          ref("PublicAlert", "alert_g10_corrected_001"),
          ref("StakeholderMessage", "msg_utility_001")
        ],
        ["trace_recovery_001"]
      ),
      item(
        timeline,
        "degraded_notice",
        "Responder degraded-mode awareness",
        "step_009_traffic_stale",
        [ref("DegradedModeEvent", "deg_traffic_stale_001"), ref("DataQualityStatus", "dqs_traffic_stale_001")],
        ["trace_degraded_traffic_001"]
      ),
      item(
        timeline,
        "message_awareness",
        "Responder message awareness",
        "step_007_utility_clue",
        [ref("StakeholderMessage", "msg_field_responder_001"), ref("StakeholderMessage", "msg_command_001")],
        ["trace_verify_request_001", "trace_recovery_001"]
      )
    ]),
    synthetic: true as const
  });
};

export const selectDashboardEvidenceFeed = (input: FeedInput): EvidenceFeed => {
  const timeline = toTimeline(input);

  return Object.freeze({
    scenarioRunId: scenarioRunIdFor(input),
    audience: "dashboard" as const,
    items: Object.freeze([
      item(
        timeline,
        "trace_timeline",
        "Scenario-bounded agent trace timeline",
        "step_011_baseline_compare",
        [
          ref("AgentTraceEvent", "trace_signal_fusion_001"),
          ref("AgentTraceEvent", "trace_allocation_decision_001"),
          ref("AgentTraceEvent", "trace_recovery_001"),
          ref("AgentTraceEvent", "trace_degraded_traffic_001")
        ],
        timeline.traceEvents.map((event) => event.id)
      ),
      item(
        timeline,
        "allocation",
        "Candidate and selected allocation refs",
        "step_006_heat_escalation",
        [
          ref("AllocationPlan", "plan_flood_heavy_001"),
          ref("AllocationPlan", "plan_balanced_001"),
          ref("AllocationPlan", "plan_recovery_001"),
          ref("ActionLedgerEntry", "act_balanced_plan_select_001")
        ],
        ["trace_allocation_decision_001", "trace_recovery_001"]
      ),
      item(
        timeline,
        "simulation",
        "Before/after simulation refs",
        "step_010_simulation_update",
        [ref("SimulationResult", "sim_after_recovery_001"), ref("AgentOutput", "out_simulation_001")],
        ["trace_simulation_001"]
      ),
      item(
        timeline,
        "baseline",
        "Same-input baseline comparison refs",
        "step_011_baseline_compare",
        [ref("BaselineComparison", "base_rule_vs_dg_001"), ref("AgentOutput", "out_baseline_001")],
        ["trace_baseline_001"]
      ),
      item(
        timeline,
        "secondary_robustness",
        "Secondary robustness refs",
        "step_r01_duplicate_social_downweight",
        [
          ref("DataQualityStatus", "dqs_r01_duplicate_social_001"),
          ref("DataQualityStatus", "dqs_r02_low_location_001"),
          ref("DegradedModeEvent", "deg_r03_rate_limit_001")
        ],
        ["trace_duplicate_downweight_001", "trace_low_location_001", "trace_rate_limit_fallback_001"]
      )
    ]),
    synthetic: true as const
  });
};
