# Phase 5: Full operations dashboard bounded to DrainGuard scenario

Requested file: `planning/phases/phase6.md`.

This `planning/phases/phase6.md` artifact is the sixth phase-plan file in the repository, but it expands the blueprint's exact next phase name: **Phase 5: Full operations dashboard bounded to DrainGuard scenario**.

The phase-file numbering is intentionally one ahead of the blueprint phase numbering. `planning/phases/phase5.md` expands blueprint **Phase 4: Mobile responder app** and hands off to this file. This phase must implement the selected full operations dashboard while keeping the mobile responder app as the causal center of field verification and replanning.

Active planning paths: use `context.md`, `planning/blueprint.md`, this assigned file under `planning/phases/`, and relevant support docs under `planning/supporting/`. Root-level planning doc names are not active execution targets. Do not create duplicate root-level planning files to satisfy missing-path checks. Do not read `planning/mastermind.md`, archived source files, or archived audit/remediation files during execution; any carry-forward constraints must be present in this active plan or in explicit coordinator notes.

Cleaned-stack phase-file rule: all phase plans already exist in `planning/phases/`. Forbidden next-phase checks in this file are based on starting file inventory and git diff, not file existence. Pre-existing cleaned-stack phase files are allowed; this implementation phase must not create, delete, or modify later phase files unless the user explicitly requests plan remediation.

## 1. Phase title

**Phase 5: Full operations dashboard bounded to DrainGuard scenario**

## 2. Phase goal

Implement the React/Next.js operations dashboard for the selected DrainGuard CIRO scenario.

At the end of this phase, the command coordinator must be able to use a scenario-bounded dashboard with exactly three primary demo views:

- **Operations:** live scenario state, G-10 and heat-zone context, incident lifecycle, resource pool, active assignments, and data-quality banners.
- **Decisions:** hypotheses, confidence and severity explanations, candidate allocation plans, selected plan rationale, alert sequence, stakeholder drafts, and compact action ledger.
- **Evidence:** before/after simulation preview, same-input baseline preview, Antigravity trace timeline, recovery proof, degraded-mode proof, and secondary robustness evidence links.

The dashboard must show the full operations story for DrainGuard, but it must not become the product center. The main recovery path must still originate from the mobile responder's accepted `FieldVerificationReport` at `step_008_mobile_verification`.

## 3. Why this phase matters

The mobile app proves the field loop. The dashboard proves the full CIRO story is understandable to judges.

This phase matters because the demo must show more than a responder screen. Judges need to see multi-source fusion, competing hypotheses, resource trade-offs, alert sequencing, stakeholder messages, action ledger entries, degraded-mode behavior, trace evidence, and outcome previews in one calm command-side surface.

The dashboard is also where DG-D006 is honored: the user selected a full operations dashboard. In this plan, "full" means complete scenario visibility for DrainGuard only. It does not mean citywide operations, arbitrary incident creation, production dispatch authority, real alert sending, or a generic emergency platform.

## 4. Source documents to follow

The implementation agent must read these files before executing this phase:

- `context.md`
- `planning/blueprint.md`
- `planning/phases/phase1.md`
- `planning/phases/phase2.md`
- `planning/phases/phase3.md`
- `planning/phases/phase4.md`
- `planning/phases/phase5.md`
- `planning/phases/phase6.md`
- `planning/supporting/architecture.md`
- `planning/supporting/data_contracts.md`
- `planning/supporting/visual_design.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/verification_matrix.md`
- Optional coordinator-supplied carry-forward notes, if explicitly provided.

Authoritative priority for this phase:

1. `planning/blueprint.md` for the exact phase name, dashboard scope boundary, mobile-first evidence gate, and definition of done.
2. `planning/supporting/architecture.md` for dashboard boundaries, state ownership, integration boundaries, action ledger lifecycle, simulation/baseline ownership, and mobile-to-dashboard causality.
3. `planning/supporting/visual_design.md` for Operations, Decisions, and Evidence view structure, calm operational visual language, accessibility, responsive layout, empty/loading/error states, and no-marketing/no-generic-dashboard rules.
4. `planning/supporting/data_contracts.md` for `DashboardViewModel`, canonical object refs, enums, action ledger, public alerts, trace events, simulation/baseline objects, degraded/data-quality objects, and validation rules.
5. `planning/phases/phase5.md` for the mobile handoff, `postSubmitResult` metric refs or pending state, required mobile causality, and dashboard handoff risks already incorporated into the active plan.
6. `planning/supporting/demo_plan.md` for demo timing, three dashboard views, required screenshots, and main story beats.
7. `planning/supporting/verification_matrix.md` for rows VM-009 through VM-019, VM-023, VM-024, VM-029 through VM-035, VM-037, VM-039, and VM-040.
8. `context.md` for locked decisions and active source authority.
9. Optional coordinator-supplied carry-forward notes only if they are explicitly provided for this task.

If this phase plan conflicts with `planning/supporting/data_contracts.md` on schemas, enum values, ids, score bands, scenario step ids, or validation rules, the implementation agent must stop and report the conflict. It must not edit `planning/supporting/data_contracts.md`.

## 5. Inputs

Required planning inputs:

- Selected dashboard scope: full operations visibility for the selected DrainGuard scenario only.
- Canonical scenario run id: `sr_dg_demo_001`.
- Canonical incidents: `inc_g10_water_001` and `inc_heat_zone_h_001`.
- Canonical main scenario steps from `step_001_social_water` through `step_011_baseline_compare`.
- Secondary robustness ids: `step_r01_duplicate_social_downweight`, `step_r02_low_location_confidence`, and `step_r03_rate_limit_fallback`.
- Required labels: `Synthetic demo data`, `Simulated draft, not sent`, `Human approval required`, and stale-traffic fallback copy.
- Required view grouping: Operations, Decisions, Evidence.
- Required mobile causality: accepted mobile verification must precede dashboard recovery state in the main path.

Required implementation inputs from previous phases:

- Phase 1 artifact implementation, expanding blueprint Phase 0, must have created workspace setup, evidence folders, README skeleton, and `apps/dashboard/` guardrails.
- Phase 2 artifact implementation, expanding blueprint Phase 1, must have created shared contracts, validators, fixtures, and dashboard view-model selectors or an equivalent canonical selector boundary.
- Phase 3 artifact implementation, expanding blueprint Phase 2, must have created deterministic scenario engine outputs and snapshots for all main and secondary steps.
- Phase 4 artifact implementation, expanding blueprint Phase 3, must have created agent trace/action/evidence feed outputs or honestly labeled blocked/captured status.
- Phase 5 artifact implementation, expanding blueprint Phase 4, must have created the mobile responder app, accepted verification flow, and mobile-triggered `postSubmitResult` refs or metric-pending handoff.

Blocking input rules:

- Stop if `apps/dashboard/`, `packages/contracts/`, `packages/scenario/`, or `packages/agents/` are absent and prior phases have not been implemented.
- Stop if `DashboardViewModel` or equivalent canonical dashboard selector data is missing and the dashboard would need to invent business state.
- Stop if the mobile verification result cannot be distinguished from dashboard replay.
- Stop if public alert approval state cannot be rendered as simulated and human-approved.
- Stop before final judging screenshots or recordings if live/captured Antigravity evidence remains blocked and the user has not explicitly approved a reduced-evidence path recorded in `evidence/demo/reduced_evidence_approval.md`. Blocked Antigravity placeholders may support internal preview only.
- Stop if unresolved Phase 5 carry-forward constraints make mobile causality, metric refs, screenshots, or verification-matrix handoff unsafe.
- Stop if Phase 5 handoff evidence does not specifically cover dashboard risks incorporated in the active plan: mobile causality, metric refs or pending state, screenshot/evidence handoff, simulated alert boundaries, action-ledger enum discipline, and dashboard-not-stealing-the-moment risks.
- Stop if the Phase 5 mobile evidence manifest cannot identify the accepted `FieldVerificationReport` id, `postSubmitResult` or metric-pending ref, and mobile screenshot or recording note that will support dashboard recovery display.

## 6. Outputs

Phase outputs:

- Next.js dashboard implementation under `apps/dashboard/`.
- Dashboard app shell with three primary views: Operations, Decisions, Evidence.
- Dashboard scenario controls for start, advance, selected scenario events, stale traffic trigger, alert approval simulation, baseline preview reveal, and replay-only captured mobile verification fallback.
- Operations view showing incidents, zone visualization, timeline, lifecycle states, resources, assignments, degraded-mode banners, and synthetic labels.
- Decisions view showing hypotheses, confidence/severity factors, candidate allocation plans, selected plan rationale, public alert sequencing, stakeholder drafts, and compact action ledger.
- Evidence view showing simulation preview, baseline preview, trace timeline, recovery proof, degraded-mode proof, and secondary robustness evidence cards.
- Dashboard integration with canonical contracts/selectors, not duplicated state.
- Dashboard evidence manifest under `evidence/demo/`.
- Real dashboard screenshots under `evidence/screenshots/` after browser verification.
- Dashboard tests for view-model integration, view rendering, controls, accessibility labels, public alert safety, mobile causality, and no citywide features.
- Conservative README and verification matrix updates for real dashboard evidence only.

Hackathon output cutline:

- Must finish: Next.js dashboard shell, three tabs, canonical dashboard adapter, Operations core, Decisions allocation/alert/action-ledger core, Evidence trace/recovery/degraded core, mobile causality tests, public alert safety tests, scope-boundary tests, browser verification, and required real screenshots.
- Should finish: stakeholder draft detail, secondary robustness cards, simulation/baseline pending previews, heat evidence card, and conservative matrix/docs updates.
- Nice to defer if time is tight: visual refinements, optional rate-limit fallback screenshot, advanced chart polish, and extra noncritical screenshot variants.
- Never pull forward: full simulation engine, baseline engine, final demo packaging, final submission package, source planning doc changes, or new phase files.

Outputs this phase must not produce:

- Mobile app rebuilds or new mobile screens.
- Scenario engine implementation.
- Antigravity agent orchestration implementation.
- Full simulation algorithm or baseline algorithm implementation.
- Final documentation/submission package.
- Real dispatch, real alert sending, real social scraping, real personal data, or production command authority.
- Citywide search, arbitrary incident creation, all-hazards modules, user management, permissions, admin settings, or full GIS routing editor.
- Fake screenshots, fake traces, fake recordings, or verification-matrix overclaiming.
- `planning/phases/phase7.md` or any other phase file.

## 7. Non-goals

This phase must not:

- Modify archived/historical source files or active planning documents except the exact active file this phase explicitly permits for evidence updates.
- Redefine schemas, enum values, score bands, scenario step ids, confidence labels, or severity labels.
- Implement the full Phase 6 simulation/baseline/recovery/degraded-mode engine.
- Compute new before/after or baseline metrics inside dashboard components.
- Reclassify or recover the G-10 water incident without accepted mobile verification in the main path.
- Let dashboard replay replace live mobile verification in the main demo.
- Turn the dashboard into a citywide or production operations product.
- Add dashboards for extra crisis types or locations.
- Send, schedule, or imply real public alerts.
- Treat screenshots as evidence unless they come from a running dashboard.

## 8. Dependencies from previous phases

This repository's phase-file numbering intentionally differs from blueprint phase numbering:

- `planning/phases/phase1.md` expands blueprint Phase 0: Project setup and evidence discipline.
- `planning/phases/phase2.md` expands blueprint Phase 1: Scenario model and shared contract implementation planning using the approved `planning/supporting/data_contracts.md`.
- `planning/phases/phase3.md` expands blueprint Phase 2: Scenario engine and mock signal streams.
- `planning/phases/phase4.md` expands blueprint Phase 3: Antigravity agent orchestration and trace timeline.
- `planning/phases/phase5.md` expands blueprint Phase 4: Mobile responder app.
- This file, `planning/phases/phase6.md`, expands blueprint Phase 5: Full operations dashboard bounded to DrainGuard scenario.

