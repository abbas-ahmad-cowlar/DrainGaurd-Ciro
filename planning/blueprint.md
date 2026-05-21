# DrainGuard CIRO Blueprint

## 1. Project Title And One-Line Thesis

**Project title:** DrainGuard CIRO

**One-line thesis:** DrainGuard CIRO is a mobile-first crisis intelligence and response orchestrator that detects possible urban flooding, weighs a competing water-main burst hypothesis, handles a simultaneous heat emergency, allocates constrained response resources, sequences public alert drafts, and adapts after field verification.

This blueprint is the authoritative high-level product scope for the cleaned planning stack. `context.md` carries the active locked-source synthesis and decision summary; historical source filenames are provenance labels only unless the coordinator explicitly supplies them. The selected direction is fixed as DrainGuard CIRO and must not be changed by future planners.

## 2. Hackathon Context And Challenge Alignment

- Hackathon: #AISeekho 2026 Google Antigravity Hackathon.
- Selected challenge: Challenge 3, Crisis Intelligence & Response Orchestrator.
- Challenge selection is final and must not be changed.
- Final submission deadline: May 20, 2026.
- Mandatory deliverable: working prototype with mobile app.
- Optional but selected for this project: full operations dashboard bounded to the selected DrainGuard demo scenario.
- Required orchestration: Google Antigravity must coordinate multi-agent crisis detection, signal fusion, severity analysis, resource allocation, stakeholder communication, action simulation, and recovery.
- Required agentic evidence: observe, reason, decide, act, evaluate, and adapt.
- Required data behavior: fuse at least three signal sources; DrainGuard will use five practical streams.
- Required crisis outputs: crisis type, location, severity, confidence, affected population, expected duration, and likely evolution.
- Required response outputs: resource allocation, simulated actions, stakeholder messages, side-effect prediction, false-positive recovery, false-negative escalation, conflicting-signal handling, and degraded-mode behavior.
- Required submission evidence: Antigravity traces/logs, README, baseline comparison, robustness evidence, cost/latency/scalability notes, privacy/safety note, and 3-5 minute demo video.
- Treat the 2-3 minute Antigravity usage recording as required until the final submission form proves otherwise.

## 3. Selected Combined Idea

DrainGuard CIRO combines four selected ideas:

- Urban flood vs water-main burst detection.
- Flood plus heat dual-crisis orchestration.
- Public Alert Sequencer.
- Responder Pocket Command App.

The product is a focused scenario simulator with real agentic decisions, not a production citywide all-crisis platform. The demo location is Islamabad G-10 plus a nearby anonymized synthetic vulnerable heat zone. The flood and water-main burst are competing hypotheses for the same water accumulation incident. The heat emergency is a compact but real second incident. The mobile responder app is the operational center of the false-positive flood classification recovery loop.

DG-D006 selected Option C: full operations dashboard. This choice is preserved. In this blueprint, "full operations dashboard" means full operations visibility for the selected DrainGuard scenario only, implemented as a compact React/Next.js demo dashboard. It does not mean production authority, citywide incident management, arbitrary crisis creation, real dispatch, or real public alerting.

## 4. Finalized Decision Summary And Authority

All decisions summarized in `context.md` and preserved below are authoritative for this blueprint and for future planning unless the user explicitly reopens them. Historical `decisions.md` labels remain provenance only; execution agents should not read archived source files unless explicitly instructed.

- DG-D001: focused scenario simulator with real agentic decisions.
- DG-D002: Islamabad G-10 plus nearby synthetic vulnerable zone.
- DG-D003: flood vs water-main burst plus simultaneous heat emergency.
- DG-D004: field responder plus command coordinator.
- DG-D005: responder pocket command mobile app.
- DG-D006: Option C full operations dashboard, bounded to the selected scenario.
- DG-D007: five practical mock signal streams.
- DG-D008: deterministic mock streams plus optional real weather as auxiliary context.
- DG-D009: six focused Antigravity agents.
- DG-D010: weighted evidence confidence model.
- DG-D011: composite severity score.
- DG-D012: focused multi-crisis resource pool.
- DG-D013: candidate response plan comparison.
- DG-D014: staged zone-based alert drafts with human approval.
- DG-D015: agent-generated verification task sent to responder app.
- DG-D016: full false-positive flood classification correction workflow.
- DG-D017: compact but real heat incident.
- DG-D018: water-main burst as competing hypothesis for same incident.
- DG-D019: compact before/after metrics.
- DG-D020: focused stakeholder set.
- DG-D021: synthetic data only with safety guardrails.
- DG-D022: traffic API failure or stale traffic feed degraded mode.
- DG-D023: plausible rule-based baseline comparison.
- DG-D024: calm operational crisis command UX.
- DG-D025: Expo React Native app plus React/Next.js dashboard.
- DG-D026: single crisis timeline demo story.
- DG-D027: complete hackathon evidence package.
- DG-D028: strict out-of-scope list.
- DG-D029: structured Antigravity trace timeline.
- DG-D030: deterministic timeline with manual step controls.
- DG-D031: compact operational incident lifecycle.
- DG-D032: decisions locked before blueprint.

## 5. Product Vision

DrainGuard CIRO should feel like a small, serious crisis-response operations system. Its value is not broad crisis coverage; its value is one polished, evidence-rich response story where the system moves from uncertainty to action and correction.

The product begins with noisy water accumulation signals, fuses evidence, explains why flooding is likely but uncertain, notices a simultaneous heat emergency, compares response plans under scarce resources, drafts staged alerts, requests field verification, and adapts when the responder confirms a water-main burst. It should make the agentic loop visible through UI state changes, mobile interaction, dashboard evidence, and Antigravity traces.

The build should remain hackathon-doable: deterministic scenario first, compact data, explainable scoring, mobile-centered adaptation, bounded dashboard visibility, and evidence captured from the start.

Scope interpretation glossary:

- **Compact but real** means visible in data, UI, allocation, trace, and at least one metric, without becoming a separate full product.
- **Full operations dashboard** means full operations visibility for this selected DrainGuard scenario only, not citywide production operations.
- **Secondary robustness evidence** means trace-backed or screenshot-backed proof outside the main demo spotlight, not prose-only claims.
- **Evidence-ready** means the feature has a planned screenshot, trace event, README reference, and verification matrix row.

## 6. Target Users And Roles

- **Field responder:** primary direct mobile user. Receives assignments, inspects incident context, submits verification, updates status, and reviews relevant message drafts.
- **Command coordinator:** secondary direct dashboard user. Monitors incidents, resources, traces, alerts, simulations, baseline comparison, and degraded-mode state.
- **Simulated public:** represented through synthetic social reports and simulated public alert drafts.
- **Traffic police:** receives routing, cordon, or congestion guidance drafts.
- **Rescue or field response units:** receive assignments and verification tasks.
- **Health or hospital contact:** receives heat emergency preparation guidance.
- **Water utility:** receives repair escalation after water-main evidence strengthens.
- **Command center/media summary:** receives concise operational status.

There is no full citizen app, no real emergency dispatcher user, and no real public alert recipient.

## 7. Core Demo Scenario

