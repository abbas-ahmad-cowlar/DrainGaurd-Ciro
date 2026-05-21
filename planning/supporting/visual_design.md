# DrainGuard CIRO Visual Design

This document defines the visual identity, UX principles, screen hierarchy, mobile-first flow, dashboard layout, component language, and demo rhythm for DrainGuard CIRO.

It is not an implementation plan, technical architecture, or wireframe set. It should guide future UI work while keeping the product aligned with `context.md`, `planning/blueprint.md`, and the active support documents under `planning/supporting/`.

## 1. Visual Design Thesis

DrainGuard CIRO should feel like a serious field operations tool for uncertain crisis response. The visual system must help responders and coordinators understand what is happening, what the system believes, how confident it is, what action is recommended, and what changed after verification.

The core design thesis is:

**Calm under pressure, mobile at the center, uncertainty made visible, action always traceable.**

The product should not look like a marketing landing page, a generic admin dashboard, or a dramatic disaster control room. It should look like a compact operational system that a field responder and command coordinator could trust during a fast-moving, confusing situation.

The most important visual moments are:

- A responder receives a verification task on mobile.
- The incident detail shows competing hypotheses: urban flood vs water-main burst.
- A simultaneous heat emergency competes for limited resources.
- Confidence, severity, and data quality update as signals arrive.
- A mobile field verification triggers reclassification, alert correction, resource release, and trace updates.
- The dashboard supports those changes as evidence, not as the main product.

## 2. Target User Experience

DrainGuard CIRO has two direct users:

- **Field responder:** uses the mobile app to understand assignments, verify conditions, report status, and trigger replanning.
- **Command coordinator:** uses the dashboard to monitor scenario state, resource trade-offs, alerts, simulations, degraded mode, and Antigravity traces.

The experience should be fast, sober, and legible. A user should never have to decode decorative visuals to understand operational state.

For the field responder, the app should answer:

- What am I assigned to do now?
- Where is it?
- Why does the system need verification?
- What evidence should I collect?
- What happens after I submit?
- Is any data stale, uncertain, or degraded?

For the command coordinator, the dashboard should answer:

- What incidents are active?
- Which signals support each hypothesis?
- Which resources are constrained?
- Why was this allocation selected?
- What alert drafts are waiting for approval?
- What did mobile verification change?
- What evidence proves the agent observed, reasoned, acted, evaluated, and adapted?

For judges, the experience should be understandable in seconds. Every major screen should have a clear headline state, one primary decision, and visible evidence.

## 3. Tone And Personality

The tone is:

- Calm.
- Operational.
- Trustworthy.
- Direct.
- Evidence-aware.
- Human-supervised.

The product should communicate urgency without panic. Use precise labels such as "High severity", "Awaiting verification", "Stale traffic feed", and "Simulated draft, not sent". Avoid theatrical language such as "catastrophe", "disaster zone", or "city in danger" unless a source signal explicitly says it.

The personality should feel like a capable operations colleague:

- It does not overclaim certainty.
- It explains trade-offs plainly.
- It distinguishes signal, inference, recommendation, and action.
- It asks for human verification when evidence conflicts.
- It corrects itself visibly when new field evidence arrives.

## 4. Mobile-First UX Principles

The mobile app is the product's operational center. It is not a small version of the dashboard.

Mobile principles:

- **Start with assignments, not analytics.** The first screen should show actionable responder work.
- **Show one operational decision at a time.** Avoid dashboard-style panels stacked endlessly on mobile.
- **Make uncertainty useful.** Confidence should tell the responder what to verify, not merely decorate a card.
- **Keep primary actions thumb-reachable.** Status updates, verification submission, and "unable to verify" must be easy to reach.
- **Use short, scannable copy.** Field users should not read long reasoning blocks while responding.
- **Make status persistent.** The current task state should remain visible while moving through detail and verification screens.
- **Show why this task exists.** Verification screens should say which contradiction or missing signal triggered the task.
- **Protect against accidental action.** Public alerts and final verification submission need clear review states.
- **Display data quality.** Stale, missing, low-confidence, or synthetic data should be visible without overwhelming the screen.
- **Design for poor conditions.** High contrast, large touch targets, short forms, clear offline/degraded labels, and forgiving error states matter.

Mobile navigation should be shallow:

- Assignment feed.
- Incident detail.
- Verification task.
- Status and resource assignment.
- Message review.
- Submission confirmation.

