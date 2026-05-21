# Trace Index

Phase 8 trace index. Agent A created the P7-T08 foundation; Agent B added the P7-T09 preservation/export review. This index records actual trace/provenance files and honest pending or blocked rows.

## Status Summary

| Status | Meaning |
| --- | --- |
| Ready as captured provenance | Real Gemini API response artifact exists and is complete for its stated interpretation scope |
| Audit trail only | File documents failed, partial, blocked, quota-limited, or truncated attempts |
| Pending | Required final artifact does not exist yet |

## Ready Captured Provenance

| Artifact | Type | Model | Scope | Demo eligible | SHA-256 |
| --- | --- | --- | --- | --- | --- |
| `evidence/traces/phase7_gemini_provenance_capture_20260519T171412Z.json` | `captured_gemini_provenance` | `models/gemini-2.5-flash` | Phase 6 interpretation ownership for simulation, baseline, recovery, degraded mode | yes | `DF308BB3C1A7DBC46E5A8DFE8D56740E98CBC3EBCC3A18E1AC4C16284F81A75D` |

### Successful Calls In `20260519T171412Z`

| Output ownership | Purpose | Response id | Finish reason | Parse status |
| --- | --- | --- | --- | --- |
| `simulation` | simulation assumption review | `ZpoMaruqINuA7M8PkKCXsQM` | `STOP` | `parseable_json` |
| `baseline` | baseline fairness interpretation | `aJoMar3JMePf7M8PvofqiAs` | `STOP` | `parseable_json` |
| `recovery` | recovery interpretation | `apoMaqWiBuTl7M8P296iuQI` | `STOP` | `parseable_json` |
| `degradedMode` | degraded-mode interpretation | `a5oMauKqD76D7M8P9fvksQ4` | `STOP` | `parseable_json` |

## Audit-Trail Files

| Artifact | Type | Reason not success evidence | SHA-256 |
| --- | --- | --- | --- |
| `evidence/traces/phase7_gemini_provenance_attempt_2026-05-19T030204+0500.json` | failed provenance attempt | `GOOGLE_API_KEY` was missing; no API call executed | `9FE1870B44F06A17681E4E3A6705D3343E28D321CEB0B3B58C012B9EFA3A547A` |
| `evidence/traces/phase7_gemini_provenance_capture_20260518T221724Z.json` | failed provenance attempt | Gemini API/service permission issue; scoped prompts not captured | `4F21194DD5611E1B6CB5A77FB375A184B9F2C7C4A9945D861E36E0FCEA001133` |
| `evidence/traces/phase7_gemini_provenance_capture_20260518T222435Z.json` | failed provenance attempt | API key blocked from Gemini service/method | `41AAD4FD8973C3AA0AAEA7C1D80188F4AB4E0BDABA56FBDC6B981D026FD80660` |
| `evidence/traces/phase7_gemini_provenance_capture_20260518T224323Z.json` | failed/partial attempt | incomplete `MAX_TOKENS` result set | `BC168136D727DD4568B02F319701B7F3A45F702AB4E26CBC969CB430AF6D5D31` |
| `evidence/traces/phase7_gemini_provenance_capture_20260518T224453Z.json` | partial Gemini provenance attempt | prompt calls returned `MAX_TOKENS` and parse failures | `E871A6238DFB512A8685965525CF9F54E9BCE5D3900FBD8C9F871D01FADB66E3` |
| `evidence/traces/phase7_gemini_provenance_capture_20260519T171032Z.json` | partial Gemini provenance attempt | baseline call failed/truncated | `560541840B16914B0AA37F0AF516CB430279E0EBDA1EE6A9D74B2990852BA11B` |
| `evidence/traces/phase7_gemini_provenance_capture_20260519T171150Z.json` | partial Gemini provenance attempt | simulation call failed/truncated | `2E78BAB8E575FD5DA09F4E659623A1BF2EAB832FE47C85CACB2D2C4BB7116E4C` |
| `evidence/traces/phase7_gemini_provenance_capture_20260519T171308Z.json` | partial Gemini provenance attempt | `models/gemini-2.0-flash` quota blocked with `RESOURCE_EXHAUSTED` | `3C9C1E3C12A0DC8AD7EF70C8727FC41A061B5838258C34B6F1A6AAF4403E3B30` |

## Package/Canonical Trace References

These ids appear in package data and rendered evidence surfaces. They are not a final full exported Antigravity trace by themselves.