1. Mock citizen/social reports describe water accumulation in Islamabad G-10.
2. Weather supports heavy rainfall or flood possibility.
3. Traffic congestion rises around the affected area.
4. Signal Fusion clusters reports by location and time.
5. Classification and Confidence labels the incident probable urban flood while keeping water-main burst as a lower-confidence competing hypothesis.
6. A weak clinic/call subtype signal, encoded inside the citizen/social stream, suggests possible heat stress in a nearby anonymized vulnerable zone but initially stays below full escalation.
7. Heat index and aggregate vulnerability data corroborate the heat signal, escalating the heat emergency and showing false-negative or missed-detection recovery.
8. Severity and Evolution scores both incidents and estimates impact.
9. Resource Allocation compares candidate plans under scarce resources.
10. Communication and Alert Sequencing drafts staged zone alerts and stakeholder messages.
11. A utility or field signal strengthens the water-main burst hypothesis.
12. The mobile responder receives an agent-generated verification task.
13. The responder updates status and submits structured verification from the mobile app.
14. Verification and Recovery reclassifies the water accumulation incident as likely or confirmed water-main burst.
15. The system narrows or retracts flood alert drafts, notifies utility, keeps traffic measures if needed, and releases unnecessary rescue resources.
16. Traffic data becomes stale or unavailable.
17. The system enters degraded mode, lowers confidence where appropriate, uses cached traffic plus field reports, and becomes more conservative with alert sequencing.
18. Dashboard and mobile views show before/after metrics, baseline comparison, and trace evidence.

The mobile verification step must happen before the dashboard claims recovery. The dashboard may visualize the recovery, but the mobile responder action is the causal trigger.

## 8. In-Scope Features

- Mobile responder incident feed, incident detail, assigned task, verification form, status update, and stakeholder message review.
- Full operations dashboard bounded to the DrainGuard scenario: overview, zone map, incident timeline, resource pool, allocation, alerts, simulations, baseline, degraded mode, stakeholder drafts, and traces.
- Deterministic scenario engine with manual step controls.
- Five signal streams: citizen/social, weather, traffic, field/utility, vulnerability/drain-risk/resource inventory.
- Weighted confidence scoring and composite severity scoring.
- Candidate allocation plan comparison.
- Staged public alert drafts with human approval states.
- False-positive recovery and water-main reclassification.
- Lightweight false-negative escalation through the heat emergency signal sequence.
- Traffic stale-data degraded mode.
- Secondary robustness evidence for duplicate signals, missing/low-confidence location, and rate-limit or manual escalation.
- Rule-based baseline comparison using the same scenario inputs.
- Structured Antigravity trace timeline.
- README evidence package content.

## 9. Explicitly Out-Of-Scope Features

- Switching away from Challenge 3 CIRO.
- Replacing DrainGuard CIRO with another idea.
- Production citywide deployment.
- Real emergency dispatch or real public alert sending.
- Real social media scraping.
- Personal data collection.
- Full citizen app.
- Full hospital operations module.
- Full utility asset-management module.
- Full weather, flood, or PINN prediction model.
- Multi-city support.
- Authentication and complex permissions.
- Payment, billing, or marketplace integrations.
- Heavy ML training.
- Full GIS routing engine.
- More than two primary crisis incidents in the demo.
- Arbitrary incident creation from the dashboard.
- Citywide search, citywide resource inventory, or all-hazards crisis management.
- Detailed phase files or implementation code during blueprint remediation.

## 10. Functional Requirements

- Ingest and label five scenario signal streams.
- Support optional real weather only as auxiliary context.
- Classify the G-10 incident as probable urban flood before verification.
- Represent water-main burst as a competing hypothesis for the same water accumulation incident.
- Represent heat emergency as a second active incident with real allocation consequences.
- Show confidence score, severity score, contributing factors, and strongest supporting and contradicting signals.
- Estimate affected radius or population, expected duration, peak impact window, and likely evolution.
- Compare 2-3 candidate resource allocation plans.
- Allocate rescue, medical, traffic, utility, and water/cooling resources across incidents.
- Show why the chosen allocation beats alternatives.
- Draft stakeholder-specific messages from a fixed template set.
- Stage public alert drafts by zone and require human approval for simulated release.
- Send a verification task to the mobile responder.
- Accept structured field verification input and responder status updates.
- Reclassify or confirm the water accumulation incident after verification.
- Adjust resources, alerts, messages, simulation metrics, and trace state after reclassification.
- Show before/after metrics and rule-based baseline comparison using the same scenario inputs.
- Show degraded mode when traffic data is stale or unavailable.
- Capture secondary robustness evidence for duplicate signals, missing/low-confidence location, and rate-limit/manual escalation.
- Create structured trace events for key agent decisions.
- Maintain a simulated action ledger for proposed, approved, simulated, updated, and retracted actions.
- Link each action ledger entry to the triggering signal or agent decision, affected incident, stakeholder message where relevant, simulation metric delta, and trace event.

## 11. Non-Functional And Evidence Requirements

- The core demo must work without live APIs.
- The prototype must be reliable enough for recording.
- Mobile UI must be readable, fast to understand, and action-oriented.
- Dashboard UI must clarify operations without making mobile secondary.
- Agent traces must be concise and judge-readable.
- Confidence and severity scores must be explainable as decision-support scores, not ground-truth probabilities.
- Simulation metrics must be labeled as estimates.
- No feature may require sensitive personal data.
- No simulated alert may appear to be a real public alert.
- Data flow must remain traceable from signal to decision to action to adaptation.
- Evidence must be easy to capture for README, video, and Antigravity logs.
- README must include estimated Antigravity calls per scenario run, optional API calls, estimated cost per demo run, local response latency per scenario step, 10x and 100x scaling discussion, and known bottlenecks.
- Each cost, latency, and scalability number must be labeled as measured, estimated, or assumed.

## 12. Mobile App Requirements

- Mobile app is mandatory and central.
- User is the field responder, not a public citizen.
- First screen shows active assignments and urgency.
- Incident detail shows location, classification, competing hypotheses, confidence, severity, lifecycle state, assigned resources, and current action.
- Verification screen asks targeted questions based on uncertainty.
- Verification form includes water depth, water source, road blockage, visible pipe leakage, simulated photo metadata, location confidence, responder confidence, required-field completeness, and notes.
- Task/status states include assigned, en route, on scene, submitted, unable to verify, delayed, accepted, and needs follow-up.
- Submitted verification must visibly trigger replanning.
- If verification is unable, delayed, or incomplete, confidence remains limited and command sees escalation guidance.
- Mobile app shows relevant stakeholder message drafts for responder awareness.
- Mobile app shows degraded-mode notices when data quality affects the assignment.
- Mobile app must display "Synthetic demo data" where scenario data appears.
- Mobile must not become a passive incident list or generic task app.

**Mobile-first evidence gate:** Phase and demo acceptance require showing a responder receiving an Antigravity-generated task, updating status, submitting verification, and causing visible incident state, resource, message, metric, and trace changes. Dashboard evidence cannot replace this mobile loop.

## 13. Operations Dashboard Requirements And Boundaries

The dashboard is optional in the hackathon rules but selected for this project through DG-D006 Option C. It should be a full operations dashboard for the demo environment only.

Required dashboard surfaces:

- Operations overview.
- G-10 and synthetic heat-zone map or zone visualization.
- Incident timeline and lifecycle state.
- Resource pool and selected allocation plan.
- Candidate plan comparison.
- Alert sequencing and simulated approval state.
- Stakeholder message drafts.
- Before/after simulation metrics.
- Rule-based baseline comparison.
- Structured Antigravity trace timeline.
- Degraded-mode and data-quality banners.

Dashboard consolidation rule:

- Required dashboard surfaces should be grouped into no more than three demo views unless the user explicitly approves more.
- Suggested grouping:
  - Operations: map or zone state, incident timeline, lifecycle, resources, and degraded banners.
  - Decisions: candidate allocations, alert sequence, stakeholder drafts, and action ledger.
  - Evidence: before/after metrics, baseline comparison, and Antigravity trace timeline.
- Do not turn each dashboard surface into a separate module, citywide page, or broad operations product.

Dashboard boundaries:

- Full operations means full visibility over the selected DrainGuard scenario only.
- Dashboard is read-mostly except scenario step controls and simulated alert approval controls needed for the demo.
- Dashboard must support the demo story while mobile remains the operational heart.
- Dashboard must display "Synthetic demo data" and "Simulated draft, not sent" labels where relevant.
- Dashboard must not include citywide search, arbitrary incident creation, real dispatch controls, real alert sending, user management, full GIS routing editor, extra crisis modules, or production authority workflows.
- "Compact React/Next.js dashboard" refers to implementation footprint. It still provides full scenario evidence.