Hard dependencies from Phase 1 implementation:

- Workspace package setup exists.
- `apps/dashboard/` exists at least as a documented guardrail shell.
- Evidence folders exist and forbid fake product evidence.
- Active package manager is known and must be preserved.

Hard dependencies from Phase 2 implementation:

- `packages/contracts/` exports `DashboardViewModel`, `Incident`, `CrisisClassification`, `SeverityAssessment`, `AllocationPlan`, `CandidatePlanScore`, `ResourceInventorySnapshot`, `ResourceAssignment`, `PublicAlert`, `StakeholderMessage`, `ActionLedgerEntry`, `AgentTraceEvent`, `SimulationResult`, `BaselineComparison`, `DataQualityStatus`, and `DegradedModeEvent` schemas or equivalents.
- Dashboard selectors expose Operations, Decisions, and Evidence refs without citywide state.
- Fixture data keeps water-main burst as a competing hypothesis inside `inc_g10_water_001`.

Hard dependencies from Phase 3 implementation:

- Scenario engine exposes snapshots and controls for all canonical steps.
- Engine exposes degraded traffic and secondary robustness injection evidence.
- Engine labels scenario control and replay provenance honestly.

Hard dependencies from Phase 4 implementation:

- Agent orchestration exposes trace/action/evidence feed refs for fusion, classification, severity, allocation, alert sequencing, verification task creation, mobile submission, recovery, degraded fallback, simulation ownership, and baseline ownership.
- Action ledger refs exist for traffic reroute, responder dispatch, hospital prepare, utility ticket, public alert draft, resource release, resource reallocation, verification task, alert correction, and degraded-mode fallback where relevant.
- If live/captured Antigravity evidence is blocked, the dashboard must render that status honestly and must not present test-only rows as final trace evidence.

Hard dependencies from Phase 5 implementation:

- Mobile app can submit accepted `FieldVerificationReport` through the approved boundary.
- Mobile post-submit state preserves metric refs or metric-pending state for dashboard/simulation phases.
- Mobile evidence proves the main recovery path is caused by mobile verification, not dashboard replay.
- Phase 5 carry-forward items have been applied or implemented equivalently wherever they affect dashboard handoff.

## 9. Files/directories expected to be created

Expected dashboard app directories:

- `apps/dashboard/app/`
- `apps/dashboard/app/(dashboard)/`
- `apps/dashboard/src/`
- `apps/dashboard/src/components/`
- `apps/dashboard/src/components/shell/`
- `apps/dashboard/src/components/operations/`
- `apps/dashboard/src/components/decisions/`
- `apps/dashboard/src/components/evidence/`
- `apps/dashboard/src/components/alerts/`
- `apps/dashboard/src/components/resources/`
- `apps/dashboard/src/components/traces/`
- `apps/dashboard/src/components/degraded/`
- `apps/dashboard/src/components/shared/`
- `apps/dashboard/src/lib/`
- `apps/dashboard/src/lib/state/`
- `apps/dashboard/src/lib/view-model/`
- `apps/dashboard/src/lib/actions/`
- `apps/dashboard/src/lib/evidence/`
- `apps/dashboard/src/styles/`
- `apps/dashboard/src/__tests__/`
- `apps/dashboard/src/__tests__/fixtures/`

Expected dashboard package/config files:

- `apps/dashboard/package.json`
- `apps/dashboard/next.config.mjs`
- `apps/dashboard/tsconfig.json`
- `apps/dashboard/README.md`
- `apps/dashboard/app/layout.tsx`
- `apps/dashboard/app/page.tsx`

Expected state and integration files:

- `apps/dashboard/src/lib/view-model/dashboard-view-model-adapter.ts`
- `apps/dashboard/src/lib/state/dashboard-state-provider.tsx`
- `apps/dashboard/src/lib/state/scenario-dashboard-adapter.ts`
- `apps/dashboard/src/lib/actions/scenario-controls.ts`
- `apps/dashboard/src/lib/actions/simulated-alert-approval.ts`
- `apps/dashboard/src/lib/evidence/evidence-link-policy.ts`

Expected shell and shared component files:

- `apps/dashboard/src/components/shell/DashboardShell.tsx`
- `apps/dashboard/src/components/shell/DashboardViewTabs.tsx`
- `apps/dashboard/src/components/shell/ScenarioControlBar.tsx`
- `apps/dashboard/src/components/shared/SyntheticDataBanner.tsx`
- `apps/dashboard/src/components/shared/SimulatedDraftLabel.tsx`
- `apps/dashboard/src/components/shared/ScoreBadge.tsx`
- `apps/dashboard/src/components/shared/EvidenceLink.tsx`
- `apps/dashboard/src/components/shared/EmptyState.tsx`
- `apps/dashboard/src/components/shared/LoadingState.tsx`
- `apps/dashboard/src/components/shared/ErrorState.tsx`

Expected Operations view files:

- `apps/dashboard/src/components/operations/OperationsView.tsx`
- `apps/dashboard/src/components/operations/ZoneSituationPanel.tsx`
- `apps/dashboard/src/components/operations/IncidentLifecycleTimeline.tsx`
- `apps/dashboard/src/components/operations/IncidentStatusPanel.tsx`
- `apps/dashboard/src/components/operations/ResourcePoolPanel.tsx`
- `apps/dashboard/src/components/operations/ActiveAssignmentsPanel.tsx`
- `apps/dashboard/src/components/degraded/DegradedModeBanner.tsx`
- `apps/dashboard/src/components/degraded/DataQualityPanel.tsx`

Expected Decisions view files:

- `apps/dashboard/src/components/decisions/DecisionsView.tsx`
- `apps/dashboard/src/components/decisions/HypothesisComparisonPanel.tsx`
- `apps/dashboard/src/components/decisions/ConfidenceSeverityPanel.tsx`
- `apps/dashboard/src/components/decisions/CandidateAllocationPanel.tsx`
- `apps/dashboard/src/components/decisions/SelectedPlanRationalePanel.tsx`
- `apps/dashboard/src/components/alerts/AlertSequencingPanel.tsx`
- `apps/dashboard/src/components/alerts/AlertApprovalPanel.tsx`
- `apps/dashboard/src/components/decisions/StakeholderDraftsPanel.tsx`
- `apps/dashboard/src/components/decisions/ActionLedgerPanel.tsx`

Expected Evidence view files:

- `apps/dashboard/src/components/evidence/EvidenceView.tsx`
- `apps/dashboard/src/components/evidence/SimulationPreviewPanel.tsx`
- `apps/dashboard/src/components/evidence/BaselinePreviewPanel.tsx`
- `apps/dashboard/src/components/evidence/TraceTimelinePanel.tsx`
- `apps/dashboard/src/components/evidence/SignalDecisionChainPanel.tsx`
- `apps/dashboard/src/components/evidence/RecoveryEvidencePanel.tsx`
- `apps/dashboard/src/components/evidence/RobustnessEvidenceCards.tsx`

Expected test files:

- `apps/dashboard/src/__tests__/dashboard-view-model-adapter.test.ts`
- `apps/dashboard/src/__tests__/dashboard-shell.test.tsx`
- `apps/dashboard/src/__tests__/operations-view.test.tsx`
- `apps/dashboard/src/__tests__/decisions-view.test.tsx`
- `apps/dashboard/src/__tests__/evidence-view.test.tsx`
- `apps/dashboard/src/__tests__/scenario-controls.test.tsx`
- `apps/dashboard/src/__tests__/alert-approval-safety.test.tsx`
- `apps/dashboard/src/__tests__/mobile-causality.test.tsx`
- `apps/dashboard/src/__tests__/action-ledger-panel.test.tsx`
- `apps/dashboard/src/__tests__/trace-timeline-panel.test.tsx`
- `apps/dashboard/src/__tests__/degraded-mode-display.test.tsx`
- `apps/dashboard/src/__tests__/dashboard-accessibility.test.tsx`
- `apps/dashboard/src/__tests__/scope-boundaries.test.tsx`

Expected evidence artifacts after real implementation verification:

- `evidence/demo/phase5_dashboard_evidence.md`
- `evidence/screenshots/phase5_dashboard_operations_initial.png`
- `evidence/screenshots/phase5_dashboard_operations_heat_active.png`
- `evidence/screenshots/phase5_dashboard_decisions_allocation.png`
- `evidence/screenshots/phase5_dashboard_decisions_alert_sequence.png`
- `evidence/screenshots/phase5_dashboard_after_mobile_recovery.png`
- `evidence/screenshots/phase5_dashboard_degraded_mode.png`
- `evidence/screenshots/phase5_dashboard_evidence_trace.png`
- `evidence/screenshots/phase5_dashboard_evidence_simulation_preview.png`
- `evidence/screenshots/phase5_dashboard_evidence_baseline_preview.png`
- `evidence/screenshots/phase5_dashboard_heat_evidence.png`
- `evidence/screenshots/phase5_dashboard_robustness_duplicate_downweight.png`
- `evidence/screenshots/phase5_dashboard_robustness_low_location_confidence.png`
- optional `evidence/screenshots/phase5_dashboard_robustness_rate_limit_fallback.png`

The evidence manifest header must state: `Blueprint Phase 5 dashboard evidence, produced by implementing phase6.md`.

## 10. Files expected to be modified

Existing files the implementation agent for this `planning/phases/phase6.md` artifact may modify:

- `apps/dashboard/README.md`
- `package.json`
- active lockfile only when the active package manager requires it
- `README.md`
- `planning/supporting/verification_matrix.md`

Conditional existing files the implementation agent may modify only for narrow exports or documentation when prior packages already implement the needed logic:

- `packages/scenario/src/index.ts`
- `packages/scenario/README.md`
- `packages/agents/src/index.ts`
- `packages/agents/README.md`

Modification rules:

- `apps/dashboard/README.md`: document dashboard setup, scope boundary, three views, controls, evidence labels, and what the dashboard does not own.
- `package.json`: add root scripts only for dashboard build/test/dev when needed.
- Active lockfile: update only if dashboard dependencies are installed with the active package manager.
- `README.md`: update current implementation status and dashboard usage only; do not claim final demo, full simulation engine, baseline engine, or submission package completion.
- `planning/supporting/verification_matrix.md`: update only rows genuinely improved by real dashboard evidence. Keep final prototype, final demo, final submission, full simulation engine, and full baseline engine rows planned unless separately proven. For simulation/baseline preview rows, use honest statuses such as `dashboard_preview_ready`, `canonical_metric_render_ready`, or `pending_phase6_metric_behavior`; do not mark VM-014, VM-015, or VM-023 complete from pending preview panels.
- Conditional package exports: only expose existing scenario/agent selectors already implemented by prior phases. Do not add dashboard business logic to shared packages in this phase.

Existing files that must not be modified:

- `context.md`
- `planning/blueprint.md`
- `planning/supporting/architecture.md`
- `planning/supporting/visual_design.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/data_contracts.md`
- `planning/phases/phase1.md`
- `planning/phases/phase2.md`
- `planning/phases/phase3.md`
- `planning/phases/phase4.md`
- `planning/phases/phase5.md`
- optional coordinator-supplied carry-forward notes, if explicitly provided
- `planning/phases/phase6.md` after implementation begins, unless the user explicitly asks for plan remediation

## 11. Dashboard scope boundary requirements

The dashboard must be full for DrainGuard and narrow for everything else.

Required boundaries:

- Show only the selected Islamabad G-10 water incident and the synthetic heat emergency.
- Show water-main burst as a competing hypothesis for `inc_g10_water_001`, not a separate city incident.
- Group all surfaces into Operations, Decisions, and Evidence.
- Keep dashboard read-mostly except deterministic scenario controls and simulated alert approval controls.
- Label demo controls as demo controls.
- Label all scenario data as synthetic.
- Label all alert and stakeholder messages as simulated drafts.
- Keep mobile verification as the main recovery trigger.

