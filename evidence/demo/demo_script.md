# DrainGuard CIRO Final Demo Script

Phase 8 Agent B artifact for P7-T10. This is the operator script for the 3-5 minute main demo recording. It follows `planning/supporting/demo_plan.md` and keeps mobile verification as the causal hinge.

Target runtime: 4:40. Acceptable runtime: 3:45 to 4:55.

## Recording Setup

| Item | Required state |
| --- | --- |
| Dashboard | `http://127.0.0.1:3030` loads the bounded DrainGuard dashboard with Operations, Decisions, and Evidence tabs |
| Mobile web | `http://localhost:19006` loads the Expo web responder routes |
| Native mobile | Pending; do not claim native-device, Expo Go, Android, or iOS evidence |
| Trace evidence | Captured Gemini provenance exists at `evidence/traces/phase7_gemini_provenance_capture_20260519T171412Z.json`; final full trace export remains pending |
| Recording labels | Keep `Synthetic demo data`, `Simulated draft, not sent`, `Human approval required`, and final trace pending language visible where relevant |

## Timestamped Story

| Time | Screen | Operator action | Narration |
| --- | --- | --- | --- |
| 0:00-0:20 | Mobile web `/` | Open the responder assignment shell. | "This is DrainGuard CIRO, a mobile-first crisis response orchestrator for noisy urban emergencies. We start on the responder app because field verification is what will change the plan. This is synthetic demo data." |
| 0:20-0:55 | Dashboard Operations | Show the G-10 water incident, rainfall/traffic context, and competing hypotheses. | "The system sees citizen water reports, rainfall, traffic congestion, and drain-risk context. The initial flood hypothesis is probable, but water-main burst remains a competing explanation." |
| 0:55-1:25 | Dashboard Operations | Show the synthetic heat-zone incident. | "A second incident appears in a nearby synthetic heat-risk zone. The important part is not a new feature; it is the resource trade-off." |
| 1:25-2:00 | Dashboard Decisions | Click Decisions and show candidate allocation comparison. | "The agent should not send every scarce resource to the loudest incident. The selected plan protects G-10 traffic and rescue response while preserving heat outreach and water support." |
| 2:00-2:25 | Dashboard Decisions | Show staged alert drafts and human approval labels. | "DrainGuard drafts and sequences alerts for human approval. It does not send real public alerts." |
| 2:25-3:10 | Mobile web `/verification/task_verify_g10_water_001` | Show the targeted verification task and structured report fields. | "The system has uncertainty, so it assigns a responder verification task. The questions are targeted: source, depth, visible pipe leakage, blockage, location confidence, and responder confidence." |
| 3:10-3:35 | Mobile web `/replan/task_verify_g10_water_001`, then Dashboard recovery evidence | Show accepted report `vr_g10_water_001` and the updated plan. | "This field verification is not just a note. It triggers replanning. DrainGuard corrects the incident toward water-main burst, narrows the flood alert, escalates utility repair, releases rescue capacity, and keeps heat support protected." |
| 3:35-3:50 | Dashboard Evidence or existing degraded proof | Show stale-traffic fallback. | "When traffic data goes stale, the system does not pretend certainty. It labels degraded mode, lowers confidence, and uses cached traffic plus field reports." |
| 3:50-4:35 | Dashboard Evidence | Show before/after metrics, same-input baseline, captured Gemini provenance, and final trace pending label. | "Compared with a simple rule baseline, DrainGuard avoids overcommitting to the initial flood label, protects heat response, corrects faster after field verification, and leaves judge-readable trace evidence." |
| 4:35-4:40 | Dashboard Evidence or README evidence links | Close on evidence status. | "The prototype is scenario-bounded, synthetic, and safety-labeled. The evidence package links screenshots, baseline, robustness, and captured Gemini provenance." |

## Cut Ladder

If runtime exceeds five minutes:

1. Compress degraded mode to one banner plus one trace row.
2. Keep heat as one allocation trade-off and one outcome metric.
3. Shorten dashboard widget narration.
4. Do not cut mobile verification, recovery, baseline comparison, or Antigravity/Gemini trace evidence.

## Evidence Backups

| Beat | Backup artifact |
| --- | --- |
| Mobile opening | `evidence/screenshots/phase8_mobile_assignment_shell.png` |
| Mobile verification fields | `evidence/screenshots/phase8_mobile_verification_form.png` |
| Mobile post-submit outcome | `evidence/screenshots/phase8_mobile_replan_outcome.png`; existing long capture `evidence/screenshots/phase6_mobile_replan_outcome_summary.png` |
| Dashboard Operations | `evidence/screenshots/phase8_dashboard_operations_ready.png`; existing Phase 5/6 dashboard screenshots |
| Dashboard Decisions | `evidence/screenshots/phase8_dashboard_decisions_ready.png`; existing allocation and alert screenshots |
| Dashboard Evidence close | `evidence/screenshots/phase8_dashboard_evidence_ready.png`; existing simulation/baseline/trace screenshots |

## Safety Lines

- "Synthetic demo data."
- "Scenario estimates, not real predictions."
- "Simulated draft, not sent."
- "No real dispatch, no real public alert, no real social scraping, and no personal data."
- "Captured Gemini provenance supports Phase 6 interpretation; the final full trace export is still pending."