## 14. Signal Sources, Scenario Schedule, And Data Assumptions

Signal streams:

- Citizen/social reports are synthetic posts with no real identities.
- Weather feed includes mock rainfall and heat index, with optional real weather as auxiliary.
- Traffic feed is mock congestion data and can become stale for degraded-mode demo.
- Field responder or utility report introduces water-main burst evidence.
- Vulnerability, drain-risk, and resource inventory are aggregate synthetic data.

Scenario schedule minimum:

| Scenario step | Source | Required fields | Expected effect |
| --- | --- | --- | --- |
| 1 | Citizen/social report 1 | time, zone, text, source credibility, location confidence, urgency | creates low-confidence G-10 water signal |
| 2 | Citizen/social reports 2-3 | time, zone, mention velocity, duplicate flag, urgency | strengthens clustered water accumulation signal |
| 3 | Weather rainfall | rainfall level, freshness, source status | supports flood hypothesis |
| 4 | Traffic congestion | congestion index, road segment, freshness | supports impact and routing concern |
| 5 | Heat clinic/call signal encoded as citizen/social subtype | signal subtype, heat symptoms count, zone, location confidence | creates early low-confidence heat signal |
| 6 | Weather heat index and vulnerability | heat index, synthetic vulnerability score, affected population estimate | escalates heat emergency |
| 7 | Utility or field signal | pipe leakage clue, credibility, contradiction level | strengthens water-main hypothesis |
| 8 | Mobile responder verification | structured observations, photo metadata flag, responder confidence | reclassifies or confirms water-main burst |
| 9 | Traffic stale/failure event | last update time, failure reason | triggers degraded mode |

Each signal row in `planning/supporting/data_contracts.md` must include scenario time, source, location, location confidence, source credibility, freshness, urgency, contradiction level, synthetic-data flag, and expected trace effect. Confidence explanations must cite the strongest supporting and contradicting signals.

The early heat clinic/call signal remains inside the selected five-stream source plan. It is encoded as a `citizen_social` signal with a `clinic_call` subtype and `sourceLabel` such as "Synthetic clinic/call report"; it is not a new sixth top-level source unless the user explicitly reopens DG-D007.

Deterministic scenario timeline is the source of truth for the demo. Real API results must never override the scripted demo path. All synthetic data must be clearly labeled in UI, README screenshots, and demo narration. The canonical scenario step ids live in `planning/supporting/data_contracts.md` and must be reused by demo controls, trace exports, screenshots, and verification matrix rows.

## 15. AI Agent Architecture And Trace Contract

Google Antigravity coordinates six focused agents. The agents must not be only labels over fixed UI state. Each agent needs a visible observed input, reasoning output, action output, evaluation/adaptation result, and structured trace evidence.

Antigravity orchestration acceptance gate:

- Final agentic evidence must be produced by real Google Antigravity / Gemini-backed LLM agent execution, or by a clearly labeled captured replay of a real prior Antigravity/Gemini-backed run. Test-only adapters, hardcoded agent payloads, deterministic helper outputs, and fixture-only outputs are valid for automated tests only and must not be exported or narrated as final Antigravity evidence.
- If live or captured LLM-backed Antigravity evidence is unavailable, execution must pause before affected judging evidence is marked ready. Any user-approved reduced-evidence path must be recorded in `evidence/demo/reduced_evidence_approval.md` with affected verification-matrix rows, allowed README/demo wording, fallback artifact paths, and the reason full evidence was blocked.
- Each major scenario transition must produce at least one structured Antigravity trace event.
- No classification, allocation, alert sequence, verification task, recovery action, or degraded-mode decision may be presented as agentic unless it has a linked trace event.
- `planning/supporting/architecture.md` must label each decision output as one of: Antigravity-generated, deterministic helper calculation, static scenario fixture, or human demo control.
- The trace export must link observed input signals, agent name, decision or action output, state delta, and evaluation/adaptation result.
- Simulation and baseline comparison are agent-orchestrated but helper-computed. Antigravity must choose or review the response action being simulated, review assumptions, compare side effects, and emit `AgentOutput` rows for `simulation` and `baseline`. Deterministic helpers may compute metric arithmetic, but those helper outputs must be linked to the responsible Antigravity run and labeled as deterministic helper calculations.
- For Antigravity-generated runs that change visible state, `AgentRun` and `AgentOutput` must include at least one tool/action reference or an explicit no-tool-call reason.
- If live Antigravity execution is unavailable during recording, the backup demo may use previously captured traces, but README and demo narration must clearly state that the traces are captured evidence from a scenario run.

| Agent | Observed inputs | Reasoning output | Action output | Evaluation/adaptation | Required UI evidence |
| --- | --- | --- | --- | --- | --- |
| Signal Fusion Agent | scenario signals, source credibility, freshness, location confidence, duplicate flags | clustered signal set, credibility notes, duplicate/missing-location handling | normalized incident candidate and signal summary | updates cluster confidence when new signals arrive | signal panel and trace event |
| Classification and Confidence Agent | fused signals, weather support, traffic support, field/utility evidence, contradictions | flood and water-main hypothesis scores with evidence for/against | classification update and verification need flag | shifts confidence after field verification | hypothesis/confidence panel and trace event |
| Severity and Evolution Agent | incident state, affected zone, vulnerability, expected duration, peak risk | severity score, affected population/radius, likely evolution | severity/evolution summary and before/after impact assumption review | revises heat and water incident severity after allocation or degraded data; reviews simulation assumptions for affected population, severity, duration, and heat outcome | severity card, simulation assumption trace, and trace event |
| Resource Allocation Agent | severity, confidence, resources, travel assumptions, candidate plans | plan comparison, trade-off explanation, and initial response simulation assumptions | selected allocation plan and `simulation` AgentOutput for selected plan impact review | reallocates after verification and degraded mode; updates simulation assumptions when the selected plan changes | allocation table, simulation assumption trace, and trace event |
| Communication and Alert Sequencing Agent | classification, severity, zone risk, road capacity, stakeholder set | staged alert strategy and side-effect risk | stakeholder message drafts and alert draft lifecycle updates | updates/retracts messages after reclassification | alert/message panel and trace event |
| Verification, Recovery, and Robustness Agent | contradictions, mobile verification, stale traffic, missing/duplicate data | verification task rationale, recovery plan, fallback plan, and baseline contrast after reclassification | mobile task, reclassification, degraded-mode state, recovery `simulation` AgentOutput, and `baseline` AgentOutput | evaluates returned verification, fallback results, post-recovery simulation, and same-input baseline fairness | mobile task, recovery panel, degraded banner, baseline trace, and trace event |

Structured trace events must include:

- Trace event id.
- Agent run id.
- Agent output id or output object reference.
- Scenario step id.
- Timestamp.
- Agent name.
- Trace category: observe, reason, decide, act, evaluate, or adapt.
- Inputs observed.
- Decision or action.
- Confidence, severity, resource, alert, or lifecycle changes.
- Related incident id, signal ids, resource ids, alert ids, and message ids where relevant.
- Tool-call references when Antigravity or a captured run produced them.
- Raw trace/export reference when available.
- Fallback or recovery flag.
- Short judge-readable explanation.

`planning/supporting/data_contracts.md` must define `AgentRun`, `AgentOutput`, and `AgentTraceEvent` so polished trace rows can be tied back to raw or captured Antigravity evidence, tool calls, run status, latency/cost notes, and state deltas.

Trace coverage must include signal interpretation, confidence scoring, severity scoring, priority ranking, resource trade-offs, action drafting/execution, stakeholder messages, mobile verification, false-positive flood classification recovery, false-negative escalation, degraded-mode fallback, simulation assumption review, and same-input baseline comparison.

