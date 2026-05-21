# Demo Evidence

This folder is reserved for future demo scripts, recording notes, backup-path notes, Antigravity usage recording notes, and setup evidence.

Phase 0 contains setup evidence only. It does not contain a final demo script, product recording, screenshot, or trace export.

## Main Demo Target

The main demo target is a 3-5 minute story, with `planning/supporting/demo_plan.md` using a 4:40 target and an acceptable 3:45 to 4:55 range.

The demo must open with mobile responder context and must show mobile verification causing replanning. Dashboard recovery evidence cannot replace the mobile verification hinge.

## Antigravity Usage Recording

Treat the separate 2-3 minute Antigravity usage recording as required until the final submission form proves otherwise.

Future usage recording evidence should show real or captured Antigravity/Gemini-backed agent work, run ids, output ids, trace refs, tool/action refs or explicit no-tool-call reasons, and simulation/baseline assumption review where available.

## Deterministic Demo Rule

The core demo must work from deterministic scenario controls and synthetic data. Optional real weather may be auxiliary only and must not drive the primary demo path.

## Backup Path Labels

Backup or replay evidence must be labeled clearly:

- Captured evidence from a previous scenario run.
- Replayed mobile verification, only if mobile capture fails.
- Captured Antigravity trace replay, only if live orchestration fails.

Do not present replay controls as live mobile action.

## Future Demo Artifact Metadata

Future demo notes and recordings must use a `<artifact>.metadata.md` sidecar or a folder-level manifest table with:

- Artifact path.
- Scenario run id.
- Scenario step id or explicit `not_applicable_*` anchor.
- Verification matrix requirement id from `planning/supporting/verification_matrix.md`.
- Source document reference.
- Capture date.
- Provenance label: live, captured, replayed, simulated, documentation-only, or setup-only.
- Synthetic-data label status.
- Related trace, screenshot, run summary, action ledger, or README reference where applicable.

## Screenshot Source

Required future screenshot and recording beats are listed in `planning/supporting/demo_plan.md`.

