# DrainGuard CIRO Architecture

## 1. Architecture Thesis

DrainGuard CIRO is a scenario-bounded crisis intelligence and response architecture, not a citywide production emergency platform. The system exists to prove one polished CIRO story: possible urban flooding in Islamabad G-10, a competing water-main burst hypothesis, a simultaneous heat emergency in a synthetic vulnerable zone, constrained resource allocation, staged public alert drafts, mobile field verification, recovery, degraded mode, and baseline comparison.

The mobile responder app is the operational center of the product. The dashboard gives full operations visibility for the selected scenario, but the mobile responder action is the causal trigger for the strongest adaptation moment: verification causes reclassification, resource release, message correction, and trace updates.

Architecture principles:

- Keep DrainGuard CIRO fixed to Challenge 3 CIRO.
- Use deterministic synthetic scenario streams as the reliable demo backbone.
- Treat optional real weather as auxiliary context only.
- Make every important decision traceable from signal to agent decision to action to evaluation.
- Keep all public alerts and stakeholder notifications as simulated drafts.
- Preserve human approval for public alert release in the simulation.
- Use explainable decision-support scores, not claims of scientific prediction.
- Keep the dashboard bounded to this selected scenario only.
- Leave exact schemas, field names, and validation rules to the Data Contracts Agent.

## 2. Product Modules

The product is composed of tightly bounded modules that communicate through scenario events, state updates, and trace events.

| Module | Responsibility | Primary outputs | Boundary |
| --- | --- | --- | --- |
| Scenario Engine | Drives the deterministic DrainGuard timeline with manual step controls. | Scenario step events, replay state, demo control state. | Does not classify incidents or allocate resources. |
| Signal Ingestion And Normalization | Converts synthetic and optional real inputs into normalized signal records. | Normalized signals, source quality notes, data-quality flags. | Does not make final crisis decisions. |
| Antigravity Agent Orchestration | Coordinates the six CIRO agents and records observe, reason, decide, act, evaluate, and adapt traces. | Agent outputs, trace timeline, state deltas. | Does not own UI state directly. |
| Incident State Store | Holds canonical scenario state for incidents, hypotheses, resources, alerts, messages, simulations, and action ledger. | Current state snapshots and historical transitions. | Demo state only, not production persistence. |
| Confidence And Severity Scoring | Provides explainable scenario decision-support scoring for hypotheses and incidents. | Score bands, factors, evidence summaries. | Exact field contracts belong in `planning/supporting/data_contracts.md`. |
| Resource Allocation | Compares candidate plans and selects a bounded response plan. | Candidate plan comparison, selected allocation, reallocation. | Uses the fixed demo resource pool only. |
| Simulation And Baseline Comparison | Produces before/after estimates and same-input baseline comparison. | Simulation snapshots, metric deltas, baseline table. | Estimates only, not real-world prediction. |
| Action Ledger | Tracks proposed, approved, simulated, updated, and retracted actions. | Action history linked to incidents, traces, messages, and metrics. | Does not dispatch real resources. |
| Notification And Alert Drafting | Generates stakeholder messages and staged public alert drafts. | Draft messages, updated messages, retractions, approval states. | Simulated drafts only, never real alert delivery. |
| Mobile Responder App | Gives the responder assignments, incident context, verification forms, status updates, and relevant message awareness. | Status updates, verification reports, responder-facing action state. | Not a citizen app or passive dashboard. |
| Operations Dashboard | Shows full operations visibility for the selected DrainGuard scenario. | Operations, decisions, evidence, trace, baseline, degraded-mode views. | No citywide production capabilities. |
| Trace And Evidence Logger | Captures structured Antigravity and system evidence for demo, README, and backup recording. | Exportable trace/evidence timeline. | Does not replace live behavior unless clearly labeled as captured evidence. |
| Optional Real Weather Adapter | Adds live weather context if stable. | Auxiliary weather observation and adapter status. | Never blocks or drives the main demo path. |

## 3. User Roles

Direct users:

- Field responder: primary mobile user. Receives tasks, travels to scene, verifies uncertainty, submits status, and triggers replanning.
- Command coordinator: primary dashboard user. Monitors scenario state, reviews agent decisions, approves simulated alert drafts, and observes evidence.

Simulated stakeholders:

- Public: receives staged alert drafts in the simulation only.
- Traffic police: receives routing or congestion guidance drafts.
- Rescue or field teams: receive simulated dispatch and task context.
- Health or hospital contact: receives heat emergency preparation guidance.
- Water utility: receives repair escalation after water-main evidence strengthens.
- Command center or media summary recipient: receives concise operational summaries.

Non-users:

- There is no public citizen app.
- There is no real dispatcher authority.
- There is no real social media user, patient, household, hospital operator, or utility asset manager.

## 4. System Boundaries

DrainGuard CIRO runs as a bounded hackathon prototype.

In scope:

- One deterministic scenario centered on Islamabad G-10 and one synthetic nearby heat zone.
- Two primary incidents: G-10 water accumulation and heat emergency.
- Water-main burst as a competing hypothesis for the G-10 water accumulation incident.
- Five practical signal streams: citizen/social, weather, traffic, field/utility, and vulnerability/drain-risk/resource inventory.
- Mobile responder workflow, operations dashboard, scenario engine, Antigravity orchestration, trace evidence, simulation, and baseline comparison.

Out of scope:

- Production citywide crisis operations.
- Real emergency dispatch.
- Real public alert delivery.
- Real social media scraping.
- Personal data collection.
- Full citizen app.
- Full hospital, utility, or traffic platform.
- Multi-city support.
- Heavy ML training, full GIS routing, or PINN/flood prediction model.
- Arbitrary incident creation or all-hazards dashboard expansion.

Runtime boundary:

- The state store is the canonical source of truth for the current scenario run.
- Mobile and dashboard consume the same scenario state.
- Scenario events and mobile verification updates enter through controlled interfaces.
- Antigravity agent outputs update state only through the orchestration boundary.
- Optional adapters can annotate state but must not make the demo dependent on live APIs.

## 5. Mobile Responder App Architecture

The mobile app is a responder pocket command tool. Its architecture centers on assignment, verification, and replanning.

Core mobile surfaces:

- Assignment feed: active responder tasks, urgency, lifecycle state, and degraded-mode notices.
- Incident detail: location, classification, competing hypotheses, confidence, severity, assigned resources, and current action.
- Verification task: agent-generated reason for verification and targeted form questions.
- Status update flow: assigned, en route, on scene, submitted, unable to verify, delayed, accepted, and needs follow-up.
- Message awareness: responder-relevant stakeholder drafts and safety notes.
- Recovery confirmation: visible result after the submitted report changes classification, resources, alerts, and traces.

Mobile inputs:

- Responder status updates.
- Structured field verification.
- Responder confidence and report completeness.
- Simulated photo metadata indicator.
- Notes about water depth, water source, pipe leakage, and road blockage.

Mobile outputs:

- A high-credibility field signal when report quality is sufficient.
- Replanning trigger for Classification, Resource Allocation, Communication, and Recovery agents.
- Trace events for task creation, status changes, verification submission, report quality, and adaptation.

Mobile boundaries:

- The mobile app does not create arbitrary incidents.
- The mobile app does not send real public alerts.
- The mobile app does not replace the command coordinator.
- The mobile app must remain central enough that the recovery moment cannot be fully demonstrated without it.

## 6. Full Operations Dashboard Architecture, Bounded To DrainGuard Scenario Only

The operations dashboard provides full visibility into the selected scenario. It is not a generic city operations product.

The dashboard should be grouped into no more than three demo views:

- Operations view: zone map or zone strip, incident timeline, lifecycle states, resource pool, active assignments, and degraded-mode banners.
- Decisions view: competing hypotheses, confidence and severity explanation, candidate allocation plans, selected allocation, alert sequence, stakeholder drafts, and action ledger.
- Evidence view: before/after simulation, same-input baseline comparison, Antigravity trace timeline, robustness evidence, and export-ready evidence state.

Dashboard controls:

- Start scenario.
- Advance next deterministic scenario step.
- Trigger heat emergency step if not already reached.
- Trigger field/utility contradiction step.
- Trigger stale traffic degraded-mode step.
- Approve simulated alert drafts.
- Show baseline comparison.
- Backup/replay only: replay captured mobile verification result if screen mirroring fails.

Dashboard boundaries:

- Read-mostly except demo controls and simulated alert approval.
- No citywide search.
- No arbitrary incident creation.
- No real dispatch.
- No real public alert sending.
- No production user management or permissions.
- No all-hazards modules outside the DrainGuard story.