## 16. Incident Lifecycle

Selected lifecycle:

- Detected.
- Classified.
- Action proposed.
- Dispatched.
- Awaiting verification.
- Verified.
- Reclassified or confirmed.
- Recovering.
- Resolved.

Detected means enough signals exist to create a candidate incident. Classified means the system has a crisis type or competing hypotheses with confidence. Action proposed means resources, alerts, and messages are drafted. Dispatched means simulated resources or tasks are assigned. Awaiting verification means a mobile responder task is active. Verified means field evidence has been submitted. Reclassified or confirmed means the cause has changed or strengthened. Recovering means corrections and resource changes are in progress. Resolved means final trace and metrics are complete.

`planning/supporting/data_contracts.md` must model incident history so phase planners can show how a state changed, not only the current label.

## 17. Resource Allocation Workflow

Demo resource pool:

- 2 rescue teams.
- 2 ambulances or medical outreach units.
- 2 traffic police units.
- 1 utility repair crew.
- 1 water tanker or cooling support unit.

These counts are demo defaults for the selected scenario. They preserve DG-D012 because they stay within the selected focused multi-crisis resource pool.

Candidate plans:

- **Flood-heavy plan:** prioritizes rescue and traffic resources for G-10, risks under-serving heat vulnerability.
- **Balanced plan:** assigns rescue/traffic to G-10 while preserving medical/water response for heat.
- **Heat-prioritized or verification-aware plan:** limits flood commitment while uncertainty remains and protects vulnerable heat-zone response.

Scoring factors:

- Expected impact reduction.
- Estimated response time.
- Vulnerability coverage.
- Resource scarcity.
- Confidence risk.
- Alert side-effect risk.
- Travel-time or road-access assumption.

The chosen plan must explain why resources are split across flood risk and heat risk. The allocator must avoid sending every resource to the most dramatic incident by default. After water-main verification, at least one unnecessary rescue resource is released or reassigned, the utility crew becomes primary, traffic police can remain if road impact persists, and medical outreach plus water/cooling support remain attached to the heat emergency.

## 18. Public Alert Sequencing Workflow

Public alerts are simulated drafts only. Human approval is required before simulated release.

Zone model:

- Use 4-6 synthetic zones around G-10 and the heat zone.
- Each zone must include risk level, road capacity, affected population estimate, alert priority, and whether it is flood-risk, heat-risk, corridor, or low-risk context.
- The zone model is synthetic and must not claim real population or road authority.

Alert lifecycle:

- Draft.
- Pending approval.
- Approved for simulated release.
- Updated.
- Retracted or narrowed.
- Archived.

Sequencing rules:

- Alert Sequencer compares all-at-once broadcast against staged zone messaging.
- Sequencing factors: zone risk, road capacity, congestion, affected radius, vulnerable population, and side-effect risk.
- High-risk zones receive urgent guidance first.
- Lower-risk zones can receive softer or delayed messages if immediate broadcast would worsen congestion.
- Flood alert language must shift when water-main evidence strengthens.
- Retraction language must say the alert was updated after field evidence.
- Heat alerts should emphasize cooling, hydration, medical outreach, and avoiding unnecessary travel.
- All alert UI must show "Simulated draft, not sent."

Alert safety override:

- The system must never suppress or delay imminent life-safety warnings in the simulation.
- Staged sequencing may delay only lower-risk travel guidance, corridor routing instructions, correction updates, or non-urgent advisory messages.
- Any delayed or softened message must include a traceable rationale tied to zone risk, road capacity, congestion, and human approval state.
- Public alert drafts remain simulated and require human approval before simulated release.

## 19. Field Verification Workflow

- Verification Agent creates a targeted task when evidence conflicts.
- Task appears in the mobile responder app with incident context and reason for verification.
- Task states: assigned, en route, on scene, submitted, unable to verify, delayed, accepted, and needs follow-up.
- Responder submits structured observations.
- Required report quality fields: water depth, water source, road blockage, visible pipe leakage, simulated photo metadata, location confidence, responder confidence, required-field completeness, and notes.
- Verification becomes a high-credibility signal only when minimum report quality is met.
- If verification is unable, delayed, incomplete, or contradictory, confidence remains limited and command sees escalation guidance.
- Classification updates hypotheses and confidence.
- Resource allocation revises assignments.
- Communication updates stakeholder messages.
- Trace timeline records task creation, mobile status updates, mobile submission, report quality, and system adaptation.

## 20. False-Positive Flood Classification, False-Negative, And Conflicting-Signal Recovery

The G-10 water accumulation incident is real in the scenario. The corrected item is the initial flood hypothesis and the associated alert/resource plan. The system must not simply change a label. Full false-positive flood classification recovery includes:

- Reclassify probable urban flood to likely or confirmed water-main burst.
- Lower or change flood confidence.
- Notify command coordinator.
- Retract or narrow public flood alert drafts.
- Generate utility-specific repair message.
- Release unnecessary rescue resources.
- Keep traffic safety measures if road impact remains.
- Log decision, evidence, and recovery actions.
- Frame correction as adaptation to better evidence, not careless failure.

False-negative or missed-detection evidence:

- The heat emergency begins as an early low-confidence clinic/call fixture encoded as the citizen/social stream's `clinic_call` subtype.
- The system does not fully escalate until heat index and synthetic vulnerability data corroborate the signal.
- The trace records initial low confidence, corroboration, escalation, and changed allocation.
- This evidence appears in trace and README even if the 3-5 minute demo keeps it compact.

Conflicting-signal evidence:

- Flood and water-main remain visible as competing hypotheses until verification.
- The UI must show evidence for and against each hypothesis.
- The trace must show why the system asks for field verification instead of blindly committing.

## 21. Heat Emergency Workflow

- Heat emergency is the second active incident.
- It includes heat index signal, clinic/call subtype signal, aggregate synthetic vulnerability score, affected population estimate, expected peak window, and need for medical outreach or water/cooling support.
- It must influence allocation and show why vulnerability can outweigh visual drama.
- It must receive at least one assigned resource, one health/hospital message, one public safety draft, one command summary, and one before/after metric.
- It must visibly compete with the flood/water incident for at least one constrained resource.
- It must be visible in mobile and dashboard views.
- It must not become a full heatwave product.
- It must not use real personal vulnerability data.
- Heat confidence factors must include heat index, clinic or call signal strength, signal freshness, location confidence, and synthetic vulnerability score.
- Heat severity factors must include affected population estimate, vulnerability, time-to-peak, expected duration, medical risk, and resource availability.
- The heat incident becomes active when heat severity and corroborating signal confidence cross the scenario-defined threshold in `planning/supporting/data_contracts.md`.
- Required heat outcome evidence must include vulnerable-population coverage, time to medical or water outreach, or heat severity reduction estimate.
- At least one candidate allocation must show the trade-off between assigning medical or water support to the heat zone and assigning more resources to G-10.

## 22. Water-Main Burst Workflow

- Water-main burst is a competing hypothesis for the G-10 water accumulation incident.
- UI must show that water accumulation is real but cause is uncertain.
- Initial evidence supports probable flood.
- Utility or field signal introduces water-main burst.
- System requests field verification.
- Scenario confidence bands are: possible below 50, probable 50-74, likely 75-89, confirmed 90 or higher.
- Reclassification to likely water-main burst occurs when high-credibility field or utility evidence pushes water-main confidence to 75 or higher and flood confidence below 60.
- Confirmation occurs when accepted mobile verification corroborates utility or field evidence and water-main confidence reaches 90 or higher.
- Utility repair crew becomes primary response.
- Rescue resources are released if life safety risk drops.
- Traffic police may remain if road impact continues.
- Public message drafts are corrected and trace shows evidence shift, confidence delta, and operational consequences.

These thresholds are demo-scenario defaults for explainability. They do not replace DG-D010's selected weighted evidence confidence model.

