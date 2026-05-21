# DrainGuard CIRO Demo Plan

## 1. Demo Thesis

DrainGuard CIRO is best demonstrated as one controlled crisis timeline, not a feature tour.

The thesis for judges:

**When crisis signals are noisy, DrainGuard CIRO uses Antigravity agents to fuse evidence, allocate scarce resources, ask the field responder for verification, and adapt the whole response when the field truth changes.**

The demo must make three things unmistakable:

- The system is agentic: it observes, reasons, decides, acts, evaluates, and adapts.
- The mobile responder action is central: field verification visibly triggers replanning.
- The dashboard is useful but bounded: it explains operations for the selected DrainGuard scenario only.

Target runtime: **4:40**. Acceptable range: **3:45 to 4:55**.

## 2. Judge-Facing Story

The judge sees Islamabad G-10 receive early water accumulation reports. Rain and traffic signals make urban flooding plausible, but a water-main burst remains a competing hypothesis. At the same time, a nearby anonymized heat zone begins producing heat-stress signals.

DrainGuard CIRO does not simply label the incident and blast an alert. It compares hypotheses, scores severity, weighs vulnerable populations, compares allocation plans, stages public alert drafts, and dispatches a field verification task to the mobile responder.

The key turn happens on mobile: the responder verifies visible pipe leakage and shallow localized water. That field action triggers Antigravity replanning. The system corrects the false-positive flood classification by reclassifying the G-10 incident from probable flood to likely water-main burst, retracts or narrows the flood alert draft, notifies the water utility, keeps traffic controls where useful, releases rescue capacity, and keeps medical/water support assigned to the heat emergency.

The ending shows why this beats a simple rule-based system: the baseline overreacts to flood signals, broadcasts too widely, and delays the heat response; DrainGuard adapts with lower congestion risk, faster targeted response, and a complete trace trail.

## 3. 3-5 Minute Timing Plan

| Time | Screen | What judges see | Narration purpose |
| --- | --- | --- | --- |
| 0:00-0:20 | Mobile app | Responder assignment shell/current duty context with synthetic demo label; no G-10 verification task is active yet | Establish mobile as the product center without breaking causality |
| 0:20-0:55 | Dashboard: Operations | G-10 map/zone, first social reports, rainfall, traffic, probable flood hypothesis | Show multi-source fusion and initial confidence |
| 0:55-1:25 | Dashboard: Operations | Heat signal escalates in nearby synthetic vulnerable zone | Introduce simultaneous crisis and vulnerability |
| 1:25-2:00 | Dashboard: Decisions | Candidate resource plans and selected split allocation | Show trade-off: not all resources go to flood |
| 2:00-2:25 | Dashboard: Decisions | Alert sequencer drafts staged zone alerts | Show side-effect reasoning and human approval |
| 2:25-3:10 | Mobile app | Responder status update, verification task, and structured field report submission | Make mobile action visibly causal |
| 3:10-3:35 | Dashboard: Operations + Decisions | Reclassification, reallocation, alert correction, utility message | Show false-positive flood classification recovery and replanning |
| 3:35-3:50 | Dashboard: Evidence | Stale traffic/degraded-mode banner and fallback trace | Show robustness without derailing story |
| 3:50-4:35 | Dashboard: Evidence | Before/after metrics, same-input baseline comparison, Antigravity run/trace evidence | Give judges time to absorb proof |
| 4:35-4:40 | Dashboard or mobile close | Final trace/baseline summary and synthetic-data reminder | Close on judging evidence |

If the recording is running long, compress degraded mode to **one banner plus one trace row**.

Deadline cutline:

- Must not cut: mobile opening, multi-source water signal, heat as competing resource demand, candidate allocation trade-off, staged alert draft with simulated label, mobile verification submission, water-main recovery/reallocation, degraded-mode fallback, final trace/baseline proof, and README/evidence links.
- Cut first: extra screenshots, advanced chart polish, optional real weather, optional rate-limit proof when duplicate plus low-location robustness evidence are available, noncritical dashboard polish, and extra docs beyond required submission sections.
- Do not broaden dashboard scope or UI polish while mobile verification, Antigravity trace proof, baseline, degraded mode, README evidence links, and demo recording are incomplete.

