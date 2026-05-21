# Screenshot Index

Phase 8 screenshot index. Agent A created the P7-T03 foundation; Agent B added P7-T13 browser-captured final rehearsal screenshots. All ready rows below point to actual files under `evidence/screenshots/`.

## Ready Screenshot Artifacts

| Artifact | Dimensions | Bytes | Evidence status |
| --- | ---: | ---: | --- |
| `evidence/screenshots/phase5_dashboard_operations_initial.png` | 1189 x 3416 | 504078 | dashboard web evidence |
| `evidence/screenshots/phase5_dashboard_operations_heat.png` | 1189 x 3743 | 577251 | dashboard heat/operations evidence |
| `evidence/screenshots/phase5_dashboard_decisions_allocation.png` | 1200 x 750 | 104916 | dashboard allocation evidence |
| `evidence/screenshots/phase5_dashboard_decisions_alerts.png` | 1189 x 6142 | 896781 | dashboard alert sequencing evidence |
| `evidence/screenshots/phase5_dashboard_recovery.png` | 1189 x 4221 | 626717 | dashboard recovery evidence |
| `evidence/screenshots/phase5_dashboard_degraded.png` | 1189 x 4656 | 532251 | dashboard degraded-mode evidence |
| `evidence/screenshots/phase5_dashboard_trace_evidence.png` | 1189 x 6118 | 701995 | dashboard trace timeline evidence |
| `evidence/screenshots/phase5_dashboard_simulation_preview.png` | 1189 x 6475 | 739069 | dashboard simulation preview evidence |
| `evidence/screenshots/phase5_dashboard_baseline_preview.png` | 584 x 849 | 50180 | dashboard baseline preview evidence |
| `evidence/screenshots/phase5_dashboard_heat_evidence.png` | 584 x 849 | 42978 | dashboard heat preview evidence |
| `evidence/screenshots/phase5_dashboard_duplicate_downweight.png` | 341 x 214 | 9145 | dashboard duplicate robustness evidence |
| `evidence/screenshots/phase5_dashboard_low_location_confidence.png` | 341 x 234 | 9480 | dashboard low-location robustness evidence |
| `evidence/screenshots/phase6_dashboard_simulation_before_after.png` | 584 x 3488 | 156902 | final rendered before/after simulation evidence |
| `evidence/screenshots/phase6_dashboard_baseline_comparison.png` | 584 x 3488 | 118560 | final rendered same-input baseline evidence |
| `evidence/screenshots/phase6_dashboard_recovery_outcome.png` | 1180 x 702 | 75803 | dashboard recovery outcome evidence |
| `evidence/screenshots/phase6_dashboard_heat_outcome.png` | 544 x 289 | 11828 | heat outcome evidence |
| `evidence/screenshots/phase6_dashboard_degraded_mode_proof.png` | 277 x 379 | 13529 | stale-traffic degraded-mode proof |
| `evidence/screenshots/phase6_dashboard_duplicate_signal_proof.png` | 277 x 379 | 11903 | duplicate signal robustness proof |
| `evidence/screenshots/phase6_dashboard_low_location_confidence_proof.png` | 277 x 379 | 12479 | low-location-confidence robustness proof |
| `evidence/screenshots/phase6_dashboard_rate_limit_fallback_proof.png` | 277 x 379 | 15668 | blocked/test-only rate-limit fallback state, not real API failure proof |
| `evidence/screenshots/phase6_mobile_replan_outcome_summary.png` | 390 x 3200 | 110471 | mobile Expo web replan evidence only |

## Phase 8 Agent B Captures

| Artifact | Dimensions | Bytes | SHA-256 | Evidence status |
| --- | ---: | ---: | --- | --- |
| `evidence/screenshots/phase8_dashboard_operations_ready.png` | 1280 x 720 | 67051 | `a3fc7e4881d55a2d669b8d2a73d99800c2bfa4390298a897b4fa1c542a3201ad` | dashboard Operations rehearsal capture; web only |
| `evidence/screenshots/phase8_dashboard_decisions_ready.png` | 1280 x 720 | 67580 | `d0ee86f4a3688105898d1a02740301cb65f8c7919813985218762597761e557d` | dashboard Decisions rehearsal capture; web only |
| `evidence/screenshots/phase8_dashboard_evidence_ready.png` | 1280 x 720 | 65561 | `9ad9867d5309fd7b045426aa70f2a355e5b4215602c061d7ff1992e98e42e1f9` | dashboard Evidence rehearsal capture; final trace pending label visible |
| `evidence/screenshots/phase8_mobile_assignment_shell.png` | 390 x 844 | 28660 | `f059df739ea800eab0ceac45e63792fb549de97fbed565bf049eba56fed4c64f` | mobile Expo web opening assignment shell |
| `evidence/screenshots/phase8_mobile_incident_detail.png` | 390 x 844 | 25835 | `5b34ecd20d7c6866d480fc6d7ff873f08d8cea9e78b22a4c47963bc408ff41e6` | mobile Expo web incident detail |
| `evidence/screenshots/phase8_mobile_verification_form.png` | 390 x 844 | 27613 | `914f64ec4f7455f8f3b66cae3f44e23b93793bf64648fff8632c4487068e65a6` | mobile Expo web verification task form |
| `evidence/screenshots/phase8_mobile_replan_outcome.png` | 390 x 844 | 32125 | `cd31e3586fda0c5c08079beda95b8a6b9175e6f312eefa59694b564e80ad7ec6` | mobile Expo web post-submit plan-updated state |

## Pending Screenshot Evidence

| Evidence needed | Status | Reason |
| --- | --- | --- |
| Mobile assignment feed after `step_007_utility_clue` showing the task-active card | blocked/pending | Current web route `/` renders the opening assignment shell only; the task-active render model is tested but not exposed as a browser route in this scope |
| Native-device mobile screenshot | pending | No real native-device capture exists |
| Expo Go screenshot | pending | No Expo Go capture exists |
| Android emulator/device screenshot | pending | No Android capture exists |
| iOS simulator/device screenshot | pending | No iOS capture exists |
| Final demo recording frame evidence | pending | Final demo video not captured |
| Antigravity usage recording frame evidence | pending | Usage recording not captured |

## Guardrails

- Dashboard screenshots are real browser captures but do not replace mobile proof.
- `phase6_mobile_replan_outcome_summary.png` is mobile web evidence only.
- Rate-limit fallback screenshot shows a blocked/test-only state and is not proof of a real API failure.
- Missing native/device captures must remain pending until real captures exist.