Avoid deep tabs, hidden secondary navigation, and dashboard-style filters on mobile.

## 5. Dashboard UX Principles

The dashboard exists to support demo clarity and command coordination. It must not become the product's emotional center.

Dashboard principles:

- **Scenario-bounded operations.** Show full visibility for the DrainGuard scenario only, not a production citywide platform.
- **Three-view maximum.** Group dashboard content into Operations, Decisions, and Evidence.
- **Read-mostly by default.** The dashboard may provide scenario controls and simulated approval controls, but it should not imply real dispatch authority.
- **Mobile action stays causal.** The dashboard can show recovery, but mobile verification must be the trigger.
- **Show state changes clearly.** After verification, the dashboard should visibly update classification, resources, alerts, metrics, and traces.
- **Keep maps contextual.** Map or zone visualization should support location understanding, not dominate the screen.
- **Make reasoning inspectable.** Allocation comparison, evidence factors, and trace events should be visible in compact, structured views.
- **Avoid admin clutter.** No user tables, settings pages, generic KPI walls, arbitrary incident creation, or citywide search.

Recommended dashboard views:

- **Operations:** active incidents, zone view, lifecycle states, resource pool, degraded-mode banner.
- **Decisions:** candidate allocation plans, selected plan rationale, alert sequence, stakeholder drafts, action ledger.
- **Evidence:** before/after metrics, baseline comparison, Antigravity trace timeline, robustness proof.

## 6. Color System

The color system should be restrained, functional, and accessible. Color must carry operational meaning, but never be the only carrier of meaning.

Foundation colors:

| Role | Direction | Notes |
| --- | --- | --- |
| App background | Near-white cool neutral | Keeps dense data readable. |
| Surface | White or very light neutral | Used for cards, panels, and sheets. |
| Text primary | Deep charcoal | Better than pure black for long use. |
| Text secondary | Cool gray | Used for metadata and timestamps. |
| Borders | Soft gray | Keeps structure without heavy boxes. |
| Focus ring | High-contrast blue | Clear keyboard and touch focus state. |

Operational colors:

| Meaning | Primary color direction | Usage |
| --- | --- | --- |
| Flood hypothesis | Controlled blue | Water accumulation, rainfall, flood evidence. |
| Water-main hypothesis | Cyan-teal | Utility issue, pipe leak, reclassification. |
| Heat emergency | Amber to red-orange | Heat index, medical outreach, cooling support. |
| Verified/recovered | Green | Confirmed status, resolved steps, resource release. |
| Warning/degraded | Amber | Stale feeds, fallback mode, data quality issues. |
| Critical severity | Red | Highest severity only, used sparingly. |
| Neutral/unknown | Gray | Awaiting verification, incomplete evidence. |

Use color ratios carefully:

- Most of the UI should be neutral.
- Semantic color should appear in badges, small strips, icons, map zones, and key metrics.
- Avoid a full dark-blue command center theme.
- Avoid all-red crisis screens.
- Avoid decorative gradients, glowing maps, and cinematic heat/flood backgrounds.

Suggested color behavior:

- Use a thin colored left rail on incident cards to signal incident type.
- Use badges with text labels for severity and lifecycle.
- Use confidence bars in neutral-to-blue ranges, not severity colors.
- Use warning amber for data quality and degraded mode, independent from incident severity.
- Use reclassification with a paired transition: flood blue reduces, utility teal rises.

## 7. Severity And Confidence Visual Language

Severity and confidence must be visually separate.

**Severity** answers: how serious is the impact if this is true?

**Confidence** answers: how strongly does evidence support this assessment?

Never merge them into one vague "risk" badge.

Severity language:

| Level | Label | Visual treatment |
| --- | --- | --- |
| 1 | Low | Neutral badge, no urgency rail. |
| 2 | Guarded | Muted yellow badge, light rail. |
| 3 | High | Orange badge, stronger rail, appears in feed priority. |
| 4 | Critical | Red badge, persistent top placement, sparing use. |

Confidence language:

| Band | Label | Visual treatment |
| --- | --- | --- |
| 0-49 | Possible | Thin segmented bar, gray label, verification needed. Scores below 40 may add helper copy: "weak evidence". |
| 50-74 | Probable | Split evidence view, top contributing and contradicting signals shown. |
| 75-89 | Likely | Filled segmented bar, action can proceed with traceable assumptions. |
| 90-100 | Confirmed | Filled bar with field/verified source visible, no overclaiming. |