## 4. Primary Demo Path

Use deterministic scenario controls. Do not rely on live APIs for the main recording.

1. Start on the mobile assignment shell with "Synthetic demo data" visible and responder context established. The Antigravity-generated verification task appears later after `step_007_utility_clue`.
2. Switch to the operations dashboard and trigger G-10 citizen/social water reports.
3. Trigger rainfall and traffic congestion signals.
4. Show Antigravity classifying the incident as probable urban flood while preserving water-main burst as a competing hypothesis.
5. Trigger heat clinic/call signal encoded as `citizen_social` with `payload.signalSubtype = clinic_call`, then heat index plus synthetic vulnerability corroboration.
6. Show resource constraints: limited rescue teams, ambulances/medical outreach, traffic police, utility crew, and water/cooling support.
7. Show candidate allocation plans and select the plan that splits response between G-10 and heat emergency.
8. Show staged public alert drafts with "Simulated draft, not sent" and human approval state.
9. Switch back to mobile responder app.
10. Open the Antigravity-generated verification task.
11. Submit structured verification: shallow water, visible pipe leakage, road partially blocked, high responder confidence.
12. Switch back to dashboard and show replanning triggered by the mobile submission.
13. Show G-10 reclassified as likely water-main burst, flood alert narrowed or retracted, utility notified, rescue released, traffic control retained, heat support protected.
14. Trigger stale traffic feed degraded mode.
15. Show before/after simulation, baseline comparison, and Antigravity trace timeline with simulation/baseline AgentOutputs linked to agent-reviewed assumptions and deterministic helper metrics.

## 5. Backup Demo Path

The backup path is still a story, not a slide deck.

Use it if live Antigravity calls, optional real weather, dashboard rendering, or screen switching becomes unstable.

- Keep the mobile responder flow live if possible, because it is the strongest causal proof.
- If Antigravity live orchestration fails, use a saved structured trace export and state that the current run is replaying a captured Antigravity scenario.
- If optional real weather fails, skip it and use the deterministic mock weather signal.
- If dashboard step controls fail, use pre-recorded dashboard clips for Operations, Decisions, and Evidence.
- If mobile screen mirroring fails, use a recorded mobile clip showing the verification submission and then return to the dashboard state after replanning. Any dashboard control that reveals the result must be labeled as replayed captured mobile verification, not a live dashboard action.
- If time collapses under 3 minutes, preserve these four moments: signal fusion, resource trade-off, mobile verification, recovery plus trace.

Backup narration line:

"For reliability, this recording uses deterministic scenario controls. The trace timeline shown here links each summary row to an Antigravity run id, output id, and captured trace reference for the same scenario run."

## 6. Exact Crisis Timeline

| Step id | Scenario time | Event | Expected system change |
| --- | --- | --- | --- |
| `step_001_social_water` | T+00:00 | Citizen post: "Water rising near G-10 service road" | Possible water accumulation signal created |
| `step_002_social_cluster` | T+00:20 | Two more citizen reports cluster around G-10 | Mention velocity increases; geolocation confidence improves |
| `step_003_rainfall_support` | T+00:40 | Rainfall signal reports heavy recent rain | Flood hypothesis becomes probable |
| `step_004_traffic_spike` | T+01:00 | Traffic congestion spikes near G-10 | Severity and side-effect risk rise |
| `step_005_heat_signal` | T+01:20 | Clinic/call subtype signal reports heat stress in synthetic Zone H | Possible heat incident created |
| `step_006_heat_escalation` | T+01:40 | Heat index and vulnerability profile corroborate Zone H | Heat incident escalates; resource competition begins; allocation plans are compared |
| `step_007_utility_clue` | T+02:40 | Utility clue suggests pipe leakage and alert sequencer drafts staged alerts | Water-main hypothesis rises; verification task and staged alert rationale are visible |
| `step_008_mobile_verification` | T+03:00 | Mobile responder submits verification | Replanning starts from mobile evidence; flood confidence drops; water-main confidence rises |
| `step_009_traffic_stale` | T+03:40 | Traffic feed becomes stale | Degraded mode activates; confidence lowered; cached traffic used |
| `step_010_simulation_update` | T+04:00 | Simulation updates | Before/after estimates update |
| `step_011_baseline_compare` | T+04:15 | Baseline comparison appears | Same-input baseline and trace export proof close the story |

