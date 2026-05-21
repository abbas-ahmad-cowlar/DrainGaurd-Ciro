# DrainGuard CIRO Context

Last updated: 2026-05-17

This file is the clean source-context synthesis for execution agents. It is synthesized only from `hakathon.md`, `drainguard-ciro.md`, and `decisions.md`, which are archived under `archive/source-context/`.

Do not treat this file as a replacement for `planning/blueprint.md`, phase plans, or support documents. It gives the locked project context that execution agents should read before implementation-specific planning files.

## 1. Project Name

**DrainGuard CIRO**

One-line summary: DrainGuard CIRO is a mobile-first crisis intelligence and response system for a focused urban emergency scenario involving possible flooding, a competing water-main burst hypothesis, a simultaneous heat emergency, constrained resource allocation, staged alert drafts, field verification, recovery, and fallback behavior.

## 2. Hackathon Challenge And Deadline Context

- Hackathon: #AISeekho 2026 Google Antigravity Hackathon.
- Organizers/collaborators: InnoVista, Telenor Pakistan, Google for Developers, and Ministry of IT & Telecom.
- Challenge selection deadline: May 15, 2026.
- Abbas submitted the challenge selection form before the deadline.
- Final challenge submission deadline: May 20, 2026.
- Regional finals: May 25-26, 2026.
- The final submission form is expected separately from organizers.
- The solution must be an Agentic AI solution using Google Antigravity.
- Judges will look for evidence that the system observes, reasons, decides, acts, evaluates, and adapts.

## 3. Selected Challenge: CIRO

The selected challenge is **Challenge 3: Crisis Intelligence & Response Orchestrator (CIRO)**.

This selection is final and must not be changed. The official challenge-selection form stated that once a challenge selection is submitted, it cannot be changed.

CIRO asks for an agentic crisis system that fuses signals, detects emerging crises, predicts severity, allocates resources, coordinates stakeholders, simulates response actions, and recovers from false alarms or missed detections.

## 4. Selected Product: DrainGuard CIRO

The selected product direction is **DrainGuard CIRO**.

DrainGuard CIRO combines four chosen ideas:

- Urban flood vs water-main burst detection.
- Flood plus heat dual-crisis orchestration.
- Public Alert Sequencer.
- Responder Pocket Command App.

The product should feel like one polished crisis-response story, not four separate features.

## 5. Combined Idea Summary

DrainGuard CIRO is a mobile-first crisis intelligence and response system that:

- Detects possible urban flooding in Islamabad G-10.
- Distinguishes probable urban flood from a competing water-main burst hypothesis.
- Handles a simultaneous heat emergency in a synthetic vulnerable zone.
- Allocates limited resources across both incidents.
- Sequences public alert drafts to avoid congestion or panic.
- Uses a responder mobile app for field verification and replanning.
- Updates classification, resources, messages, alerts, and traces after field truth changes the plan.

Core story:

1. Citizen/social reports indicate water accumulation in G-10.
2. Weather and traffic support a flood possibility.
3. A field or utility report creates doubt: it may be a broken water main.
4. A heat emergency appears in a vulnerable synthetic zone.
5. The system allocates limited resources across both incidents.
6. The system drafts staged alerts instead of broadcasting blindly.
7. A mobile field responder verifies the water-main burst.
8. The system corrects the flood hypothesis, notifies utility, narrows or retracts flood alert drafts, releases or reassigns resources, and keeps heat support active.

## 6. Locked Product Scope

Locked scope:

- Build a focused scenario simulator with real agentic decisions.
- Use Islamabad G-10 plus a nearby anonymized synthetic vulnerable heat zone.
- Use two primary crisis incidents:
  - G-10 water accumulation with competing urban flood and water-main burst hypotheses.
  - A compact but real heat emergency.
- Make the mobile app a responder pocket command app.
- Include a full operations dashboard bounded to the selected DrainGuard scenario.
- Use deterministic mock streams as the reliable demo backbone.
- Allow optional real weather only as auxiliary context.

