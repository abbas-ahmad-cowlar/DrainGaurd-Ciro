export const ID_PREFIXES = {
  scenarioRun: "sr_",
  scenarioStep: "step_",
  scenarioTimelineEvent: "evt_",
  signal: "sig_",
  signalCluster: "clu_",
  incident: "inc_",
  classification: "cls_",
  severityAssessment: "sev_",
  resource: "res_",
  resourceAllocation: "alloc_",
  allocationPlan: "plan_",
  stakeholderMessage: "msg_",
  publicAlert: "alert_",
  fieldVerificationTask: "task_",
  fieldVerificationReport: "vr_",
  simulationResult: "sim_",
  baselineComparison: "base_",
  degradedModeEvent: "deg_",
  agentTraceEvent: "trace_",
  agentRun: "run_",
  agentOutput: "out_",
  actionLedgerEntry: "act_",
  responderStatusUpdate: "rsu_",
  zoneRiskProfile: "zrp_",
  resourceInventorySnapshot: "ris_",
  resourceAssignment: "ra_",
  candidatePlanScore: "cps_",
  dataQualityStatus: "dqs_",
  zone: "zone_",
  syntheticResponder: "resp_"
} as const;

export type IdPrefixType = keyof typeof ID_PREFIXES;
export type IdPrefix<TType extends IdPrefixType = IdPrefixType> = (typeof ID_PREFIXES)[TType];
export type PrefixedId<TType extends IdPrefixType = IdPrefixType> = `${IdPrefix<TType>}${string}`;