Forbidden dashboard scope:

- No citywide search.
- No arbitrary incident creation.
- No real dispatch controls.
- No real alert sending.
- No production user management or permissions.
- No full GIS editor.
- No multi-city or all-hazards modules.
- No dashboard-only recovery in the main path.
- No extra crisis cards beyond the G-10 water incident and synthetic heat incident.

## 12. Dashboard architecture requirements

The dashboard must be a consumer of canonical scenario and agent state, not a new business-state owner.

Architecture requirements:

- Use `DashboardViewModel` or an equivalent canonical selector output from shared packages.
- Keep route/view state local to dashboard, but keep incident, resource, alert, message, trace, simulation, and baseline data canonical.
- Dashboard may write only scenario control events and simulated alert approval actions.
- Simulated alert approval must be request/result based: dashboard emits a request through `simulated-alert-approval.ts`, and the approved state boundary returns updated `PublicAlert`, `ActionLedgerEntry`, and trace refs.
- Dashboard must not write `FieldVerificationReport`, `ResponderStatusUpdate`, `CrisisClassification`, `ResourceAllocation`, `StakeholderMessage`, `AgentOutput`, `AgentTraceEvent`, `SimulationResult`, or `BaselineComparison` directly.
- Dashboard components must not directly mutate canonical `PublicAlert` objects.
- Dashboard replay of mobile verification may exist only as a backup control labeled captured/replayed mobile evidence.
- Every visible evidence link must point to a canonical object id or honest blocked/pending status.
- Dashboard must preserve the active package manager and workspace import patterns from previous phases.

## 13. Operations view requirements

Operations view must answer: what is happening now?

Required content:

- Scenario step id and scenario time.
- `Synthetic demo data` banner.
- Current data-quality banner, including stale traffic state.
- Zone situation panel for G-10, synthetic heat zone, emergency corridor, utility depot, and command context where fixtures provide them.
- Incident list with `inc_g10_water_001` and `inc_heat_zone_h_001`.
- Incident lifecycle state for each incident.
- G-10 hypothesis summary with flood and water-main confidence.
- Heat emergency compact status with severity, confidence, affected population estimate, and protected resource.
- Resource pool with available, proposed, assigned, released, reassigned, and blocked states.
- Active assignments, including mobile verification task status and accepted verification result after `step_008_mobile_verification`.
- Timeline of signals and state changes using canonical scenario step ids.

Acceptance focus:

- The view must never imply citywide coverage.
- The view must make the heat incident active, not decorative.
- The view must show recovery only after accepted mobile verification in the main path.

## 14. Decisions view requirements

Decisions view must answer: what did the agents recommend and why?

Required content:

- Hypothesis comparison panel for urban flood vs water-main burst.
- Confidence and severity factor panel using canonical score labels.
- Candidate allocation panel showing 2-3 candidate plans.
- Selected plan rationale showing why the chosen plan protects heat response while addressing G-10.
- Resource trade-off display showing constrained resources and scarcity.
- Alert sequencing panel showing staged zone messages, sequence order, side-effect risk, and human approval state.
- Stakeholder drafts for public, traffic police, field responder/rescue, health/hospital, water utility, and command/media summary where scenario state provides them.
- Compact action ledger for contract-valid statuses: `proposed`, `pending_approval`, `approved_for_simulation`, `simulated`, `updated`, `retracted`, `released`, and `archived` where applicable. Correction actions must use `actionType = alert_correction`; do not introduce `corrected` as an `ActionLedgerEntry.status`.

Acceptance focus:

- The dashboard must show why resources are not all sent to the visually dramatic water incident.
- Alert controls must remain simulated and human-approved.
- Action ledger entries must link to trace/action ids rather than decorative text.

## 15. Evidence view requirements

Evidence view must answer: how can judges verify the system is agentic and better than a simple baseline?

Required content:

- Before/after simulation preview panel that renders existing `SimulationResult` data or selector-provided pending state.
- Same-input baseline preview panel that renders existing `BaselineComparison` data or selector-provided pending state.
- Antigravity trace timeline with observe, reason, decide, act, evaluate, and adapt events.
- Signal-to-decision chain linking input signals, agent outputs, action ledger entries, and state changes.
- Recovery evidence panel showing accepted mobile verification, reclassification, alert correction, utility message, resource release/reassignment, and trace refs.
- Degraded-mode proof showing stale traffic, cached traffic plus field reports, confidence/source-quality effect, conservative alert timing, and fallback action ledger ref.
- Secondary robustness cards for duplicate/downweighted social signal, low-location-confidence signal, and rate-limit/manual fallback when evidence exists.
- Export/evidence readiness status for dashboard screenshots and trace refs.

Acceptance focus:

- The view may preview simulation and baseline evidence, but it must not implement metric algorithms.
- If full simulation or baseline evidence is pending for the next phase, the view must say so honestly.
- Dashboard preview panels may prove only that the dashboard has slots for canonical simulation/baseline evidence. They do not prove full before/after simulation or baseline behavior unless canonical `SimulationResult` or `BaselineComparison` objects with linked `AgentOutput` and trace refs already exist.
- Pending simulation/baseline panels must be labeled as preview or pending outcome evidence, not completed outcome evidence.
- Every visible outcome metric must be labeled `Estimated` and `Scenario model` or equivalent.

## 16. Incident timeline requirements

The incident timeline must show the ordered scenario story without becoming a raw log dump.

Required scenario steps:

- `step_001_social_water`
- `step_002_social_cluster`
- `step_003_rainfall_support`
- `step_004_traffic_spike`
- `step_005_heat_signal`
- `step_006_heat_escalation`
- `step_007_utility_clue`
- `step_008_mobile_verification`
- `step_009_traffic_stale`
- `step_010_simulation_update`
- `step_011_baseline_compare`

Required secondary evidence anchors:

- `step_r01_duplicate_social_downweight`
- `step_r02_low_location_confidence`
- `step_r03_rate_limit_fallback`

Timeline display requirements:

- Show step id, time, source, incident impact, and trace/action refs where relevant.
- Mark replayed/captured steps distinctly from live steps.
- Preserve old classification history after reclassification.
- Show `step_008_mobile_verification` as mobile-originated evidence in the main path.
- Avoid long paragraphs; use compact operational rows.

## 17. Signal fusion display requirements

Signal fusion display must show how the initial water and heat incidents are formed.

Required content:

- Citizen/social water reports and clustered mention velocity.
- Weather rainfall support.
- Traffic congestion spike.
- Utility clue as contradiction.
- Field responder verification as high-credibility evidence after mobile submission.
- Heat clinic/call subtype signal, heat index, and synthetic vulnerability context.
- Source credibility, location confidence, freshness, duplicate/downweight flags, and contradiction level where available.
- Signal Fusion Agent trace/output refs using the approved `signal_fusion` output type where available.

Acceptance focus:

- Do not show a naked confidence percentage without factors.
- Do not treat `clinic_call` as a top-level source.
- Do not hide contradicting evidence before verification.

## 18. Agent trace display requirements

The trace display must be concise, judge-readable, and linked.

Required trace categories:

- Signal interpretation.
- Signal fusion.
- Confidence scoring.
- Crisis classification.
- Severity assessment.
- Resource trade-off.
- Alert sequencing.
- Verification task creation.
- Field report adaptation.
- False-positive flood classification recovery.
- Degraded-mode fallback.
- Simulation assumption review.
- Baseline fairness review.

Required fields when available:

- Trace event id.
- Scenario step id.
- Agent name.
- Trace kind: observe, reason, decide, act, evaluate, or adapt.
- Agent run id.
- Agent output id.
- Tool/action refs or explicit no-tool-call reason.
- State delta summary.
- Related action ledger ids.
- Provenance label.

Acceptance focus:

- Do not show raw verbose logs as the main UI.
- Do not present test-only traces as Antigravity evidence.
- Do not omit blocked/captured/live provenance labels.

## 19. Resource allocation display requirements

The resource display must make constrained trade-offs obvious.

Required resources:

- 2 rescue teams.
- 2 medical outreach or ambulance units.
- 2 traffic police units.
- 1 utility repair crew.
- 1 water tanker or cooling support unit.

Required display:

- Current availability and assignment state.
- Candidate plans: flood-heavy, balanced selected, and recovery/utility-focused or equivalent fixture-backed options.
- Selected plan score factors: response time, vulnerability coverage, congestion impact, resource utilization, confidence adjustment, side-effect risk.
- Heat emergency protection: at least one relevant medical/water/cooling resource protected or assigned.
- Post-verification recovery: utility crew primary, rescue release/reassignment where life-safety risk drops, traffic police retained if road impact remains.

Acceptance focus:

- Do not build an optimization solver in the dashboard.
- Do not hide the heat resource trade-off.
- Do not display resource states unsupported by canonical data.

## 20. Public alert sequencing display requirements

Public alert UI must look careful, staged, simulated, and human-approved.

Required content:

- Zone and audience.
- Message purpose.
- Sequence order.
- Recommended timing.
- Side-effect risk.
- Approval state.
- Current draft text.
- Staging rationale.
- Safety override status.
- Correction/narrowing/retraction after mobile verification.

Required controls:

- Simulated approval for draft alert only.
- Approval action must be clearly labeled as simulation.
- No real send button.
- Dashboard approval emits a simulated approval request through `simulated-alert-approval.ts`; the approved state boundary returns updated `PublicAlert`, `ActionLedgerEntry`, and trace refs.
- Dashboard components must not directly mutate canonical `PublicAlert` objects.

Acceptance focus:

- Every public alert must say `Simulated draft, not sent`.
- Human approval state must be visible.
- The dashboard must never imply real alert delivery.
- Lower-risk delays must be framed as avoiding congestion, not hiding danger.

## 21. Field verification/replanning display requirements

Dashboard recovery must be caused by mobile field verification in the main path.

Required content:

- Verification task created at `step_007_utility_clue`.
- Mobile status history from assigned/en route/on scene/submitted where available.
- Accepted `FieldVerificationReport` at `step_008_mobile_verification`.
- Link to the Phase 5 mobile evidence manifest row plus mobile screenshot or recording note proving the accepted report was produced by the mobile app.
- Visible accepted report id and `postSubmitResult` id or metric-pending ref used by the dashboard recovery state.
- Report evidence summary: shallow localized water, visible pipe leakage, partial road blockage, high location confidence, high responder confidence.
- Classification shift from probable flood toward likely or confirmed water-main burst.
- Resource release or reassignment.
- Corrected/narrowed/retracted flood alert draft.
- Utility message created or updated.
- Trace/action refs proving adaptation.

Acceptance focus:

- Main dashboard recovery must not appear before accepted mobile verification.
- A standalone dashboard fixture is not enough proof; recovery evidence must cite the prior mobile artifact, accepted report id, trace/action refs, and replay/live provenance.
- Dashboard replay control may exist only as backup and must be labeled captured/replayed mobile verification.
- Weak, incomplete, contradictory, unable, delayed, pending, or failed verification states must not show likely/confirmed water-main recovery.

## 22. Heat emergency display requirements

Heat emergency must be compact but real.

Required content:

- Synthetic heat zone label.
- Heat index signal and clinic/call subtype signal.
- Synthetic vulnerability factor.
- Affected population estimate.
- Severity and confidence as separate values.
- Protected or assigned resource.
- Health/hospital draft.
- Public heat safety draft.
- Command/media summary.
- Heat outcome metric preview or pending state.

Acceptance focus:

- The heat emergency must visibly compete for resources.
- Heat must not become a full separate heatwave product.
- No real personal vulnerability data may appear.

## 23. Water-main burst recovery display requirements

Water-main recovery is the signature adaptation moment.