## 7. Signal Events Shown

Show these signals as small cards or timeline rows, not as a long data dump:

- Citizen/social reports: clustered G-10 water reports, synthetic users only.
- Weather: rainfall for flood context and heat index for heat emergency.
- Traffic: congestion spike and later stale-data status.
- Field/utility: pipe leakage clue, then responder verification.
- Vulnerability/resource inventory: synthetic heat-zone vulnerability and constrained resource pool.

Minimum visible evidence:

- At least three source types before initial classification.
- At least one contradicting signal before verification.
- At least one data-quality failure for degraded mode.

## 8. Antigravity/Agent Reasoning Moments Shown

Antigravity evidence go/no-go rule:

- Before Phase 5/6 final UI evidence rendering, the project must have at least one real or captured Antigravity trace set showing signal fusion, classification or severity, allocation or recovery, and degraded-mode reasoning.
- If live/captured Antigravity evidence remains blocked after Phase 4, pause for user approval before presenting final judging evidence that depends on Antigravity trace claims.
- Blocked Antigravity placeholders may support internal previews only; final screenshots, recordings, README claims, and verification-matrix completion must use real/captured evidence or an explicitly approved reduced-evidence note.
- Any user-approved reduced-evidence path must be recorded in `evidence/demo/reduced_evidence_approval.md` before affected README, recording, screenshot, trace, or matrix claims are packaged. The record must list approval date, approved limitation, affected VM rows, allowed README/demo wording, fallback artifact paths, why full evidence was blocked, and whether submission is still recommended.

Show trace rows that are short enough for judges to read:

1. Signal Fusion Agent: clusters water reports and links rainfall/traffic support.
2. Classification and Confidence Agent: keeps two hypotheses active, flood vs water-main burst.
3. Severity and Evolution Agent: compares G-10 water impact with heat-zone vulnerability.
4. Resource Allocation Agent: rejects "send all rescue to flood" because heat risk is time-sensitive.
5. Communication and Alert Sequencing Agent: stages alerts to avoid blocking an ambulance corridor.
6. Verification, Recovery, and Robustness Agent: requests field verification, then reclassifies after mobile input.
7. Robustness event: stale traffic feed triggers cached traffic plus field-report fallback.
8. Simulation evidence: Antigravity reviews selected-plan assumptions while deterministic helpers compute metric deltas.
9. Baseline evidence: Antigravity reviews same-input fairness and explains why the rule baseline delays correction.

The trace should show decision labels, confidence/severity deltas, selected action, reason, `AgentRun` id, `AgentOutput` id, tool/action reference or explicit no-tool-call reason, and raw or captured trace reference where available.

## 9. Mobile App Moments Shown

The mobile app must not look like a passive dashboard. Show it doing work:

- Opening assignment shell: responder context and synthetic data label are visible before a verification task exists.
- Assignment feed after `step_007_utility_clue`: "Verify G-10 water source" appears as an Antigravity-generated task.
- Incident detail: probable flood plus competing water-main hypothesis are visible.
- Responder status: assigned to en route/on scene.
- Verification form: water depth, pipe leakage, road blockage, location confidence, responder confidence.
- Submit action: the tap visibly changes the system state.
- After submit: mobile shows "Report accepted - response plan updated" or equivalent.

Critical screen direction:

The submit action must be captured in the recording, followed immediately by the dashboard replanning state. This is the demo's hinge.

## 10. Dashboard Moments Shown

Keep the full operations dashboard bounded to three views:

- **Operations:** zone map, incident timeline, lifecycle state, signal cards, resources, degraded-mode banner.
- **Decisions:** candidate allocation plans, selected plan, alert sequencing, stakeholder drafts, action ledger.
- **Evidence:** before/after metrics, rule-based baseline comparison, Antigravity trace timeline, export/evidence status.