The dashboard must make mobile-triggered recovery visible, but it must not steal causal ownership from the responder app.

In the main demo, verification submission must originate from the mobile app. The dashboard replay control is only for backup evidence and must be labeled as captured/replayed mobile verification if used.

## 7. Scenario Engine Architecture

The scenario engine is the deterministic backbone of the prototype. It creates a repeatable live-feeling sequence while keeping demo recording reliable.

Responsibilities:

- Maintain a scenario run id and ordered scenario step ids.
- Emit timeline events for the five selected signal streams.
- Support manual step controls for rehearsal and recording.
- Provide replay behavior for backup demo evidence.
- Keep all synthetic data labeled.
- Trigger degraded-mode and baseline comparison moments.

Minimum timeline responsibilities:

- Early G-10 citizen/social water reports.
- Weather rainfall support.
- Traffic congestion anomaly.
- Early low-confidence heat signal.
- Heat corroboration through heat index and synthetic vulnerability.
- Utility or field contradiction suggesting water-main burst.
- Mobile verification task creation.
- Mobile verification submission.
- Reclassification and recovery.
- Stale or unavailable traffic data.
- Final simulation and baseline comparison.

Boundaries:

- The scenario engine emits inputs; it does not pretend to be the agent layer.
- It can use static fixtures, but each fixture must become traceable through scenario step ids.
- It must support a complete demo without live APIs.

## 8. Signal Ingestion Architecture

Signal ingestion converts raw scenario events and optional adapter outputs into normalized decision inputs.

Signal streams:

- Citizen/social reports: synthetic posts, no real identities.
- Weather feed: rainfall and heat index, mock by default, optional real weather as auxiliary.
- Traffic feed: mock congestion and road context, including stale/unavailable mode.
- Field responder or utility report: contradiction and verification evidence.
- Vulnerability/drain-risk/resource inventory: aggregate synthetic context for risk and allocation.

The early heat clinic/call fixture is encoded within the citizen/social stream as a structured subtype, not as a new top-level stream. Its normalized signal should use `source = citizen_social`, `sourceLabel = Synthetic clinic/call report`, and `payload.signalSubtype = clinic_call`.

Ingestion responsibilities:

- Mark every signal as synthetic, mock, optional real, stale, duplicate, low-confidence, or missing where relevant.
- Assign source credibility and freshness indicators.
- Track location confidence without claiming exact real-world authority.
- Deduplicate repeated citizen/social signals and flag suspicious or rumor-like bursts using lightweight data-quality fields.
- Preserve contradictory evidence instead of overwriting it.
- Forward normalized signals to the Signal Fusion Agent and state store.

Boundaries:

- No real social media scraping.
- No personal data.
- No exact contract fields in this document.
- The Data Contracts Agent owns final schemas, required fields, and validation details.

## 9. Antigravity / Agent Orchestration Architecture

Google Antigravity coordinates six focused agents. Each major decision must leave structured trace evidence.

LLM-backed execution boundary:

- The production/demo evidence path must use real Google Antigravity / Gemini-backed LLM agent execution, or a clearly labeled captured replay of a real prior Antigravity/Gemini-backed run.
- Deterministic helpers own scenario playback, schema validation, score arithmetic, metric calculations, and UI rendering. They do not own classification reasoning, allocation trade-off explanation, alert sequencing rationale, recovery interpretation, baseline fairness interpretation, or simulation assumption review.
- Test-only adapters and hardcoded outputs are allowed only for automated tests and local validation. They must not write final trace exports, final `AgentRun` evidence, README claims, screenshots, or demo narration that imply live/captured LLM-backed Antigravity work.
- If neither live LLM-backed execution nor real captured replay is available, affected evidence stays blocked unless the user explicitly approves a reduced-evidence path in `evidence/demo/reduced_evidence_approval.md`.

Agent responsibilities:

- Signal Fusion Agent: clusters signals, handles duplicates, flags missing or low-confidence location, and creates incident candidates.
- Classification and Confidence Agent: maintains flood and water-main hypotheses, heat confidence, evidence for/against, and verification need.
- Severity and Evolution Agent: estimates severity, affected population/radius, expected duration, peak risk, likely evolution, and before/after impact assumptions.
- Resource Allocation Agent: compares candidate plans, explains trade-offs, selects allocations, reviews selected-plan simulation assumptions, and reallocates after verification.
- Communication and Alert Sequencing Agent: drafts stakeholder messages, stages alert drafts, estimates side-effect risk, and updates/retracts messages.
- Verification, Recovery, and Robustness Agent: creates mobile verification tasks, evaluates reports, reclassifies, handles stale/missing/duplicate data, coordinates fallback behavior, and owns post-recovery simulation/baseline contrast.