Required before-verification display:

- G-10 water accumulation incident is real.
- Urban flood is probable.
- Water-main burst is a competing hypothesis.
- Utility clue raises contradiction.
- Verification is requested instead of silent overwrite.

Required after-verification display:

- Water-main confidence rises.
- Flood confidence drops.
- Previous flood classification remains in timeline/history.
- Public flood alert is corrected, narrowed, or retracted.
- Utility repair message is highlighted.
- Rescue resource is released or reassigned if scenario data supports it.
- Traffic control remains if road impact persists.
- Trace explains evidence shift and operational consequences.

Acceptance focus:

- Recovery language must frame the change as adaptation to better evidence.
- Do not imply the water accumulation was fake.

## 24. Simulation and baseline preview requirements

This phase may display simulation and baseline outputs. It must not implement the full simulation or baseline engine.

Allowed in this phase:

- Render existing `SimulationResult` objects.
- Render existing `BaselineComparison` objects.
- Render selector-provided metric refs.
- Render metric-pending states for the next phase.
- Render agent output refs for simulation assumption review and baseline fairness review.
- Render helper metric provenance labels if provided by prior phases.

Required preview metrics when available:

- `responseTimeMinutes`
- `congestionIndex`
- `resourceUtilizationPct`
- `heatVulnerabilityCoveragePct`
- `alertSideEffectRiskScore`
- `correctionTimeMinutes`

Required labels:

- `Estimated`.
- `Scenario model`.
- `Same synthetic inputs`.
- `Baseline manual-review delay is assumed`.

Required preview status language:

- Use `dashboard_preview_ready` when a panel proves only that the dashboard can display the evidence slot.
- Use `canonical_metric_render_ready` only when canonical `SimulationResult` or `BaselineComparison` objects and linked `AgentOutput`/trace refs are rendered.
- Use `pending_phase6_metric_behavior` when metric behavior belongs to the next simulation/baseline phase.

Forbidden in this phase:

- New metric formulas inside dashboard components.
- New baseline behavior implementation.
- New simulation engine implementation.
- Claims that Phase 6 simulation/baseline work is complete.
- Verification matrix completion for VM-014, VM-015, or VM-023 based only on pending preview panels.

## 25. Degraded-mode display requirements

Degraded mode must feel controlled, not broken.

Required trigger display:

- `step_009_traffic_stale`.
- Stale or unavailable traffic feed.
- Last updated timestamp where available.
- Fallback mode: cached traffic plus field reports.
- Confidence/source-quality impact.
- Conservative alert sequencing.
- Related trace and action ledger refs.

Required copy:

- `Traffic feed stale.`
- `Using cached traffic plus field reports.`
- `Routing confidence reduced.`
- `Alert timing set to conservative mode.`

Acceptance focus:

- If displaying a data-quality score, label it source quality, not incident confidence.
- Do not make the dashboard look failed.
- Do not hide degraded mode in fine print.

## 26. Dashboard view model integration requirements

Dashboard UI must consume canonical data.

Required integration:

- Use `DashboardViewModel` or equivalent selector output for view data.
- Keep dashboard adapters thin.
- Keep view switching state local and non-authoritative.
- Reference canonical ids for incidents, resources, alerts, messages, traces, action ledger entries, simulation results, baseline comparisons, and data-quality objects.
- Do not copy business objects into dashboard-only state.
- Do not create UI-only crisis status, confidence label, severity label, alert status, resource status, or trace kind values.

Required adapter tests:

- Opening state.
- Initial water signal state.
- Heat active state.
- Allocation decision state.
- Alert sequence state.
- After accepted mobile verification state.
- Degraded traffic state.
- Evidence close state.

## 27. Mobile-to-dashboard causality requirements

The dashboard must preserve this causal chain:

1. Agent sees contradiction at `step_007_utility_clue`.
2. Agent creates mobile verification task.
3. Mobile responder submits accepted `FieldVerificationReport` at `step_008_mobile_verification`.
4. Phase 5 mobile evidence manifest records the accepted report id, mobile screenshot or recording note, and `postSubmitResult` id or metric-pending ref.
5. Agent/state boundary updates classification, resources, alerts, messages, action ledger, trace refs, and metric refs or pending state.
6. Dashboard renders the updated state and links back to the Phase 5 mobile evidence artifact.

Required display rule:

- Dashboard recovery panels must include a visible `Triggered by mobile field verification` or equivalent source label.
- Dashboard may show a replayed verification only in backup mode, labeled captured/replayed.
- Dashboard controls must not create a fresh `FieldVerificationReport` in the main path.
- Dashboard recovery panels must display or link the accepted `FieldVerificationReport` id, Phase 5 mobile evidence manifest row, mobile screenshot or recording note, `postSubmitResult` or metric-pending ref, and related trace/action refs.

Required tests:

- Recovery state does not render in main mode before accepted mobile verification.
- Replay control renders replay label and cannot be mistaken for live mobile submission.
- Weak or failed verification states do not produce likely/confirmed recovery.

## 28. Action ledger integration requirements

Dashboard action ledger must show simulated actions as operational memory.

Required action types:

- `traffic_reroute`
- `responder_dispatch`
- `hospital_prepare`
- `utility_ticket`
- `public_alert_draft`
- `resource_release`
- `resource_reallocation`
- `verification_task`
- `alert_correction`
- `degraded_mode_fallback`

Required ledger fields:

- Action id.
- Type.
- Status.
- Created by agent.
- Trigger ref.
- Target ref.
- Summary.
- Stakeholder where relevant.
- Related message/alert/resource ids.
- Related simulation result id when available.
- Related trace event ids.

Acceptance focus:

- Ledger must be compact and readable.
- Ledger status rendering must use only the `planning/supporting/data_contracts.md` `ActionLedgerEntry.status` enum values: `proposed`, `pending_approval`, `approved_for_simulation`, `simulated`, `updated`, `retracted`, `released`, and `archived`.
- Correction actions use `actionType = alert_correction`; `corrected` is not a valid ledger status.
- Ledger must link actions to signal/agent decisions, not just display labels.
- Ledger must not imply real-world execution.

## 29. Evidence artifact linking requirements

Dashboard evidence must be linkable to exported or planned artifacts.

Required links:

- `AgentRun` ids when available.
- `AgentOutput` ids when available.
- `AgentTraceEvent` ids.
- `ActionLedgerEntry` ids.
- `SimulationResult` id or pending state.
- `BaselineComparison` id or pending state.
- Phase 5 mobile evidence manifest row for accepted mobile verification.
- Mobile screenshot or recording note proving the accepted report came from the mobile responder app.
- Accepted `FieldVerificationReport` id.
- Mobile `postSubmitResult` id or metric-pending ref.
- Scenario step ids.
- Verification matrix row ids where practical.
- Screenshot filenames in the evidence manifest after capture.

Evidence manifest requirements:

- Path: `evidence/demo/phase5_dashboard_evidence.md`.
- Header maps blueprint Phase 5 to `planning/phases/phase6.md`.
- Records source documents read.
- Records package manager and commands run.
- Records screenshots captured.
- Records browser viewport checks.
- Records timed dashboard walkthrough duration, viewport, skipped panels, and whether dashboard stayed secondary to the mobile verification story.
- Records trace/export status as live, captured, replayed, test-only, blocked, or pending.
- Records verification matrix rows updated.
- Records whether simulation/baseline previews are `dashboard_preview_ready`, `canonical_metric_render_ready`, or `pending_phase6_metric_behavior`.
- Records heat evidence screenshot status and secondary robustness screenshot status, including skip reasons when optional/blocked.
- Records known blockers.

## 30. Accessibility and responsive layout requirements

Dashboard must be calm, dense, and readable.

Required responsive targets:

- Desktop: 1440 x 900.
- Laptop: 1280 x 800.
- Tablet: 768 x 1024.
- Narrow responsive check: 390 x 844.

Responsive rules:

- Three primary views remain reachable at every viewport.
- No horizontal overflow.
- No text overlap.
- No clipped buttons.
- No tiny unreadable map/zone labels.
- No long text inside badges.
- Cards use modest radius, 8px or less unless existing style says otherwise.
- No cards inside cards.
- No marketing hero.
- No decorative disaster imagery.
- No one-note palette.

Accessibility rules:

- WCAG AA contrast for text and critical states.
- Keyboard access for tabs, scenario controls, and simulated alert approval.
- Visible focus states.
- No color-only severity, confidence, degraded, or action-state meaning.
- Icon buttons need accessible labels.
- `Simulated draft, not sent` and `Synthetic demo data` labels must be screen-reader readable.

## 31. Empty/loading/error states

Required empty states:

- No active scenario incidents.
- No alert drafts waiting for approval.
- No agent decisions recorded yet.
- No simulation preview available yet.
- No baseline comparison available yet.
- No secondary robustness evidence captured yet.

Required loading states:

- Scenario step advancing.
- Dashboard state refreshing.
- Trace timeline loading.
- Evidence preview loading.

Required degraded/data-quality states:

- Traffic source stale or unavailable.
- `DataQualityStatus` available but reduced confidence or source quality.
- `DegradedModeEvent` active with cached traffic plus field reports.
- Conservative alert timing active because traffic source is stale.

Required error states:

- Scenario state unavailable.
- Agent trace evidence unavailable.
- Alert approval simulation failed.
- Dashboard could not reach mobile verification result.
- Metric refs missing.
- Dashboard could not load the `DataQualityStatus` or `DegradedModeEvent` needed to display stale traffic fallback.

Error-state rules:

- Explain what failed.
- Say whether the failure affects display, confidence, or action.
- Offer safe next step: retry, use captured/replayed evidence, continue with pending metric state, or return to mobile verification.
- Do not claim recovery, simulation, baseline, or trace evidence exists when it is unavailable.

## 32. Testing requirements

Required automated test categories:

- Dashboard view-model adapter tests.
- Operations view rendering tests.
- Decisions view rendering tests.
- Evidence view rendering tests.
- Scenario control tests.
- Simulated alert approval safety tests.
- Mobile-to-dashboard causality tests.
- Action ledger tests.
- Trace timeline tests.
- Degraded-mode display tests.
- Simulation/baseline preview tests.
- Scope-boundary tests forbidding citywide features and arbitrary incident creation.
- Accessibility label tests.
- Responsive smoke tests where feasible.

Required command checks:

- Dashboard package typecheck.
- Dashboard package tests.
- Dashboard build.
- Existing affected workspace tests if dashboard imports shared packages.

Testing rules:

- Do not skip causality tests.
- Do not mark dashboard complete if build fails.
- Do not create fake evidence to satisfy tests.
- Do not accept tests that only assert static text while ignoring canonical ids.
- Assert every rendered action ledger entry uses exact `planning/supporting/data_contracts.md` action type and status enum values.
- Assert simulated alert approval emits a request through `simulated-alert-approval.ts`, receives updated `PublicAlert`, `ActionLedgerEntry`, and trace refs from the approved boundary, and never directly mutates canonical `PublicAlert` objects.
- Assert simulation/baseline preview tests distinguish `dashboard_preview_ready`, `canonical_metric_render_ready`, and `pending_phase6_metric_behavior`.
- Assert pending preview panels cannot mark VM-014, VM-015, or VM-023 complete.
- Include a lightweight timed browser walkthrough after the mobile opening so dashboard navigation stays demo-doable and secondary to the mobile verification story.

## 33. Step-by-step implementation tasks

### Task P5-T01