Rules:

- Use labels and numbers together, such as "Likely, 78%" or "Probable, 68%".
- Display confidence as a decision-support estimate, not ground truth.
- Confidence labels must be derived from the contract bands in `planning/supporting/data_contracts.md`: possible 0-49, probable 50-74, likely 75-89, confirmed 90-100. Do not introduce separate UI-only labels that conflict with data labels.
- Show at least one supporting and one contradicting signal when hypotheses compete.
- Show confidence movement after each major signal or verification event.
- For flood vs water-main, show both hypotheses side by side:
  - Urban flood: confidence trend, supporting rainfall and traffic signals.
  - Water-main burst: confidence trend, supporting utility or field evidence.
- For heat emergency, show confidence and severity separately so vulnerability does not look like certainty.

## 8. Typography Direction

Typography should support speed and trust.

Preferred direction:

- Use a clean modern sans-serif such as Geist Sans, Inter, or system UI.
- Use a tabular numeric style for time, scores, counts, and metrics where available.
- Use short labels in uppercase only for tiny metadata, not for main headings.
- Keep letter spacing neutral.
- Avoid display type, oversized hero headlines, and dramatic condensed fonts.

Mobile type hierarchy:

| Element | Direction |
| --- | --- |
| Screen title | Compact, clear, one line when possible. |
| Incident title | Strong but not oversized. |
| Severity/confidence labels | Medium weight, paired with badges. |
| Body text | Plain, readable, short lines. |
| Metadata | Smaller but still accessible. |
| Button text | Direct verbs: "Start verification", "Submit report", "Mark on scene". |

Dashboard type hierarchy:

- Use dense but readable headings.
- Use compact panel titles.
- Use strong numeric metrics without making them look like marketing KPIs.
- Keep trace events readable as operational records, not log dumps.

## 9. Iconography Direction

Use simple line icons with consistent stroke weight. Lucide-style icons are a good match.

Recommended icon meanings:

| Meaning | Icon direction |
| --- | --- |
| Flood/water accumulation | Droplet or cloud-rain. |
| Water-main burst | Wrench, pipe, or tool icon paired with water color. |
| Heat emergency | Thermometer or sun. |
| Traffic/congestion | Route, road, or car. |
| Medical outreach | Cross or heart-pulse. |
| Resource unit | Truck, shield, ambulance, users, or toolkit. |
| Verification | Check-circle, clipboard-check, or scan/search. |
| Confidence/evidence | Gauge or list-check. |
| Degraded mode | Wifi-off, cloud-off, or alert-triangle. |
| Recovery/reclassification | Refresh, rotate, or check-circle. |
| Trace/evidence | Timeline, activity, or file-check. |

Rules:

- Pair icons with text labels for critical states.
- Do not use emergency icons decoratively.
- Do not rely on color-only icon meaning.
- Use icons inside buttons where they improve recognition.
- Avoid custom illustrative icons unless needed for a missing domain concept.

## 10. Layout Rules

Core layout rules:

- No marketing hero sections.
- No decorative full-screen illustrations.
- No cards inside cards.
- Cards should have modest radius, preferably 8px or less.
- Dense information is allowed, but each screen needs a clear primary state.
- Every screen should expose "what changed" after new evidence arrives.
- Maps and zone views should be contextual, not ornamental.
- Primary actions should remain visually distinct from secondary inspection controls.
- Use consistent spacing and alignment so dense screens feel controlled.
- Keep labels close to values.
- Avoid tiny map labels, unreadable chips, or long text inside badges.

Mobile layout:

- Top: current task or incident state.
- Middle: evidence and operational context.
- Bottom: primary action or status control.
- Use bottom sheets for verification details when helpful.
- Keep destructive or final actions visually separated from routine status changes.

Dashboard layout:

- Left or top: scenario state and active incidents.
- Center: map or operational situation.
- Right or lower panels: decisions, resources, alerts, and traces.
- Use sticky high-level status: scenario step, data quality, synthetic data label.
- Keep scenario controls visually separated from operational UI so judges know they are demo controls.

## 11. Mobile Screen Inventory

Required mobile screens:

### Assignment Feed

Purpose: responder's operational inbox.

Content:

- Active assignment cards.
- Incident type, severity, confidence, location, task state, ETA, and degraded-mode indicator.
- One clear primary action per card.
- Synthetic demo data label.
- Opening state may show responder duty context before the G-10 verification task exists; the "Verify G-10 water source" task appears only after the contradiction step creates it.

Priority:

- Verification tasks first.
- High severity second.
- Delayed or degraded tasks clearly marked.

### Incident Detail

Purpose: responder understands the incident before acting.

Content:

- Incident title and location.
- Lifecycle state.
- Primary hypothesis and competing hypothesis.
- Severity and confidence.
- Short "why this matters" explanation.
- Assigned resources and current command action.
- Signal summary with source freshness.
- Button to start or continue verification.

### Verification Task

Purpose: structured field evidence collection.

Content:

- Trigger reason: conflicting signals or missing evidence.
- Required observations.
- Water depth.
- Visible pipe leakage.
- Rainfall context.
- Road blockage.
- Location confidence.
- Simulated photo metadata flag.
- Responder confidence.
- Notes.
- Submit, save draft, unable to verify, and mark delayed.

### Status Update

Purpose: quick responder state changes.

States:

- Assigned.
- En route.
- On scene.
- Submitted.
- Unable to verify.
- Delayed.
- Accepted.
- Needs follow-up.

### Resource Assignment

Purpose: responder understands nearby support and constraints.

Content:

- Assigned team or unit.
- Related resources such as traffic police, utility crew, medical outreach, water tanker.
- Constraints and ETA.
- "Why this allocation" short note.

### Message Review

Purpose: responder awareness of stakeholder drafts.

Content:

- Public draft status.
- Traffic police note.
- Utility note.
- Health or hospital note.
- Labels: simulated draft, not sent.

### Confirmation And Replan Result

Purpose: show mobile action caused system adaptation.

Content:

- Submitted verification summary.
- Updated hypothesis confidence.
- Reclassification result.
- Released or reassigned resources.
- Corrected alert or utility notification.
- Trace event reference.

## 12. Dashboard Screen Inventory

The dashboard should be grouped into three primary views.

### Operations View

Purpose: live operational state for the selected scenario.

Content:

- Scenario step and synthetic data label.
- Data quality banner.
- Active incidents list.
- G-10 and synthetic heat-zone map or zone panel.
- Incident lifecycle states.
- Resource pool.
- Current assignments.
- Degraded-mode status.

### Decisions View

Purpose: show what the agent recommends and why.

Content:

- Candidate allocation plans.
- Selected allocation rationale.
- Resource trade-off comparison.
- Alert sequencing timeline.
- Stakeholder message drafts.
- Action ledger.
- Human approval states for simulated alerts.

### Evidence View

Purpose: prove challenge alignment and agentic behavior.

Content:

- Before/after metrics.
- Rule-based baseline comparison.
- Antigravity trace timeline.
- Signal-to-decision chain.
- Recovery event.
- Degraded-mode trace.
- Robustness evidence cards.

Dashboard controls:

- Scenario start.
- Advance next signal.
- Trigger heat escalation.
- Trigger utility contradiction.
- Replay captured mobile verification result (backup/replay mode only).
- Trigger stale traffic mode.
- Show baseline comparison.

These are demo controls and should be visually labeled as such. The main demo must receive verification from the mobile app; the replay control is only for backup evidence if mobile screen capture fails.

## 13. Incident Feed Design

The incident feed should feel like operational triage, not a news feed.

Card anatomy:

- Incident type icon.
- Location.
- Lifecycle state.
- Severity badge.
- Confidence band.
- Primary hypothesis.
- Competing hypothesis if present.
- Required action.
- Last signal timestamp.
- Data quality chip.

Sort order:

- Requires responder action.
- Critical or high severity.
- Degraded or stale data requiring caution.
- Recently updated.

Card behavior:

- Show a clear "needs verification" state for the G-10 water incident.
- Show heat emergency as a compact but real second incident.
- Show water-main burst as a competing hypothesis within the water incident, not a separate feed item.
- After verification, visually update the same incident card rather than creating a new unrelated item.

Avoid:

- Endless tables.
- Large generic KPI cards.
- Abstract "total incidents" counters as the first thing users see.
- Feed cards that hide the required next action.

## 14. Incident Detail Design

Incident detail is where uncertainty becomes understandable.

Required structure:

1. Header with incident name, location, lifecycle state, and current action.
2. Severity and confidence summary.
3. Hypothesis comparison.
4. Evidence stack.
5. Resource and action summary.
6. Timeline of key signals and agent decisions.
7. Primary next action.