Decision provenance labels:

- Antigravity-generated: classification, confidence explanation, allocation choice, alert sequencing rationale, recovery rationale, fallback rationale, simulation assumption review, baseline fairness interpretation.
- Deterministic helper calculation: metric deltas, scoring arithmetic, baseline metric computation, data freshness checks. Deterministic helpers may compute arithmetic for simulation and baseline tables, but they do not own the agentic interpretation.
- Static scenario fixture: synthetic posts, zones, resource inventory, vulnerability/drain-risk assumptions, scheduled scenario events.
- Human demo control: advancing scenario steps, approving simulated alerts, choosing to reveal baseline comparison.

Trace requirements:

- Each major transition must create at least one observe, reason, decide, act, evaluate, or adapt trace event.
- Trace events must link to scenario steps, AgentRun ids, AgentOutput ids, affected incidents, state deltas, tool-call references, and action ledger entries where relevant.
- AgentRun records must carry raw or captured Antigravity trace references, run status, input/output object refs, duration, call count, optional API count, estimated cost, and measured/estimated/assumed labels for README evidence.
- `simulation` and `baseline` AgentOutputs must link the responsible Antigravity run to the deterministic helper metrics, assumption review, action ledger entries, and evidence records.
- Antigravity-generated runs that change visible state must include at least one tool/action reference or an explicit no-tool-call reason.
- Backup demo traces may be replayed only if clearly described as captured evidence from a previous scenario run.

## 10. Incident Lifecycle

DrainGuard uses the compact operational lifecycle selected in `context.md` and `planning/blueprint.md`.

Lifecycle states:

- Detected: enough signals exist to create a candidate incident.
- Classified: the system has a crisis type or competing hypotheses with confidence.
- Action proposed: resources, alerts, messages, or verification tasks have been drafted.
- Dispatched: simulated resources or responder tasks have been assigned.
- Awaiting verification: a mobile responder task is active.
- Verified: field evidence has been submitted and accepted or reviewed.
- Reclassified or confirmed: cause has changed or strengthened.
- Recovering: corrections, message updates, and resource changes are in progress.
- Resolved: final trace and metrics are complete for the scenario.

State transition rules:

- The G-10 water incident can hold multiple hypotheses during Classified, Action proposed, Dispatched, Awaiting verification, and Verified states.
- The heat emergency is a separate active incident once corroborating heat and vulnerability evidence crosses the scenario threshold.
- Verification must precede reclassification or confirmation for the strongest water-main recovery path.
- Recovery is not complete until action ledger, resources, alerts, messages, simulations, and traces have updated.

## 11. Action Ledger Lifecycle

The action ledger is the operational memory of the prototype. It shows what the system proposed, approved, simulated, updated, or retracted.

Action lifecycle:

- Proposed: an agent recommends an operational action.
- Pending approval: the action needs human approval in the simulation, usually public alert release.
- Approved for simulation: a command coordinator approves simulated release or execution.
- Simulated: the action is reflected in state and before/after metrics.
- Updated: new evidence changes the action scope, target, wording, or resource assignment.
- Retracted or released: the action is withdrawn, narrowed, or the resource is freed.
- Archived: the action remains visible as evidence after the scenario resolves.

Minimum action types:

- Traffic reroute.
- Responder dispatch.
- Hospital or health preparation.
- Utility ticket.
- Public alert draft.
- Resource release.
- Resource reallocation.
- Alert correction.
- Verification task.
- Degraded-mode fallback.

Ledger requirements:

- Allowed statuses include `proposed`, `pending_approval`, `approved_for_simulation`, `simulated`, `updated`, `retracted`, `released`, and `archived`.
- Each action links to its triggering signal or agent decision.
- Each action links to an incident, affected stakeholder, related message, simulation delta, and trace event when applicable.
- Recovery evidence must show ledger entries for correction or retraction, reallocation where applicable, simulated release or non-release status, actor, timestamp, source agent, and supporting evidence refs.
- Dashboard shows the compact ledger.
- Mobile shows only responder-relevant actions.
- No ledger entry represents a real-world dispatch or alert.