- Task ID: P5-T01
- Task name: Confirm dashboard phase scope and dependencies
- Purpose: Ensure the implementation agent is building the dashboard phase from `planning/phases/phase6.md`, not recreating mobile, agents, scenario engine, simulation, baseline, or final submission work.
- Files/directories involved: `planning/phases/phase6.md`, `planning/phases/phase5.md`, optional coordinator-supplied carry-forward notes if explicitly provided, `apps/dashboard/`, `packages/contracts/`, `packages/scenario/`, `packages/agents/`, root package metadata.
- Exact action to perform: Read required source documents; run starting `git status --short`; identify active package manager; verify that `planning/phases/phase6.md` expands blueprint **Phase 5: Full operations dashboard bounded to DrainGuard scenario**; inspect whether prior phase outputs exist; confirm Phase 5 dashboard-handoff constraints were applied or implemented equivalently. The dependency checklist must specifically cover responder-settable vs system-owned status separation, weak/incomplete/contradictory verification handling, duplicate/low-confidence/false-positive controls, heat preservation, post-submit metric refs or metric-pending handoff, mobile screenshots/manifest, and verification matrix handoff.
- Acceptance criteria: Prior outputs are present or implementation stops with a clear blocker; active package manager is known; Phase 5 mobile evidence manifest row identifies the accepted `FieldVerificationReport` id, mobile screenshot or recording note, and `postSubmitResult` or metric-pending ref for dashboard recovery; no unresolved Phase 5 dashboard-handoff constraint blocks mobile causality, metric refs, post-submit result, screenshots, or dashboard handoff; no dashboard implementation begins before dependencies are checked.
- Verification method: Manual dependency checklist recorded in `evidence/demo/phase5_dashboard_evidence.md`.
- Dependencies: None.
- What not to do: Do not implement missing prior phases inside dashboard work; do not modify source planning documents.

### Task P5-T02

- Task ID: P5-T02
- Task name: Create minimal Next.js dashboard shell
- Purpose: Establish the dashboard app without adding broad product features.
- Files/directories involved: `apps/dashboard/package.json`, `apps/dashboard/next.config.mjs`, `apps/dashboard/tsconfig.json`, `apps/dashboard/app/layout.tsx`, `apps/dashboard/app/page.tsx`, `apps/dashboard/src/components/shell/`, root package metadata.
- Exact action to perform: Add the smallest Next.js app shell needed to render the dashboard, wire TypeScript to existing workspace packages, add package scripts with the active package manager, and route the root page to the dashboard shell.
- Acceptance criteria: Dashboard package resolves shared imports; app renders a shell with three primary view tabs; no landing page, admin route, citywide page, or arbitrary incident route exists.
- Verification method: Package script discovery, typecheck, and initial dashboard render test.
- Dependencies: P5-T01.
- What not to do: Do not use a new package manager; do not scaffold a marketing site; do not add pages outside the three-view dashboard.

### Task P5-T03

- Task ID: P5-T03
- Task name: Implement dashboard view-model adapter
- Purpose: Ensure dashboard renders canonical scenario and agent state rather than invented UI state.
- Files/directories involved: `apps/dashboard/src/lib/view-model/dashboard-view-model-adapter.ts`, `apps/dashboard/src/lib/state/scenario-dashboard-adapter.ts`, `apps/dashboard/src/__tests__/dashboard-view-model-adapter.test.ts`.
- Exact action to perform: Create a thin adapter around `DashboardViewModel` or equivalent selectors for opening, water signal, heat active, allocation, alert sequence, after mobile recovery, degraded mode, simulation preview, and baseline preview states.
- Acceptance criteria: Adapter returns canonical ids and display-ready summaries only; no dashboard-specific business objects are invented; missing simulation/baseline data becomes explicit pending state.
- Verification method: Adapter tests over canonical scenario snapshots.
- Dependencies: P5-T01.
- What not to do: Do not compute classifications, allocations, metric values, or baseline comparison in the adapter.

### Task P5-T04

- Task ID: P5-T04
- Task name: Build dashboard shell, tabs, and scenario control bar
- Purpose: Provide the command coordinator's three-view workspace and demo controls.
- Files/directories involved: `DashboardShell.tsx`, `DashboardViewTabs.tsx`, `ScenarioControlBar.tsx`, `scenario-controls.ts`, `dashboard-shell.test.tsx`, `scenario-controls.test.tsx`.
- Exact action to perform: Render tabs for Operations, Decisions, and Evidence; add demo controls for start, advance next step, trigger heat step if supported, trigger utility clue if supported, trigger stale traffic, reveal baseline preview, and backup replay mobile verification with clear labels.
- Acceptance criteria: Controls are labeled as deterministic demo controls; backup replay control is labeled captured/replayed; controls call approved scenario-control boundary only; keyboard navigation works.
- Verification method: Component tests and manual browser check.
- Dependencies: P5-T02, P5-T03.
- What not to do: Do not add dashboard controls that create arbitrary incidents, submit field verification, send real alerts, or directly mutate classifications/resources/traces.

### Task P5-T05

- Task ID: P5-T05
- Task name: Add shared dashboard safety and evidence components
- Purpose: Standardize critical labels and evidence links.
- Files/directories involved: `SyntheticDataBanner.tsx`, `SimulatedDraftLabel.tsx`, `ScoreBadge.tsx`, `EvidenceLink.tsx`, `EmptyState.tsx`, `LoadingState.tsx`, `ErrorState.tsx`.
- Exact action to perform: Implement reusable components for synthetic labels, simulated draft labels, confidence/severity badges, evidence refs, and operational empty/loading/error states.
- Acceptance criteria: Critical labels are visible and accessible; score badges keep confidence and severity separate; evidence links show canonical ids or honest pending/blocked labels.
- Verification method: Shared component tests and accessibility label tests.
- Dependencies: P5-T02.
- What not to do: Do not use color-only semantics; do not make evidence links decorative.

### Task P5-T06

- Task ID: P5-T06
- Task name: Implement Operations view
- Purpose: Show live scenario state for DrainGuard only.
- Files/directories involved: `OperationsView.tsx`, `ZoneSituationPanel.tsx`, `IncidentLifecycleTimeline.tsx`, `IncidentStatusPanel.tsx`, `ResourcePoolPanel.tsx`, `ActiveAssignmentsPanel.tsx`, `operations-view.test.tsx`.
- Exact action to perform: Render scenario step, synthetic label, zone situation, two active incidents, lifecycle states, resource pool, active assignments, and timeline rows using adapter data.
- Acceptance criteria: Operations view shows G-10 and heat-zone state without citywide controls; heat incident is active and resource-relevant; recovery appears only after accepted mobile verification.
- Verification method: Operations view tests for initial, heat active, and after-verification states.
- Dependencies: P5-T03, P5-T05.
- What not to do: Do not create a decorative map, citywide search, or additional incidents.

### Task P5-T07

- Task ID: P5-T07
- Task name: Implement degraded-mode Operations display
- Purpose: Make stale traffic fallback visible and controlled.
- Files/directories involved: `DegradedModeBanner.tsx`, `DataQualityPanel.tsx`, `degraded-mode-display.test.tsx`.
- Exact action to perform: Render stale traffic state, fallback source, last-updated data, source-quality/confidence-impact label, conservative alert timing copy, trace ref, and fallback action ref when `step_009_traffic_stale` is active.
- Acceptance criteria: Degraded mode is visible but does not make dashboard look broken; source quality is not mislabeled as incident confidence; fallback refs are canonical.
- Verification method: Degraded-mode tests and manual screenshot.
- Dependencies: P5-T03, P5-T06.
- What not to do: Do not hide stale data in fine print; do not invent source-quality scores.

### Task P5-T08

- Task ID: P5-T08
- Task name: Implement Decisions view hypothesis and scoring panels
- Purpose: Show how the system reasons about crisis type, confidence, and severity.
- Files/directories involved: `DecisionsView.tsx`, `HypothesisComparisonPanel.tsx`, `ConfidenceSeverityPanel.tsx`, `decisions-view.test.tsx`.
- Exact action to perform: Render flood and water-main competing hypotheses, confidence movements, supporting/contradicting signals, heat confidence/severity, and score factor summaries.
- Acceptance criteria: Both hypotheses are visible before verification; previous flood classification remains visible after recovery; heat confidence and severity remain separate.
- Verification method: Decisions view tests for pre- and post-verification states.
- Dependencies: P5-T03, P5-T05.
- What not to do: Do not overwrite history; do not merge severity and confidence into one risk score.

### Task P5-T09

- Task ID: P5-T09
- Task name: Implement allocation and resource trade-off panels
- Purpose: Show constrained resource decision quality.
- Files/directories involved: `CandidateAllocationPanel.tsx`, `SelectedPlanRationalePanel.tsx`, `ResourcePoolPanel.tsx`, `resource allocation portions of decisions-view.test.tsx`.
- Exact action to perform: Render candidate plans, selected plan rationale, resource scarcity, heat protection, G-10 assignments, and post-verification release/reassignment where canonical data provides it.
- Acceptance criteria: View shows why all resources are not sent to flood; heat receives meaningful coverage; recovery shows utility crew priority and resource release/reassignment.
- Verification method: Allocation component tests and manual visual review.
- Dependencies: P5-T08.
- What not to do: Do not implement a solver; do not hide the heat trade-off.

### Task P5-T10

- Task ID: P5-T10
- Task name: Implement public alert sequencing and simulated approval UI
- Purpose: Show staged alert drafts safely.
- Files/directories involved: `AlertSequencingPanel.tsx`, `AlertApprovalPanel.tsx`, `simulated-alert-approval.ts`, `alert-approval-safety.test.tsx`.
- Exact action to perform: Render staged alert sequence, side-effect risk, approval state, simulated draft labels, human approval requirement, correction/retraction after verification, and simulated approval action through `simulated-alert-approval.ts`.
- Acceptance criteria: No real send path exists; every alert is labeled `Simulated draft, not sent`; simulated approval emits a request through the approved dashboard write boundary and receives updated `PublicAlert`, `ActionLedgerEntry`, and trace refs; components do not directly mutate canonical `PublicAlert` objects; simulated approval cannot bypass required state; correction/retraction links to prior alert id.
- Verification method: Alert safety tests and manual browser check.
- Dependencies: P5-T03, P5-T05.
- What not to do: Do not add a "Send alert" command; do not imply real public authority.

### Task P5-T11

- Task ID: P5-T11
- Task name: Implement stakeholder drafts panel
- Purpose: Show focused stakeholder coordination.
- Files/directories involved: `StakeholderDraftsPanel.tsx`, `decisions-view.test.tsx`.
- Exact action to perform: Render public, traffic police, responder/rescue, health/hospital, water utility, and command/media draft messages where canonical state provides them, including updated/corrected messages after verification.
- Acceptance criteria: Messages are labeled simulated; heat-specific health/hospital draft is visible; water utility message appears after recovery; command summary remains concise.
- Verification method: Component tests for initial, heat active, and recovery states.
- Dependencies: P5-T08, P5-T10.
- What not to do: Do not add full hospital or utility operations modules.

### Task P5-T12

- Task ID: P5-T12
- Task name: Implement compact action ledger
- Purpose: Show operational actions and adaptations without implying real execution.
- Files/directories involved: `ActionLedgerPanel.tsx`, `action-ledger-panel.test.tsx`.
- Exact action to perform: Render action ledger entries with type, status, trigger, target, stakeholder, related alert/message/resource/simulation refs, and trace refs; support all required action types when present.
- Acceptance criteria: Ledger is compact; status values are limited to `proposed`, `pending_approval`, `approved_for_simulation`, `simulated`, `updated`, `retracted`, `released`, and `archived`; correction actions render as `actionType = alert_correction` and never as `status = corrected`; fallback actions use contract-valid type/status values; no entry implies real-world dispatch or alert delivery.
- Verification method: Action ledger tests and manual review.
- Dependencies: P5-T03, P5-T05.
- What not to do: Do not render raw JSON; do not omit trace/action refs.

### Task P5-T13

