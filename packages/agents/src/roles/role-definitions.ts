import { AGENT_NAMES, AGENT_OUTPUT_TYPES, type AgentName, type AgentOutputType } from "@drainguard/contracts";

export const APPROVED_AGENT_ROLE_IDS = AGENT_NAMES;

export type AgentRoleId = AgentName;

export const FORBIDDEN_AGENT_ROLE_IDS = [
  "simulation_agent",
  "baseline_agent",
  "dashboard_agent",
  "mobile_agent",
  "communication_alert_sequencing"
] as const;

export interface AgentRoleDefinition {
  readonly id: AgentRoleId;
  readonly displayName: string;
  readonly purpose: string;
  readonly ownedOutputTypes: readonly AgentOutputType[];
}

const outputOwners = {
  signal_fusion: "signal_fusion",
  classification: "classification_confidence",
  severity: "severity_evolution",
  allocation: "resource_allocation",
  alert_sequence: "communication_alerting",
  verification_task: "verification_recovery_robustness",
  recovery: "verification_recovery_robustness",
  degraded_mode: "verification_recovery_robustness",
  simulation: "severity_evolution",
  baseline: "resource_allocation"
} as const satisfies Record<AgentOutputType, AgentRoleId>;

const roleDefinitions = [
  {
    id: "signal_fusion",
    displayName: "Signal Fusion Agent",
    purpose: "Cluster incoming signals, preserve source-quality caveats, and create early incident candidates.",
    ownedOutputTypes: ["signal_fusion"]
  },
  {
    id: "classification_confidence",
    displayName: "Classification and Confidence Agent",
    purpose: "Maintain flood, water-main burst, and heat hypotheses with confidence explanations.",
    ownedOutputTypes: ["classification"]
  },
  {
    id: "severity_evolution",
    displayName: "Severity and Evolution Agent",
    purpose: "Estimate severity, evolution, and scenario-estimated simulation assumptions without owning metric math.",
    ownedOutputTypes: ["severity", "simulation"]
  },
  {
    id: "resource_allocation",
    displayName: "Resource Allocation Agent",
    purpose: "Compare constrained response plans and own baseline fairness interpretation.",
    ownedOutputTypes: ["allocation", "baseline"]
  },
  {
    id: "communication_alerting",
    displayName: "Communication and Alert Sequencing Agent",
    purpose: "Draft stakeholder messages and staged alert sequences as simulated, human-approved outputs.",
    ownedOutputTypes: ["alert_sequence"]
  },
  {
    id: "verification_recovery_robustness",
    displayName: "Verification, Recovery, and Robustness Agent",
    purpose: "Create verification tasks, evaluate reports, coordinate recovery, and handle degraded mode.",
    ownedOutputTypes: ["verification_task", "recovery", "degraded_mode"]
  }
] as const satisfies readonly AgentRoleDefinition[];

const roleDefinitionMap = new Map<AgentRoleId, AgentRoleDefinition>(
  roleDefinitions.map((definition) => [definition.id, Object.freeze(definition)])
);

export const AGENT_ROLE_DEFINITIONS = Object.freeze([...roleDefinitionMap.values()]);

const isAgentRoleId = (value: string): value is AgentRoleId =>
  APPROVED_AGENT_ROLE_IDS.includes(value as AgentRoleId);

export const getRoleDefinition = (roleId: string): AgentRoleDefinition => {
  if (!isAgentRoleId(roleId)) {
    throw new Error(`${roleId} is not an approved DrainGuard role.`);
  }

  const definition = roleDefinitionMap.get(roleId);
  if (!definition) {
    throw new Error(`${roleId} is not an approved DrainGuard role.`);
  }

  return definition;
};

export const getOutputOwner = (outputType: AgentOutputType): AgentRoleId => outputOwners[outputType];

export const roleOwnsOutputType = (roleId: AgentRoleId, outputType: AgentOutputType): boolean =>
  getOutputOwner(outputType) === roleId;

export const assertRoleCanOwnOutputType = (roleId: AgentRoleId, outputType: AgentOutputType): void => {
  if (!roleOwnsOutputType(roleId, outputType)) {
    throw new Error(`${roleId} cannot own AgentOutput.outputType "${outputType}".`);
  }
};

export const getOwnedOutputTypes = (roleId: AgentRoleId): readonly AgentOutputType[] =>
  getRoleDefinition(roleId).ownedOutputTypes;

export const assertOutputOwnershipMapComplete = (): void => {
  for (const outputType of AGENT_OUTPUT_TYPES) {
    const owner = getOutputOwner(outputType);
    assertRoleCanOwnOutputType(owner, outputType);
  }
};
