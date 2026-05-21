import { AGENT_OUTPUT_TYPES } from "@drainguard/contracts";
import {
  APPROVED_AGENT_ROLE_IDS,
  FORBIDDEN_AGENT_ROLE_IDS,
  assertRoleCanOwnOutputType,
  getOutputOwner,
  getRoleDefinition,
  roleOwnsOutputType
} from "../roles/role-definitions.js";

const assert = (condition: unknown, message: string): void => {
  if (!condition) {
    throw new Error(message);
  }
};

const assertDeepEqual = <T>(actual: readonly T[], expected: readonly T[], message: string): void => {
  const actualJson = JSON.stringify(actual);
  const expectedJson = JSON.stringify(expected);
  if (actualJson !== expectedJson) {
    throw new Error(`${message}. Expected ${expectedJson}, received ${actualJson}.`);
  }
};

const assertThrows = (fn: () => unknown, pattern: RegExp, message: string): void => {
  try {
    fn();
  } catch (error) {
    const text = error instanceof Error ? error.message : String(error);
    if (!pattern.test(text)) {
      throw new Error(`${message}. Threw unexpected error: ${text}`);
    }
    return;
  }
  throw new Error(`${message}. Function did not throw.`);
};

const approvedRoles = [
  "signal_fusion",
  "classification_confidence",
  "severity_evolution",
  "resource_allocation",
  "communication_alerting",
  "verification_recovery_robustness"
] as const;

{
  assertDeepEqual([...APPROVED_AGENT_ROLE_IDS].sort(), [...approvedRoles].sort(), "only approved roles should be defined");

  for (const roleId of FORBIDDEN_AGENT_ROLE_IDS) {
    assert(!APPROVED_AGENT_ROLE_IDS.includes(roleId as never), `${roleId} should not be an approved role`);
    assertThrows(
      () => getRoleDefinition(roleId),
      /not an approved DrainGuard role/i,
      `${roleId} should fail role lookup`
    );
  }
}

{
  for (const outputType of AGENT_OUTPUT_TYPES) {
    const owner = getOutputOwner(outputType);
    assert(APPROVED_AGENT_ROLE_IDS.includes(owner), `${outputType} owner should be approved`);
    assert(roleOwnsOutputType(owner, outputType), `${owner} should own ${outputType}`);
  }
}

{
  assertDeepEqual(
    getRoleDefinition("signal_fusion").ownedOutputTypes,
    ["signal_fusion"],
    "Signal Fusion should own exactly one output type"
  );
  assert(getOutputOwner("signal_fusion") === "signal_fusion", "signal_fusion output should belong to Signal Fusion");

  for (const outputType of AGENT_OUTPUT_TYPES) {
    if (outputType !== "signal_fusion") {
      assert(!roleOwnsOutputType("signal_fusion", outputType), `Signal Fusion should not own ${outputType}`);
      assertThrows(
        () => assertRoleCanOwnOutputType("signal_fusion", outputType),
        /cannot own/i,
        `Signal Fusion ownership gate should reject ${outputType}`
      );
    }
  }
}

{
  for (const roleId of APPROVED_AGENT_ROLE_IDS) {
    if (roleId !== "signal_fusion") {
      assert(!roleOwnsOutputType(roleId, "signal_fusion"), `${roleId} should not own signal_fusion`);
      assertThrows(
        () => assertRoleCanOwnOutputType(roleId, "signal_fusion"),
        /cannot own/i,
        `${roleId} ownership gate should reject signal_fusion`
      );
    }
  }
}