- Task ID: P5-T13
- Task name: Implement Evidence view trace timeline and signal chain
- Purpose: Make agentic evidence inspectable.
- Files/directories involved: `EvidenceView.tsx`, `TraceTimelinePanel.tsx`, `SignalDecisionChainPanel.tsx`, `trace-timeline-panel.test.tsx`.
- Exact action to perform: Render trace rows for required categories, signal-to-decision chain, run/output ids, tool/action refs or no-tool-call reasons, provenance labels, and blocked/pending states where evidence is not available.
- Acceptance criteria: Trace timeline is readable; observe/reason/decide/act/evaluate/adapt are represented when available; test-only or blocked evidence is not shown as final Antigravity proof.
- Verification method: Trace timeline tests and evidence view manual review.
- Dependencies: P5-T03, P5-T05.
- What not to do: Do not show decorative trace text without canonical refs.

### Task P5-T14

- Task ID: P5-T14
- Task name: Implement recovery evidence panel
- Purpose: Prove dashboard recovery is triggered by mobile verification.
- Files/directories involved: `RecoveryEvidencePanel.tsx`, `mobile-causality.test.tsx`.
- Exact action to perform: Render mobile verification source label, accepted report evidence summary, Phase 5 mobile evidence manifest link, mobile screenshot or recording note, accepted `FieldVerificationReport` id, `postSubmitResult` or metric-pending ref, classification shift, alert correction, utility message, resource release/reassignment, heat support preservation, trace/action refs, and metric refs or pending state.
- Acceptance criteria: Recovery panel does not appear as complete before accepted mobile verification in main path; recovery cites the mobile artifact or manifest row proving the accepted report was produced by the mobile app; replay mode is labeled captured/replayed; weak or failed reports show limited state and no likely/confirmed water-main recovery.
- Verification method: Mobile causality tests and manual scenario walkthrough.
- Dependencies: P5-T03, P5-T13.
- What not to do: Do not create dashboard-only recovery.

### Task P5-T15

- Task ID: P5-T15
- Task name: Implement simulation and baseline preview panels
- Purpose: Show outcome evidence availability without moving full simulation/baseline work into this phase.
- Files/directories involved: `SimulationPreviewPanel.tsx`, `BaselinePreviewPanel.tsx`, `evidence-view.test.tsx`.
- Exact action to perform: Render existing simulation and baseline objects when available; otherwise render explicit pending states. Show required metric names only when supplied by canonical data. Show estimate and same-input fairness labels plus one of `dashboard_preview_ready`, `canonical_metric_render_ready`, or `pending_phase6_metric_behavior`.
- Acceptance criteria: No metric calculation exists in dashboard components; available metrics link to `SimulationResult`, `BaselineComparison`, `AgentOutput`, and trace refs; pending state points to the later simulation/baseline phase; preview panels are labeled as previews and are not treated as completed outcome evidence.
- Verification method: Evidence view tests with available and pending fixtures.
- Dependencies: P5-T03, P5-T13.
- What not to do: Do not implement metric formulas; do not claim Phase 6 simulation/baseline completion.

### Task P5-T16

- Task ID: P5-T16
- Task name: Implement robustness evidence cards
- Purpose: Surface degraded mode and secondary robustness evidence.
- Files/directories involved: `RobustnessEvidenceCards.tsx`, `degraded-mode-display.test.tsx`, `evidence-view.test.tsx`.
- Exact action to perform: Render cards for stale traffic, duplicate social downweight, low-location-confidence, and optional rate-limit fallback when canonical evidence exists; otherwise show honest pending/unavailable states.
- Acceptance criteria: At least stale traffic is visible when `step_009_traffic_stale` is active; secondary cards link to trace/signal/data-quality refs or say pending; heat evidence can be captured in `phase5_dashboard_heat_evidence.png`; duplicate and low-location-confidence cards can be captured in their required robustness screenshots when evidence exists; no README-only robustness claim appears as completed UI evidence.
- Verification method: Robustness component tests and manual review.
- Dependencies: P5-T13.
- What not to do: Do not fabricate secondary robustness evidence.

### Task P5-T17

- Task ID: P5-T17
- Task name: Add dashboard scope-boundary tests
- Purpose: Prevent accidental citywide or production dashboard creep.
- Files/directories involved: `scope-boundaries.test.tsx`, dashboard routes and components.
- Exact action to perform: Add tests or static assertions confirming no arbitrary incident creation, citywide search, real alert send labels, real dispatch buttons, user management pages, admin settings, all-hazards modules, or extra dashboard views exist.
- Acceptance criteria: Scope-boundary tests fail if forbidden labels/routes/actions are introduced.
- Verification method: Run dashboard tests and inspect route/file tree.
- Dependencies: P5-T02 through P5-T16.
- What not to do: Do not rely only on manual discipline for scope control.

### Task P5-T18

- Task ID: P5-T18
- Task name: Add empty, loading, error, and pending states
- Purpose: Keep dashboard operational under missing or blocked evidence.
- Files/directories involved: `EmptyState.tsx`, `LoadingState.tsx`, `ErrorState.tsx`, dashboard view tests.
- Exact action to perform: Add operational empty/loading/error states for no incidents, no alert drafts, no traces, unavailable scenario state, failed alert approval simulation, missing metric refs, unavailable trace evidence, pending simulation/baseline outputs, and unavailable `DataQualityStatus`/`DegradedModeEvent` data needed to display stale traffic fallback. Treat stale traffic itself as a degraded/data-quality state, not a generic error.
- Acceptance criteria: States explain what is missing, whether action is affected, and the safe next step; stale traffic displays controlled degraded-mode copy; no unavailable evidence is shown as complete.
- Verification method: Component tests with missing-data fixtures.
- Dependencies: P5-T05, P5-T15, P5-T16.
- What not to do: Do not use generic "Something went wrong" states for operational evidence.

### Task P5-T19

- Task ID: P5-T19
- Task name: Add accessibility and responsive polish
- Purpose: Ensure dashboard is readable in demo and browser verification.
- Files/directories involved: dashboard components, `dashboard-accessibility.test.tsx`, styles.
- Exact action to perform: Add accessible labels, keyboard navigation, focus states, responsive layout constraints, text wrapping rules, and confidence label/score consistency checks for desktop, laptop, tablet, and narrow viewport checks.
- Acceptance criteria: Three views are reachable; no critical state is color-only; no horizontal overflow; no clipped controls; labels fit inside their containers.
- Verification method: Accessibility tests plus browser screenshots.
- Dependencies: P5-T04 through P5-T18.
- What not to do: Do not use decorative disaster imagery or hero sections.

### Task P5-T20

- Task ID: P5-T20
- Task name: Update dashboard documentation and README status
- Purpose: Document how to run and verify the dashboard without overclaiming later phases.
- Files/directories involved: `apps/dashboard/README.md`, `README.md`.
- Exact action to perform: Document dashboard setup, commands, three views, scenario-bounded scope, mobile-causality rule, simulated alert safety, evidence paths, browser verification expectations, and current implementation status.
- Acceptance criteria: Docs state the dashboard is bounded to DrainGuard scenario; docs do not claim full simulation engine, baseline engine, final demo, final submission, or production authority completion.
- Verification method: Manual doc review and search for overclaiming language.
- Dependencies: P5-T02 through P5-T19.
- What not to do: Do not edit source planning docs; do not claim final submission readiness.

### Task P5-T21

- Task ID: P5-T21
- Task name: Capture dashboard evidence screenshots and manifest
- Purpose: Produce real dashboard evidence for audit and demo planning.
- Files/directories involved: `evidence/demo/phase5_dashboard_evidence.md`, `evidence/screenshots/`.
- Exact action to perform: After browser verification, capture required screenshots for Operations initial, Operations heat active, Decisions allocation, Decisions alert sequence, after mobile recovery, degraded mode, trace evidence, simulation preview, baseline preview, heat evidence, duplicate-downweight robustness, and low-location-confidence robustness. Capture optional rate-limit fallback only if supported by canonical evidence. Record commands, viewport, timed dashboard walkthrough duration, capture date, provenance, scenario step ids, Phase 5 mobile evidence links, accepted report id, trace/action refs, replay/live provenance, and skipped captures with reasons in the manifest.
- Acceptance criteria: Evidence manifest maps `planning/phases/phase6.md` to blueprint Phase 5; screenshots are real captures; after-mobile-recovery screenshot manifest entry links to the prior mobile evidence artifact, accepted report id, trace/action refs, and replay/live provenance; heat screenshot shows active heat incident, protected resource, health/hospital draft, public heat safety draft, command summary, and heat outcome preview or pending state; skipped screenshots have explicit reasons and substitute notes if any.
- Verification method: Manual manifest and screenshot file review.
- Dependencies: P5-T19 and browser verification.
- What not to do: Do not create empty image files; do not use mock screenshots not produced from the running app.

### Task P5-T22

- Task ID: P5-T22
- Task name: Update verification matrix conservatively
- Purpose: Keep requirement evidence honest.
- Files/directories involved: `planning/supporting/verification_matrix.md`, `evidence/demo/phase5_dashboard_evidence.md`, dashboard screenshots.
- Exact action to perform: Update only rows genuinely improved by dashboard evidence, especially VM-009, VM-010, VM-011, VM-012, VM-013, VM-014, VM-015, VM-016, VM-017, VM-018, VM-019, VM-023, VM-024, VM-029, VM-030, VM-031, VM-032, VM-034, VM-035, VM-037, VM-039, and VM-040 where dashboard evidence actually proves the row or a dashboard-facing portion.
- Acceptance criteria: VM-029 reflects dashboard implementation evidence; rows for full simulation/baseline/final demo/final prototype/final submission remain planned or partial unless separately proven; VM-014, VM-015, and VM-023 are not marked complete from pending preview panels; simulation/baseline rows use `dashboard_preview_ready`, `canonical_metric_render_ready`, or `pending_phase6_metric_behavior` when only dashboard-facing proof exists; every update cites real dashboard evidence.
- Verification method: Review `git diff -- planning/supporting/verification_matrix.md` against manifest and screenshots.
- Dependencies: P5-T21.
- What not to do: Do not mark final prototype, final demo, full Phase 6 simulation, baseline engine, or submission package complete because dashboard screens exist.

### Task P5-T23

- Task ID: P5-T23
- Task name: Run full dashboard verification and final scope review
- Purpose: Confirm this phase is complete and stayed inside dashboard scope.
- Files/directories involved: dashboard app, docs, evidence, `planning/supporting/verification_matrix.md`, git status.
- Exact action to perform: Run dashboard tests, typecheck, build, browser verification, timed dashboard walkthrough, evidence review, matrix diff review, forbidden-file review, MVP cutline review, and final `git status --short`.
- Acceptance criteria: Dashboard works or blockers are documented; must-finish MVP items are complete or explicitly blocked; should/nice items are not used to delay safe handoff; no forbidden files changed; no mobile, scenario engine, agent orchestration, full simulation, baseline engine, final demo, or `planning/phases/phase7.md` work slipped in.
- Verification method: Command results, browser screenshots, manual diff review.
- Dependencies: P5-T20 through P5-T22.
- What not to do: Do not end the phase while dashboard build or core causality tests fail without reporting a blocker.

## 34. Step-by-step verification tasks

### Task P5-V01

- Task ID: P5-V01
- Task name: Verify source documents and prior phase dependencies
- Purpose: Confirm dashboard implementation used the correct planning stack and did not compensate for missing prior phases.
- Files/directories involved: source docs, `apps/`, `packages/`, evidence folders.
- Exact action to perform: Check the evidence manifest for the source document list, starting git status, active package manager, prior phase dependency results, Phase 5 dashboard-handoff checklist results, and accepted mobile evidence refs.
- Acceptance criteria: Manifest states `planning/phases/phase6.md` expands blueprint Phase 5; missing dependencies are documented; responder/status separation, verification-quality handling, duplicate/low-confidence/false-positive controls, heat preservation, metric handoff, mobile screenshot/manifest proof, and verification matrix handoff are resolved or listed as blockers for dashboard handoff; no prior phase scope was silently recreated.
- Verification method: Manual manifest review.
- Dependencies: P5-T01.
- What not to do: Do not accept dashboard code that invented missing contracts or agent evidence.