Strictly out of scope:

- Switching away from Challenge 3 CIRO.
- Replacing DrainGuard CIRO with another idea.
- Production citywide deployment.
- Real emergency dispatch.
- Real public alert sending.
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

## 7. Locked Decisions Summary

The following decisions are locked or selected and must not be reopened unless the user explicitly asks for a decision change:

- Product scope: focused scenario simulator with real agentic decisions.
- Demo location: Islamabad G-10 plus nearby synthetic vulnerable zone.
- Crisis story: flood vs water-main burst plus simultaneous heat emergency.
- Users: field responder plus command coordinator.
- Mobile role: responder pocket command app.
- Dashboard: full operations dashboard, bounded to the selected scenario only.
- Signal sources: five practical mock streams.
- Data strategy: deterministic mock streams plus optional real weather as auxiliary.
- AI roles: six focused Antigravity agents.
- Confidence: weighted evidence confidence model.
- Severity: composite severity score.
- Resources: rescue teams, medical outreach/ambulances, traffic police, utility repair crew, water tanker/cooling support.
- Allocation: candidate plan comparison.
- Public alerts: staged zone-based drafts with human approval.
- Field verification: agent-generated verification task sent to responder app.
- False-positive recovery: full correction workflow.
- Heat emergency: compact but real second incident.
- Water-main burst: competing hypothesis for the same water accumulation incident.
- Simulation metrics: compact before/after metric set.
- Stakeholders: public, traffic police, rescue/field responder, health/hospital, water utility, command center/media summary.
- Privacy: synthetic data only with safety guardrails.
- Robustness: traffic API failure or stale traffic feed as featured degraded mode.
- Baseline: rule-based baseline comparison.
- UX: calm operational crisis command style.
- Stack: Expo React Native mobile app plus compact React/Next.js operations dashboard.
- Demo story: single crisis timeline story.
- Deliverables: complete hackathon evidence package.
- Trace evidence: structured Antigravity trace timeline.
- Scenario control: deterministic timeline with manual step controls.
- Incident lifecycle: compact operational lifecycle.

## 8. Mobile App Centrality

The mobile app is mandatory and central. It must not be a decorative companion to a dashboard.

The mobile app user is the field responder, not a public citizen. It should support:

- Assignment feed.
- Incident detail.
- Agent-generated verification task.
- Responder status updates.
- Structured field verification report.
- Message review.
- Degraded-mode notices.
- Confirmation that submitted verification changed the response plan.

The strongest adaptation moment must depend on mobile: a responder submits verification that confirms or strongly supports water-main burst, and that action triggers reclassification, resource changes, alert correction, utility notification, and trace updates.

Dashboard evidence cannot replace this mobile loop.

## 9. Full Dashboard Boundary

The dashboard is selected as a full operations dashboard, but only for the selected DrainGuard scenario.

"Full operations dashboard" means full visibility over the selected demo scenario, not production citywide emergency management.

Allowed dashboard scope:

- Operations overview.
- G-10 and synthetic heat-zone visualization.
- Incident timeline and lifecycle states.
- Resource pool and selected allocation plan.
- Candidate allocation comparison.
- Alert sequencing and simulated approval state.
- Stakeholder message drafts.
- Before/after simulation metrics.
- Rule-based baseline comparison.
- Structured Antigravity trace timeline.
- Degraded-mode and data-quality banners.

Dashboard must not include:

- Citywide search.
- Arbitrary incident creation.
- Real dispatch controls.
- Real public alert sending.
- User management.
- Full GIS routing editor.
- Extra crisis modules.
- Production authority workflows.

## 10. Signal Sources

DrainGuard CIRO uses five practical signal streams:

- Citizen/social reports.
- Weather feed for rainfall and heat index.
- Traffic congestion feed.
- Field responder or utility report.
- Vulnerability, drain-risk, and resource inventory data.

The demo may use synthetic/mock streams. Optional real weather may be added only as auxiliary context and must not drive or destabilize the scripted demo.