Do not open more than these three dashboard views in the main demo.

## 11. Field Verification Moment

The field verification moment should last about **40 seconds**.

Narrative sequence:

1. "The agent sees contradiction, so it does not overcommit. It asks the closest responder to verify the uncertainty."
2. Open the mobile task.
3. Show the question is targeted: water source, depth, pipe leakage, blockage.
4. Submit: visible pipe leakage, shallow localized water, partial road blockage, high confidence.
5. Say: "This is not just a note. This is the trigger for replanning."
6. Cut back to dashboard as the reclassification and resource changes appear.

## 12. False-Positive Flood Classification Recovery Moment

Make recovery simple and visual:

The water accumulation incident is real; the correction is the initial flood hypothesis and its public/resource response.

Before verification:

- G-10: probable urban flood.
- Flood confidence high enough to draft staged alerts.
- Rescue and traffic resources assigned.
- Water-main hypothesis present but lower.

After verification:

- G-10: likely water-main burst with road impact.
- Flood alert is narrowed or retracted.
- Utility repair message is created.
- Rescue unit is released or moved to standby.
- Traffic police remain assigned because the road is still affected.
- Trace states why the classification changed.

Use plain words: **"Corrected, not hidden."**

## 13. Heat Emergency Trade-Off Moment

The heat emergency should be compact but real.

Show:

- Heat incident card in synthetic Zone H.
- Heat index plus clinic/call subtype signal.
- Vulnerability factor and affected population estimate.
- Resource conflict with G-10.
- Candidate allocation plans:
  - Baseline-style plan sends most resources to G-10.
  - Balanced plan protects heat outreach and water/cooling support.
  - Utility-heavy plan waits too long on medical outreach.

Narration point:

"The agent does not chase the loudest incident. It protects the heat emergency because vulnerability and time-to-peak make delay more dangerous."

## 14. Public Alert Sequencing Moment

Keep alert sequencing to one short decision.

Show:

- "Broadcast all zones now" side-effect risk: congestion spike and blocked corridor.
- Staged draft: immediate alert for high-risk G-10 blocks, delayed/narrowed update for lower-risk zone.
- Human approval state: "Simulated draft, not sent."
- After verification: flood wording is corrected to water-main and traffic caution.

Safe framing:

"DrainGuard drafts and sequences alerts for human approval. It does not send real public alerts."

## 15. Baseline Comparison Moment

Show the baseline at the end, in the Evidence view.

Baseline: simple rule system.

- If flood signals exceed threshold, classify flood.
- Send most flood resources to G-10.
- Broadcast alert broadly.
- Delay heat emergency until later.
- Does not revise until manual correction.

DrainGuard:

- Keeps competing hypotheses.
- Splits resources based on severity, vulnerability, confidence, and side effects.
- Stages alert drafts.
- Replans after mobile verification.
- Uses degraded-mode fallback when traffic data goes stale.

Use compact metrics:

| Metric | Rule baseline | DrainGuard CIRO |
| --- | --- | --- |
| `responseTimeMinutes` | 28 | 18 |
| `congestionIndex` | 78 | 54 |
| `resourceUtilizationPct` | 88 | 72 |
| `heatVulnerabilityCoveragePct` | 40 | 84 |
| `alertSideEffectRiskScore` | 72 | 34 |
| `correctionTimeMinutes` | 45 | 8 |

Add two short notes below the table:

- "Both columns use the same synthetic signals, zones, resources, and metric definitions."
- "Both systems receive the field verification signal at `step_008_mobile_verification`; DrainGuard replans immediately, while the baseline waits for simulated manual review. Same-input means same data availability, not same automation capability."

## 16. Degraded-Mode Moment

Do not spend more than **15 seconds** on degraded mode in the main video.

Trigger:

- Traffic feed becomes stale or unavailable after recovery begins.

Show:

- Dashboard banner: "Traffic feed stale - using cached traffic and field reports."
- Confidence/data-quality score decreases.
- Alert sequencer becomes more conservative.
- Trace row records fallback behavior.
- Secondary robustness evidence outside main narration: `step_r01_duplicate_social_downweight`, `step_r02_low_location_confidence`, and optional `step_r03_rate_limit_fallback` as trace/screenshot evidence.