### Task P5-V02

- Task ID: P5-V02
- Task name: Verify dashboard app starts and builds
- Purpose: Confirm the dashboard is runnable for demo and evidence capture.
- Files/directories involved: `apps/dashboard/`, root package metadata.
- Exact action to perform: Run dashboard typecheck, tests, and build with the active package manager; start the local dashboard dev server for browser verification.
- Acceptance criteria: Typecheck, tests, and build pass, or any failure is documented as a blocker with exact command and summary.
- Verification method: Command output recorded in evidence manifest.
- Dependencies: P5-T23.
- What not to do: Do not claim dashboard complete when build fails.

### Task P5-V03

- Task ID: P5-V03
- Task name: Verify three-view dashboard boundary
- Purpose: Confirm dashboard honors Operations, Decisions, and Evidence grouping.
- Files/directories involved: dashboard shell and route files.
- Exact action to perform: Inspect routes/components and run shell tests to confirm only the three primary views are exposed in the main dashboard.
- Acceptance criteria: No extra dashboard modules, citywide pages, admin pages, or arbitrary incident creation routes exist.
- Verification method: `rg --files apps/dashboard` plus scope-boundary tests.
- Dependencies: P5-T04, P5-T17.
- What not to do: Do not accept hidden routes that broaden the product.

### Task P5-V04

- Task ID: P5-V04
- Task name: Verify Operations view
- Purpose: Confirm command coordinator can understand live scenario state.
- Files/directories involved: Operations view components.
- Exact action to perform: Run Operations view tests and manually inspect Operations screenshots for active incidents, zone panel, lifecycle, timeline, resource pool, assignments, synthetic label, and degraded banner when active.
- Acceptance criteria: G-10 and heat incidents are visible; water-main is not a separate incident; heat is active; no citywide UI appears.
- Verification method: Tests and screenshot review.
- Dependencies: P5-T06, P5-T07, P5-T21.
- What not to do: Do not accept an Operations view that is only a KPI wall.

### Task P5-V05

- Task ID: P5-V05
- Task name: Verify Decisions view
- Purpose: Confirm dashboard shows agent decisions and trade-offs.
- Files/directories involved: Decisions view components.
- Exact action to perform: Run Decisions view tests and inspect screenshots for hypotheses, score factors, candidate plans, selected rationale, alert sequence, stakeholder drafts, and action ledger.
- Acceptance criteria: Flood/water-main hypotheses remain visible; allocation explains heat protection; alert drafts are simulated and human-approved; ledger links to canonical refs and uses only contract-valid action type/status enum values.
- Verification method: Tests and screenshot review.
- Dependencies: P5-T08 through P5-T12, P5-T21.
- What not to do: Do not accept static panels without trace/action refs.

### Task P5-V06

- Task ID: P5-V06
- Task name: Verify Evidence view
- Purpose: Confirm dashboard supports judging evidence without overclaiming.
- Files/directories involved: Evidence view components.
- Exact action to perform: Run Evidence view tests and inspect screenshots for trace timeline, signal chain, recovery proof, degraded proof, secondary robustness cards, simulation preview or pending state, and baseline preview or pending state.
- Acceptance criteria: Evidence view links to canonical refs; pending simulation/baseline state is honest; preview panels expose `dashboard_preview_ready`, `canonical_metric_render_ready`, or `pending_phase6_metric_behavior`; estimated metrics are labeled when present; no test-only trace is shown as final evidence.
- Verification method: Tests and screenshot review.
- Dependencies: P5-T13 through P5-T16, P5-T21.
- What not to do: Do not accept README-only proof as completed UI evidence.

### Task P5-V07

- Task ID: P5-V07
- Task name: Verify mobile-to-dashboard causality
- Purpose: Ensure dashboard does not steal the recovery trigger from mobile.
- Files/directories involved: dashboard state adapter, recovery panel, scenario controls.
- Exact action to perform: Run causality tests for pre-verification, accepted verification, replay verification, and weak/failed verification states; manually inspect after-mobile-recovery screenshot and manifest entry.
- Acceptance criteria: Main recovery state appears only after accepted mobile verification; after-mobile-recovery screenshot and manifest link to the Phase 5 mobile evidence artifact, accepted report id, `postSubmitResult` or metric-pending ref, trace/action refs, and replay/live provenance; replay state is labeled captured/replayed; weak/failed states do not show likely/confirmed water-main recovery.
- Verification method: `mobile-causality.test.tsx` and manual screenshot review.
- Dependencies: P5-T14.
- What not to do: Do not accept dashboard-only recovery controls in the main path.

### Task P5-V08

- Task ID: P5-V08
- Task name: Verify public alert safety
- Purpose: Confirm the dashboard cannot be mistaken for real alerting.
- Files/directories involved: alert panels and approval action.
- Exact action to perform: Run alert approval tests and manually inspect alert screenshots for simulated labels, human approval, sequence order, correction/retraction, request/result boundary refs, and absence of real send language.
- Acceptance criteria: Every alert shows `Simulated draft, not sent`; approval is simulation-only; approval uses `simulated-alert-approval.ts` and receives updated `PublicAlert`, `ActionLedgerEntry`, and trace refs from the approved boundary; components do not directly mutate canonical `PublicAlert` objects; no real send action exists.
- Verification method: Alert safety tests and screenshot review.
- Dependencies: P5-T10.
- What not to do: Do not accept "Send" wording without simulated qualifier.

### Task P5-V09

- Task ID: P5-V09
- Task name: Verify degraded mode and data quality display
- Purpose: Confirm stale traffic fallback is visible and correctly labeled.
- Files/directories involved: degraded/data-quality components.
- Exact action to perform: Trigger `step_009_traffic_stale`; inspect banner, source quality, fallback source, conservative alert state, action ref, and trace ref.
- Acceptance criteria: Data-quality score is labeled source quality or confidence impact, not incident confidence; fallback copy is visible; app remains operational.
- Verification method: Degraded-mode tests and screenshot review.
- Dependencies: P5-T07, P5-T16.
- What not to do: Do not hide degraded mode or use generic error styling.

### Task P5-V10

- Task ID: P5-V10
- Task name: Verify accessibility and responsive layout
- Purpose: Confirm the dashboard is readable for recording and review.
- Files/directories involved: dashboard app and screenshots.
- Exact action to perform: Use browser verification at 1440 x 900, 1280 x 800, 768 x 1024, and 390 x 844; check keyboard navigation, focus states, text fit, contrast, labels, and no horizontal overflow; run the timed dashboard walkthrough after the mobile opening.
- Acceptance criteria: All primary views are usable; timed walkthrough covers Operations initial/heat, Decisions allocation/alert, after-mobile recovery, degraded banner, and Evidence trace/preview close without excessive panel hunting; no text overlap, clipped controls, unreadable labels, or color-only critical states.
- Verification method: Browser screenshots and accessibility tests.
- Dependencies: P5-T19, browser verification.
- What not to do: Do not claim responsive completion from desktop-only review.

### Task P5-V11

- Task ID: P5-V11
- Task name: Verify documentation, evidence, and matrix honesty
- Purpose: Ensure proof matches what was actually implemented.
- Files/directories involved: `README.md`, `apps/dashboard/README.md`, `evidence/demo/phase5_dashboard_evidence.md`, `evidence/screenshots/`, `planning/supporting/verification_matrix.md`.
- Exact action to perform: Review docs, screenshots, manifest, and matrix diff for overclaiming and missing evidence references.
- Acceptance criteria: Docs explain dashboard use and boundaries; manifest names `planning/phases/phase6.md`; matrix updates cite real dashboard evidence; pending previews do not mark VM-014, VM-015, or VM-023 complete; docs and matrix do not mark final prototype, full simulation engine, baseline engine, demo video, or submission complete.
- Verification method: Manual diff and evidence review.
- Dependencies: P5-T20 through P5-T22.
- What not to do: Do not let documentation polish substitute for real dashboard evidence.

### Task P5-V12

- Task ID: P5-V12
- Task name: Verify forbidden scope and final git state
- Purpose: Confirm phase stayed inside dashboard implementation boundaries.
- Files/directories involved: full workspace.
- Exact action to perform: Run final `git status --short`; inspect changed paths; search for forbidden dashboard production features, mobile rebuilds, agent/scenario/simulation/baseline implementations, real alert/send language, and `planning/phases/phase7.md`.
- Acceptance criteria: Changed files match Sections 9 and 10; no forbidden planning docs were modified; no fake evidence exists; unrelated dirty files are reported separately.
- Verification method: Git status, path review, targeted `rg` searches.
- Dependencies: P5-T23, P5-V01 through P5-V11.
- What not to do: Do not revert user-owned unrelated changes; do not conceal unexpected files.

## 35. Browser verification requirements

The implementation agent must run browser verification after the dashboard can start.

Required browser checks:

- Start the dashboard dev server with the active package-manager command.
- Open the dashboard in a browser at the local URL.
- Verify desktop viewport 1440 x 900.
- Verify laptop viewport 1280 x 800.
- Verify tablet viewport 768 x 1024.
- Verify narrow viewport 390 x 844.
- Check browser console for runtime errors.
- Run a lightweight timed walkthrough of the dashboard portion after the mobile opening:
  - mobile opening remains the demo opening outside dashboard
  - dashboard Operations initial water signals
  - dashboard Operations heat active
  - dashboard Decisions allocation
  - dashboard Decisions alert sequence
  - mobile verification happens outside dashboard
  - dashboard after-mobile recovery
  - dashboard degraded mode
  - dashboard Evidence trace/simulation/baseline preview close
- Record timed walkthrough duration, viewport, skipped panels, and whether the dashboard stayed secondary to the mobile verification story.
- Capture real screenshots listed in Section 9.
- Record skipped captures and reasons in `evidence/demo/phase5_dashboard_evidence.md`.

Browser verification must explicitly check that the dashboard cannot complete the main recovery without accepted mobile verification. The backup replay control may be tested, but the screenshot or manifest must label it as backup captured/replayed evidence. Any reduced-evidence exception used for final judging screenshots or recordings must cite `evidence/demo/reduced_evidence_approval.md`.

## 36. Manual review checklist

An auditor can use this checklist to judge Phase 5 dashboard implementation:

- The file being executed is `planning/phases/phase6.md`, and it expands blueprint **Phase 5: Full operations dashboard bounded to DrainGuard scenario**.
- Dashboard has exactly three primary views: Operations, Decisions, Evidence.
- Dashboard opens as an operations tool, not a marketing page.
- `Synthetic demo data` is visible.
- Public alerts say `Simulated draft, not sent`.
- Dashboard shows only G-10 water incident and synthetic heat incident.
- No citywide search, arbitrary incident creation, real dispatch, real alert sending, admin settings, or production user management exists.
- Operations view shows zone context, incidents, lifecycle, resource pool, assignments, timeline, and degraded state.
- Decisions view shows hypotheses, score factors, allocation plans, alert sequence, stakeholder drafts, and action ledger.
- Evidence view shows trace timeline, recovery proof, degraded proof, secondary robustness cards, simulation preview or pending state, and baseline preview or pending state.
- Water-main burst remains a competing hypothesis inside the G-10 water incident.
- Heat emergency has active resource/message/outcome evidence or an honest pending state where full outcome metrics belong to the next phase.
- Dashboard recovery occurs only after accepted mobile verification in the main path.
- Dashboard recovery links to Phase 5 mobile evidence artifact, accepted report id, `postSubmitResult` or metric-pending ref, and trace/action refs.
- Replay mobile verification is labeled backup captured/replayed.
- Alert approval is simulated only and goes through the request/result boundary; components do not mutate canonical `PublicAlert`.
- Action ledger entries link to canonical refs and use only contract-valid action type/status enum values.
- Trace timeline is concise and linked, not a raw log dump.
- Simulation and baseline previews are labeled preview/pending or canonical-metric render; they do not implement or invent metric algorithms and do not complete VM-014, VM-015, or VM-023 by themselves.
- Degraded-mode display labels source quality correctly.
- Stale traffic is displayed as degraded/data-quality state, not a generic dashboard error.
- Heat and secondary robustness screenshots are captured or skipped with explicit reasons.
- Timed dashboard walkthrough is recorded and keeps dashboard secondary to the mobile story.
- Accessibility and responsive checks pass or blockers are recorded.
- Evidence manifest and screenshots are real.
- `planning/supporting/verification_matrix.md` updates are conservative.
- No source planning docs were modified, and `planning/phases/phase7.md` was not created, deleted, or modified by this phase; pre-existing cleaned-stack phase files are allowed.