## 12. Resource Allocation Workflow

The allocator uses the fixed demo resource pool:

- 2 rescue teams.
- 2 ambulances or medical outreach units.
- 2 traffic police units.
- 1 utility repair crew.
- 1 water tanker or cooling support unit.

Workflow:

- Gather current incident confidence, severity, vulnerability, travel/road assumptions, resource availability, and data quality.
- Generate 2-3 candidate plans.
- Compare flood-heavy, balanced, and verification-aware or heat-protective options.
- Score each plan using expected impact reduction, response time, vulnerability coverage, scarcity, confidence risk, alert side-effect risk, and road-access assumptions.
- Select a plan and explain why it is better for this scenario.
- Write selected assignments to the state store and action ledger.
- Reallocate after mobile verification confirms or strengthens the water-main hypothesis.

Required behavior:

- The chosen plan must avoid sending every useful resource to the visually dramatic water incident by default.
- The heat emergency must receive meaningful coverage.
- After water-main verification, at least one flood-oriented resource must be released or reassigned if life-safety risk drops.
- The utility repair crew becomes primary for confirmed or likely water-main burst.
- Traffic police may remain if road impact continues.

## 13. Field Verification And Replanning Workflow

Field verification is the key mobile-to-agent feedback loop.

Workflow:

- Conflicting evidence appears: flood remains plausible, but field/utility evidence suggests water-main burst.
- Verification, Recovery, and Robustness Agent creates a targeted verification task.
- Mobile responder receives the task with incident context and the reason verification is needed.
- Responder updates status through assigned, en route, on scene, and submitted or exception states.
- Responder submits structured observations and report quality indicators.
- Ingestion treats accepted verification as a high-credibility field signal.
- Classification and Confidence Agent updates flood and water-main hypothesis scores.
- Severity and Evolution Agent revises impact assumptions if the cause changes.
- Resource Allocation Agent releases, reassigns, or confirms resources.
- Communication and Alert Sequencing Agent updates public, utility, traffic, command, and responder messages.
- Action ledger and trace timeline record the full adaptation.

If verification is delayed, unable, incomplete, or contradictory:

- Confidence remains limited.
- The system avoids overconfident reclassification.
- Command sees escalation guidance.
- Alert sequencing stays conservative.

## 14. Public Alert Sequencing Workflow

Public alerts are simulated drafts with human approval.

Workflow:

- Communication and Alert Sequencing Agent receives incident classification, severity, zone risk, road capacity, congestion, and stakeholder context.
- The agent compares all-at-once broadcast against staged zone messaging.
- High-risk zones receive urgent guidance first.
- Lower-risk zones receive delayed or softer travel guidance if immediate broadcast would worsen congestion.
- Command coordinator reviews the sequence and approves simulated release if needed.
- Alert drafts update when water-main evidence strengthens.
- Recovery wording retracts or narrows the flood framing after verification.
- Heat drafts emphasize cooling, hydration, medical outreach, and avoiding unnecessary travel.

Safety rule:

- The system must never suppress or delay imminent life-safety warnings in the simulation.
- Sequencing may delay only lower-risk guidance, corridor routing instructions, correction updates, or non-urgent advisory messages.
- All public alert UI must say "Simulated draft, not sent."

## 15. False-Positive Flood Classification Recovery Workflow

The water accumulation incident is real in the scenario. The corrected item is the initial flood hypothesis and its associated alert/resource plan. False-positive flood classification recovery is a full workflow, not a label change.

Workflow:

- The system initially classifies the G-10 incident as probable urban flooding while preserving water-main burst as a competing hypothesis.
- New utility or field evidence strengthens water-main possibility.
- Mobile verification confirms pipe leakage or source evidence with sufficient report quality.
- Classification shifts from probable flood toward likely or confirmed water-main burst.
- Flood confidence drops and water-main confidence rises.
- Public flood alert draft is narrowed, updated, or retracted.
- Utility repair message is generated or updated.
- Unnecessary rescue resources are released or reassigned.
- Traffic measures remain if road impact persists.
- Dashboard and mobile show the recovery state.
- Trace timeline explains evidence shift and operational consequences.

Recovery language must frame the correction as adaptation to better evidence, not as careless failure.

