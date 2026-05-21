import {
  AGENT_PREFLIGHT_BASELINE,
  assertPreflightTaskAllowed,
  isPreflightTaskAllowed
} from "../orchestration/agent-step-plan.js";

const assert = (condition: unknown, message: string): void => {
  if (!condition) {
    throw new Error(message);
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

{
  assert(AGENT_PREFLIGHT_BASELINE.packageManager === "npm", "preflight baseline should preserve npm");
  assert(
    AGENT_PREFLIGHT_BASELINE.phase2ExecutionAudit === "passed_0_issues",
    "preflight baseline should record Phase 2 audit result"
  );
  assert(
    AGENT_PREFLIGHT_BASELINE.phase3ExecutionAudit === "fixed_0_blockers",
    "preflight baseline should record fixed Phase 3 execution audit"
  );
}

{
  for (const taskId of [
    "P3-T01",
    "P3-T02",
    "P3-T03",
    "P3-T04",
    "P3-T05",
    "P3-T06",
    "P3-T07",
    "P3-T08",
    "P3-T09",
    "P3-T10",
    "P3-T11",
    "P3-T12",
    "P3-T13",
    "P3-T14",
    "P3-T15",
    "P3-T16",
    "P3-T17",
    "P3-T18",
    "P3-T19",
    "P3-T20"
  ] as const) {
    assert(isPreflightTaskAllowed(taskId), `${taskId} should be allowed`);
    assertPreflightTaskAllowed(taskId);
  }

  assert(
    !("blockedFromTaskId" in AGENT_PREFLIGHT_BASELINE),
    "preflight baseline should not expose a stale blockedFromTaskId after Phase 4 completion"
  );
  assert(
    AGENT_PREFLIGHT_BASELINE.note.includes("P3-T20") &&
      AGENT_PREFLIGHT_BASELINE.note.includes("live/captured Antigravity provenance remains blocked"),
    "preflight baseline should distinguish completed Phase 4 tasks from blocked live/captured provenance"
  );

  for (const taskId of ["P3-T21", "P4-T01"] as const) {
    assert(!isPreflightTaskAllowed(taskId), `${taskId} should be blocked`);
    assertThrows(
      () => assertPreflightTaskAllowed(taskId),
      /outside the allowed/i,
      `${taskId} should fail the preflight task gate`
    );
  }
}