## 23. Before/After Simulation Requirements

Simulation must remain compact, visible, and labeled as estimated.

Metric definitions:

- Estimated response time: minutes to first appropriate unit arrival.
- Congestion index: 0-100 scenario score where higher means worse congestion.
- Affected population or radius: synthetic estimate tied to zone data.
- Severity score: 0-100 composite score with visible factors.
- Resource utilization: allocated units divided by available units.
- Alert side-effect risk: low, medium, high, or 0-100 score based on road capacity, alert reach, and congestion.
- Correction time: minutes between contradiction evidence and corrected classification/message state.

Simulation must show:

- Before-response state.
- Selected response action.
- Expected after-response state.
- Response time improvement or preservation.
- Congestion impact and resource cost.
- Possible side effects.
- Same-input comparison for selected agentic plan and rule-based baseline.

Every metric must be labeled as estimated scenario simulation, not a real prediction.

Simulation ownership rule:

- Antigravity owns the choice of response action to simulate, assumption review, side-effect interpretation, and `AgentOutput` records for `simulation`.
- Deterministic helper calculations may compute metric values and deltas, but they must be linked to the responsible `AgentRun`, `AgentOutput`, action ledger entries, and trace events.
- Dashboard metric cards must expose the trace or evidence link that shows which agent reviewed the assumptions.

At least one before/after metric must quantify heat emergency outcome, such as vulnerable-population coverage, time to medical/water outreach, or heat severity reduction estimate.

Simulated action ledger:

- The system must maintain an action ledger for proposed, approved, simulated, updated, and retracted actions.
- Minimum action types: `traffic_reroute`, `responder_dispatch`, `hospital_prepare`, `utility_ticket`, `public_alert_draft`, `resource_release`, `verification_task`, and `degraded_mode_fallback`.
- Each action must link to the triggering signal or agent decision, affected incident, stakeholder message if relevant, simulation metric delta, and trace event.
- The dashboard must show the action ledger in compact form; the mobile app must show responder-relevant actions.

## 24. Stakeholder Notification Requirements

All notifications are simulated drafts. Required message templates:

- Public alert draft.
- Traffic police guidance.
- Responder task.
- Health or hospital preparation message.
- Water utility escalation.
- Command center or media summary.

Template requirements:

- Each relevant template must support initial, updated, and recovery/retraction variants.
- Public receives staged alert drafts.
- Traffic police receive routing or congestion guidance.
- Responders receive assignments and verification tasks.
- Health or hospital contact receives heat preparation guidance.
- Water utility receives repair escalation and location context.
- Command center/media summary receives concise status.
- Messages must update after reclassification.
- Messages must not claim real delivery.
- Messages must show "Simulated draft, not sent."
- Messages must be captured in traces or screenshots for evidence.
- Message creation, update, recovery, and retraction must create or update action ledger entries where those messages represent simulated operational actions.

## 25. Robustness And Degraded-Mode Requirements

Featured degraded-mode scenario: stale or unavailable traffic data.

Main degraded-mode behavior:

- Detect traffic data staleness or failure.
- Mark traffic context as degraded.
- Fall back to cached traffic and field reports.
- Lower confidence where appropriate.
- Make alert sequencing more conservative.
- Show degraded-mode notice in mobile and dashboard when data quality affects decisions.
- Log degraded-mode behavior in trace timeline.

Secondary robustness evidence:

- Duplicate citizen/social signals are deduplicated or downweighted.
- Missing or low-confidence location is flagged and does not receive overconfident classification.
- Rate-limit or API unavailability triggers cached/manual fallback guidance.
- Conflicting reports trigger verification or escalation rather than silent overwrite.

Secondary robustness fixture ids:

- `step_r01_duplicate_social_downweight`: duplicate or rumor-like social signal is downweighted.
- `step_r02_low_location_confidence`: low-location-confidence signal caps confidence or triggers verification/escalation guidance.
- `step_r03_rate_limit_fallback`: optional API unavailable or rate-limited state triggers cached or manual fallback guidance.

These robustness fixtures are evidence anchors, not main 3-5 minute story beats. They may be captured as screenshots, trace exports, or README-linked evidence outside the main narration.

Minimum robustness evidence:

- Main demo: stale or unavailable traffic data must be visible in UI and trace evidence.
- Secondary evidence: at least two of duplicate signal handling, missing/low-confidence location, and rate-limit/manual escalation must have trace-backed examples.
- `planning/supporting/verification_matrix.md` must include a row for each robustness case, including evidence location, trace event id or screenshot, and README section.
- README-only claims are not sufficient unless paired with a trace snippet, screenshot, or manual verification note.

Only stale traffic data needs the main demo spotlight. Secondary robustness evidence can stay lightweight, but it must be trace-backed or screenshot-backed.

## 26. Baseline Comparison Requirements

Baseline and agentic runs must use the same scenario inputs, resource pool, zone model, and metric definitions.

Same-input means same data availability, not the same automation capability. Both DrainGuard and the rule baseline receive the same field verification signal at `step_008_mobile_verification`; DrainGuard uses Antigravity replanning immediately, while the baseline logs the signal but waits for a simulated manual review delay before correcting classification, resources, or alert wording. The 45-minute correction time is an assumed scenario delay, not a measured real-world claim.

Baseline behavior:

- If flood signals exceed threshold, send all flood-oriented resources to G-10.
- Broadcast alert to all zones.
- Delay or underweight heat vulnerability.
- Ignore water-main contradiction until manual correction.
- Avoid automatic replanning after field verification.
- Treat stale traffic data as missing without conservative alert adjustment.

Agentic DrainGuard behavior:

- Weighs source credibility and contradiction.
- Maintains competing hypotheses.
- Splits resources using severity, vulnerability, and confidence.
- Stages alerts to reduce side effects.
- Sends targeted verification task.
- Reallocates after verification.
- Handles degraded traffic data.

Required comparison columns:

- Estimated response time.
- Congestion index.
- Resource utilization.
- Heat vulnerability coverage.
- Alert side-effect risk.
- Correction time.

Comparison must appear in dashboard and README. It should be fair, same-input, and concise. The baseline should be simple, not absurd.

Baseline ownership rule:

- Antigravity must emit or review a `baseline` AgentOutput that explains why the comparison is fair, what the baseline can and cannot automate, and which deterministic helper metrics were computed.
- Deterministic helpers may compute the comparison table, but the baseline interpretation must be linked to an `AgentRun`, `AgentOutput`, `AgentTraceEvent`, and evidence record.

## 27. Data Privacy And Safety Requirements

- Use synthetic data only for core scenario streams.
- Do not use names, phone numbers, exact homes, real identities, or scraped social media.
- Do not send real public alerts or trigger emergency services.
- Use aggregate synthetic vulnerability data.
- Mobile and dashboard must label scenario data as "Synthetic demo data."
- Alert and stakeholder messages must say "Simulated draft, not sent."
- Require human approval for public alert draft release in the simulation.
- Include privacy and safety note in README.
- Avoid overstating predictive accuracy.
- Present the prototype as decision support, not autonomous public authority.
- README screenshots and demo narration must avoid implying real emergency authority.

## 28. Visual And UX Direction

- Style: calm operational crisis command.
- Mobile-first, dense but readable, trustworthy under pressure.
- Clear hierarchy for severity, confidence, lifecycle state, resources, and verification.
- Restrained colors with distinct meanings for flood risk, heat risk, degraded mode, and recovery.
- Map or zone context where it helps the story.
- Concise cards for resources, alerts, traces, and simulation metrics.
- Visible approval states for public alerts.
- Visible change moments after verification and degraded mode.
- Avoid marketing landing pages, decorative disaster theatrics, generic admin clutter, and tiny unreadable map labels.

Before UI implementation, `planning/supporting/visual_design.md` must define:

- Mobile screen inventory.
- Dashboard screen inventory.
- Navigation model.
- Component hierarchy.
- Severity and confidence language.
- Alert, verification, recovery, and degraded-mode states.
- Color meanings and typography.
- Empty, loading, and error states.
- Accessibility notes.
- Demo choreography per screen.

## 29. Technical Architecture Overview

Selected stack: Expo React Native mobile app plus compact React/Next.js dashboard with full scenario operations visibility.

High-level modules:

- Scenario engine.
- Signal ingestion and normalization.
- Antigravity agent orchestration.
- Incident state store.
- Simulation and baseline comparison.
- Notification draft generator.
- Mobile responder app.
- Operations dashboard.
- Trace/evidence logger.
- Optional real weather adapter.

Data flow: scenario engine emits deterministic events; signal ingestion normalizes them; Antigravity agents produce decisions; incident state updates lifecycle, classifications, resources, messages, and metrics; mobile app sends verification/status updates; dashboard shows state, traces, alerts, simulations, baseline, and degraded-mode behavior.

Before detailed phase planning, `planning/supporting/architecture.md` must define:

- Runtime boundaries for Expo app, React/Next.js dashboard, scenario engine, Antigravity orchestration, local API/state store, trace logger, and optional real weather adapter.
- Shared TypeScript contract strategy.
- State owner and whether state is memory-backed, file-backed, database-backed, or mocked for the demo.
- API or event shape between mobile, dashboard, scenario engine, and agent orchestration.
- Trace persistence and export strategy.
- How deterministic scenario steps update mobile, dashboard, traces, baseline, and README evidence.
- Which outputs are Antigravity-generated, deterministic helper calculations, static scenario fixtures, or human demo controls.
- How action ledger entries are created, updated, displayed, exported, and linked to traces.
- How captured Antigravity traces can be used in the backup demo without implying live execution if live execution is unavailable.

## 30. Required Pre-Phase Planning Gates

Historical rule: before any detailed `phaseN.md` file was created, the Pre-Phase Specialized Planning Stage had to create or update `planning/supporting/architecture.md`, `planning/supporting/data_contracts.md`, `planning/supporting/visual_design.md`, `planning/supporting/demo_plan.md`, and `planning/supporting/verification_matrix.md`. These documents are not phase plans and are not Phase 0 outputs; they are prerequisite planning artifacts that make later phase plans safe and consistent.

Current state: detailed phase plans already exist in `planning/phases/phase1.md` through `planning/phases/phase8.md`. Cross-Phase Audit Loop 2 remediation has been applied to the active planning stack; the remaining gate is explicit coordinator/user approval to begin implementation. Do not create duplicate root-level planning files to satisfy stale path checks.

- `planning/supporting/architecture.md`: product and technical boundaries, runtime modules, state ownership, event flow, and Antigravity integration boundaries.
- `planning/supporting/data_contracts.md`: schemas and invariants for core data objects.
- `planning/supporting/visual_design.md`: mobile-first visual system, screen inventory, component states, and demo choreography.
- `planning/supporting/demo_plan.md`: 3-5 minute timestamped story, screen order, step controls, evidence shots, fallback recording path, and Antigravity usage recording plan.
- `planning/supporting/verification_matrix.md`: requirement-to-evidence mapping.

These are planning artifacts, not implementation code. Detailed phase plans must reference these artifacts instead of inventing architecture, data shape, UI behavior, or demo timing.

Minimum `planning/supporting/data_contracts.md` inventory:

- Incident.
- Hypothesis.
- Signal.
- SignalSource.
- Resource.
- AllocationPlan.
- AlertDraft.
- StakeholderMessage.
- VerificationReport.
- ResponderStatusUpdate.
- SimulationSnapshot.
- BaselineResult.
- ScenarioStep.
- TraceEvent.
- Zone.
- ZoneRiskProfile.
- ResourceInventorySnapshot.
- ResourceAssignment.
- CandidatePlanScore.
- ActionLedgerEntry.
- DataQualityStatus.
- AgentRun.
- AgentOutput.

Every object must include stable ids, timestamps, scenario step id, source label, confidence or quality fields where relevant, and synthetic-data flag where relevant. Incident must support multiple hypotheses for the G-10 water accumulation event. TraceEvent must link back to input signals and state changes.

`Zone` and `ZoneRiskProfile` must support alert sequencing. `CandidatePlanScore` must support allocation comparison and baseline comparison. `ActionLedgerEntry` must support simulated action execution. `DataQualityStatus` must support stale, missing, duplicate, low-confidence, and rate-limited inputs. `AgentRun` and `AgentOutput` must link Antigravity traces to scenario state changes.

Support-doc readiness gate:

- Current state after Loop 1 remediation: `planning/supporting/architecture.md`, `planning/supporting/data_contracts.md`, `planning/supporting/visual_design.md`, `planning/supporting/demo_plan.md`, and `planning/supporting/verification_matrix.md` are the active supporting sources.
- Detailed phase plans already exist. Cross-Phase Audit Loop 2 should verify that active paths, source-read rules, evidence gates, phase dependencies, and verification matrix targeting are clean before execution begins.
- Future execution must use the active cleaned stack alone unless the coordinator explicitly supplies additional notes. Missing archived audit/remediation files must not block execution by themselves.

Scoring design gate:

- Before implementation planning, `planning/supporting/data_contracts.md` or `planning/supporting/architecture.md` must define confidence and severity factor weights, thresholds, examples, and output bands.
- The scoring table must cover flood hypothesis confidence, water-main hypothesis confidence, heat incident confidence, flood severity, heat severity, and data-quality confidence.
- Data-quality confidence must be represented consistently as either a standalone source-quality score or as `DataQualityStatus.confidenceImpactScore`; if UI shows a data-quality score, it must label it source quality, not incident confidence.
- All scores must be labeled as scenario decision-support estimates, not scientific probabilities.
- Mobile, dashboard, baseline, simulation, and trace outputs must use the same scoring definitions.

Minimum `planning/supporting/verification_matrix.md` fields:

- Hackathon requirement.
- Original-source provenance label from `context.md` synthesis, historical source names, or selected decision ids. These labels do not make archived files mandatory execution inputs.
- Planned feature.
- Mobile screen, dashboard screen, or document evidence.
- Antigravity trace event evidence.
- README section.
- Test or manual check.
- Demo timestamp.
- Scenario step id or evidence fixture id.
- Owner phase.
- Status.

No phase plan should be treated as complete unless its requirements have rows in the verification matrix.

## 31. Planned Project Phases

- Pre-Phase Specialized Planning Stage: create or update `planning/supporting/architecture.md`, `planning/supporting/data_contracts.md`, `planning/supporting/visual_design.md`, `planning/supporting/demo_plan.md`, and `planning/supporting/verification_matrix.md`. This stage is required before detailed phase expansion and is separate from Phase 0.
- Phase 0: Project setup and evidence discipline.
- Phase 1: Scenario model and shared contract implementation planning using the approved `planning/supporting/data_contracts.md`.
- Phase 2: Scenario engine and mock signal streams.
- Phase 3: Antigravity agent orchestration and trace timeline.
- Phase 4: Mobile responder app.
- Phase 5: Full operations dashboard bounded to DrainGuard scenario.
- Phase 6: Simulation, baseline comparison, recovery, and degraded mode.
- Phase 7: Documentation, demo rehearsal, evidence capture, and submission package.

These phase files now exist in the cleaned planning stack. Phase sequencing must keep shared contracts and planning artifacts ahead of implementation: architecture, data contracts, visual design, demo plan, and verification matrix must be read from `planning/supporting/` before mobile, dashboard, agent, or simulation implementation begins.

Canonical phase mapping:

| Artifact file | Blueprint phase | Phase title | Task prefix | Evidence prefix | Next handoff |
| --- | --- | --- | --- | --- | --- |
| `planning/phases/phase1.md` | Phase 0 | Project setup and evidence discipline | P0-* | `evidence/demo/phase0_*` | `planning/phases/phase2.md` |
| `planning/phases/phase2.md` | Phase 1 | Scenario model and shared contract implementation planning | P1-* | `evidence/demo/phase1_*` | `planning/phases/phase3.md` |
| `planning/phases/phase3.md` | Phase 2 | Scenario engine and mock signal streams | P2-* | `evidence/demo/phase2_*` | `planning/phases/phase4.md` |
| `planning/phases/phase4.md` | Phase 3 | Antigravity agent orchestration and trace timeline | P3-* | `evidence/demo/phase3_*` | `planning/phases/phase5.md` |
| `planning/phases/phase5.md` | Phase 4 | Mobile responder app | P4-* | `evidence/demo/phase4_*` | `planning/phases/phase6.md` |
| `planning/phases/phase6.md` | Phase 5 | Full operations dashboard bounded to DrainGuard scenario | P5-* | `evidence/demo/phase5_*` | `planning/phases/phase7.md` |
| `planning/phases/phase7.md` | Phase 6 | Simulation, baseline comparison, recovery, and degraded mode | P6-* | `evidence/demo/phase6_*` | `planning/phases/phase8.md` |
| `planning/phases/phase8.md` | Phase 7 | Documentation, demo rehearsal, evidence capture, and submission package | P7-* | `evidence/demo/phase7_*` | Cross-phase audit or submission readiness |

There is no active `planning/phases/phase0.md` or `planning/phases/phase9.md` in the current plan. Phase 9 remains unnecessary unless a future audit finds a genuine blocker that cannot be remediated inside the existing phase or support documents without changing scope.

Because all phase plans already exist in the cleaned stack, forbidden next-phase checks are based on starting file inventory and git diff, not file existence. A pre-existing cleaned-stack phase file is allowed; an implementation phase must not create, delete, or modify a later phase file unless the user explicitly asks for plan remediation.

## 32. Definition Of Done For Each Phase

Global DoD rule: a phase is not done if it only has implementation or prose without evidence. Each phase DoD must include artifact output, acceptance checks, trace/log evidence where relevant, screenshot or demo evidence where relevant, and `planning/supporting/verification_matrix.md` updates.

Pre-Phase Specialized Planning Stage is done when `planning/supporting/architecture.md`, `planning/supporting/data_contracts.md`, `planning/supporting/visual_design.md`, `planning/supporting/demo_plan.md`, and `planning/supporting/verification_matrix.md` exist, agree with `context.md` and this blueprint, and are specific enough that detailed phase planners do not invent architecture, data shapes, UI behavior, or demo timing.

- Phase 0 is done when repo structure, tooling choice, evidence folders, README skeleton, trace capture discipline, and support-document references are ready without product behavior. Phase 0 must not recreate or redefine the Pre-Phase planning artifacts.
- Phase 1 is done when scenario model and shared contract implementation tasks use the approved `planning/supporting/data_contracts.md`, preserve incident/hypothesis history, and map incidents, signals, resources, allocations, alerts, verification, simulation, baseline, scenario steps, traces, data-quality states, and action ledger entries to requirements.
- Phase 2 is done when deterministic timeline and five mock streams can drive the demo without live dependencies, with synthetic labels and traceable signal events.
- Phase 3 is done when six agent responsibilities, inputs, outputs, trace events, state updates, decision provenance labels, action ledger links, and observe/reason/decide/act/evaluate/adapt evidence are implementable and scenario-aligned. Before Phase 5/6 final evidence rendering, Phase 3 or its handoff must provide at least one real or captured Antigravity trace set covering signal fusion, classification/severity, allocation or recovery, and degraded-mode reasoning, or pause for explicit user approval of a reduced-evidence path. Any approved reduced-evidence path must be recorded in `evidence/demo/reduced_evidence_approval.md` with approval date, approved limitation, affected VM rows, allowed README/demo wording, fallback artifact paths, why full evidence was blocked, and whether submission is still recommended.
- Phase 4 is done when mobile supports incident feed, detail, assignment, verification, status update, degraded notices, message review, and mobile-triggered replanning evidence for the demo.
- Phase 5 is done when dashboard supports the consolidated Operations, Decisions, and Evidence views for the selected scenario without citywide production features, while keeping mobile-triggered recovery central.
- Phase 6 is done when before/after simulation, fair same-input baseline comparison, false-positive flood classification recovery, false-negative heat escalation, stale-traffic degraded mode, heat outcome metric, and at least two trace-backed secondary robustness checks are visible and evidence-ready.
- Phase 7 is done when prototype, mobile app, dashboard, README, traces, demo plan, Antigravity usage recording plan, privacy note, baseline evidence, robustness evidence, cost/latency/scalability notes, final checklist, and backup demo path are complete.

Detailed phase files will define exact tests and commands later.

Expected evidence paths:

- `README.md` for setup, architecture, Antigravity usage, schemas, privacy, baseline, robustness, cost/latency/scalability, and limitations.
- `evidence/traces/` for exported Antigravity trace timelines.
- `evidence/screenshots/` for mobile, dashboard, baseline, degraded mode, and trace screenshots.
- `evidence/demo/` for demo script, recording checklist, backup recording notes, and Antigravity usage recording notes.
- `planning/supporting/verification_matrix.md` for requirement-to-evidence mapping.

## 33. Do's And Don'ts For Each Phase

- Phase 0 do: keep setup lightweight and demo-reliable. Do not build product features before contracts and scenario are clear.
- Phase 1 do: define shared language for future agents. Do not invent extra crisis types or production schemas.
- Phase 2 do: make mock data realistic, deterministic, and labeled. Do not depend on live APIs for the primary demo.
- Phase 3 do: make decisions visible through structured trace events. Do not hide fixed-rule behavior behind agent labels.
- Phase 4 do: make mobile verification the heart of adaptation. Do not let mobile become a passive incident list.
- Phase 5 do: honor DG-D006 with full operations visibility for the selected scenario. Do not let dashboard become a generic citywide platform.
- Phase 6 do: show measurable before/after, fair baseline difference, recovery, and fallback behavior. Do not overbuild an unvalidated simulation model.
- Phase 7 do: package evidence around the judging rubric and demo story. Do not leave traces, README notes, or submission artifacts to chance.

## 34. Risk Register

| Risk | Probability | Impact | Detection signal | Mitigation | Fallback or cut trigger | Owner |
| --- | --- | --- | --- | --- | --- | --- |
| Dashboard scope creep | Medium | High | dashboard tasks exceed selected scenario surfaces | fixed screen list and excluded capabilities | cut dashboard interactivity beyond demo controls | Blueprint/phase planners |
| Mobile app feels secondary | Medium | High | recovery can be shown without mobile action | mobile-first evidence gate | cut dashboard polish before mobile verification loop | Mobile planner |
| Antigravity appears superficial | Medium | High | traces lack observe/reason/decide/act/evaluate/adapt events | agent contract and trace schema | simplify UI before weakening trace evidence | Agent planner |
| Data-contract drift | Medium | High | mobile, dashboard, and agents use different object shapes | `planning/supporting/data_contracts.md` gate | pause phase planning until contracts align | Data contracts planner |
| API instability | Medium | Medium | real weather or traffic blocks demo | deterministic mock backbone | remove live API from demo path | Architecture planner |
| Baseline weakness | Medium | Medium | baseline appears unfair or only in README | same-input baseline requirement | use compact comparison table over complex simulation | Simulation planner |
| Robustness under-evidenced | Medium | Medium | only stale traffic shown and no secondary proof exists | secondary robustness evidence in README/matrix/traces | keep secondary checks manual if needed | Verification planner |
| Demo timing overload | High | High | rehearsal exceeds 5 minutes | `planning/supporting/demo_plan.md` timestamp gate | cut optional dashboard narration, keep mobile recovery and traces | Demo planner |
| Documentation lateness | Medium | High | README lacks evidence sections by late build | README skeleton and verification matrix from Phase 0 | reduce optional features before cutting docs | Submission planner |
| Visual UI looks generic | Medium | Medium | screens resemble generic admin dashboard | `planning/supporting/visual_design.md` gate | cut decorative work and prioritize hierarchy | Visual planner |