Hypothesis comparison:

- Urban flood and water-main burst appear as competing interpretations of the same water accumulation incident.
- Each hypothesis shows confidence, supporting signals, contradicting signals, and expected response implications.
- The stronger hypothesis is visually emphasized, but the weaker one remains visible while relevant.

Evidence stack:

- Group by source: citizen/social, weather, traffic, field/utility, vulnerability/resource inventory.
- Show freshness.
- Show credibility or quality when available.
- Mark duplicate, stale, missing, or low-location-confidence signals.

After field verification:

- Show reclassification clearly.
- Preserve previous classification in the timeline.
- Show why the change happened.
- Show operational consequences: alert narrowed, utility notified, rescue released, traffic measures retained if still needed.

## 15. Field Verification Design

Field verification should feel like a guided operational checklist, not a generic form.

Design goals:

- Make the responder understand why verification is needed.
- Ask only for evidence that changes the plan.
- Keep the form short enough for field conditions.
- Allow partial or failed verification without breaking the flow.
- Show that submission triggers replanning.

Verification sections:

- Task context: "Confirm source of water accumulation near G-10."
- Reason: "Rainfall and traffic support flood; utility report suggests pipe leakage."
- Required observations:
  - Water depth.
  - Visible pipe leak or burst.
  - Flow direction.
  - Road blockage.
  - Nearby drain overflow.
  - Location confidence.
  - Simulated photo metadata.
  - Responder confidence.
- Notes.
- Submit report.

Interaction states:

- Not started.
- In progress.
- Missing required field.
- Ready to submit.
- Submitted.
- Needs follow-up.
- Unable to verify.
- Delayed due to access or safety.

Visual response after submission:

- Confirmation screen.
- Updated confidence movement.
- Reclassification summary.
- Resources updated.
- Stakeholder messages updated.
- Trace event created.

## 16. Resource Allocation Design

Resource allocation should make trade-offs obvious without pretending to be a full optimization platform.

Resource types:

- Rescue team.
- Ambulance or medical outreach.
- Traffic police.
- Utility repair crew.
- Water tanker or cooling support unit.

Visual structure:

- Resource pool with available, assigned, and unavailable states.
- Candidate allocation plans with compact score cards.
- Selected plan with rationale.
- Impact estimates for each plan.
- Side-effect notes.

Candidate plan comparison should show:

- Response time impact.
- Vulnerability coverage.
- Congestion impact.
- Resource utilization.
- Confidence adjustment.
- Side-effect risk.

Mobile view:

- Show only what the responder needs: assignment, support units, ETA, constraints, and why this task matters.

Dashboard view:

- Show all candidate plans and the selected recommendation.
- Show why all resources are not sent to the flood.
- Show heat emergency resource protection as a deliberate decision, not an afterthought.

Resource states:

- Available.
- Proposed.
- Assigned.
- En route.
- Released.
- Reassigned.
- Blocked.

## 17. Public Alert Sequencing Design

Public alert sequencing must look careful, staged, and human-approved.

Principles:

- All alerts are simulated drafts.
- Human approval is required before simulated release.
- Alerts should be zone-based.
- Alert timing should consider congestion and emergency corridors.
- Corrections and retractions must be visible and respectful.

Alert sequence display:

- Zone.
- Audience.
- Message purpose.
- Send order.
- Recommended timing.
- Side-effect risk.
- Approval state.
- Current message draft.

Alert states:

- Drafted.
- Awaiting approval.
- Approved for simulation.
- Simulated sent.
- Narrowed.
- Corrected.
- Retracted.
- Superseded.

Important copy labels:

- "Simulated draft, not sent."
- "Human approval required."
- "Staged to protect emergency corridor."
- "Corrected after field verification."

Avoid:

- Big red broadcast buttons.
- Language implying real public alert authority.
- All-at-once alerting as the default.
- Hiding information from high-risk zones.

## 18. Heat Emergency Design

The heat emergency should be compact but real. It should create visible resource tension without taking over the product.

Visual identity:

- Use amber and red-orange sparingly.
- Use thermometer or medical outreach icon.
- Use aggregate vulnerability language.
- Avoid images of suffering people or dramatic heat visuals.

Heat incident card should show:

- Synthetic vulnerable zone.
- Heat index.
- Severity.
- Confidence.
- Affected population estimate.
- Medical outreach need.
- Water tanker or cooling support need.
- Hospital or health contact draft.

