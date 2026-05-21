# Screenshot Evidence

This folder is reserved for future screenshot evidence. Phase 0 does not create screenshots.

## Screenshot Naming

Use:

`<screen-or-view>_<scenarioStepId>_<evidence-purpose>.png`

Examples for future phases:

- `mobile_assignment_not_applicable_opening_context_synthetic_label.png`
- `mobile_verification_step_008_mobile_verification_submit_ready.png`
- `dashboard_evidence_step_011_baseline_compare_baseline_table.png`

## Metadata Checklist

Future screenshots must include a `<artifact>.metadata.md` sidecar or a folder-level manifest row with:

- Screenshot path.
- Scenario run id.
- Scenario step id or explicit `not_applicable_*` anchor.
- Verification matrix requirement id from `planning/supporting/verification_matrix.md`.
- Source document reference.
- Capture date.
- Provenance label: live, captured, replayed, simulated, or documentation-only.
- Synthetic-data label status.
- Related trace, run summary, demo note, or action ledger reference where applicable.

## Screenshot Guardrails

- Do not add fake screenshots.
- Do not add images that imply mobile screens, dashboard pages, agents, traces, simulations, or baseline behavior exist before implementation.
- Future UI screenshots must preserve `Synthetic demo data` where scenario data appears.
- Future public alert and stakeholder-message screenshots must preserve `Simulated draft, not sent`.
- Replayed or captured backup evidence must be labeled as captured or replayed.

Expected future screenshot lists come from `planning/supporting/demo_plan.md`.

