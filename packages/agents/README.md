# Agents Package

Purpose: Phase 3 DrainGuard CIRO agent orchestration helpers, executor boundaries, trace builders, policy guards, action-ledger linkage, role reasoning outputs, evidence-feed selectors, and simulation/baseline ownership helpers.

This package is implementation support for the Antigravity orchestration layer. It does not call Google Antigravity or Gemini by itself, and it does not create final demo trace evidence unless a live or captured Antigravity/Gemini provenance record is supplied and verified.

## Six Roles

The package implements the six locked DrainGuard CIRO roles:

- Signal Fusion Agent: owns `signal_fusion` outputs for signal, cluster, incident-candidate, and data-quality refs.
- Classification and Confidence Agent: owns `classification` outputs and preserves flood versus water-main hypothesis history.
- Severity and Evolution Agent: owns `severity` outputs and simulation assumption ownership.
- Resource Allocation Agent: owns `allocation` outputs and baseline fairness ownership.
- Communication and Alert Sequencing Agent: owns `alert_sequence` outputs for simulated stakeholder/public drafts.
- Verification, Recovery, and Robustness Agent: owns `verification_task`, `recovery`, and `degraded_mode` outputs.

Ownership gates reject unapproved roles and reject `Signal Fusion` using any output type other than `signal_fusion`.

## Executor Modes

Executor boundaries are explicit:

- `live_antigravity`: requires verified real Antigravity/Gemini provenance and a non-placeholder `rawTraceRef` that exists under the configured `evidence/traces/` root.
- `captured_replay`: requires verified captured Antigravity/Gemini provenance and a non-placeholder `rawTraceRef` that exists under the configured `evidence/traces/` root.
- `test_only`: deterministic internal validation mode; records are marked `testOnly`, demo-ineligible, and non-exportable.
- `blocked_no_evidence`: returned when live/captured provenance is missing or invalid; orchestration records stable planned, demo-ineligible rows instead of throwing through the trace package.

Deterministic helper/static fixture/human demo control provenance remains valid for validation, scenario playback, helper metric refs, and demo controls where the contracts allow it. Those modes are not final Antigravity evidence.

## Trace And Export Policy

Trace builders create contract-valid `AgentRun`, `AgentOutput`, and `AgentTraceEvent` records for observe, reason, decide, act, evaluate, and adapt coverage.

Trace export is intentionally conservative:

- Exportable runs must be non-test-only, demo-evidence eligible, live Antigravity or captured replay provenance, and backed by a verified existing `rawTraceRef`.
- Live/captured orchestration rows include explicit tool/action refs for state-changing records before they can be exported.
- Test-only rows are excluded and never written as final demo evidence.
- Captured replay is represented through linked `AgentRun`/`AgentOutput` provenance while `AgentTraceEvent.provenance` stays contract-valid.
- If no live/captured provenance exists, export returns `blocked` and writes no fake JSON.

Current status: captured Gemini provenance for Phase 6 interpretation is present at `evidence/traces/phase7_gemini_provenance_capture_20260519T171412Z.json`. The final full scenario trace export remains pending. Do not create `evidence/traces/antigravity_trace_sr_dg_demo_001.json` unless it is backed by a real live/captured full trace export.

## Tool-Call Policy

State-changing live or captured records require tool/action refs. `noToolCallReason` is allowed only for non-state-changing reasoning/evaluation records and cannot replace tool/action refs for state changes.

## Action Ledger Linkage

`linkActionLedgerEntry` validates simulated action ledger entries against shared contracts. Orchestration and feed helpers link agent decisions to canonical action refs for verification tasks, allocation decisions, alert corrections, resource release/reassignment, utility tickets, and degraded fallback.

## Simulation And Baseline Ownership

The package does not implement the full Phase 6 simulation or baseline metric engine. It provides ownership helpers that require:

- `simulation` AgentOutputs linked to assumption refs, deterministic helper metric refs, responsible run/output/trace refs, and scenario estimates.
- `baseline` AgentOutputs linked to same-input fairness notes, helper metric refs, responsible run/output/trace refs, and the assumed 45-minute manual-review delay caveat.

Phase 6 foundation helpers now live under `src/simulation/`:

- deterministic before/after metric helpers cover the required Phase 6 metric names, formula summaries, recomputable inputs, assumption refs, limitation notes, and deterministic-helper provenance;
- rule-based baseline helpers use the exact demo-plan values and keep the comparison fair through the same synthetic signals, resources, zones, metric definitions, stale-traffic event, and `step_008_mobile_verification` field signal;
- result builders project those helper values into existing contract-shaped `SimulationResult` and `BaselineComparison` records while preserving the richer helper provenance beside the contract projection;
- outcome builders compose recovery, water-main correction, heat preservation, resource reallocation, staged alert correction, stale-traffic degraded mode, and robustness proofs from canonical scenario refs without creating fake Antigravity traces or real alert/send claims;
- captured Gemini provenance now backs Phase 6 simulation and baseline interpretation in the evidence manifest; planned/test-only/deterministic package records still remain implementation evidence unless a full exported trace supplies contract-valid `AgentRun`/`AgentOutput` refs.

Dashboard and mobile surfaces should import the narrow browser-safe subpath instead of computing final simulation or baseline metrics locally:

```ts
import { buildPhase6SimulationBaselineOutcomes } from "@drainguard/agents/simulation";
```

This subpath exposes the composed Phase 6 simulation, baseline, recovery, heat, public-alert, degraded, robustness, and action-ledger integration outcomes without importing the root executor barrel into app bundles. Captured Gemini provenance is available for the Phase 6 interpretation layer, while the package outcomes remain deterministic/render-model evidence until final trace export and screenshot evidence are captured.

## Evidence Feed Selectors

Selectors expose canonical refs for later UI phases:

- Mobile feed: verification task, accepted report, mobile-triggered replan result, degraded notice, and responder message awareness.
- Dashboard feed: trace timeline, allocation refs, simulation ownership refs, baseline ownership refs, and secondary robustness refs.

Selectors return refs and labels only. They do not create mobile UI, dashboard UI, or alternate business state.

## Validation Commands

```powershell
npm run agents:test
npm run agents:typecheck
npm run agents:build
npm test --workspace @drainguard/agents
npm run typecheck --workspace @drainguard/agents
npm run build --workspace @drainguard/agents
```

## Evidence Guardrails

- Test-only orchestration exists for validation but is not demo Antigravity evidence.
- No fake screenshots, recordings, raw trace refs, or product traces are created by this package.
- Final README, demo, screenshot, matrix, and trace claims must distinguish the complete captured Gemini provenance artifact from pending final trace export, screenshots, recordings, and submission packaging; partial Gemini artifacts remain audit trail only.