Heat design must make one point clear:

**The system does not send every resource to the more visually dramatic flood signal because heat vulnerability changes the priority calculation.**

Dashboard must show:

- Heat emergency as active.
- Its allocation consequence.
- Its severity factors.
- Its stakeholder message.

Mobile must show:

- Heat-related assignment only if relevant to the responder.
- Otherwise, heat appears as context for why resources are constrained.

## 19. Water-Main Burst Recovery Design

Water-main burst recovery is the signature adaptation moment. The water accumulation incident is real; the corrected item is the initial flood hypothesis and the associated alert/resource plan.

Before verification:

- Urban flood is probable.
- Water-main burst is a competing hypothesis.
- The UI shows uncertainty and asks for field verification.

During verification:

- Mobile task focuses on observable evidence: pipe leakage, flow direction, drain overflow, road blockage.
- Dashboard shows the verification request in the action ledger.

After verification:

- Incident is reclassified from probable urban flood to likely or confirmed water-main burst.
- Flood confidence decreases.
- Water-main confidence increases.
- Rescue resources are released or reduced.
- Utility crew is assigned or escalated.
- Public flood alert is narrowed, corrected, or retracted.
- Traffic measures may remain if the road is still affected.
- Trace timeline records the reason for change.

Visual treatment:

- Use a clear transition state, not a sudden silent label swap.
- Preserve the old classification in the timeline.
- Use teal utility color for water-main state.
- Use green only for confirmed recovery or completed correction, not for the burst itself.

## 20. Simulation / Before-After Design

Simulation should be compact, believable, and labeled as estimated.

Metrics:

- Estimated response time.
- Congestion index.
- Affected population or radius.
- Severity score.
- Resource utilization.
- Alert side-effect risk.

Before/after presentation:

- Baseline rule-based response.
- DrainGuard agentic response.
- Delta for each metric.
- One short explanation of why the difference happened.

Good visual forms:

- Compact metric comparison cards.
- Side-by-side bars.
- Delta chips.
- Short timeline of state changes.
- Small trend lines only if legible.

Rules:

- Do not overprecision metrics.
- Use labels such as "Estimated" and "Scenario model".
- Show side effects, not only improvements.
- Show when confidence affects simulation reliability.
- Keep simulation tied to actions: allocation, alert sequencing, verification, reclassification, degraded mode.

## 21. Degraded-Mode Design

Degraded mode should feel controlled, not broken.

Trigger shown in demo:

- Traffic feed becomes stale or unavailable.

Visual behavior:

- Persistent amber data-quality banner.
- Affected source marked as stale.
- Last updated timestamp.
- Fallback source listed, such as cached traffic plus field reports.
- Confidence or routing certainty lowered.
- Alert sequencing becomes more conservative.

Degraded-mode copy:

- "Traffic feed stale."
- "Using cached traffic plus field reports."
- "Routing confidence reduced."
- "Alert timing set to conservative mode."

Rules:

- Do not hide stale data in fine print.
- Do not make the whole app look failed.
- Do not block the responder unless the task truly cannot continue.
- Show a trace event proving fallback behavior.

## 22. Empty / Loading / Error States

Empty, loading, and error states must be operationally useful.

Empty states:

- Assignment feed empty: "No active responder assignments."
- Incident list empty: "No active scenario incidents."
- Trace empty: "No agent decisions recorded yet."
- Alerts empty: "No alert drafts waiting for approval."

Loading states:

- Use skeleton rows or compact progress indicators.
- Keep previous known state visible when refreshing.
- Label scenario step loading when demo controls advance.

Error states:

- Explain what failed.
- Show whether the failure affects action, confidence, or display only.
- Offer safe next step: retry, use cached data, mark unable to verify, or continue with manual escalation.

Examples:

- "Verification could not sync. Saved locally for retry."
- "Traffic source unavailable. Cached traffic is active."
- "Location confidence is low. Add nearby landmark before submitting."
- "Message draft unavailable. Command coordinator review required."

## 23. Accessibility Rules

Accessibility is part of operational trust.

Rules:

- Meet WCAG AA contrast for all text and critical UI.
- Never use color alone to indicate severity, confidence, degraded mode, or action state.
- Use labels, icons, and text together for critical states.
- Touch targets should be at least 44px high or wide.
- Keep button labels direct and distinct.
- Support reduced motion; do not rely on animation to communicate state changes.
- Keep focus states visible.
- Avoid tiny map labels.
- Avoid long text inside badges.
- Keep form errors near the relevant field.
- Make offline or degraded state readable to screen readers.
- Use plain English labels where possible.
- Localization is out of scope for the hackathon prototype unless the user explicitly reopens it; if added later, emergency terms must be professionally translated and reviewed.

Critical alerts and actions must be understandable in grayscale.

## 24. Demo Screen Choreography

The demo should feel like one crisis story. It should start with mobile or show mobile immediately so the mandatory mobile app feels central.

Recommended screen rhythm:

1. **Mobile assignment shell:** show no passive dashboard first; responder context and synthetic-data label are visible before any G-10 verification task exists.
2. **Dashboard Operations view:** show synthetic signal streams clustering into the G-10 water incident.
3. **Incident detail:** show probable flood and competing water-main hypothesis.
4. **Heat emergency card:** show a second active incident competing for medical outreach and water support.
5. **Dashboard Decisions view:** show candidate allocation plans and selected trade-off.
6. **Alert sequencing panel:** show staged alert draft and side-effect warning.
7. **Mobile verification task:** after `step_007_utility_clue`, responder receives targeted questions for the contradiction.
8. **Mobile submission:** responder confirms water-main evidence and submits.
9. **Dashboard update:** classification shifts, resources release or reassign, utility notified, flood alert corrected.
10. **Degraded mode:** stale traffic banner appears, fallback source and conservative alert timing shown.
11. **Evidence view:** before/after metrics, baseline comparison, trace timeline.

Demo rhythm rules:

- Keep each screen's purpose obvious.
- Highlight one state change at a time.
- Use mobile interaction as the emotional midpoint.
- End with trace evidence and baseline proof, not a generic dashboard summary.
- Avoid opening with a landing page, team intro page, or oversized dashboard KPI wall.

## 25. Visual Do's And Don'ts

Do:

- Make mobile feel like the operational heart.
- Keep the dashboard scenario-bounded.
- Show uncertainty and contradiction plainly.
- Use severity and confidence as separate visual systems.
- Make data freshness visible.
- Use restrained operational color.
- Show synthetic data labels.
- Preserve previous states in timelines.
- Use clear action verbs.
- Make reclassification visually traceable.
- Keep public alerts as simulated drafts with approval states.
- Show heat vulnerability through aggregate, respectful data.
- Use dashboard views for Operations, Decisions, and Evidence.

Do not:

- Build a marketing landing page.
- Make a generic admin dashboard.
- Start with a hero section.
- Use disaster spectacle, dramatic backgrounds, or decorative crisis imagery.
- Hide mobile behind a dashboard.
- Make confidence look like severity.
- Use red for every urgent thing.
- Create citywide production controls.
- Add arbitrary incident creation.
- Suggest real public alert sending.
- Show real personal data.
- Use long paragraphs inside operational screens.
- Make maps decorative or unreadable.
- Let dashboard polish replace the mobile verification loop.
- Present estimated simulation values as scientific truth.

## 26. Visual Definition Of Done

The visual direction is complete when future UI work can answer these checks:

- Mobile app opens into responder assignments, not a generic overview.
- Mobile incident detail shows classification, competing hypothesis, confidence, severity, and next action.
- Mobile verification screen is short, targeted, and clearly tied to conflicting evidence.
- Submitting field verification visibly triggers reclassification and replanning.
- Dashboard has no more than three primary views: Operations, Decisions, Evidence.
- Dashboard supports the demo story without becoming a citywide admin product.
- Severity and confidence are visually distinct.
- Flood, water-main, heat, degraded mode, and recovery have separate semantic treatments.
- Public alerts are clearly simulated drafts with human approval states.
- Resource allocation shows constrained trade-offs and heat vulnerability.
- Before/after simulation is compact and labeled as estimated.
- Rule-based baseline comparison is visible and fair.
- Degraded mode is visible but controlled.
- Empty, loading, and error states are operationally useful.
- Synthetic data labels appear wherever scenario data could be mistaken for real data.
- The visual system remains calm, readable, trustworthy, and demo-ready.

The strongest final impression should be:

**DrainGuard CIRO is not a dashboard pretending to be agentic. It is a mobile-centered response loop where field evidence changes the plan, and every change is visible, explainable, and traceable.**