## 37. Definition of done

This phase is done when:

- Next.js dashboard exists under `apps/dashboard/` and starts successfully, or startup blocker is documented.
- Dashboard exposes Operations, Decisions, and Evidence views only.
- Dashboard consumes canonical dashboard view model data or equivalent selectors.
- Operations view shows scenario state, incidents, zone context, lifecycle, resources, assignments, and degraded state.
- Decisions view shows hypotheses, score factors, candidate allocation, selected rationale, alert sequence, stakeholder drafts, and action ledger.
- Evidence view shows trace timeline, recovery proof, degraded proof, secondary robustness links, simulation preview or pending state, and baseline preview or pending state.
- Mobile verification remains the causal trigger for dashboard recovery in the main path.
- Dashboard recovery proof links to the real Phase 5 mobile evidence artifact, accepted report id, and `postSubmitResult` or metric-pending ref.
- Public alerts remain simulated drafts with human approval.
- Simulated approval uses the approved request/result boundary and does not directly mutate canonical public alert data.
- Action ledger display uses only contract-valid status enum values and `alert_correction` action type for corrections.
- Dashboard remains scenario-bounded and does not include citywide production features.
- Synthetic and simulated labels are visible.
- Automated tests, typecheck, and build pass or blockers are documented.
- Browser verification has been completed across required viewports.
- Timed dashboard walkthrough has been recorded and confirms the dashboard remains secondary to the mobile verification story.
- Real screenshots and `evidence/demo/phase5_dashboard_evidence.md` exist or skipped captures are documented with reasons.
- Heat, duplicate-downweight, and low-location-confidence evidence screenshots exist or are explicitly skipped with evidence-based reasons.
- README and `apps/dashboard/README.md` document usage and boundaries without overclaiming.
- `planning/supporting/verification_matrix.md` is updated only for real dashboard evidence and does not mark VM-014, VM-015, or VM-023 complete from pending preview panels.
- No mobile rebuild, scenario engine work, agent orchestration work, full simulation/baseline engine work, final submission packaging, fake evidence, source planning doc modification, or new phase file is created.

## 38. Do's

- Do keep dashboard bounded to DrainGuard scenario.
- Do honor DG-D006 by giving full scenario operations visibility.
- Do keep mobile verification as the causal center.
- Do use canonical contracts and selectors.
- Do group dashboard content into Operations, Decisions, and Evidence.
- Do show heat emergency as compact but real.
- Do show flood and water-main as competing hypotheses.
- Do label synthetic data and simulated drafts clearly.
- Do show resource trade-offs and heat protection.
- Do show action ledger and trace refs.
- Do show degraded mode as controlled fallback.
- Do render simulation/baseline previews only from existing refs or pending state.
- Do verify with a browser and capture real screenshots.
- Do update verification matrix conservatively.

## 39. Don'ts

- Do not create `planning/phases/phase7.md`.
- Do not modify existing planning/support source documents.
- Do not rebuild mobile screens.
- Do not implement scenario engine, Antigravity agents, full simulation engine, or baseline algorithm.
- Do not move final documentation or submission packaging into this phase.
- Do not turn dashboard into the product center.
- Do not replace mobile verification with dashboard replay in the main story.
- Do not add citywide search, arbitrary incident creation, real dispatch, real alert sending, admin settings, user management, or all-hazards modules.
- Do not add new crisis types, signal sources, ids, schemas, confidence labels, or severity labels.
- Do not compute invented before/after metrics or baseline values in dashboard code.
- Do not display real personal data or imply real public authority.
- Do not create fake traces, screenshots, recordings, or matrix evidence.
- Do not use a marketing hero, decorative disaster imagery, or generic admin dashboard design.

## 40. Risks and mitigations

| Risk | Impact | Warning sign | Mitigation |
| --- | --- | --- | --- |
| Dashboard scope creep | High | Extra pages, citywide controls, arbitrary incident forms | Limit to Operations, Decisions, Evidence and add scope-boundary tests |
| Dashboard steals mobile causality | High | Recovery can be completed from dashboard alone | Require accepted mobile verification before recovery in main path; label replay as backup |
| Simulation/baseline work moves too early | Medium | Dashboard components contain metric formulas or pending previews are treated as completed outcome evidence | Render existing refs or pending state only; defer engine work to next phase; use preview statuses and keep VM-014/015/023 incomplete unless canonical evidence exists |
| Dashboard becomes too large for hackathon | Medium | Should/nice panels block core dashboard evidence | Follow the MVP cutline: finish must-have shell, views, adapter, causality, alert safety, evidence, browser checks, and screenshots before polish |
| UI becomes generic admin dashboard | Medium | KPI wall, settings pages, decorative cards | Follow visual design: calm operational, scenario-bounded, evidence-first |
| Public alert safety is unclear | High | Button says "Send alert" or labels are missing | Use simulated approval only and persistent `Simulated draft, not sent` labels |
| Trace evidence looks decorative | High | Trace rows lack run/output/action refs | Render canonical trace refs and provenance labels; show blocked state honestly |
| Heat emergency feels cosmetic | Medium | Heat appears as text only | Show resource, stakeholder message, severity, and outcome preview/pending state |
| Degraded mode is only a banner | Medium | No fallback refs or source-quality label | Link `DataQualityStatus`, fallback action, and trace refs |
| Responsive layout fails during demo | Medium | Text overlap or clipped controls on recording viewport | Browser verify required viewports before completion |
| Matrix overclaims | High | Final prototype or full simulation rows marked complete | Update only dashboard-proven rows and cite evidence manifest |

## 41. Handoff notes for Phase 7 planner

The next phase-plan artifact should likely be `planning/phases/phase7.md`, expanding blueprint **Phase 6: Simulation, baseline comparison, recovery, and degraded mode** unless `planning/blueprint.md` changes by explicit user instruction.

Phase 7 planner should assume this phase provides:

- Running bounded operations dashboard.
- Operations, Decisions, and Evidence views.
- Dashboard rendering for mobile-triggered recovery.
- Public alert sequencing UI with simulated approval controls.
- Compact action ledger display.
- Trace timeline display.
- Degraded-mode display.
- Simulation and baseline preview slots that consume existing refs or show pending state.
- Dashboard evidence screenshots and manifest.
- Verification matrix rows updated for dashboard evidence only.

Phase 7 planner should focus on:

- Full before/after simulation behavior and evidence.
- Fair same-input baseline comparison behavior and evidence.
- Recovery and degraded-mode metric impacts.
- Heat outcome metric completion.
- Secondary robustness evidence completion.
- Ensuring dashboard previews become real evidence displays without changing dashboard scope or mobile contracts.

Phase 7 planner must not:

- Reopen dashboard scope into citywide operations.
- Change mobile verification causality.
- Replace dashboard preview components by inventing dashboard-owned metric logic.
- Move final documentation/submission packaging into simulation phase unless the blueprint changes.

## 42. Handoff notes for Phase 6 implementation agent

You are implementing `planning/phases/phase6.md`, which expands blueprint **Phase 5: Full operations dashboard bounded to DrainGuard scenario**.

Before writing code:

1. Read every source document listed in Section 4.
2. Confirm prior phase implementation outputs exist.
3. Confirm Phase 5 dashboard-handoff constraints were applied or implemented equivalently wherever they affect dashboard handoff.
4. Confirm the Phase 5 evidence manifest identifies the accepted `FieldVerificationReport` id, mobile screenshot or recording note, and `postSubmitResult` or metric-pending ref.
5. Confirm the active package manager.
6. Run starting `git status --short`.
7. Stop if required dashboard selectors, mobile causality refs, trace/action refs, or scenario controls are missing.

While implementing:

- Keep changes limited to Sections 9 and 10.
- Use shared contracts/selectors and canonical ids.
- Implement dashboard views in this order: shell, adapter, Operations, Decisions, Evidence.
- Prioritize mobile causality, alert safety, scope boundaries, and browser verification.
- Use the MVP cutline in Section 6 when time is tight; do not let should/nice items displace must-finish causality, safety, evidence, or verification work.
- Keep simulation/baseline as preview/pending display only unless real canonical objects already exist.
- Use `dashboard_preview_ready`, `canonical_metric_render_ready`, or `pending_phase6_metric_behavior` for preview status; do not convert preview panels into completed simulation/baseline evidence.
- Preserve user changes.

Before final handoff:

- Run all feasible verification tasks in Section 34.
- Run browser verification in Section 35.
- Record commands and results in `evidence/demo/phase5_dashboard_evidence.md`.
- Capture real screenshots or document skipped captures.
- Record the timed dashboard walkthrough and mobile evidence links in the manifest.
- Update `planning/supporting/verification_matrix.md` only for dashboard evidence.
- State clearly that full simulation engine, baseline engine, final demo, and final submission package are not completed by this phase.

## 43. Handoff notes for Phase 6 auditor

Audit `planning/phases/phase6.md` implementation against:

- `context.md`
- `planning/blueprint.md`
- `planning/supporting/architecture.md`
- `planning/supporting/visual_design.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/verification_matrix.md`
- `planning/supporting/data_contracts.md`
- `planning/phases/phase1.md`
- `planning/phases/phase2.md`
- `planning/phases/phase3.md`
- `planning/phases/phase4.md`
- `planning/phases/phase5.md`
- optional coordinator-supplied carry-forward notes, if explicitly provided
- `planning/phases/phase6.md`

Fatal audit failures:

- Dashboard does not exist or cannot render the three primary views.
- Dashboard includes citywide search, arbitrary incident creation, real dispatch, real alert sending, or production authority controls.
- Dashboard recovery can occur in the main path without accepted mobile verification.
- Dashboard rebuilds mobile, scenario engine, Antigravity agents, full simulation engine, or baseline engine.
- Public alert UI implies real sending.
- Evidence screenshots or traces are fake, empty, or not tied to real app output.
- Source planning documents were modified without explicit instruction.
- `planning/supporting/verification_matrix.md` overclaims final prototype, full simulation engine, baseline engine, final demo, or submission completion.
- `planning/phases/phase7.md` or another later phase file was created, deleted, or modified by this phase; pre-existing cleaned-stack phase files are allowed.

P1 audit concerns:

- Dashboard has more than three primary views.
- Operations view hides heat emergency or makes it cosmetic.
- Decisions view does not show resource trade-off and alert sequencing clearly.
- Evidence view lacks trace/action refs.
- Simulation/baseline previews present metrics without estimate/provenance labels.
- Degraded mode is only a banner with no fallback/action/trace refs.
- Action ledger omits required action types that exist in canonical data.
- Responsive/browser verification was skipped without a blocker.
- Accessibility labels or contrast are insufficient for critical states.

Phase 5 dashboard can be accepted only if future simulation/baseline and final documentation phases can consume dashboard evidence slots without changing dashboard scope, mobile contracts, scenario timeline, or Antigravity trace boundaries.
