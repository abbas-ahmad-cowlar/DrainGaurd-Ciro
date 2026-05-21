# Trace Evidence

This folder is reserved for future Google Antigravity trace exports and agent run summaries.

Phase 0 does not run product agents and does not create product trace files.

## Trace Naming

- Trace export: `trace_<scenarioStepId>_<agent-or-event>_<runId>.json`
- Agent run summary: `run_summary_<scenarioRunId>.md`
- Optional metadata sidecar: `<artifact>.metadata.md`

## Required Trace Metadata

Future trace artifacts must include or link to:

- Scenario run id.
- Scenario step id.
- Verification matrix requirement id from `planning/supporting/verification_matrix.md`.
- Agent name.
- `AgentRun` id.
- `AgentOutput` id.
- `AgentTraceEvent` id.
- Related canonical object ids, such as signal, incident, action ledger, public alert, stakeholder message, simulation, or baseline ids.
- Tool/action reference or explicit no-tool-call reason for state-changing runs.
- Provenance label: live Antigravity run or captured replay of a real prior Antigravity/Gemini-backed run.
- Capture date.
- Synthetic-data label status.

Use a `<artifact>.metadata.md` sidecar or a folder-level manifest table for metadata that does not belong in the raw trace export.

## Trace Guardrails

- Trace evidence must be real or explicitly labeled captured replay evidence.
- Decorative trace rows are not allowed.
- Hardcoded or deterministic helper output must not be narrated as final Antigravity reasoning.
- Captured replay traces may be used in the backup demo only when README/demo narration identify them as captured evidence from a previous scenario run.
- If live or captured Antigravity evidence is unavailable, final claims that depend on it stay blocked unless the user approves a reduced-evidence path recorded in `evidence/demo/reduced_evidence_approval.md`.

Future trace rows must cover observe, reason, decide, act, evaluate, and adapt when product behavior exists.

Relevant contracts live in `planning/supporting/data_contracts.md`: `AgentRun`, `AgentOutput`, `AgentTraceEvent`, and `ActionLedgerEntry`.

