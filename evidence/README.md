# Evidence

This folder is the future evidence package for DrainGuard CIRO. Phase 0 contains guidance and setup evidence only.

Evidence folders:

- `evidence/traces/`: real or clearly labeled captured replay Antigravity traces, run summaries, and trace metadata.
- `evidence/screenshots/`: future screenshots for mobile, dashboard, baseline, degraded mode, robustness, and trace proof.
- `evidence/demo/`: future demo scripts, recording notes, Antigravity usage recording notes, backup-path notes, and setup evidence.

Do not create fake product evidence. Phase 0 does not create product traces, screenshots, recordings, mobile behavior, dashboard behavior, agents, scenario engine behavior, simulation, or baseline evidence.

## Naming

- Trace export: `trace_<scenarioStepId>_<agent-or-event>_<runId>.json`
- Agent run summary: `run_summary_<scenarioRunId>.md`
- Screenshot: `<screen-or-view>_<scenarioStepId>_<evidence-purpose>.png`
- Demo note: `demo_<artifact-purpose>_<date>.md`
- Phase setup evidence: `phase0_setup_evidence.md`

## Metadata Checklist

Future evidence artifacts must carry metadata either in a `<artifact>.metadata.md` sidecar or in a folder-level manifest table.

Metadata entries must include:

- Artifact path.
- Scenario run id.
- Scenario step id or explicit `not_applicable_*` anchor.
- Verification matrix requirement id from `planning/supporting/verification_matrix.md`.
- Source document reference.
- Capture date.
- Provenance label: live, captured, replayed, simulated, documentation-only, or setup-only.
- Synthetic-data label status.
- Related `AgentRun`, `AgentOutput`, `AgentTraceEvent`, `ActionLedgerEntry`, screenshot, demo note, or run summary reference where applicable.

## Source Links

Use these active planning sources:

- `planning/supporting/data_contracts.md` for scenario step ids, ids, enums, and evidence object names.
- `planning/supporting/demo_plan.md` for recording and screenshot expectations.
- `planning/supporting/verification_matrix.md` for requirement evidence mapping.
- `planning/supporting/architecture.md` for module and trace boundaries.

Safety labels that future screenshots and recordings must preserve:

- `Synthetic demo data`
- `Simulated draft, not sent`