High-impact risks must include a scope cut or backup path. Any phase plan that increases a high-impact risk must name the mitigation before work starts.

## 34A. Global Execution MVP Cutline

The May 20 deadline makes one cross-phase cutline mandatory. If implementation time collapses, protect the judge-facing story before local phase polish.

Must not cut:

- Mobile opening with `Synthetic demo data`.
- Multi-source G-10 water signal and flood vs water-main hypotheses.
- Heat incident as an active competing resource demand.
- Candidate allocation trade-off and selected plan rationale.
- Staged public alert draft with `Simulated draft, not sent`.
- Mobile responder verification submission as the recovery trigger.
- Water-main recovery, resource release or reassignment, utility/correction message, and action ledger update.
- Stale-traffic degraded-mode fallback.
- Final Antigravity trace proof, baseline comparison, README evidence links, and a recordable 3-5 minute demo path.

Cut first:

- Extra screenshots beyond required evidence.
- Advanced chart polish, visual refinements, or noncritical dashboard panels.
- Optional real weather.
- Optional `step_r03_rate_limit_fallback` proof when duplicate plus low-location secondary robustness evidence are available.
- Extra documentation beyond required submission sections.
- Extra tests that do not protect mobile causality, trace proof, baseline, degraded mode, safety labels, or final recording.

Do not broaden file count, UI scope, dashboard breadth, or evidence packaging polish while mobile verification, Antigravity trace proof, baseline, degraded mode, README evidence links, and demo recording are incomplete. Dropping a currently required deliverable still needs explicit user approval and a reduced-evidence approval record where applicable.

## 35. Demo Video Strategy

The demo should be a story, not a feature tour. `planning/supporting/demo_plan.md` must define exact timing, screen order, scenario controls, trace shots, baseline moment, robustness moment, and backup recording path before implementation starts.

Target timing budget:

- 0:00-0:20: Open on mobile assignment shell or responder duty context with synthetic data label; no G-10 verification task is active yet.
- 0:20-0:55: Show dashboard signal fusion and initial flood vs water-main hypotheses.
- 0:55-1:25: Introduce heat incident as an active competing resource demand.
- 1:25-2:00: Show candidate allocation trade-off and selected plan.
- 2:00-2:25: Show staged alert draft and side-effect reasoning.
- 2:25-3:10: Use mobile responder task, status update, and verification form to trigger recovery.
- 3:10-3:35: Show reclassification, resource release/reassignment, corrected messages, and action ledger.
- 3:35-3:50: Trigger stale traffic degraded mode and show fallback behavior.
- 3:50-4:35: Show before/after metrics, same-input baseline comparison, and Antigravity run/trace evidence.
- 4:35-4:40: Close with mobile-first thesis and evidence summary.

Required 3-5 minute story beats:

1. Open with mobile app establishing responder context, then dashboard showing first G-10 water reports.
2. Show signal fusion and confidence formation.
3. Introduce early low-confidence heat signal and then corroboration/escalation.
4. Show constrained resources and candidate allocation.
5. Show staged alert draft and side-effect reasoning.
6. Switch to mobile responder verification task.
7. Submit water-main verification and status update from mobile.
8. Show reclassification, reallocation, alert correction, utility notification, and trace update.
9. Trigger stale traffic degraded mode and show fallback behavior.
10. End with before/after metrics, fair baseline comparison, and Antigravity trace evidence.

The demo must show multi-source input, crisis detection, severity prediction, resource allocation, simulated response, impact visualization, recovery, degraded mode, and mobile-triggered adaptation. Antigravity usage recording should separately show how agents orchestrated the workflow and should be planned as required until the final form confirms otherwise.

Demo cut ladder:

- Must show in the main 3-5 minute video: multi-source water signal, heat incident as competing resource demand, allocation trade-off, mobile verification, recovery/reallocation, and final trace/baseline proof.
- Keep dashboard narration secondary to the mobile-triggered recovery loop.
- If rehearsal exceeds 5 minutes, compress degraded-mode narration to one banner plus one trace event.
- If still over time, keep false-negative heat escalation evidence in traces/README while still showing the heat incident as an active resource competitor.
- Do not cut mobile verification, resource trade-off, recovery, baseline, or Antigravity trace evidence from the main story.

Backup path: deterministic scenario step controls must allow recording the whole story without live APIs. If dashboard or optional real weather is unstable, the mobile verification loop, trace timeline, README evidence, and recorded scenario controls remain the core proof.

## 36. Final Submission Checklist

Hard required for planning:

- Working prototype.
- Mobile responder app.
- 3-5 minute demo video.
- Antigravity traces/logs.
- README evidence package.
- Baseline comparison.
- Robustness evidence.
- False-positive recovery evidence.
- False-negative or early low-confidence escalation evidence.
- Before/after simulation evidence.
- Stakeholder notification evidence.
- Privacy/safety note.
- Cost/latency/scalability notes.
- Clearly labeled synthetic data.
- No real emergency action or public alert.

Treat as required until final form disproves it:

- 2-3 minute Antigravity usage recording.

Selected project artifact:

- Operations dashboard with full operations visibility for the selected DrainGuard scenario.

Optional only if time remains:

- Real weather integration.
- Extra screenshots.
- Extra dashboard polish beyond required evidence surfaces.

README must include architecture, schemas, setup, Antigravity usage, tools/APIs, assumptions, privacy/safety, cost/latency, scalability, baseline, limitations, robustness evidence, and synthetic data explanation.

Expected submission evidence paths:

- `README.md` for setup, architecture, Antigravity usage, schemas, privacy, baseline, robustness, cost/latency/scalability, and limitations.
- `evidence/traces/` for exported Antigravity trace timelines.
- `evidence/screenshots/` for mobile, dashboard, baseline, degraded mode, and trace screenshots.
- `evidence/demo/` for demo script, recording checklist, backup recording notes, and Antigravity usage recording notes.
- `planning/supporting/verification_matrix.md` for requirement-to-evidence mapping.

## 37. Open Questions Or Assumptions

No direction-changing open questions remain for the selected DrainGuard CIRO concept.

Planning details are now resolved enough for detailed phase expansion through the specialized planning artifacts:

- Dashboard screen layout and visual hierarchy live in `planning/supporting/visual_design.md`.
- Final mock contracts, schema names, canonical scenario step ids, and evidence fixtures live in `planning/supporting/data_contracts.md`.
- Architecture boundaries, state ownership, Antigravity provenance, simulation ownership, and baseline ownership live in `planning/supporting/architecture.md`.
- Demo timestamps, mobile-first choreography, baseline proof, degraded-mode proof, and trace close live in `planning/supporting/demo_plan.md`.
- Requirement evidence ownership and scenario step links live in `planning/supporting/verification_matrix.md`.

Phase planners should use those files as the implementation planning source of truth instead of reopening selected product direction.

Assumptions:

- Islamabad G-10 and the nearby synthetic heat zone remain the demo geography.
- Optional real weather remains auxiliary and removable without changing the thesis.
- Full operations dashboard means full operations visibility for the selected DrainGuard scenario, not production citywide scope.
- Resource counts and confidence bands in this blueprint are demo defaults that implement selected decisions without changing `context.md` or the selected product scope.
- Future execution agents will use the existing phase artifacts from `planning/phases/` and the remediated architecture, data contracts, visual design, demo plan, and verification matrix after Cross-Phase Audit Loop 2 or explicit execution approval.