## 16. Heat Emergency Workflow

The heat emergency is compact but real. It must influence allocation, alerts, messages, simulation, and evidence.

Workflow:

- A clinic/call fixture encoded as `citizen_social` with `payload.signalSubtype = clinic_call` creates early low-confidence heat concern.
- Heat index and synthetic aggregate vulnerability corroborate the signal.
- Heat incident becomes active once scenario confidence and severity thresholds are crossed.
- Severity and Evolution estimates affected population, peak risk, likely duration, and medical risk.
- Resource Allocation protects at least one relevant resource for heat response.
- Communication drafts health/hospital preparation, public heat safety guidance, and command summary.
- Simulation shows at least one heat outcome metric, such as vulnerable-population coverage, time to medical/water outreach, or heat severity reduction estimate.
- Trace records low-confidence detection, corroboration, escalation, allocation, and outcome.

Boundaries:

- No real personal vulnerability data.
- No full heatwave management module.
- No third incident added to make heat look more important.

## 17. Water-Main Burst Workflow

Water-main burst is a competing hypothesis for the same G-10 water accumulation incident.

Workflow:

- Initial citizen, rainfall, and traffic signals support probable flood.
- The UI shows that water accumulation is real while cause remains uncertain.
- Utility or field signal introduces pipe-leakage evidence.
- The system requests field verification instead of silently overwriting the flood hypothesis.
- Mobile verification supplies high-credibility evidence.
- Water-main confidence rises; flood confidence drops.
- Utility repair crew becomes the primary response.
- Rescue resources are released if life-safety risk drops.
- Traffic police may remain if road impact persists.
- Public and stakeholder messages are corrected.

Confidence bands:

- Possible: below 50.
- Probable: 50-74.
- Likely: 75-89.
- Confirmed: 90 or higher.

These bands are demo decision-support bands and not scientific probability claims. Exact scoring factors and contract fields belong in `planning/supporting/data_contracts.md`.

## 18. Robustness / Degraded-Mode Workflow

The featured degraded-mode case is stale or unavailable traffic data.

Workflow:

- Traffic feed becomes stale or unavailable.
- Signal ingestion marks traffic data quality as degraded.
- Verification, Recovery, and Robustness Agent evaluates fallback options.
- System falls back to cached traffic, field reports, and conservative routing assumptions.
- Confidence and alert sequencing are adjusted where traffic quality affects decisions.
- Mobile and dashboard show degraded-mode notices.
- Trace timeline records data-quality detection, fallback decision, and state impact.

Secondary robustness cases:

- Duplicate citizen/social signals are deduplicated or downweighted.
- Missing or low-confidence location is flagged and avoids overconfident classification.
- Rate-limit or optional API unavailability triggers cached or manual fallback guidance.
- Conflicting reports trigger verification or escalation rather than silent overwrite.

Robustness evidence must be trace-backed or screenshot-backed. README-only claims are not enough.

## 19. Baseline Comparison Workflow

The baseline comparison proves why the agentic architecture matters.

Baseline constraints:

- Baseline and DrainGuard use the same scenario inputs, resource pool, zone model, and metric definitions.
- Baseline is simple and fair, not absurd.
- Same-input means same data availability, not the same automation capability.
- Both systems receive the field verification signal at `step_008_mobile_verification`; DrainGuard replans immediately, while the baseline logs the signal and waits for a simulated manual review delay.
- The 45-minute baseline correction time is an assumed scenario delay, not a measured real-world claim.

Baseline behavior:

- If flood signals exceed a threshold, send all flood-oriented resources to G-10.
- Broadcast alert to all zones.
- Delay or underweight heat vulnerability.
- Ignore water-main contradiction until manual correction.
- Avoid automatic replanning after field verification.
- Treat stale traffic as missing without conservative alert adjustment.

DrainGuard behavior:

- Weighs credibility and contradiction.
- Maintains competing hypotheses.
- Splits resources using severity, vulnerability, and confidence.
- Stages alerts to reduce side effects.
- Sends targeted verification task.
- Reallocates after verification.
- Handles degraded traffic data.

Required comparison metrics:

- Estimated response time.
- Congestion index.
- Resource utilization.
- Heat vulnerability coverage.
- Alert side-effect risk.
- Correction time.

