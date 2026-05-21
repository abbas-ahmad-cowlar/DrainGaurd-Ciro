# DrainGuard CIRO Demo Rehearsal Log

Phase 8 Agent B artifact for P7-T12.

Rehearsal timestamp: 2026-05-20T00:22:04+05:00.

Rehearsal type: first dry-route rehearsal against live local dashboard and Expo web routes. This was not a final audio/video recording and does not satisfy the final P7-T14 recording requirement.

## Environment

| Check | Result |
| --- | --- |
| Dashboard HTTP check | `http://127.0.0.1:3030` returned 200 |
| Mobile web HTTP check | `http://localhost:19006` returned 200 |
| Dashboard browser route | Operations, Decisions, and Evidence tabs rendered |
| Mobile browser routes | `/`, `/incident/inc_g10_water_001`, `/verification/task_verify_g10_water_001`, and `/replan/task_verify_g10_water_001` rendered |
| Dashboard console | One non-blocking `favicon.ico` 404; no application runtime error |
| Mobile console | No console errors reported by Playwright CLI |
| In-app browser screenshot path | Blocked by screenshot timeout; Playwright CLI fallback captured real screenshots |

## Segment Timing And Result

The target timings below come from the approved demo plan and the P7-T10 script. The dry rehearsal verified screen availability and ordering. Final narrated timing remains pending until P7-T23 final pre-record rehearsal and P7-T14 video capture.

| Segment | Target time | Dry-route screen result | Evidence |
| --- | ---: | --- | --- |
| Mobile opening | 0:20 | Rendered | `evidence/screenshots/phase8_mobile_assignment_shell.png` |
| Dashboard signal fusion | 0:35 | Rendered in Operations | `evidence/screenshots/phase8_dashboard_operations_ready.png` |
| Heat escalation/resource demand | 0:30 | Rendered through existing Operations/Phase 5 heat evidence | `evidence/screenshots/phase5_dashboard_operations_heat.png`; `evidence/screenshots/phase6_dashboard_heat_outcome.png` |
| Candidate allocation | 0:35 | Rendered in Decisions | `evidence/screenshots/phase8_dashboard_decisions_ready.png` |
| Alert sequencing | 0:25 | Rendered in Decisions; simulated draft labels visible | `evidence/screenshots/phase8_dashboard_decisions_ready.png`; `evidence/screenshots/phase5_dashboard_decisions_alerts.png` |
| Mobile verification | 0:45 | Verification route rendered; task-active feed route is not exposed as a separate browser route | `evidence/screenshots/phase8_mobile_verification_form.png` |
| Recovery/replan | 0:25 | Replan route rendered; dashboard recovery evidence exists | `evidence/screenshots/phase8_mobile_replan_outcome.png`; `evidence/screenshots/phase6_dashboard_recovery_outcome.png` |
| Degraded mode | 0:15 | Existing rendered proof available | `evidence/screenshots/phase6_dashboard_degraded_mode_proof.png` |
| Evidence close | 0:45 | Evidence tab rendered with captured Gemini provenance and final trace pending label | `evidence/screenshots/phase8_dashboard_evidence_ready.png` |
| Close | 0:05 | Evidence package links available in README and manifests | `README.md`; `evidence/demo/submission_package_manifest.md` |

Target total: 4:40.

Final recorded total: pending; no final demo video exists.

## Missed Beats Or Gaps

| Gap | Impact | Fallback or next action |
| --- | --- | --- |
| Task-active assignment feed after `step_007_utility_clue` is not exposed as a browser route | Cannot capture that specific required mobile feed screenshot from real UI | Use verification route screenshot as proof of the assigned task, and ask next agent to expose or record the task-active state only if allowed by scope |
| Native-device, Expo Go, Android, and iOS evidence remain unverified | Mobile evidence is web-only | Keep all mobile evidence labeled Expo web until real native/device capture exists |
| Final full trace export missing | Cannot claim complete Antigravity trace package | Keep `evidence/traces/antigravity_trace_sr_dg_demo_001.json` pending until a real exportable run exists |
| Final demo and Antigravity usage recordings missing | Submission video package incomplete | P7-T14 remains blocked until P7-T23 final readiness and a real recording path/tool are available |

## Readiness Decision

Dry-route rehearsal result: browser routes are usable enough for a recording operator to rehearse the story. Final recording readiness is blocked by the missing P7-T23 final pre-record gate, missing final full trace export, missing final demo video, and missing Antigravity usage recording.