Narration line:

"When a feed degrades, the system does not pretend certainty. It marks the data quality, lowers confidence, and switches to fallback evidence."

## 17. Before/After Simulation Moment

Show one compact before/after panel.

Before response:

- Higher estimated response time.
- Higher congestion index.
- Flood hypothesis not confirmed.
- Heat emergency under-resourced.
- Alert side-effect risk elevated.

After DrainGuard response:

- Traffic control retained for G-10 road impact.
- Utility crew assigned to water-main burst.
- Rescue released or held in standby.
- Medical/water support preserved for heat zone.
- Alert wording corrected and narrowed.
- Baseline comparison shows avoided overcommitment.

Keep all metrics labeled as **scenario estimates**.

## 18. What To Say In The Narration

Opening:

"This is DrainGuard CIRO, a mobile-first crisis response orchestrator for noisy urban emergencies. We start on the responder app because field verification is what will change the plan once the system detects uncertainty. This scenario uses synthetic data in Islamabad G-10."

Signal fusion:

"The system is seeing citizen water reports, rainfall, traffic congestion, and drain-risk context. Antigravity clusters those signals and forms a probable flood hypothesis, while keeping water-main burst as a competing explanation."

Heat trade-off:

"A second incident appears in a nearby synthetic heat-risk zone. The important part is the resource trade-off: the agent should not send everything to the most visible incident."

Allocation:

"Here Antigravity compares candidate plans. The selected plan protects traffic and rescue response in G-10 while preserving medical outreach and cooling support for the heat emergency."

Alert sequencing:

"The alert agent drafts staged messages for human approval because a broad alert can create congestion and block response routes."

Mobile verification:

"The system has uncertainty, so it assigns a responder verification task. This mobile submission is the field truth that triggers replanning."

Recovery:

"After the responder verifies pipe leakage and shallow localized water, DrainGuard corrects the incident to likely water-main burst, narrows the flood alert, notifies the utility, releases rescue capacity, and keeps traffic controls."

Degraded mode:

"Now the traffic feed goes stale. DrainGuard marks degraded mode, lowers confidence, and falls back to cached traffic plus field reports."

Close:

"Compared with a simple rule baseline, DrainGuard avoids overcommitting to the initial flood label, protects the heat response, corrects faster after field verification, and leaves a judge-readable Antigravity trace from signal to action."

## 19. What Not To Show

Do not show:

- A long feature tour.
- More than two primary crises.
- Citywide incident creation.
- Real public alert sending.
- Real social media scraping.
- Personal data, real names, phone numbers, or exact homes.
- Authentication, settings, or admin management.
- Full technical architecture diagrams in the main demo.
- Raw verbose logs that judges cannot read.
- Optional real weather if it disagrees with the scripted scenario.
- Every dashboard widget.
- Any phase plan or implementation planning artifact.

## 20. Required Screenshots Or Recordings

Capture these for `evidence/screenshots/` or `evidence/demo/`:

- Mobile assignment shell at opening state with synthetic data label.
- Mobile assignment feed after `step_007_utility_clue` showing verification task.
- Mobile incident detail showing competing hypotheses.
- Mobile verification form before submit.
- Mobile post-submit "plan updated" state.
- Dashboard Operations view at initial signal fusion.
- Dashboard Operations view after heat escalation.
- Dashboard Decisions view with candidate allocation comparison.
- Dashboard Decisions view with staged alert draft.
- Dashboard Operations or Decisions view after false-positive flood classification recovery.
- Dashboard Evidence view with baseline comparison.
- Dashboard Evidence view with before/after metrics.
- Dashboard degraded-mode banner.
- Heat evidence screenshot showing active heat incident, protected medical/water resource, health/hospital draft, public heat safety draft, command summary, and heat outcome metric.
- Secondary robustness screenshot/trace for `step_r01_duplicate_social_downweight`.
- Secondary robustness screenshot/trace for `step_r02_low_location_confidence`.
- Optional secondary robustness screenshot/trace for `step_r03_rate_limit_fallback`.
- Antigravity trace timeline showing fusion, allocation, verification, recovery, degraded mode, simulation assumption review, baseline fairness review, run ids, output ids, tool/action refs or explicit no-tool-call reasons, and captured/raw trace refs.
- Agent run summary for README cost/latency/scalability note.
- Final 3-5 minute demo video.
- Separate 2-3 minute Antigravity usage recording, unless final submission form explicitly removes it.