| Evidence area | Canonical refs | Supporting artifact |
| --- | --- | --- |
| Simulation | `out_simulation_001`, `trace_simulation_001` | captured Gemini response `ZpoMaruqINuA7M8PkKCXsQM`; screenshot `evidence/screenshots/phase6_dashboard_simulation_before_after.png` |
| Baseline | `out_baseline_001`, `trace_baseline_001` | captured Gemini response `aJoMar3JMePf7M8PvofqiAs`; screenshot `evidence/screenshots/phase6_dashboard_baseline_comparison.png` |
| Recovery | `out_recovery_001`, `trace_recovery_001`, `vr_g10_water_001` | captured Gemini response `apoMaqWiBuTl7M8P296iuQI`; screenshots `phase6_dashboard_recovery_outcome.png` and `phase6_mobile_replan_outcome_summary.png` |
| Degraded mode | `out_degraded_mode_001`, `trace_degraded_traffic_001`, `act_degraded_fallback_001` | captured Gemini response `a5oMauKqD76D7M8P9fvksQ4`; screenshot `phase6_dashboard_degraded_mode_proof.png` |

## P7-T09 Export Preservation Review

Agent B found no real final full scenario trace export file and no root npm script that exports one. The package does include `packages/agents/src/trace/trace-export.ts`, but that exporter requires live or captured `AgentRun` rows with `demoEvidenceEligible: true`, non-placeholder `rawTraceRef`, and `succeeded` or `captured_replay` status. Current scenario fixture trace rows are planned/static/test-only or deterministic-helper records and are intentionally blocked from export.

Therefore blocked/pending path `evidence/traces/antigravity_trace_sr_dg_demo_001.json` was not created. Creating it from planned fixture rows or deterministic helper outputs would be fake final trace evidence.

| Scenario step or proof | AgentRun / AgentOutput / trace refs | Real evidence available now | P7-T09 status |
| --- | --- | --- | --- |
| `step_010_simulation_update` | planned run `run_severity_planned_001`; `out_simulation_001`; `trace_simulation_001`; captured response `ZpoMaruqINuA7M8PkKCXsQM` | `phase7_gemini_provenance_capture_20260519T171412Z.json`; `phase6_dashboard_simulation_before_after.png` | preserved as captured Gemini interpretation provenance, not final full export |
| `step_011_baseline_compare` | planned run `run_allocation_planned_001`; `out_baseline_001`; `trace_baseline_001`; captured response `aJoMar3JMePf7M8PvofqiAs` | `phase7_gemini_provenance_capture_20260519T171412Z.json`; `phase6_dashboard_baseline_comparison.png` | preserved as captured Gemini interpretation provenance, not final full export |
| `step_008_mobile_verification` | planned run `run_verification_recovery_planned_001`; `out_recovery_001`; `trace_recovery_001`; accepted report `vr_g10_water_001`; captured response `apoMaqWiBuTl7M8P296iuQI` | `phase7_gemini_provenance_capture_20260519T171412Z.json`; `phase8_mobile_replan_outcome.png`; `phase6_dashboard_recovery_outcome.png` | preserved as captured Gemini interpretation provenance and web evidence, not final full export |
| `step_009_traffic_stale` | planned run `run_verification_recovery_planned_001`; `out_degraded_mode_001`; `trace_degraded_traffic_001`; `act_degraded_fallback_001`; captured response `a5oMauKqD76D7M8P9fvksQ4` | `phase7_gemini_provenance_capture_20260519T171412Z.json`; `phase6_dashboard_degraded_mode_proof.png` | preserved as captured Gemini interpretation provenance, not final full export |

## Pending Or Blocked Trace Rows

| Required artifact | Status | Reason |
| --- | --- | --- |
| `evidence/traces/antigravity_trace_sr_dg_demo_001.json` | blocked/pending | No final full scenario trace export exists; current exporter would block because there are no eligible live/captured full-run `AgentRun` rows with real `rawTraceRef` values |
| Agent run summary for final demo | pending | Final demo/usage recording has not been captured |
| Antigravity usage recording trace reference | pending | Separate 2-3 minute usage recording does not exist yet |

## Guardrails

- Do not label deterministic helper metric arithmetic as Antigravity reasoning.
- Do not use audit-trail-only Gemini files as successful captured evidence.
- Do not claim native/device mobile evidence from the mobile web screenshot.
- Do not claim final full trace export until the export file exists and is backed by real live/captured provenance.