The comparison appears in the dashboard and README evidence package. Antigravity owns the baseline interpretation and fairness explanation; deterministic helpers compute the comparison metrics and must be linked back to the responsible `AgentRun`, `AgentOutput`, and trace event.

## 20. Simulation Workflow

Simulation is compact, scenario-bound, and clearly labeled as estimated.

Workflow:

- Capture before-response state.
- Use Antigravity to choose or review the selected response action or baseline action being simulated.
- Compute estimated after-response state.
- Record response time, congestion, affected population/radius, severity, resource utilization, alert side-effect risk, and correction time where relevant.
- Link metric changes to action ledger entries.
- Link simulation assumptions and deterministic metric calculations to `AgentRun`, `AgentOutput`, and `AgentTraceEvent`.
- Display before/after results in dashboard evidence view.
- Show responder-relevant impact in mobile only where it supports the task.

Simulation boundaries:

- No real predictive model claims.
- No full traffic or hydrology model.
- No scientific flood forecasting.
- No outcome claims without synthetic/estimated labeling.

Simulation must include at least one heat outcome metric and one recovery/correction metric.

## 21. State Model Overview

The state model is scenario-run centered. The state store owns the canonical current state and historical transitions for the demo.

State slices:

- Scenario run and current step.
- Signals and signal quality.
- Incidents and lifecycle history.
- Hypotheses for the G-10 water incident.
- Heat incident state.
- Resource inventory and assignments.
- Candidate allocation plans and selected plan.
- Alert drafts and approval states.
- Stakeholder messages.
- Mobile tasks and verification reports.
- Action ledger.
- Simulation and baseline snapshots.
- Data-quality and degraded-mode state.
- Antigravity agent runs and trace timeline.
- Evidence export metadata.

State rules:

- State changes must be append-friendly so the demo can show how decisions changed over time.
- Current state is derived from scenario events, agent outputs, mobile updates, and human demo controls.
- Mobile and dashboard read from the same canonical state.
- Each important state change should link to a scenario step and trace event.
- Exact object schemas are intentionally left to `planning/supporting/data_contracts.md`.

Runtime state and transport decision:

- Canonical state is memory-backed for the live hackathon demo, with exportable JSON snapshots for traces, run summaries, screenshots, and backup replay evidence.
- Scenario engine, mobile, dashboard, and Antigravity orchestration communicate through typed scenario events and state deltas using the shared contracts in `planning/supporting/data_contracts.md`.
- The state-update layer is the only boundary allowed to apply classifications, resource changes, alert changes, message changes, simulation changes, and trace links.
- Mobile may write only `ResponderStatusUpdate` and `FieldVerificationReport` data.
- Dashboard may write only scenario control events and simulated alert approvals.
- Every accepted write creates or references a `ScenarioTimelineEvent`; Antigravity-generated or evidence-relevant writes also reference `AgentRun`, `AgentOutput`, and `AgentTraceEvent`.
- Replay mode reads exported snapshots and must label replayed evidence as captured from a prior scenario run.

## 22. Integration Boundaries

Integration boundaries keep the prototype understandable and prevent scope creep.

Mobile app boundary:

- Reads scenario state and writes responder status updates or verification reports only.
- Does not directly mutate classification, resources, or alerts.

Dashboard boundary:

- Reads scenario state, shows operations and evidence, and writes only demo controls or simulated alert approvals.
- Does not create production incidents or real actions.

Scenario engine boundary:

- Emits deterministic scenario inputs and accepts manual step controls.
- Does not make agentic decisions.

Antigravity orchestration boundary:

- Receives normalized signals and relevant state.
- Produces AgentRun records, AgentOutput records, and judge-readable trace events.
- State changes pass through controlled state-update logic.

Optional real weather boundary:

- Adds auxiliary weather context.
- Can fail without breaking the main demo.
- Must be labeled if live data is used.

External system boundary:

- No real emergency systems, SMS gateways, social media scraping, hospital systems, utility systems, or traffic authority integrations.

Shared contract boundary:

- Mobile, dashboard, scenario engine, agents, and state store should share the same TypeScript contract definitions once `planning/supporting/data_contracts.md` is created.
- This architecture defines boundaries and workflows only, not exact schemas.

## 23. What Is Mocked Vs Real

Mocked or synthetic:

- Citizen/social posts.
- Traffic feed and stale traffic failure.
- Most weather timeline data.
- Vulnerability, drain-risk, zone, road-capacity, and population assumptions.
- Resource inventory and travel assumptions.
- Field/utility contradiction signal.
- Public alert delivery.
- Stakeholder notifications.
- Before/after simulation metrics.
- Baseline scenario run.
- Dashboard command authority.

Real in the prototype:

- Mobile responder workflow.
- Dashboard scenario visibility.
- Scenario step progression.
- Antigravity orchestration if available during the run.
- Structured trace capture from agent decisions or captured scenario runs.
- State transitions, action ledger, alert draft lifecycle, and displayed simulation outputs.

Optional real:

- Weather adapter for auxiliary live weather context.

Never real:

- Emergency dispatch.
- Public alert sending.
- Social media scraping.
- Personal data collection.
- Production decision authority.

## 24. What Must Be Visible In The Demo

The demo must visibly show:

- Synthetic data label.
- Multi-source G-10 water signals.
- Signal fusion and confidence formation.
- Flood and water-main as competing hypotheses.
- Heat emergency as a second active incident, not only background text.
- Composite severity and likely evolution.
- Constrained resource pool.
- Candidate allocation comparison and selected plan.
- Public alert sequencing draft with "Simulated draft, not sent."
- Mobile responder receiving an agent-generated verification task.
- Mobile status update and verification submission.
- Reclassification or confirmation of water-main burst.
- Resource release or reassignment after verification.
- Updated or retracted flood alert draft.
- Utility repair message.
- Stale traffic degraded-mode notice and fallback.
- Before/after simulation metrics.
- Same-input baseline comparison.
- Structured Antigravity trace timeline.
- Action ledger entries for proposed, simulated, updated, and retracted actions.

Mobile visibility requirement:

- The recovery moment must be impossible to explain fully without the mobile responder action.

Dashboard visibility requirement:

- The dashboard must show complete scenario evidence without implying citywide production authority.

## 25. Architecture Risks And Mitigations

| Risk | Why it matters | Mitigation |
| --- | --- | --- |
| Dashboard scope creep | Full operations dashboard can drift into citywide platform. | Restrict dashboard to Operations, Decisions, and Evidence views for this scenario only. |
| Mobile app becomes secondary | Mobile is mandatory and central to DrainGuard. | Make verification submission the causal trigger for recovery and replanning. |
| Antigravity appears superficial | Judges need visible agentic reasoning. | Require trace events for classification, allocation, alerts, verification, recovery, and degraded mode. |
| Mock data feels fake | Synthetic data is allowed but must feel realistic. | Use deterministic but realistic signals and label all assumptions clearly. |
| Data-contract drift | Mobile, dashboard, and agents may invent incompatible shapes later. | Data Contracts Agent must define shared contracts before implementation planning. |
| Optional API instability | Live weather can break demo timing. | Keep optional weather auxiliary and preserve deterministic mock backbone. |
| Baseline seems unfair | A strawman baseline weakens credibility. | Use same inputs and a plausible rule-based baseline. |
| Alert sequencing seems unsafe | Delaying alerts can be misread. | Human approval, simulated labels, and safety override for imminent life-safety warnings. |
| Recovery looks like a simple label swap | CIRO requires operational adaptation. | Update resources, messages, action ledger, simulation, and traces after verification. |
| Demo overload | Too many surfaces can exceed 5 minutes. | Keep the story centered on mobile verification, allocation trade-off, recovery, baseline, and traces. |

## 26. Architecture Definition Of Done

This architecture is done when:

- DrainGuard CIRO remains fixed to Challenge 3 CIRO.
- Mobile responder app is defined as the central operational loop.
- Full operations dashboard is defined and bounded to the selected scenario only.
- Product modules and system boundaries are explicit.
- Scenario engine, signal ingestion, Antigravity orchestration, state store, simulation, action ledger, mobile app, dashboard, and trace logger have clear responsibilities.
- Incident, action ledger, resource allocation, verification, alert sequencing, false-positive flood classification recovery, heat, water-main, degraded-mode, baseline, and simulation workflows are defined.
- Integration boundaries say what can and cannot mutate state.
- Mocked, real, optional real, and never-real parts are clearly separated.
- Demo-visible requirements are explicit.
- Architecture risks and mitigations are recorded.
- No code is written.
- No phase plan is created.
- No existing files are modified.
- Exact data schemas remain reserved for `planning/supporting/data_contracts.md`.