## 21. Final Submission Evidence Checklist

- Working prototype recorded.
- Mobile responder app shown as mandatory deliverable.
- Operations dashboard shown as bounded scenario dashboard.
- Five signal sources visible or evidenced.
- Antigravity trace/log export included.
- Crisis classification, confidence, severity, affected population, duration, and likely evolution shown.
- Resource allocation trade-off shown.
- Simulated stakeholder messages shown.
- Public alert drafts shown as simulated and human-approved.
- Field verification shown from mobile.
- False-positive flood classification recovery shown.
- Heat emergency trade-off shown.
- Heat health/hospital draft, public heat safety draft, command summary, protected resource, and heat outcome metric captured.
- Degraded traffic mode shown.
- At least two secondary robustness examples captured as trace-backed or screenshot-backed evidence.
- Before/after simulation shown.
- Rule-based baseline comparison shown.
- Antigravity run ids, output ids, tool/action refs or explicit no-tool-call reasons, simulation/baseline AgentOutputs, and cost/latency run summary captured for evidence.
- Synthetic data labels visible.
- Privacy/safety note included in README.
- Cost/latency/scalability notes included in README.
- Limitations included in README.
- Backup recording path prepared.

## 22. Demo Risks And Mitigations

| Risk | Impact | Mitigation | Cut if needed |
| --- | --- | --- | --- |
| Demo exceeds 5 minutes | Judges lose the story | Rehearse against the 4:15 script | Compress degraded mode to one banner and trace row |
| Mobile feels secondary | Hurts mandatory mobile requirement | Make mobile verification the causal trigger | Cut dashboard narration before cutting mobile |
| Dashboard feels too broad | Looks like generic admin software | Use only Operations, Decisions, Evidence views | Hide extra widgets/pages |
| Antigravity looks superficial | Weak judging score | Show structured trace rows tied to state changes | Cut visual polish before trace evidence |
| False-positive flood classification is confusing | Recovery moment loses impact | State that water accumulation is real and the flood hypothesis is corrected | Avoid technical scoring explanation during recovery |
| Heat incident distracts | Story becomes too crowded | Keep heat to one card, one trade-off, one metric | Keep heat in allocation and evidence only |
| Real API mismatch | Scenario breaks | Use deterministic mock data as primary | Remove real API from recording |
| Screen switching delays | Wastes time | Pre-stage dashboard tabs and mobile screen | Use recorded mobile clip backup |
| Baseline seems unfair | Judges distrust comparison | Use same inputs and modest claims | Present baseline as simple rule system, not a strawman |
| Degraded mode adds clutter | Runtime too long | Make it one explicit fallback event | Move secondary robustness to README/evidence |

## 23. Demo Definition Of Done

The demo is done when:

- A full rehearsal completes in **3:45 to 4:55**.
- The first 20-30 seconds show the mobile responder app so the mandatory mobile deliverable is central.
- The mobile responder verification visibly triggers dashboard replanning.
- The demo shows multi-source fusion, crisis classification, severity, allocation, alert sequencing, field verification, recovery, degraded mode, before/after simulation, baseline comparison, and Antigravity trace evidence with run/output ids.
- All synthetic data and simulated alert labels are visible.
- The dashboard is limited to the three planned views.
- The backup path has either saved trace data, screenshots, or short clips for the critical moments.
- Required screenshots and recordings are captured.
- Heat-specific evidence and two secondary robustness evidence items are captured even if only briefly narrated or moved to README evidence.
- The narrator can explain the whole story without reading long UI text.
- No code, phase plan, or unrelated implementation detail appears in the demo artifact.