## 11. AI/Agent Responsibilities

Google Antigravity must be central to orchestration. It should coordinate six focused agents:

LLM-backed execution requirement:

- Final agentic evidence must come from real Google Antigravity / Gemini-backed LLM agent execution, or from a clearly labeled captured replay of a real prior Antigravity/Gemini-backed run.
- Deterministic code may calculate metrics, play the synthetic scenario, validate schemas, and render UI, but it must not replace the LLM-backed agent reasoning layer.
- Test-only adapters, hardcoded agent payloads, fixture outputs, or deterministic helper outputs may be used for automated tests only. They must not be exported as final Antigravity evidence, narrated as live agent work, or used to mark agentic requirements complete.
- If live execution or captured replay is unavailable, the limitation must be recorded in `evidence/demo/reduced_evidence_approval.md` with explicit user approval before any affected demo, README, trace, screenshot, or verification-matrix claim is marked ready.

- Signal Fusion Agent: clusters and interprets incoming signals.
- Classification and Confidence Agent: maintains flood, water-main, and heat hypotheses with confidence explanations.
- Severity and Evolution Agent: estimates severity, affected population/radius, duration, peak risk, and likely evolution.
- Resource Allocation Agent: compares candidate allocation plans and explains trade-offs.
- Communication and Alert Sequencing Agent: drafts stakeholder messages and staged public alerts.
- Verification, Recovery, and Robustness Agent: creates verification tasks, evaluates field reports, triggers recovery, and handles degraded or conflicting data.

Trace evidence must show signal interpretation, confidence scoring, crisis classification, priority ranking, resource trade-offs, action execution, recovery, and fallback behavior.

## 12. Data, Mock, And Real API Assumptions

Use deterministic synthetic data as the reliable demo backbone.

Allowed:

- Synthetic citizen/social posts.
- Mock weather timeline.
- Mock traffic congestion.
- Mock field/utility report.
- Synthetic vulnerability and drain-risk profiles.
- Synthetic resource inventory.
- Optional real weather as auxiliary context only.

Not allowed:

- Real social media scraping.
- Real personal data.
- Real public alert delivery.
- Real emergency dispatch.
- Real hospital, utility, traffic authority, or citizen identity integrations.

All synthetic data must be clearly labeled. Any optional real weather must be labeled auxiliary and removable.

## 13. Demo Scenario Summary

The final demo should be a single crisis timeline, not a feature tour:

1. Mobile responder context opens first.
2. G-10 water reports appear.
3. Rainfall and traffic make urban flood probable.
4. A heat signal escalates in a synthetic vulnerable zone.
5. The resource allocator compares candidate plans and protects heat response while still addressing G-10.
6. Alert Sequencer drafts staged public alerts for human approval.
7. Utility or field evidence raises the water-main burst hypothesis.
8. The mobile responder receives a targeted verification task.
9. The responder verifies shallow localized water and visible pipe leakage.
10. The system reclassifies the G-10 incident toward likely or confirmed water-main burst.
11. Flood alert wording is narrowed or retracted.
12. Utility is notified, rescue is released or reassigned, traffic support remains if road impact continues, and heat support stays protected.
13. Traffic feed becomes stale, and the system uses cached traffic plus field reports.
14. Evidence view shows before/after metrics, baseline comparison, and Antigravity traces.

Target demo length: 3-5 minutes.

## 14. Mandatory Deliverables

Required or treated as required for planning:

- Working prototype.
- Mobile app.
- Full scenario-bounded operations dashboard.
- 3-5 minute demo video.
- 2-3 minute Antigravity usage recording unless final form proves it is not required.
- Antigravity traces/logs.
- README/documentation.
- Architecture explanation.
- Data stream schemas.
- Antigravity usage explanation.
- APIs/tools and setup steps.
- Assumptions.
- Privacy/safety note.
- Cost, latency, and scalability notes.
- Baseline comparison.
- Robustness evidence.
- Limitations.
- Demo backup path.

