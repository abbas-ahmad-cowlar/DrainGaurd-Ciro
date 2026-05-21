import { createEnumSchema } from "./schema.js";

export const CRISIS_TYPES = ["urban_flood", "water_main_burst", "heat_emergency", "unknown"] as const;
export type CrisisType = (typeof CRISIS_TYPES)[number];
export const CrisisTypeSchema = createEnumSchema("CrisisType", CRISIS_TYPES);
export const isCrisisType = CrisisTypeSchema.is;
export const parseCrisisType = CrisisTypeSchema.parse;

export const SIGNAL_SOURCES = [
  "citizen_social",
  "weather_feed",
  "traffic_feed",
  "field_responder",
  "utility_report",
  "vulnerability_profile",
  "drain_risk_map",
  "resource_inventory",
  "scenario_control",
  "optional_real_weather"
] as const;
export type SignalSource = (typeof SIGNAL_SOURCES)[number];
export const SignalSourceSchema = createEnumSchema("SignalSource", SIGNAL_SOURCES);
export const isSignalSource = SignalSourceSchema.is;
export const parseSignalSource = SignalSourceSchema.parse;

export const RESOURCE_TYPES = ["rescue_team", "medical_outreach", "traffic_police", "utility_crew", "water_tanker"] as const;
export type ResourceType = (typeof RESOURCE_TYPES)[number];
export const ResourceTypeSchema = createEnumSchema("ResourceType", RESOURCE_TYPES);
export const isResourceType = ResourceTypeSchema.is;
export const parseResourceType = ResourceTypeSchema.parse;

export const STAKEHOLDER_TYPES = [
  "public",
  "traffic_police",
  "rescue_team",
  "health_hospital",
  "water_utility",
  "command_center",
  "field_responder",
  "media_summary"
] as const;
export type StakeholderType = (typeof STAKEHOLDER_TYPES)[number];
export const StakeholderTypeSchema = createEnumSchema("StakeholderType", STAKEHOLDER_TYPES);
export const isStakeholderType = StakeholderTypeSchema.is;
export const parseStakeholderType = StakeholderTypeSchema.parse;

export const ACTION_TYPES = [
  "traffic_reroute",
  "responder_dispatch",
  "hospital_prepare",
  "utility_ticket",
  "public_alert_draft",
  "resource_release",
  "resource_reallocation",
  "verification_task",
  "alert_correction",
  "degraded_mode_fallback"
] as const;
export type ActionType = (typeof ACTION_TYPES)[number];
export const ActionTypeSchema = createEnumSchema("ActionType", ACTION_TYPES);
export const isActionType = ActionTypeSchema.is;
export const parseActionType = ActionTypeSchema.parse;

export const INCIDENT_STATUSES = [
  "detected",
  "classified",
  "action_proposed",
  "dispatched",
  "awaiting_verification",
  "verified",
  "reclassified_or_confirmed",
  "recovering",
  "resolved"
] as const;
export type IncidentStatus = (typeof INCIDENT_STATUSES)[number];
export const IncidentStatusSchema = createEnumSchema("IncidentStatus", INCIDENT_STATUSES);
export const isIncidentStatus = IncidentStatusSchema.is;
export const parseIncidentStatus = IncidentStatusSchema.parse;

export const ALERT_STATUSES = [
  "drafted",
  "awaiting_approval",
  "approved_for_simulation",
  "simulated_sent",
  "narrowed",
  "corrected",
  "retracted",
  "superseded"
] as const;
export type AlertStatus = (typeof ALERT_STATUSES)[number];
export const AlertStatusSchema = createEnumSchema("AlertStatus", ALERT_STATUSES);
export const isAlertStatus = AlertStatusSchema.is;
export const parseAlertStatus = AlertStatusSchema.parse;

export const SCENARIO_EVENT_TYPES = [
  "scenario_started",
  "signal_emitted",
  "signals_clustered",
  "incident_detected",
  "classification_updated",
  "severity_assessed",
  "allocation_proposed",
  "allocation_selected",
  "alert_drafted",
  "stakeholder_message_drafted",
  "verification_task_created",
  "responder_status_updated",
  "verification_report_submitted",
  "incident_reclassified",
  "resource_reallocated",
  "degraded_mode_triggered",
  "simulation_updated",
  "baseline_compared",
  "scenario_completed"
] as const;
export type ScenarioEventType = (typeof SCENARIO_EVENT_TYPES)[number];
export const ScenarioEventTypeSchema = createEnumSchema("ScenarioEventType", SCENARIO_EVENT_TYPES);
export const isScenarioEventType = ScenarioEventTypeSchema.is;
export const parseScenarioEventType = ScenarioEventTypeSchema.parse;

export const AGENT_NAMES = [
  "signal_fusion",
  "classification_confidence",
  "severity_evolution",
  "resource_allocation",
  "communication_alerting",
  "verification_recovery_robustness"
] as const;
export type AgentName = (typeof AGENT_NAMES)[number];
export const AgentNameSchema = createEnumSchema("AgentName", AGENT_NAMES);
export const isAgentName = AgentNameSchema.is;
export const parseAgentName = AgentNameSchema.parse;

export const AGENT_OUTPUT_TYPES = [
  "signal_fusion",
  "classification",
  "severity",
  "allocation",
  "alert_sequence",
  "verification_task",
  "recovery",
  "degraded_mode",
  "simulation",
  "baseline"
] as const;
export type AgentOutputType = (typeof AGENT_OUTPUT_TYPES)[number];
export const AgentOutputTypeSchema = createEnumSchema("AgentOutputType", AGENT_OUTPUT_TYPES);
export const isAgentOutputType = AgentOutputTypeSchema.is;
export const parseAgentOutputType = AgentOutputTypeSchema.parse;

export const CONFIDENCE_LABELS = ["possible", "probable", "likely", "confirmed"] as const;
export type ConfidenceLabel = (typeof CONFIDENCE_LABELS)[number];
export const ConfidenceLabelSchema = createEnumSchema("ConfidenceLabel", CONFIDENCE_LABELS);

export const SEVERITY_LEVELS = ["low", "guarded", "high", "critical"] as const;
export type SeverityLevel = (typeof SEVERITY_LEVELS)[number];
export const SeverityLevelSchema = createEnumSchema("SeverityLevel", SEVERITY_LEVELS);

export const SOURCE_CREDIBILITY_LABELS = ["low", "moderate", "high", "verified"] as const;
export type SourceCredibilityLabel = (typeof SOURCE_CREDIBILITY_LABELS)[number];
export const SourceCredibilityLabelSchema = createEnumSchema("SourceCredibilityLabel", SOURCE_CREDIBILITY_LABELS);
