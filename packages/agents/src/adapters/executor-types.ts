import type { AgentOutputType, ObjectRef, PrefixedId } from "@drainguard/contracts";
import { existsSync, statSync } from "node:fs";
import { isAbsolute, relative, resolve } from "node:path";
import {
  assertRoleCanOwnOutputType,
  type AgentRoleId
} from "../roles/role-definitions.js";

export type ExecutorMode = "live_antigravity" | "captured_replay" | "test_only" | "blocked_no_evidence";

export type ExecutorResultProvenance = "antigravity_generated" | "captured_replay" | "deterministic_helper";

export type RealExecutorProvenanceSource = "live_antigravity_gemini" | "captured_antigravity_gemini_replay";

export interface RealExecutorProvenance {
  readonly source: RealExecutorProvenanceSource;
  readonly rawTraceRef: string;
  readonly evidenceFileVerified: boolean;
  readonly evidenceRootDirectory?: string;
  readonly observedAt: string;
  readonly notes?: string;
}

export interface ExecutorRequest {
  readonly roleId: AgentRoleId;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly inputRefs: readonly ObjectRef[];
  readonly requestedOutputTypes: readonly AgentOutputType[];
}

export interface ExecutorResult {
  readonly mode: ExecutorMode;
  readonly roleId: AgentRoleId;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly requestedOutputTypes: readonly AgentOutputType[];
  readonly provenance: ExecutorResultProvenance;
  readonly demoEvidenceEligible: boolean;
  readonly exportableAsDemoEvidence: boolean;
  readonly testOnly: boolean;
  readonly rawTraceRef?: string;
  readonly blockedReason?: string;
  readonly provenanceSource?: RealExecutorProvenanceSource;
}

export interface AgentExecutor {
  readonly mode: ExecutorMode;
  readonly execute: (request: ExecutorRequest) => Promise<ExecutorResult>;
}

export interface ExportableExecutorResult extends ExecutorResult {
  readonly rawTraceRef: string;
  readonly demoEvidenceEligible: true;
  readonly exportableAsDemoEvidence: true;
  readonly testOnly: false;
}

const RAW_TRACE_REF_PATTERN = /^evidence\/traces\/[A-Za-z0-9._/-]+\.json$/;
const PLACEHOLDER_TRACE_PATTERN = /(^|[\/_.-])(fake|mock|placeholder|sample|dummy|test)([\/_.-]|$)/i;

const assertRequestedOutputOwnership = (request: ExecutorRequest): void => {
  for (const outputType of request.requestedOutputTypes) {
    assertRoleCanOwnOutputType(request.roleId, outputType);
  }
};

const createBaseResult = (
  request: ExecutorRequest,
  mode: ExecutorMode,
  provenance: ExecutorResultProvenance
): Omit<ExecutorResult, "demoEvidenceEligible" | "exportableAsDemoEvidence" | "testOnly"> => ({
  mode,
  roleId: request.roleId,
  scenarioRunId: request.scenarioRunId,
  scenarioStepId: request.scenarioStepId,
  requestedOutputTypes: Object.freeze([...request.requestedOutputTypes]),
  provenance
});

export const createBlockedExecutorResult = (request: ExecutorRequest, blockedReason: string): ExecutorResult => {
  assertRequestedOutputOwnership(request);

  return Object.freeze({
    ...createBaseResult(request, "blocked_no_evidence", "deterministic_helper"),
    demoEvidenceEligible: false,
    exportableAsDemoEvidence: false,
    testOnly: false,
    blockedReason
  });
};

export const createTestOnlyExecutorResult = (request: ExecutorRequest): ExecutorResult => {
  assertRequestedOutputOwnership(request);

  return Object.freeze({
    ...createBaseResult(request, "test_only", "deterministic_helper"),
    demoEvidenceEligible: false,
    exportableAsDemoEvidence: false,
    testOnly: true
  });
};

export const validateRealExecutorProvenance = (
  provenance: RealExecutorProvenance | undefined,
  expectedSource: RealExecutorProvenanceSource
): string | undefined => {
  if (!provenance) {
    return "Live/captured executor modes require real provenance before demo evidence export.";
  }

  if (provenance.source !== expectedSource) {
    return `Executor provenance source must be ${expectedSource}.`;
  }

  if (provenance.evidenceFileVerified !== true) {
    return "rawTraceRef must reference a verified real Antigravity/Gemini evidence file.";
  }

  if (!RAW_TRACE_REF_PATTERN.test(provenance.rawTraceRef)) {
    return "rawTraceRef must point to evidence/traces/*.json.";
  }

  if (PLACEHOLDER_TRACE_PATTERN.test(provenance.rawTraceRef)) {
    return "rawTraceRef must not point to fake, mock, placeholder, sample, dummy, or test trace files.";
  }

  const evidenceRootDirectory = resolve(provenance.evidenceRootDirectory ?? process.cwd());
  const allowedTraceDirectory = resolve(evidenceRootDirectory, "evidence", "traces");
  const rawTracePath = resolve(evidenceRootDirectory, provenance.rawTraceRef);
  const relativeTracePath = relative(allowedTraceDirectory, rawTracePath);

  if (relativeTracePath === "" || relativeTracePath.startsWith("..") || isAbsolute(relativeTracePath)) {
    return "rawTraceRef must stay under the configured evidence/traces directory.";
  }

  try {
    if (!existsSync(rawTracePath) || !statSync(rawTracePath).isFile()) {
      return "rawTraceRef must reference an existing verified Antigravity/Gemini evidence file.";
    }
  } catch {
    return "rawTraceRef could not be verified on disk.";
  }

  return undefined;
};

export const createRealEvidenceExecutorResult = (
  request: ExecutorRequest,
  mode: Exclude<ExecutorMode, "test_only" | "blocked_no_evidence">,
  provenance: RealExecutorProvenance
): ExportableExecutorResult => {
  assertRequestedOutputOwnership(request);

  const resultProvenance: ExecutorResultProvenance =
    mode === "live_antigravity" ? "antigravity_generated" : "captured_replay";

  return Object.freeze({
    ...createBaseResult(request, mode, resultProvenance),
    demoEvidenceEligible: true,
    exportableAsDemoEvidence: true,
    testOnly: false,
    rawTraceRef: provenance.rawTraceRef,
    provenanceSource: provenance.source
  });
};

export const assertDemoEvidenceExportable = (result: ExecutorResult): ExportableExecutorResult => {
  if (result.testOnly || result.mode === "test_only") {
    throw new Error("Test-only executor output is never exportable as demo evidence.");
  }

  if (result.mode === "blocked_no_evidence" || result.blockedReason) {
    throw new Error(`Executor result is blocked from demo evidence export: ${result.blockedReason ?? "unknown blocker"}`);
  }

  if (!result.demoEvidenceEligible || !result.exportableAsDemoEvidence) {
    throw new Error("Executor result is not marked eligible and exportable for demo evidence.");
  }

  if (!result.rawTraceRef) {
    throw new Error("Live/captured demo evidence export requires a rawTraceRef.");
  }

  return result as ExportableExecutorResult;
};