## 15. Judging Criteria

General judging criteria from hackathon materials:

- Google Antigravity Integration: 25%.
- Agentic Reasoning and Workflow: 20%.
- Problem Understanding and Decision Quality: 20%.
- Action Simulation and Outcome: 15%.
- Technical Implementation: 10%.
- Innovation, UX, and Demo Clarity: 10%.

Challenge 3 specific criteria:

- Antigravity integration: 20%.
- Crisis detection and severity analysis: 25%.
- Resource optimization and multi-crisis coordination: 20%.
- Impact simulation and stakeholder coordination: 15%.
- Robustness, scalability, cost, and latency: 10%.
- Innovation and UX: 10%.

For planning and execution, prioritize the Challenge 3 specific rubric while still satisfying the general submission expectations.

## 16. Privacy And Synthetic-Data Rules

Privacy and safety rules are locked:

- Use synthetic data only for citizen/social reports, vulnerability data, resource inventory, traffic, utility reports, and field responders.
- Do not collect or display real names, phone numbers, exact homes, patient data, real social handles, or real user identities.
- Vulnerability data must be aggregate and synthetic at zone level.
- Public alerts are simulated drafts only.
- Stakeholder messages are simulated drafts only.
- Human approval is required for public alert release in the simulation.
- UI must display `Synthetic demo data` where scenario data appears.
- Public alert UI must display `Simulated draft, not sent`.
- README must include a privacy and safety note.

## 17. What Must Not Change

Future agents must not change the following unless the user explicitly requests it:

- Selected challenge: Challenge 3 CIRO.
- Product direction: DrainGuard CIRO.
- Main scenario: G-10 flood vs water-main burst plus simultaneous heat emergency.
- Mobile app centrality and responder role.
- Full dashboard boundary as scenario-bounded only.
- Five practical signal streams.
- Synthetic-first data strategy.
- Six Antigravity agent roles.
- Public alerts as staged simulated drafts requiring human approval.
- Water-main burst as competing hypothesis for the same G-10 water accumulation incident.
- Heat emergency as compact but real second incident.
- Rule-based baseline comparison.
- Strict out-of-scope list.
- No real dispatch, no real public alerts, no real social scraping, and no personal data.

## 18. Current Planning Status

As of 2026-05-17:

- DrainGuard CIRO has been selected.
- Major decisions have been finalized.
- Blueprint has been created, audited twice, and remediated.
- Support documents have been created, audited twice, and remediated.
- Phase 1 through Phase 8 have been planned.
- Phase 1 through Phase 8 each received one planned phase audit.
- Phase 1 through Phase 8 audit findings have been remediated.
- Cross-Phase Audit Loop 1 remediation has been applied to the cleaned active planning stack.
- Cross-Phase Audit Loop 2 found no P0 blockers and its active-stack remediation has been applied.
- Phase 9 remains unnecessary for the current plan.
- Next intended gate after Loop 2 remediation: execution can begin only when the coordinator or user explicitly starts implementation from the active cleaned stack.

Execution agents must use the remediated active stack and must not use archived audit/remediation files as execution inputs.

## 19. Execution-Agent Reading Rules

Execution agents should normally read:

- `context.md`
- `planning/blueprint.md`
- the relevant phase plan in `planning/phases/`
- relevant supporting docs in `planning/supporting/`

Execution agents should not read `planning/mastermind.md` unless explicitly instructed. That file is coordinator-only.

Execution agents should not use archived files unless explicitly requested. Archived source and audit files are historical and should not be treated as active execution inputs.

Read order for execution:

1. Read `context.md`.
2. Read `planning/blueprint.md`.
3. Read the assigned phase file from `planning/phases/`.
4. Read relevant support docs from `planning/supporting/`.
5. Check `planning/mastermind.md` only if the coordinator explicitly asks.

Execution agents must preserve locked decisions and must not expand implementation scope beyond the assigned phase.
