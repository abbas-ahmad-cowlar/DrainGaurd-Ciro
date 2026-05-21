# Phase 3 Agent Orchestration Evidence

Last updated: 2026-05-18

## Source Docs Read

- `context.md`
- `planning/blueprint.md`
- `planning/phases/phase4.md`
- `planning/supporting/data_contracts.md`
- `planning/supporting/architecture.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/verification_matrix.md`
- `README.md`
- `package.json`
- `packages/contracts/src/`
- `packages/scenario/src/`
- `packages/agents/`

Prohibited sources were not used for this closeout: `planning/mastermind.md`, `archive/`, root audit/remediation files, archived audit/remediation files, and unrelated parent paths.

## Gate Results

- Phase 3 dependency carry-forward gate: passed for code/package closeout based on coordinator notes and package verification.
- Prior dependency check: `@drainguard/contracts`, `@drainguard/scenario`, and `@drainguard/agents` package surfaces exist and build.
- Live/captured Antigravity evidence gate: blocked. No verified live Antigravity/Gemini provenance or captured replay provenance was found.
- Final trace export gate: blocked pending Antigravity capture. The export path refuses to write without live/captured provenance.

## Files Created Or Modified

Created:

- `evidence/demo/phase3_agent_orchestration_evidence.md`

Modified:

- `packages/agents/README.md`
- `README.md`
- `planning/supporting/verification_matrix.md`

No Phase 5 mobile/dashboard UI, screenshots, recordings, fake traces, or later-phase plan files were created.

## Implementation Summary

The Phase 3 agents package provides:

- Six approved role definitions and role/output ownership maps.
- Executor modes for live Antigravity, captured replay, deterministic test-only validation, and blocked/no-evidence status.
- Test-only orchestration over deterministic scenario engine snapshots.
- `AgentRun`, `AgentOutput`, and `AgentTraceEvent` builders.
- Trace validation and export safeguards.
- Tool-call and no-tool-call policy enforcement.
- Action ledger linkage helpers.
- Role reasoning outputs for Signal Fusion, classification/confidence, severity/evolution, allocation, communications/alerts, and verification/recovery/robustness.
- Simulation and baseline ownership helpers for later Phase 6 metric work.
- Mobile and dashboard evidence-feed selectors that expose canonical refs only.

Test-only orchestration validates contracts and trace relationships, but it is not demo Antigravity evidence.

## Phase 4 Execution Audit Remediation Update

Remediation date: 2026-05-18

Fixed Phase 4 execution audit findings:

- Blocked live/captured executor handoffs now produce stable planned, demo-ineligible orchestration records instead of throwing through trace validation.
- Live and captured executor handoffs with verified existing raw trace files now attach tool/action refs, mark eligible rows exportable, and keep captured replay status on `AgentRun`/`AgentOutput` while `AgentTraceEvent.provenance` remains contract-valid.
- `rawTraceRef` validation no longer trusts caller-provided `evidenceFileVerified: true` alone; it also verifies that the referenced `evidence/traces/*.json` file exists under the configured evidence root and is not a placeholder path.
- Preflight metadata now allows `P3-T01` through `P3-T20`, removes the stale `blockedFromTaskId: P3-T12` gate, and still records live/captured provenance as blocked pending real capture.
- Mobile verification recovery gating now has negative-path coverage for incomplete, delayed, unable, low-confidence, contradictory, and unaccepted reports. These cases do not expose recovery trace ids, reclassification refs, or recovery action refs.

Live/captured Antigravity/Gemini provenance is still unavailable in this workspace. The remediation did not create `evidence/traces/*.json`, screenshots, recordings, mobile UI, dashboard UI, or fake Antigravity evidence.

## Commands Run

| Command | Result |
| --- | --- |
| `git status --short` before editing | Completed. Existing modified and untracked prior-agent files were present; no reset/revert performed. |
| `npm run contracts:test` | Passed: 3 tests, 0 failures. |
| `npm run contracts:typecheck` | Passed. |
| `npm run contracts:build` | Passed. |
| `npm run scenario:test` | Passed: 8 tests, 0 failures. |
| `npm run scenario:typecheck` | Passed. |
| `npm run scenario:build` | Passed. |
| `npm run agents:test` | Passed: 11 tests, 0 failures. |
| `npm run agents:typecheck` | Passed. |
| `npm run agents:build` | Passed. |
| `npm test --workspace @drainguard/agents` | Passed: 11 tests, 0 failures. |
| `npm run typecheck --workspace @drainguard/agents` | Passed. |
| `npm run build --workspace @drainguard/agents` | Passed. |
| Blocked/live/captured orchestration-path tests | Passed under `npm run agents:test` in `agent-orchestrator.test.ts`: blocked live handoff validates as planned/non-exportable; verified live and captured handoffs validate as export-ready with tool/action refs using temporary non-repo trace fixtures. |
| `rawTraceRef` nonexistent-file rejection test | Passed under `npm run agents:test` in `executor-provenance-policy.test.ts`: `evidence/traces/nonexistent_but_verified_001.json` is rejected even with `evidenceFileVerified: true`. |
| Mobile verification negative-path tests | Passed under `npm run agents:test` in `role-reasoning-outputs.test.ts`: incomplete, delayed, unable, low-confidence, contradictory, and unaccepted reports do not unlock recovery evidence. |
| Direct trace export check to `evidence/traces/antigravity_trace_sr_dg_demo_001.json` | Blocked with reason: `No live or captured Antigravity trace rows with validated export provenance are available.` Output file did not exist after the check. |
| Direct trace export remediation check to `evidence/traces/remediation_test_only_should_not_write.json` | Passed: status `blocked`, write callback count `0`, output file absent. |
| Signal Fusion output linkage check | Passed: 3 Signal Fusion outputs checked, 0 invalid output types, only `signal_fusion` present. |
| Evidence raw-trace field check | Passed: no `"rawTraceRef":` fields found under `evidence/`. |
| Test-only exportability check | Passed: 0 exportable test-only runs and 0 exportable test-only trace events. |
| `git diff -- planning/supporting/data_contracts.md --exit-code` | Passed: no diff. |
| `git diff --exit-code -- planning/supporting/data_contracts.md` | Passed: no diff. |
| `git diff --check` | Passed. |
| Forbidden-scope scan | Passed: apps contain only README placeholders; no trace JSON, screenshots, recordings, `planning/phases/phase9.md`, or fake trace export file exists. |
| Matrix overclaim scan | Passed manual scan: VM-014, VM-015, VM-023, and VM-038 remain planned; VM-040 is blocked pending Antigravity capture. |
| Forbidden evidence/path check | Passed: no trace JSON, screenshot files, recordings, UI files, or `planning/phases/phase9.md` were created by this closeout. |

