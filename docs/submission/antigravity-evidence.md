# DrainGuard CIRO Antigravity Evidence Summary

This document explains the current Antigravity/Gemini evidence posture for Phase 8 Agent A. It intentionally separates real captured Gemini provenance, older audit-trail attempts, deterministic helper arithmetic, and pending final full trace export.

## Six Agent Roles

| Role | Owned evidence |
| --- | --- |
| Signal Fusion | Signal grouping, duplicate/downweight handling, low-location-confidence reasoning, incident candidate refs |
| Classification and Confidence | Flood versus water-main hypothesis history, confidence deltas, field-evidence interpretation |
| Severity and Evolution | Water and heat severity/evolution assumptions, simulation assumption ownership |
| Resource Allocation | Candidate plan comparison, selected allocation, baseline fairness ownership |
| Communication and Alert Sequencing | Simulated stakeholder/public message drafts, staged alert rationale, correction/retraction wording |
| Verification, Recovery, and Robustness | Verification task, accepted report interpretation, recovery, stale traffic fallback, robustness handling |

## Captured Gemini Provenance Available

The successful captured provenance artifact is:

- `evidence/traces/phase7_gemini_provenance_capture_20260519T171412Z.json`

It is a real Gemini API capture using `models/gemini-2.5-flash` with JSON responses, `temperature: 0`, `maxOutputTokens: 512`, and `thinkingBudget: 0`.

| Ownership | Purpose | Response id | Status |
| --- | --- | --- | --- |
| `simulation` | Simulation assumption review | `ZpoMaruqINuA7M8PkKCXsQM` | complete, parseable JSON, `STOP` |
| `baseline` | Baseline fairness interpretation | `aJoMar3JMePf7M8PvofqiAs` | complete, parseable JSON, `STOP` |
| `recovery` | Mobile-caused recovery interpretation | `apoMaqWiBuTl7M8P296iuQI` | complete, parseable JSON, `STOP` |
| `degradedMode` | Stale-traffic degraded-mode interpretation | `a5oMauKqD76D7M8P9fvksQ4` | complete, parseable JSON, `STOP` |

This artifact is demo-evidence-eligible as captured Gemini interpretation provenance. It is not the final full scenario trace export.

## Audit-Trail-Only Gemini Files

The following files remain useful for audit history but must not be used as success evidence:

- `evidence/traces/phase7_gemini_provenance_attempt_2026-05-19T030204+0500.json`: missing credential attempt.
- `evidence/traces/phase7_gemini_provenance_capture_20260518T221724Z.json`: API/service disabled or permission failure.
- `evidence/traces/phase7_gemini_provenance_capture_20260518T222435Z.json`: API key blocked from service/method.
- `evidence/traces/phase7_gemini_provenance_capture_20260518T224323Z.json`: failed/partial attempt.
- `evidence/traces/phase7_gemini_provenance_capture_20260518T224453Z.json`: partial/truncated `MAX_TOKENS` output.
- `evidence/traces/phase7_gemini_provenance_capture_20260519T171032Z.json`: partial; baseline failed/truncated.
- `evidence/traces/phase7_gemini_provenance_capture_20260519T171150Z.json`: partial; simulation failed/truncated.
- `evidence/traces/phase7_gemini_provenance_capture_20260519T171308Z.json`: quota/`RESOURCE_EXHAUSTED` failure.

## Deterministic Helper Boundary

Deterministic helpers own:

- scenario playback
- schema validation
- static fixture projection
- metric arithmetic
- before/after table values
- baseline table values
- dashboard/mobile rendering inputs

They do not own Antigravity reasoning, fairness interpretation, recovery interpretation, allocation rationale, or degraded-mode interpretation.

## Current Trace Coverage

Current package and fixture refs include:

| Scenario evidence | Package/canonical refs | Final full trace status |
| --- | --- | --- |
| Simulation | `out_simulation_001`, `trace_simulation_001`, captured Gemini response `ZpoMaruqINuA7M8PkKCXsQM` | Pending full export |
| Baseline | `out_baseline_001`, `trace_baseline_001`, captured Gemini response `aJoMar3JMePf7M8PvofqiAs` | Pending full export |
| Recovery | `out_recovery_001`, `trace_recovery_001`, accepted report `vr_g10_water_001`, captured Gemini response `apoMaqWiBuTl7M8P296iuQI` | Pending full export |
| Degraded mode | `out_degraded_mode_001`, `trace_degraded_traffic_001`, `act_degraded_fallback_001`, captured Gemini response `a5oMauKqD76D7M8P9fvksQ4` | Pending full export |

The final full export path `evidence/traces/antigravity_trace_sr_dg_demo_001.json` does not exist. Do not claim it exists until a real live/captured full trace export is produced.

## Evidence Index

Use `evidence/traces/trace_index.md` for file-by-file trace status, hashes, eligibility, and blocker rows.

## Recording Status

The separate 2-3 minute Antigravity usage recording remains pending and should still be treated as required because no final submission form/source exception is available in this repo or user-provided context.

Phase 8 Agent B added the recording script at `evidence/demo/antigravity_usage_recording_script.md`. It is a script only; it is not a recording artifact.

## P7-T09 Export Status

The final full trace export remains blocked/pending. The package exporter requires real live/captured exportable `AgentRun` rows with real `rawTraceRef` values. Current package trace rows are planned/static/test-only or deterministic-helper records, and the successful Gemini artifact covers Phase 6 interpretation only.

Do not create blocked/pending path `evidence/traces/antigravity_trace_sr_dg_demo_001.json` from fixture rows, rendered dashboard text, screenshots, or deterministic helper output.