## Export Status

No final Antigravity trace export exists.

`evidence/traces/antigravity_trace_sr_dg_demo_001.json` is absent because live/captured Antigravity provenance is unavailable. This is the correct blocked state. Do not create that file unless it is backed by verified live or captured Antigravity/Gemini provenance.

## Live/Captured Antigravity Status

Unavailable in this workspace during closeout.

Missing evidence:

- Verified live Antigravity/Gemini run metadata.
- Verified captured replay metadata from a real prior Antigravity/Gemini-backed run.
- Non-placeholder raw trace reference under `evidence/traces/`.
- Exportable non-test-only `AgentRun`, `AgentOutput`, and `AgentTraceEvent` rows tied to that provenance.

Why blocked:

- The package correctly refuses to mark deterministic test-only rows as demo evidence.
- The trace export function requires live/captured provenance, `demoEvidenceEligible: true`, non-test-only rows, exportable trace events, and verified raw trace refs.

## Matrix Updates Summary

`planning/supporting/verification_matrix.md` was updated conservatively:

- Agent orchestration readiness: VM-002, VM-006 through VM-010, VM-017, VM-018, VM-031, VM-032.
- Trace policy readiness: VM-003, VM-005, VM-020 through VM-022.
- Action ledger and agent action refs: VM-009, VM-011 through VM-013, VM-019, VM-030, VM-034.
- Simulation/baseline ownership only: VM-014, VM-015, VM-023 remain `planned` and explicitly state ownership-helper readiness only.
- Final package evidence: VM-040 remains blocked pending Antigravity capture and later final artifacts.

The matrix does not mark mobile UI, dashboard UI, final prototype, full simulation, full baseline, screenshots, recordings, VM-038, or final evidence package completion as done.

## Signal Fusion Linkage Validation

Signal Fusion linkage is valid for Phase 3 package evidence:

- Signal Fusion role owns only `outputType: "signal_fusion"`.
- Test-only orchestration produced 3 Signal Fusion outputs.
- Invalid Signal Fusion output type count: 0.
- Linked refs stay within approved signal, cluster, incident, and data-quality refs.

## Test-Only Orchestration Status

Test-only orchestration is available and validated for internal package tests. It is explicitly marked:

- `testOnly: true`
- `demoEvidenceEligible: false`
- `exportable: false` for generated trace events
- no `rawTraceRef`

It must not be exported or narrated as final Antigravity evidence.

## Remaining Risks

- The largest remaining blocker is the lack of real live/captured Antigravity/Gemini provenance.
- Later mobile and dashboard phases must not package final UI evidence as Antigravity-backed until the provenance blocker is resolved or a reduced-evidence approval is recorded.
- Simulation and baseline metric engines remain later-phase work; Phase 3 only provides ownership/linkage helpers.
- Screenshots, demo video, and Antigravity usage recording remain later-phase evidence tasks.

## Handoff Notes

- Mobile phase should consume `selectMobileEvidenceFeed` and keep verification task, status/report submission, recovery result, and degraded notice central.
- Dashboard phase should consume `selectDashboardEvidenceFeed` and keep the dashboard scenario-bounded.
- Simulation phase should use the `simulation` AgentOutput ownership helper and keep helper-computed metrics linked to agent-reviewed assumptions.
- Baseline phase should use the `baseline` AgentOutput ownership helper, same-input fairness note, and assumed 45-minute manual-review delay caveat.
- Before Phase 5/6 final evidence rendering, pause for real live/captured Antigravity provenance or record explicit reduced-evidence approval in `evidence/demo/reduced_evidence_approval.md`.

## Final Scoped Checks

- `planning/supporting/data_contracts.md` has no diff.
- `evidence/traces/antigravity_trace_sr_dg_demo_001.json` is absent.
- `evidence/traces/` contains only its README.
- `evidence/screenshots/` contains only its README.
- `apps/` contains only existing README placeholders.
- `planning/phases/phase9.md` is absent.
- Existing out-of-scope modified/untracked files from prior agents were left untouched rather than reverted.
- A final `git diff --check` and `git status --short` are run after this manifest update in the closeout handoff.
