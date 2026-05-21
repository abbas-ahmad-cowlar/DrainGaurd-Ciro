# Phase 6: Simulation, baseline comparison, recovery, and degraded mode

Requested file: `planning/phases/phase7.md`.

This `planning/phases/phase7.md` artifact is the seventh phase-plan file in the repository, but it expands the blueprint's exact next phase name: **Phase 6: Simulation, baseline comparison, recovery, and degraded mode**.

The phase-file numbering is intentionally one ahead of the blueprint phase numbering. `planning/phases/phase6.md` expands blueprint **Phase 5: Full operations dashboard bounded to DrainGuard scenario** and hands off to this file. This phase must turn dashboard simulation and baseline preview slots into real, evidence-backed scenario behavior while preserving mobile verification as the causal trigger for recovery.

Numbering map for all downstream agents:

- Artifact being implemented: `planning/phases/phase7.md`.
- Task prefix inside this file: `P6-*`, because the file expands blueprint Phase 6.
- Blueprint phase expanded: **Phase 6: Simulation, baseline comparison, recovery, and degraded mode**.
- Evidence filename prefix: `phase6_*`, because evidence belongs to blueprint Phase 6.
- Next phase-plan artifact after this file: `planning/phases/phase8.md`.
- Next blueprint phase after this file: **Phase 7: Documentation, demo rehearsal, evidence capture, and submission package**.

Planning note: prior dashboard-handoff constraints are incorporated directly into this active phase plan. The phase must be executable from the active planning stack alone. Optional coordinator-supplied notes may be used only if explicitly provided; missing archived audit/remediation files must not block execution by themselves.

Active planning paths: use `context.md`, `planning/blueprint.md`, this assigned file under `planning/phases/`, and relevant support docs under `planning/supporting/`. Root-level planning doc names are not active execution targets. Do not create duplicate root-level planning files to satisfy missing-path checks. Do not read `planning/mastermind.md`, archived source files, or archived audit/remediation files during execution; any carry-forward constraints must be present in this active plan or in explicit coordinator notes.

Cleaned-stack phase-file rule: all phase plans already exist in `planning/phases/`. Forbidden next-phase checks in this file are based on starting file inventory and git diff, not file existence. Pre-existing cleaned-stack phase files are allowed; this implementation phase must not create, delete, or modify later phase files unless the user explicitly requests plan remediation.

## 1. Phase title

**Phase 6: Simulation, baseline comparison, recovery, and degraded mode**

## 2. Phase goal

Implement deterministic, demo-safe simulation outcomes, fair same-input baseline comparison, full false-positive flood recovery outcomes, heat emergency outcome metrics, resource reallocation outcomes, public alert sequencing outcomes, and visible degraded-mode proof for the approved DrainGuard CIRO scenario.

At the end of this phase, the prototype must show that DrainGuard CIRO does more than display scripted dashboard math:

- Antigravity owns simulation assumption review, baseline interpretation, fairness explanation, recovery interpretation, degraded-mode interpretation, and evidence linkage.
- Deterministic helper functions compute metric arithmetic with explicit provenance.
- Mobile responder verification at `step_008_mobile_verification` remains the causal trigger for recovery.
- Dashboard Evidence view displays real before/after simulation, fair baseline comparison, trace-linked robustness proof, and action-ledger-linked outcomes.
- Mobile shows responder-relevant post-verification outcome summaries without becoming a metrics dashboard.
- Evidence artifacts exist for simulation, baseline, recovery, degraded mode, and at least two trace-backed secondary robustness checks beyond stale traffic.
- Normal phase acceptance requires real or captured Antigravity ownership for both `simulation` and `baseline` AgentOutputs; blocked ownership may be shown honestly but cannot be treated as full evidence-ready completion even if the user accepts a reduced-evidence path for timing. Any approved reduced-evidence path must be recorded in `evidence/demo/reduced_evidence_approval.md` with approval date, approved limitation, affected VM rows, allowed README/demo wording, fallback artifact paths, why full evidence was blocked, and whether submission is still recommended.

## 3. Why this phase matters

This phase is where DrainGuard CIRO proves visible outcomes. Previous phases establish data, scenario flow, agent traces, mobile verification, and dashboard evidence slots. This phase must complete the judging proof for action simulation, baseline comparison, recovery from false or conflicting signals, and robustness under degraded inputs.

The project must not end with beautiful UI panels that only show static numbers. Judges should see a traceable chain:

`same synthetic inputs -> Antigravity interpretation -> deterministic helper metrics -> action ledger updates -> mobile/dashboard state -> evidence export`.

This matters because Challenge 3 explicitly asks for simulation of coordinated actions, predicted outcomes and side effects, false-alarm recovery, fallback behavior, and a baseline comparison. It also matters because the selected project direction depends on a memorable correction moment: the responder verifies a water-main burst, and the whole plan updates.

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
- `planning/phases/phase7.md`
- `planning/supporting/architecture.md`
- `planning/supporting/data_contracts.md`
- `planning/supporting/visual_design.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/verification_matrix.md`
- Optional coordinator-supplied carry-forward notes, if explicitly provided.

Authoritative priority for this phase:

1. `planning/supporting/data_contracts.md` for schemas, enum values, metric field names, scenario step ids, provenance rules, validation rules, and relationship rules.
2. `planning/blueprint.md` for the exact phase name, Phase 6 definition of done, baseline fairness rule, recovery and degraded-mode requirements, and mobile-first evidence gate.
3. `planning/supporting/architecture.md` for simulation/baseline ownership, Antigravity provenance labels, action ledger lifecycle, degraded-mode workflow, and state-update boundaries.
4. `planning/supporting/demo_plan.md` for exact baseline values, demo timing, degraded-mode proof, and evidence screenshot list.
5. `planning/phases/phase6.md` for dashboard handoff, Evidence view preview slots, dashboard scope boundaries, mobile-to-dashboard causality, and incorporated handoff constraints.
6. `planning/supporting/verification_matrix.md` for requirement rows VM-014 through VM-023, VM-030 through VM-034, VM-040, and related evidence status rules.
7. `planning/supporting/visual_design.md` for compact before/after, baseline, degraded-mode, and recovery presentation rules.
8. `context.md` for locked choices and active source authority.
9. Optional coordinator-supplied carry-forward notes only if they are explicitly provided for this task.

If this phase plan conflicts with `planning/supporting/data_contracts.md`, stop and report the conflict. Do not edit `planning/supporting/data_contracts.md`.

Phase 6 carry-forward dependency checklist:

- Confirm action ledger statuses use contract-valid enum values and correction uses `actionType = alert_correction`, not `status = corrected`.
- Confirm dashboard preview states cannot be mistaken for final simulation or baseline proof.
- Confirm dashboard recovery proof links to actual Phase 5 mobile evidence or a clearly labeled captured replay.
- Confirm dashboard has heat and secondary robustness evidence slots or honest pending states.
- Confirm simulated alert approval uses a request/result boundary and does not directly mutate canonical `PublicAlert` objects in UI code.
- Confirm timed dashboard walkthrough evidence exists or an explicit blocker is recorded.
- Confirm stale traffic is displayed as controlled degraded/data-quality state, not as a generic app error.
- Stop or add an explicit guard if any unresolved Phase 6 finding affects action-ledger enum discipline, preview-vs-final boundaries, mobile causality, heat/robustness slots, alert approval boundary, walkthrough timing, or stale traffic degraded-mode display.

## 5. Inputs

Required planning inputs:

- Canonical scenario run id: `sr_dg_demo_001`.
- Canonical incident ids: `inc_g10_water_001` and `inc_heat_zone_h_001`.
- Canonical main scenario steps:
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
- Secondary robustness ids:
  - `step_r01_duplicate_social_downweight`
  - `step_r02_low_location_confidence`
  - `step_r03_rate_limit_fallback`
- Required baseline comparison metric names:
  - `responseTimeMinutes`
  - `congestionIndex`
  - `resourceUtilizationPct`
  - `heatVulnerabilityCoveragePct`
  - `alertSideEffectRiskScore`
  - `correctionTimeMinutes`
- Required before/after metric names:
  - `responseTimeMinutes`
  - `congestionIndex`
  - `affectedPopulationEstimate`
  - `affectedRadiusMeters`
  - `waterSeverityScore`
  - `heatSeverityScore`
  - `resourceUtilizationPct`
  - `heatVulnerabilityCoveragePct`
  - `alertSideEffectRiskScore`
  - `correctionTimeMinutes`
- Required labels:
  - `Synthetic demo data`
  - `Scenario estimates`
  - `Same synthetic inputs`
  - `Simulated draft, not sent`
  - `Human approval required`
  - `Traffic feed stale. Using cached traffic plus field reports.`

Required implementation inputs from previous phases:

- Phase 1 artifact implementation, expanding blueprint Phase 0, must have created workspace setup, evidence folders, README skeleton, package-manager baseline, and fake-evidence guardrails.
- Phase 2 artifact implementation, expanding blueprint Phase 1, must have created shared contracts, validators, static fixtures, and simulation/baseline contract examples.
- Phase 3 artifact implementation, expanding blueprint Phase 2, must have created deterministic scenario engine outputs and snapshots through `step_011_baseline_compare`, plus secondary robustness injection.
- Phase 4 artifact implementation, expanding blueprint Phase 3, must have created agent orchestration outputs, trace/action/evidence feed selectors, and simulation/baseline ownership refs.
- Phase 5 artifact implementation, expanding blueprint Phase 4, must have created mobile responder app, accepted verification flow, and post-submit replan handoff.
- Phase 6 artifact implementation, expanding blueprint Phase 5, must have created dashboard Operations, Decisions, and Evidence views with simulation/baseline preview or pending slots.

Blocking input rules:

- Stop if dashboard Evidence view cannot consume canonical simulation/baseline refs or pending states without inventing dashboard-owned metric logic.
- Stop if accepted mobile verification cannot be distinguished from dashboard replay.
- Stop if the implementation would need to change mobile write boundaries or let dashboard trigger main-path recovery.
- Stop if Antigravity simulation/baseline ownership refs from Phase 4 are missing and cannot be represented honestly.
- Stop if coordinator-supplied carry-forward notes, when explicitly provided, identify unresolved P0/P1 findings that affect dashboard handoff, mobile causality, action-ledger enum discipline, simulation/baseline preview boundaries, or degraded-mode evidence.
- Stop or explicitly guard if any relevant unresolved Phase 6 P2 finding affects heat/robustness evidence slots, simulated alert approval boundaries, timed walkthrough proof, or stale traffic degraded-mode treatment.
- Stop if Phase 5 mobile evidence cannot identify the accepted `FieldVerificationReport` id, `ResponderStatusUpdate` chain or equivalent status history, `postSubmitResult` or metric-pending ref, mobile screenshot/recording note, and live-vs-replayed provenance needed for recovery proof.

## 6. Outputs

Phase outputs:

- Deterministic simulation metric helper implementation with explicit helper provenance.
- Antigravity-owned simulation assumption review and `simulation` AgentOutput linkage.
- Fair same-input rule-based baseline comparison implementation.
- Antigravity-owned baseline fairness explanation and `baseline` AgentOutput linkage.
- Before/after simulation result for selected DrainGuard response.
- Baseline comparison result using the exact demo metrics.
- False-positive flood recovery result after accepted mobile verification.
- Water-main burst correction result with confidence, resource, alert, stakeholder, action-ledger, and trace consequences.
- Heat emergency outcome result with at least one explicit heat metric.
- Resource reallocation result showing released/reassigned resources after verification.
- Public alert sequencing result showing staged alert side-effect improvement and post-verification correction.
- Featured stale traffic degraded-mode result.
- Rate-limit/API-failure fallback result.
- Stale-data scenario result.
- Duplicate-signal scenario result.
- At least two trace-backed secondary robustness results beyond stale traffic, with screenshots where the proof appears in UI. Default pair: `step_r01_duplicate_social_downweight` and `step_r02_low_location_confidence`. If low-location proof is unavailable, `step_r03_rate_limit_fallback` becomes must-finish.
- Updated dashboard Evidence view panels that render final simulation and baseline results rather than previews.
- Final simulation and baseline artifacts must be produced by the scenario runner/comparison workflow, marked final in their manifest status, and linked to `simulation` or `baseline` AgentOutput refs. Preview artifacts from `planning/phases/phase6.md` cannot satisfy final simulation, baseline, or impact verification rows by themselves.
- Updated mobile responder post-submit/replan surfaces for responder-relevant outcome summaries.
- Action ledger updates linking simulation, baseline, recovery, degraded mode, and robustness outcomes to canonical trace/action refs.
- Evidence manifest under `evidence/demo/phase6_simulation_baseline_evidence.md`.
- Real core screenshots for simulation, baseline, recovery, heat, degraded mode, two secondary robustness proofs, and mobile replan outcome. Core captures may be skipped only for an environment blocker with attempted command, fallback artifact, user-visible risk, and non-ready matrix status.
- Conservative evidence-stub updates to `README.md`, package README, dashboard README, mobile README, and `planning/supporting/verification_matrix.md` based on real evidence only.
- Aggregate Phase 4 and Phase 7 run metrics into a short cost/latency/scalability evidence note using measured values where available and clearly labeled estimates or assumptions otherwise.

Outputs this phase must not produce:

- Final README submission package.
- Demo video recording.
- Antigravity usage recording.
- New phase files such as `planning/phases/phase8.md`.
- Dashboard citywide expansion.
- New mobile workflows beyond responder-relevant outcome display.
- New scenario steps outside approved main and robustness ids.
- Real public alerts, real dispatch, real social scraping, real personal data, or production authority workflows.
- Fake traces, fake screenshots, fake recordings, or matrix overclaiming.

Allowed README updates in this phase:

- Add links to `evidence/demo/phase6_simulation_baseline_evidence.md`.
- Add factual notes for new simulation, baseline, recovery, degraded-mode, and robustness modules created in this phase.
- Add partial evidence status updates tied to exact `planning/supporting/verification_matrix.md` rows and evidence artifact paths.
- Label any touched README section as partial or evidence-specific unless Phase 8 later completes it.

README updates this phase must not make:

- Final submission package completion.
- Final cost/latency/scalability narrative.
- Final privacy/safety package polish.
- Final demo video or Antigravity usage recording claims.
- Final checklist completion or final prototype readiness claims.

## 7. Non-goals

This phase must not:

- Modify archived/historical source files or active planning documents except the exact active file this phase explicitly permits for evidence updates.
- Create `planning/phases/phase8.md`.
- Reopen dashboard scope, mobile scope, baseline choice, or crisis scenario choices.
- Treat baseline as absurd or unfair.
- Hide simulation and baseline behind dashboard-only calculations.
- Let deterministic helpers own agent interpretation.
- Reclassify water-main before accepted mobile verification in the main path.
- Let dashboard replay replace mobile verification in the main story.
- Add new crisis types, signal sources, resource types, stakeholders, confidence labels, severity labels, or scenario step ids.
- Depend on live APIs for the primary demo.
- Present estimated metrics as scientific predictions.
- Mark final prototype, final demo, final submission, or documentation package complete.

## 8. Dependencies from previous phases

This repository's phase-file numbering intentionally differs from blueprint phase numbering:

- `planning/phases/phase1.md` expands blueprint Phase 0: Project setup and evidence discipline.
- `planning/phases/phase2.md` expands blueprint Phase 1: Scenario model and shared contract implementation planning using the approved `planning/supporting/data_contracts.md`.
- `planning/phases/phase3.md` expands blueprint Phase 2: Scenario engine and mock signal streams.
- `planning/phases/phase4.md` expands blueprint Phase 3: Antigravity agent orchestration and trace timeline.
- `planning/phases/phase5.md` expands blueprint Phase 4: Mobile responder app.
- `planning/phases/phase6.md` expands blueprint Phase 5: Full operations dashboard bounded to DrainGuard scenario.
- This file, `planning/phases/phase7.md`, expands blueprint Phase 6: Simulation, baseline comparison, recovery, and degraded mode.

Hard dependencies from Phase 1:

- Workspace package setup exists.
- `apps/`, `packages/`, and `evidence/` directories exist.
- Evidence folders forbid fake product evidence.
- Active package manager is known and must be preserved.

Hard dependencies from Phase 2:

- `packages/contracts/` exports `SimulationResult`, `BaselineComparison`, `AgentRun`, `AgentOutput`, `AgentTraceEvent`, `ActionLedgerEntry`, `DegradedModeEvent`, `DataQualityStatus`, `ResourceAllocation`, `PublicAlert`, `StakeholderMessage`, `DashboardViewModel`, and `MobileViewModel` schemas or equivalents.
- Contract validation covers ids, timestamps, scores, synthetic flags, alert simulation flags, baseline same-input relationships, simulation/baseline AgentOutput ownership, and action-ledger refs.
- Static fixture data includes simulation/baseline examples and required metric names.

Hard dependencies from Phase 3:

- Scenario engine advances deterministically through `step_010_simulation_update` and `step_011_baseline_compare`.
- Scenario engine supports `step_009_traffic_stale`, `step_r01_duplicate_social_downweight`, `step_r02_low_location_confidence`, and `step_r03_rate_limit_fallback`.
- Scenario engine evidence is not mislabeled as Antigravity trace evidence.

Hard dependencies from Phase 4:

- Agents package exposes or can be extended with simulation and baseline ownership modules.
- Agent outputs include or can generate `simulation` and `baseline` output types with assumption refs, helper metric refs, fairness notes, and trace refs.
- Trace/action/evidence feed selectors expose canonical refs for dashboard and mobile.
- No fake Antigravity evidence is required to make this phase pass.

Hard dependencies from Phase 5:

- Mobile app can submit accepted `FieldVerificationReport` at `step_008_mobile_verification`.
- Mobile post-submit replan result includes metric refs or pending refs that this phase can complete.
- Weak/failed/incomplete mobile reports do not trigger likely/confirmed water-main reclassification.

Hard dependencies from Phase 6:

- Dashboard has Operations, Decisions, and Evidence views.
- Evidence view has simulation/baseline preview or pending components.
- Dashboard recovery state depends on accepted mobile verification in the main path.
- Dashboard remains scenario-bounded.
- Dashboard implementation or remediation must have addressed the Phase 6 audit issues that affect this phase: contract-valid action ledger statuses, preview-vs-final metric labeling, link from after-mobile recovery evidence to actual Phase 5 mobile evidence, heat/secondary robustness evidence slots, simulated alert approval request/result boundary, timed dashboard walkthrough support, and stale traffic as degraded mode rather than generic error.

## 9. Files/directories expected to be created

The file list below is a safe target shape, not a mandate to create needless module sprawl. Follow existing repository patterns. Consolidate builders, helpers, or tests when that keeps the implementation smaller while preserving contract validation, helper provenance, AgentOutput ownership, action-ledger linkage, UI evidence, and screenshots.

Critical-path order for a lean implementation:

1. Helper provenance and recomputable metric functions.
2. Simulation and baseline objects with real or captured AgentOutput ownership.
3. Recovery, water-main, heat, degraded, and two-secondary-robustness outcomes.
4. Dashboard/mobile rendering from canonical selectors.
5. Tests, browser/mobile verification, screenshots, manifest, and conservative matrix updates.

Expected simulation directories:

- `packages/agents/src/simulation/helpers/`
- `packages/agents/src/simulation/results/`
- `packages/agents/src/simulation/provenance/`
- `packages/agents/src/simulation/__tests__/`

Expected simulation and baseline files:

- `packages/agents/src/simulation/helpers/deterministic-metric-helpers.ts`
- `packages/agents/src/simulation/helpers/before-after-metrics.ts`
- `packages/agents/src/simulation/helpers/baseline-rule-metrics.ts`
- `packages/agents/src/simulation/provenance/metric-provenance.ts`
- `packages/agents/src/simulation/provenance/helper-metric-ref-builder.ts`
- `packages/agents/src/simulation/results/simulation-result-builder.ts`
- `packages/agents/src/simulation/results/baseline-comparison-builder.ts`
- `packages/agents/src/simulation/results/recovery-outcome-builder.ts`
- `packages/agents/src/simulation/results/degraded-mode-outcome-builder.ts`
- `packages/agents/src/simulation/results/robustness-outcome-builder.ts`
- `packages/agents/src/simulation/results/heat-outcome-builder.ts`
- `packages/agents/src/simulation/results/public-alert-outcome-builder.ts`
- `packages/agents/src/simulation/simulation-baseline-orchestrator.ts`

Expected tests:

- `packages/agents/src/simulation/__tests__/deterministic-metric-helpers.test.ts`
- `packages/agents/src/simulation/__tests__/simulation-result-builder.test.ts`
- `packages/agents/src/simulation/__tests__/baseline-comparison-builder.test.ts`
- `packages/agents/src/simulation/__tests__/baseline-fairness.test.ts`
- `packages/agents/src/simulation/__tests__/recovery-outcome-builder.test.ts`
- `packages/agents/src/simulation/__tests__/degraded-mode-outcome-builder.test.ts`
- `packages/agents/src/simulation/__tests__/robustness-outcome-builder.test.ts`
- `packages/agents/src/simulation/__tests__/action-ledger-integration.test.ts`
- `packages/agents/src/simulation/__tests__/agent-ownership-provenance.test.ts`

Expected dashboard tests if not already present:

- `apps/dashboard/src/__tests__/simulation-results-panel.test.tsx`
- `apps/dashboard/src/__tests__/baseline-comparison-panel.test.tsx`
- `apps/dashboard/src/__tests__/recovery-outcome-panel.test.tsx`
- `apps/dashboard/src/__tests__/degraded-mode-proof.test.tsx`
- `apps/dashboard/src/__tests__/robustness-evidence-cards-final.test.tsx`

Expected mobile tests if not already present:

- `apps/mobile/src/__tests__/post-submit-outcome-summary.test.tsx`
- `apps/mobile/src/__tests__/mobile-degraded-outcome-notice.test.tsx`

Expected evidence artifacts after implementation verification:

- `evidence/demo/phase6_simulation_baseline_evidence.md`
- `evidence/screenshots/phase6_dashboard_simulation_before_after.png`
- `evidence/screenshots/phase6_dashboard_baseline_comparison.png`
- `evidence/screenshots/phase6_dashboard_recovery_outcome.png`
- `evidence/screenshots/phase6_dashboard_heat_outcome.png`
- `evidence/screenshots/phase6_dashboard_degraded_mode_proof.png`
- `evidence/screenshots/phase6_dashboard_duplicate_signal_proof.png`
- `evidence/screenshots/phase6_dashboard_low_location_confidence_proof.png` unless low-location is blocked and replaced by rate-limit/API-failure evidence
- `evidence/screenshots/phase6_dashboard_rate_limit_fallback_proof.png` if it is the second secondary robustness proof or extra evidence
- `evidence/screenshots/phase6_mobile_replan_outcome_summary.png`

Core evidence captures are required for normal phase completion: before/after simulation, baseline comparison, recovery outcome, heat outcome, stale traffic degraded mode, duplicate signal, the selected second secondary robustness case, and mobile replan outcome. A core capture may be skipped only for a documented environment blocker, with attempted command/URL/viewport, fallback evidence, and a non-ready or blocked matrix status.

The evidence manifest header must state: `Blueprint Phase 6 simulation/baseline evidence, produced by implementing phase7.md`.

Every major manifest section must include both labels: artifact `planning/phases/phase7.md` and blueprint Phase 6.

## 10. Files expected to be modified

Existing files the Phase 7 implementation agent may modify:

- `packages/agents/src/index.ts`
- `packages/agents/package.json`
- `packages/agents/README.md`
- `apps/dashboard/src/components/evidence/SimulationPreviewPanel.tsx`
- `apps/dashboard/src/components/evidence/BaselinePreviewPanel.tsx`
- `apps/dashboard/src/components/evidence/EvidenceView.tsx`
- `apps/dashboard/src/components/evidence/RecoveryEvidencePanel.tsx`
- `apps/dashboard/src/components/evidence/RobustnessEvidenceCards.tsx`
- `apps/dashboard/src/components/degraded/DegradedModeBanner.tsx`
- `apps/dashboard/src/components/degraded/DataQualityPanel.tsx`
- `apps/dashboard/src/components/decisions/ActionLedgerPanel.tsx`
- `apps/dashboard/src/lib/view-model/dashboard-view-model-adapter.ts`
- `apps/dashboard/src/lib/evidence/evidence-link-policy.ts`
- `apps/dashboard/README.md`
- `apps/mobile/src/components/ReplanConfirmationScreen.tsx`
- `apps/mobile/src/components/degraded/DegradedModeNotice.tsx`
- `apps/mobile/src/components/evidence/MobileActionLedgerList.tsx`
- `apps/mobile/src/lib/view-model/mobile-view-model-adapter.ts`
- `apps/mobile/README.md`
- `README.md`
- `planning/supporting/verification_matrix.md`
- `package.json`
- active lockfile only when the active package manager requires it

Conditional existing files the implementation agent may modify only for narrow exports or fixture completion:

- `packages/scenario/src/index.ts`
- `packages/scenario/src/fixtures/simulation-baseline.ts`
- `packages/scenario/src/engine/scenario-snapshots.ts`
- `packages/scenario/README.md`
- `packages/contracts/src/index.ts` only if an existing validator/helper export already exists but is not exported; do not redefine schemas.

Modification rules:

- Dashboard components may render final simulation/baseline evidence but must not own metric calculations.
- Mobile components may render responder-relevant summaries but must not compute global metrics or change recovery state directly.
- Agents package owns simulation/baseline orchestration, Antigravity interpretation, deterministic helper calls, AgentOutput refs, and action-ledger linkage.
- `planning/supporting/verification_matrix.md` may be updated only for real simulation, baseline, recovery, degraded, and robustness evidence produced in this phase.
- README changes must remain evidence stubs or module notes for this phase. Do not complete final README submission sections, cost/latency/scalability narrative, final demo claims, Antigravity usage recording claims, or final checklist items.
- Do not modify source planning documents listed in Section 7.

## 11. Simulation engine requirements

The simulation engine must be compact, deterministic, scenario-bounded, and evidence-linked.

Required behavior:

- Consume canonical scenario state, agent outputs, action ledger entries, and mobile verification outcome.
- Generate `SimulationResult` records for before-response, after selected DrainGuard response, after mobile recovery, degraded mode, and final evidence state.
- Use deterministic helper metric calculations for arithmetic.
- Link every deterministic helper result to a `helperMetricRef`.
- Link every `SimulationResult` to:
  - `scenarioRunId`
  - `scenarioStepId`
  - relevant `incidentIds`
  - relevant `actionLedgerEntryIds`
  - relevant `AgentRun` id
  - relevant `AgentOutput` id with `outputType = "simulation"`
  - relevant `AgentTraceEvent` id
  - helper metric refs
  - assumption review notes
  - provenance label
- Label metrics as `Scenario estimates`.
- Avoid real predictive claims, hydrology claims, traffic model claims, or scientific flood forecasting language.
- Run without live APIs.
- Remain tied to the two approved incidents only.

Required canonical before/after values:

| Metric | Before coordinated response | After DrainGuard response | Notes |
| --- | ---: | ---: | --- |
| `responseTimeMinutes` | 32 | 18 | Estimated time to targeted response after allocation and staged alerting |
| `congestionIndex` | 82 | 54 | 0-100 scenario congestion estimate |
| `affectedPopulationEstimate` | 2400 | 1600 | Aggregate synthetic scenario estimate |
| `affectedRadiusMeters` | 850 | 550 | G-10 water/road-impact radius estimate |
| `waterSeverityScore` | 68 | 44 | Severity drops after water-main correction and utility escalation |
| `heatSeverityScore` | 72 | 46 | Severity drops after protected medical/water support |
| `resourceUtilizationPct` | 0 | 72 | Before means no coordinated allocation yet |
| `heatVulnerabilityCoveragePct` | 20 | 84 | Heat coverage becomes meaningful in the selected plan |
| `alertSideEffectRiskScore` | 70 | 34 | Staged alerting lowers side-effect risk |
| `correctionTimeMinutes` | not applicable | 8 | Recovery time after mobile verification |

If earlier implemented fixtures already contain compatible values, use those exact fixture values only if they preserve the same metric names, direction of improvement, and demo-plan baseline comparison values. If fixture values conflict with this table, stop and report the contract/fixture conflict instead of silently changing the story.

Metric rows must show how the exact values were produced from canonical scenario/action inputs. Do not use fixture literals as the only causal explanation; every final value needs helper provenance, formula summary, input refs, and assumption refs so a reviewer can recompute or audit the value path.

## 12. Before/after metrics requirements

Before/after metrics must be explicit, visible, and traceable.

Required display behavior:

- Dashboard Evidence view shows side-by-side before and after columns.
- Each metric has:
  - value
  - unit or 0-100 scale label
  - scenario estimate label
  - delta indicator
  - related action ledger entry
  - related trace or AgentOutput ref
- Metrics must include at minimum:
  - `responseTimeMinutes`
  - `congestionIndex`
  - `affectedPopulationEstimate`
  - `affectedRadiusMeters`
  - `waterSeverityScore`
  - `heatSeverityScore`
  - `resourceUtilizationPct`
  - `heatVulnerabilityCoveragePct`
  - `alertSideEffectRiskScore`
  - `correctionTimeMinutes`
- Mobile shows only responder-relevant deltas after verification:
  - water-main confidence shift
  - rescue release or reassignment
  - utility escalation
  - flood alert correction
  - traffic fallback notice if degraded mode affects responder task

Do not hide missing metric provenance behind UI polish. A metric without helper provenance and Antigravity interpretation must render as blocked or pending, not as a final value. Golden tests must recompute required values from helper inputs and fail if the dashboard/mobile UI owns the arithmetic or if fixture-only constants bypass helper provenance.

## 13. Baseline comparison requirements

Implement a same-input rule-based baseline comparison with exact final demo values:

| Metric | Rule baseline | DrainGuard CIRO |
| --- | ---: | ---: |
| `responseTimeMinutes` | 28 | 18 |
| `congestionIndex` | 78 | 54 |
| `resourceUtilizationPct` | 88 | 72 |
| `heatVulnerabilityCoveragePct` | 40 | 84 |
| `alertSideEffectRiskScore` | 72 | 34 |
| `correctionTimeMinutes` | 45 | 8 |

Baseline behavior:

- Uses the same synthetic signal inputs, scenario step ids, zones, resource pool, metric names, and field verification signal.
- If flood-supporting signals exceed the threshold, classifies G-10 as flood and sends most flood-oriented resources to G-10.
- Sends a broad public alert draft to all relevant zones instead of staged zone messaging.
- Does not ignore heat completely; it assigns limited heat support only after heat confidence becomes `likely`, which results in lower heat coverage.
- Receives `step_008_mobile_verification` just like DrainGuard, but logs it for manual review rather than automatically replanning.
- Uses an explicitly assumed 45-minute manual review delay for correction timing.
- Treats stale traffic as missing data and does not adjust alert timing conservatively.

Manual-review delay rationale:

- The 45-minute baseline correction delay is a scenario assumption for a simple rule system that requires human triage before changing alert/resource posture after the same field report. It must be labeled as an assumption, linked to the `baseline` AgentOutput, and accompanied by a simple sensitivity note such as: `If manual review were 30 minutes instead of 45, DrainGuard still corrects faster at 8 minutes; if manual review were 60 minutes, the baseline gap widens.`
- Do not frame the delay as real municipal performance data.

DrainGuard behavior:

- Maintains competing flood and water-main hypotheses.
- Protects the heat response based on vulnerability and time-to-peak.
- Stages alert drafts to reduce congestion side effects.
- Sends a targeted mobile verification task.
- Replans immediately after accepted mobile verification.
- Handles degraded traffic with cached traffic plus field reports.

The dashboard must include the two fairness notes from `planning/supporting/demo_plan.md`:

- `Both columns use the same synthetic signals, zones, resources, and metric definitions.`
- `Both systems receive the field verification signal at step_008_mobile_verification; DrainGuard replans immediately, while the baseline waits for simulated manual review. Same-input means same data availability, not same automation capability.`

## 14. Baseline fairness requirements

Baseline must be simple but fair.

Required fairness properties:

- Same input data availability as DrainGuard.
- Same resource pool.
- Same zones and population assumptions.
- Same metric definitions.
- Same public alert safety labels.
- Same field verification signal arrival at `step_008_mobile_verification`.
- Same stale traffic event at `step_009_traffic_stale`.
- No impossible handicaps such as ignoring all heat signals, ignoring all field reports forever, or sending alerts with unsafe wording.
- The baseline may lack automatic multi-agent replanning, candidate plan comparison, staged alert sequencing, and immediate correction because those are the agentic capabilities being compared.

Antigravity ownership:

- The baseline fairness explanation must be created or reviewed through a `baseline` AgentOutput.
- Deterministic helpers may compute the numbers, but they must not own fairness interpretation.
- The dashboard must link the baseline table to the fairness AgentOutput and trace row.
- Normal evidence-ready completion requires a real or captured `baseline` AgentOutput. A blocked fairness state is honest evidence of a blocker, not final baseline proof or full phase completion, even if the user explicitly accepts a reduced-evidence path for hackathon timing. Any such approval must be recorded in `evidence/demo/reduced_evidence_approval.md`.

If the implementation cannot create a real or captured Antigravity fairness output, render the baseline as `metric values ready, fairness review blocked` and record the blocker. Do not display or matrix-mark a final judge-facing baseline without fairness provenance. Explicit user approval may allow a reduced-evidence demo path, but the matrix, manifest, and `evidence/demo/reduced_evidence_approval.md` must still label the baseline evidence as limited/non-ready for full phase completion.

## 15. False-alarm recovery requirements

False-alarm recovery must be a full operational workflow, not a label swap.

Required trigger:

- Accepted mobile verification at `step_008_mobile_verification` with pipe leakage evidence, shallow localized water, partial road blockage, high location confidence, and high responder confidence.
- The trigger must cite the exact accepted Phase 5 mobile evidence artifact: `FieldVerificationReport` id, responder status/update id or equivalent chain, post-submit result/metric-pending ref, screenshot or recording note, and whether it was live or replayed.

Required recovery outputs:

- Flood confidence drops to possible or low probable.
- Water-main confidence rises to likely or confirmed.
- Incident state moves through verified, reclassified or confirmed, and recovering.
- Public flood alert draft is narrowed, corrected, or retracted.
- Utility message or ticket is generated or updated.
- Rescue resource is released or reassigned.
- Utility crew becomes primary for water-main response.
- Traffic police remain if road impact persists.
- Heat emergency resource support remains protected.
- Simulation result updates recovery and correction metrics.
- Action ledger records proposed, updated, released/reassigned, retracted, and archived actions using contract-valid statuses. Correction is represented by `actionType = alert_correction` with an approved status such as `updated` or `retracted`; do not introduce `corrected` as an `ActionLedgerEntry.status`.
- Trace timeline explains the evidence shift and operational consequences.

Recovery language:

- Frame the correction as adaptation to better evidence.
- State that water accumulation was real and the corrected item was the initial wider flood hypothesis.
- Do not imply careless failure or hidden information.

## 16. Water-main burst correction requirements

Water-main correction must preserve the one-incident, competing-hypothesis model.

Required behavior:

- `water_main_burst` remains a hypothesis inside `inc_g10_water_001`, not a separate G-10 incident.
- Before verification, both flood and water-main are visible.
- After verification, water-main becomes likely or confirmed, while flood drops but stays in history.
- Utility crew becomes primary.
- Rescue capacity is released, reassigned, or moved to standby.
- Traffic support remains when road blockage persists.
- Public alert wording changes from flood framing to water-main road hazard / traffic caution framing.
- Correction links to accepted `FieldVerificationReport`, `AgentOutput`, `AgentTraceEvent`, and `ActionLedgerEntry`.
- Correction, recovery, resource release, mobile summary, and alert correction must all point to the same accepted verification id so the outcome cannot look like dashboard-only replay.

Required confidence target:

- Water-main after accepted verification: 85-92.
- Flood after accepted verification: 30-55.

Do not implement water-main correction as dashboard-only state.

## 17. Heat emergency outcome requirements

Heat emergency must receive a real outcome, not a supporting mention.

Required behavior:

- Heat incident remains active as `inc_heat_zone_h_001`.
- Heat receives at least one protected medical or water/cooling resource.
- Health/hospital message, public heat safety draft, and command summary remain present.
- Simulation includes `heatVulnerabilityCoveragePct`.
- Recommended additional heat outcome metric: `timeToMedicalWaterOutreachMinutes`.

Required heat outcome values:

| Metric | Rule baseline | DrainGuard CIRO |
| --- | ---: | ---: |
| `heatVulnerabilityCoveragePct` | 40 | 84 |
| `timeToMedicalWaterOutreachMinutes` | 38 | 14 |
| `heatSeverityScore` after response | 66 | 46 |

Do not create a full heatwave management module. Keep heat compact, visible, and outcome-backed.

## 18. Resource reallocation outcome requirements

Resource reallocation after mobile verification must be explicit.

Required post-verification allocation:

- Utility crew `res_utility_01` is primary for G-10 water-main repair.
- At least one rescue unit is released or reassigned from G-10 flood response.
- Traffic police remain assigned where road blockage persists.
- Medical outreach and water/cooling support remain protected for the heat emergency.
- Resource utilization drops from baseline 88 percent to DrainGuard 72 percent in final comparison.
- Action ledger records `resource_release` or `resource_reallocation`.

Required evidence:

- Dashboard Decisions or Evidence view shows before and after resource rows.
- Mobile post-submit summary shows responder-relevant resource changes.
- Trace row explains why resource reallocation is safe after verification.

## 19. Public alert sequencing outcome requirements

Public alert sequencing must show side-effect reduction and correction after verification.

Required behavior:

- Compare broad broadcast baseline with staged DrainGuard alert sequence.
- DrainGuard alert sequence must show:
  - high-risk zone immediate draft
  - lower-risk advisory delayed or softened
  - human approval required
  - simulated draft labels
  - side-effect risk reduction
- After mobile verification:
  - flood alert is corrected, narrowed, retracted, or superseded
  - water-main road hazard / traffic caution wording is shown
  - utility and traffic stakeholders are updated
- Any simulated alert approval must use the approved dashboard request/result boundary from the dashboard phase. UI components must not directly mutate canonical `PublicAlert` objects; the state/orchestration boundary returns updated `PublicAlert`, `ActionLedgerEntry`, and trace refs.

Required metric:

- `alertSideEffectRiskScore`: baseline 72, DrainGuard 34.

Do not use wording that implies real public alert delivery.

## 20. Degraded-mode proof requirements

Degraded mode must be visible and evidence-backed.

Featured degraded mode:

- `step_009_traffic_stale`: traffic feed becomes stale or unavailable.

Required behavior:

- Dashboard shows amber degraded-mode banner.
- Mobile shows a responder-relevant degraded notice if the assignment is affected.
- Data-quality panel shows source status, last update, `confidenceImpactScore`, and derived `sourceDataQualityScore`.
- Copy states: `Traffic feed stale. Using cached traffic plus field reports.`
- Alert timing becomes more conservative where traffic matters.
- Trace row records fallback decision.
- Action ledger records `degraded_mode_fallback`.
- Simulation acknowledges increased uncertainty or lower source quality.

Required values:

- `confidenceImpactScore`: -20 for stale traffic.
- Derived `sourceDataQualityScore`: 80 if base is 100 plus impact, or equivalent documented contract helper.
- Routing confidence or alert certainty must be labeled as source quality impact, not incident confidence.

Do not make degraded mode look like the app is broken.

## 21. Rate-limit/API-failure scenario requirements

Rate-limit/API-failure proof must exist as secondary robustness evidence when low-location-confidence proof is unavailable or when a third robustness example is practical.

Required scenario:

- `step_r03_rate_limit_fallback` represents optional real weather or traffic adapter rate-limited/unavailable.

Required behavior:

- System marks adapter status as rate-limited or unavailable.
- Fallback uses deterministic mock source, cached data, or manual escalation guidance.
- Confidence or source quality is adjusted only where the failed source affects decisions.
- Trace row records fallback.
- Action ledger records `degraded_mode_fallback` or equivalent existing contract action.
- Dashboard RobustnessEvidenceCards show the proof.
- README or evidence manifest states this is secondary robustness evidence.

If prior phases documented `step_r03_rate_limit_fallback` as unsupported, this phase must either implement the missing fixture-backed outcome or keep it explicitly blocked with a reason. It must not silently omit it. If rate-limit is blocked and low-location-confidence is also unavailable, the phase cannot claim the required two secondary robustness examples beyond stale traffic.

## 22. Stale-data scenario requirements

Stale-data proof is the main degraded-mode case.

Required scenario:

- `step_009_traffic_stale`.

Required output:

- `DegradedModeEvent` linked to traffic source.
- `DataQualityStatus` linked to traffic signal ids.
- Simulation impact note explaining that routing and alert timing are less certain.
- Dashboard banner and data-quality panel.
- Mobile degraded notice when responder sees assignment after the stale event.
- Trace and action ledger refs.
- Evidence screenshot.

Do not represent stale data as a generic error with no operational consequence.

## 23. Duplicate-signal scenario requirements

Duplicate-signal proof must be trace-backed.

Required scenario:

- `step_r01_duplicate_social_downweight`.

Required behavior:

- Duplicate or rumor-like citizen/social signal is identified.
- Signal Fusion or robustness logic downweights duplicate signal contribution.
- Classification confidence is not inflated by duplicate reports.
- Trace row is an `evaluate` or equivalent evidence event.
- Dashboard robustness card shows duplicate signal handling.
- Evidence manifest links screenshot/trace to VM-020.

Do not create a new incident from duplicate reports.

Duplicate-signal proof alone is not enough for robustness readiness. It must be paired with low-location-confidence proof by default, or with rate-limit/API-failure proof if low-location-confidence cannot be evidence-backed.

## 24. Agent ownership of simulation/baseline interpretation

Antigravity must own interpretation, assumption review, fairness explanation, and evidence linkage.

Required ownership model:

- `simulation` AgentOutput owns:
  - assumption review
  - selected response interpretation
  - impact explanation
  - uncertainty note
  - evidence linkage to helper metrics and action ledger
- `baseline` AgentOutput owns:
  - fairness explanation
  - same-input note
  - manual-review delay assumption
  - manual-review delay rationale and sensitivity note
  - why DrainGuard differs from simple rules
  - evidence linkage to helper metrics and action ledger
- Deterministic helpers own:
  - arithmetic
  - deltas
  - metric table values
  - validation of expected metric names

Validation must fail if:

- A dashboard component supplies final metric values without a helper ref.
- A final-ready baseline table lacks a real or captured `baseline` AgentOutput.
- A final-ready simulation result lacks a real or captured `simulation` AgentOutput.
- A blocked baseline or simulation ownership state is marked evidence-ready or full-complete.
- Helper metrics lack provenance.

Blocked Antigravity ownership may be rendered honestly as pending/blocked, but it must keep the related matrix row out of final-ready status. Explicit user approval for a reduced-evidence path can be recorded only as a limitation, not as full completion, and must be recorded in `evidence/demo/reduced_evidence_approval.md`.

## 25. Deterministic helper metric provenance

Every deterministic metric must carry provenance.

Required helper provenance fields or equivalents:

- `helperMetricRef`
- `metricName`
- `inputObjectRefs`
- `scenarioStepId`
- `computedValue`
- `unit`
- `formulaLabel`
- `formulaSummary`
- `calculationInputs`
- `calculationExpression` or an expanded formula label that is specific enough to recompute
- `clampOrRangeRule` if a value is bounded
- `assumptionRefs`
- `assumptionValues`
- `limitationNote`
- `provenance = deterministic_helper`
- related `AgentOutput` id
- related `AgentTraceEvent` id

Required helper formula labels:

- `response_time_scenario_estimate`
- `congestion_side_effect_estimate`
- `affected_population_scenario_estimate`
- `severity_delta_estimate`
- `resource_utilization_estimate`
- `heat_vulnerability_coverage_estimate`
- `alert_side_effect_risk_estimate`
- `correction_time_estimate`

Do not bury formulas in component files. Keep helper metric provenance available to tests, dashboard, mobile, evidence manifests, and README. Tests must be able to recompute the required values from recorded inputs or fail with a clear provenance error.

## 26. Action ledger integration requirements

Simulation, baseline, recovery, degraded mode, and robustness outcomes must update or link to the action ledger.

Required action types to represent or link:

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

Required ledger linkage:

- triggering signal or scenario step
- responsible AgentOutput
- trace event
- incident id
- stakeholder message id where relevant
- public alert id where relevant
- simulation metric delta where relevant
- baseline comparison row where relevant
- current action status
- contract-valid action type and status enum values from `planning/supporting/data_contracts.md`

Dashboard action ledger must show compact, readable rows. Mobile must show only responder-relevant entries.

## 27. Evidence artifact requirements

Required evidence manifest:

- `evidence/demo/phase6_simulation_baseline_evidence.md`

Manifest must include:

- Phase executed.
- File implemented: `planning/phases/phase7.md`.
- Blueprint phase expanded: `Phase 6: Simulation, baseline comparison, recovery, and degraded mode`.
- Source files read.
- Starting git status.
- Optional coordinator-supplied carry-forward note status only if explicitly provided.
- Phase 6 dashboard carry-forward findings relevant to this phase and whether they were applied in dashboard implementation or guarded by this phase.
- Phase 6 carry-forward checklist status for action-ledger enums, preview/final labels, mobile causality, heat/robustness evidence slots, simulated alert approval boundary, timed walkthrough, and stale traffic degraded display.
- Phase 5 mobile evidence refs used as the causal recovery trigger.
- Commands run.
- Test results.
- Browser/mobile verification results.
- Core screenshots captured or environment-blocked with attempted command/URL/viewport, fallback evidence, and matrix status impact.
- Metric table values with formula summaries, assumptions, and helper provenance refs.
- Baseline fairness status.
- Baseline manual-review delay rationale and sensitivity note.
- Antigravity simulation/baseline AgentOutput refs, or blocked status plus `evidence/demo/reduced_evidence_approval.md` limitation if any.
- Helper metric provenance refs.
- Action ledger refs.
- Verification matrix rows updated.
- Final git status summary.
- Known risks remaining.

Required screenshot evidence:

- Dashboard before/after simulation.
- Dashboard baseline comparison.
- Dashboard recovery outcome.
- Dashboard heat outcome.
- Dashboard stale traffic degraded proof.
- Dashboard duplicate signal proof.
- Dashboard low-location-confidence proof by default as the second secondary robustness example.
- Dashboard rate-limit fallback proof if low-location-confidence is unavailable or as extra robustness evidence.
- Mobile replan outcome summary.

Core capture gate: before/after simulation, baseline, recovery, heat, stale traffic, duplicate signal, one second secondary robustness proof, and mobile replan screenshot are required for normal completion. If any core capture is skipped, the manifest must record the environment blocker, fallback evidence, and a non-ready/blocked matrix status. Do not create placeholder screenshots or empty manifests.

## 28. Mobile integration requirements

Mobile integration is limited and responder-relevant.

Required mobile behavior:

- Replan confirmation screen shows:
  - accepted verification summary
  - water-main confidence increase
  - flood confidence decrease
  - rescue release/reassignment
  - utility escalation
  - public alert correction status
  - trace/action refs
  - `Scenario estimates` label when showing any metric
- Degraded notice shows stale traffic fallback if responder task is affected.
- Mobile action ledger remains compact and responder-relevant.
- Mobile does not show full baseline comparison table.
- Mobile does not compute metrics.
- Mobile reads summary data from canonical selectors or agent evidence feed.

Required mobile screenshot:

- `evidence/screenshots/phase6_mobile_replan_outcome_summary.png`.

The mobile screenshot and summary must cite the same accepted `FieldVerificationReport` id and Phase 5 mobile evidence artifact used by recovery, water-main correction, resource reallocation, and alert correction.

## 29. Dashboard integration requirements

Dashboard Evidence view becomes the primary proof surface for this phase.

Required dashboard behavior:

- `SimulationPreviewPanel` becomes a final before/after simulation results panel or equivalent renamed component.
- `BaselinePreviewPanel` becomes a final same-input baseline comparison panel or equivalent renamed component.
- Evidence view shows:
  - before/after metrics
  - baseline comparison table
  - fairness notes
  - simulation assumption review status
  - metric provenance links
  - action ledger links
  - recovery proof
  - degraded-mode proof
  - secondary robustness proof cards
- Operations and Decisions views may show compact outcome chips, but Evidence view owns full proof.
- Dashboard remains exactly within the three-view structure.
- Dashboard controls do not trigger main-path recovery without mobile verification.
- Dashboard does not compute final metrics inside components.

If final simulation or baseline evidence is blocked, Dashboard must show blocked/pending status with reason, not stale preview values as final proof. A blocked simulation/baseline panel cannot be counted as full evidence-ready; any user-approved reduced-evidence path must be recorded as a limitation in `evidence/demo/reduced_evidence_approval.md`, the manifest, and matrix notes.

## 30. Verification matrix update requirements

Update `planning/supporting/verification_matrix.md` conservatively and only after real evidence exists.

Rows likely updated by this phase:

- VM-014: before/after simulation and action outcome evidence.
- VM-015: visible impact metrics and metric provenance.
- VM-016: false-positive flood recovery evidence.
- VM-017: heat early signal and escalation outcome evidence.
- VM-019: stale traffic degraded-mode proof.
- VM-020: duplicate signal downweight proof.
- VM-021: low-location-confidence proof as the default second secondary robustness example, unless explicitly blocked and replaced by evidence-backed VM-022.
- VM-022: rate-limit/API fallback proof when low-location is unavailable or as extra robustness evidence.
- VM-023: fair same-input baseline comparison.
- VM-030: mobile verification/replanning proof, only for new outcome evidence.
- VM-031: heat emergency outcome metric.
- VM-032: water-main correction outcome.
- VM-034: action ledger integration.
- VM-040: end-to-end evidence linkage notes only, not final completion.

Matrix rules:

- Do not mark final prototype, final demo, final submission, README package, or recordings complete.
- Do not mark a row complete if evidence is blocked.
- Use precise statuses such as `simulation_evidence_ready`, `baseline_evidence_ready`, `recovery_outcome_ready`, `degraded_mode_evidence_ready`, `robustness_evidence_ready`, or `blocked_antigravity_ownership`.
- Cite evidence artifact paths and scenario step ids in notes.
- Do not mark robustness evidence ready unless there are at least two trace-backed secondary robustness examples beyond stale traffic.
- Do not mark a core screenshot-backed row ready if the screenshot was skipped without an environment blocker, fallback evidence, and non-ready/blocked status.

## 31. Testing requirements

Required test categories:

- Deterministic helper metric tests.
- Simulation result builder tests.
- Baseline comparison builder tests.
- Baseline fairness tests.
- Recovery outcome tests.
- Water-main correction tests.
- Heat outcome tests.
- Resource reallocation tests.
- Public alert sequencing outcome tests.
- Degraded-mode stale traffic tests.
- Rate-limit/API-failure fallback tests.
- Duplicate-signal robustness tests.
- Low-location-confidence robustness tests or an explicit replacement test proving rate-limit/API-failure is the second secondary robustness case.
- Action ledger integration tests.
- Agent ownership/provenance tests.
- Dashboard rendering tests.
- Mobile outcome summary tests.
- Evidence manifest and matrix honesty checks.
- Typecheck and package tests using the active package manager.

Minimum acceptance:

- Metric values match Section 11 and Section 13.
- Metric provenance, formula summary, and recomputable helper refs exist for every displayed final metric.
- Normal evidence-ready simulation and baseline outputs link to real or captured Antigravity ownership; explicit blocked status is honest but not full-ready even if user-approved as a reduced-evidence limitation.
- Recovery cannot occur before accepted mobile verification.
- Recovery, water-main correction, resource reallocation, alert correction, and mobile summary cite the same accepted mobile evidence id.
- Dashboard and mobile do not compute final metrics locally.
- No final evidence is shown without trace/action/provenance refs.

Hackathon MVP cutline for this phase:

- Must finish: deterministic helper provenance with formula/recompute support, before/after metrics, fair baseline table, real or captured Antigravity ownership for normal evidence-ready simulation and baseline, mobile-triggered recovery outcome tied to Phase 5 mobile evidence, heat outcome metric, stale traffic degraded proof, duplicate-signal proof plus one more secondary robustness proof beyond stale, action ledger linkage, dashboard Evidence view final panels, mobile replan summary, tests, evidence manifest, and core screenshots or environment blockers with fallback evidence and non-ready/blocked matrix statuses.
- Should finish: rate-limit/API-failure proof as extra robustness if low-location-confidence is already evidence-backed, timed dashboard walkthrough note, and README/package README evidence stubs.
- Nice to finish: extra visual polish, additional robustness cards, and additional responsive screenshots beyond required viewports.
- Cut first if time is tight: optional polish and extra robustness cards beyond the required stale proof plus two secondary robustness examples. Do not cut baseline fairness, mobile-triggered recovery, heat outcome, stale degraded proof, second secondary robustness proof, or action-ledger provenance.

## 32. Step-by-step implementation tasks

Execute tasks in order unless an implementation agent can prove an independent task is safe to parallelize without shared file conflicts.

### Task P6-T01

- Task ID: P6-T01
- Task name: Confirm inputs, prior outputs, and dependency readiness
- Purpose: Ensure this phase is being implemented after the dashboard phase and not against missing or unsafe dependencies.
- Files/directories involved: `planning/phases/phase7.md`, `planning/phases/phase6.md`, prior phase outputs, optional coordinator-supplied carry-forward notes, repository root.
- Exact action to perform: Read all Section 4 active source documents; confirm prior phase implementation outputs exist; review optional coordinator-supplied carry-forward notes only if explicitly provided; verify the Phase 6 carry-forward dependency checklist from Section 8; collect Phase 5 mobile evidence refs for the accepted verification trigger; record starting `git status --short`; record active package manager.
- Acceptance criteria: Evidence manifest has dependency status, Phase 6 carry-forward checklist status, and Phase 5 mobile evidence refs; implementation stops if prior outputs or dashboard handoff are missing; relevant dashboard carry-forward risks are either applied by prior implementation or explicitly guarded in this phase.
- Verification method: Manual source review, `rg --files`, `git status --short`, package-manager metadata inspection.
- Dependencies: None.
- What not to do: Do not create missing prior-phase artifacts or notes; do not implement prior phase outputs inside this phase.

### Task P6-T02

- Task ID: P6-T02
- Task name: Establish simulation and baseline module boundaries
- Purpose: Keep simulation arithmetic, Antigravity interpretation, dashboard rendering, and mobile summaries separated.
- Files/directories involved: `packages/agents/src/simulation/`, `packages/agents/src/index.ts`, `packages/agents/README.md`.
- Exact action to perform: Create or extend the lean simulation folder structure from Section 9 only where existing repository patterns justify it; document that agents package owns simulation/baseline orchestration and helper provenance; export only stable public helpers needed by dashboard/mobile selectors.
- Acceptance criteria: Module layout exists without unnecessary sprawl; README states deterministic helpers compute arithmetic while Antigravity outputs own interpretation and fairness; no dashboard or mobile component owns metric logic.
- Verification method: File tree review and README inspection.
- Dependencies: P6-T01.
- What not to do: Do not create a new package unless existing architecture already requires one; do not move dashboard UI into agents package.

### Task P6-T03

- Task ID: P6-T03
- Task name: Implement deterministic helper metric provenance
- Purpose: Ensure every metric can be traced to inputs and helper refs.
- Files/directories involved: `packages/agents/src/simulation/helpers/`, `packages/agents/src/simulation/provenance/`.
- Exact action to perform: Implement helper metric ref builders and provenance records for all required metric names, formula labels, formula summaries, calculation inputs/expressions, range rules, assumption values, and limitation notes in Section 25.
- Acceptance criteria: Helper outputs include metric name, value, unit, formula label, formula summary, input refs, scenario step id, assumption refs/values, deterministic helper provenance, and enough information for tests to recompute the value.
- Verification method: `deterministic-metric-helpers.test.ts` and provenance fixture inspection.
- Dependencies: P6-T02.
- What not to do: Do not hard-code final table values directly inside dashboard components.

### Task P6-T04

- Task ID: P6-T04
- Task name: Implement canonical before/after metric set
- Purpose: Produce explicit before/after simulation values for the DrainGuard response.
- Files/directories involved: `packages/agents/src/simulation/helpers/before-after-metrics.ts`, scenario fixture refs.
- Exact action to perform: Generate the Section 11 before/after values from deterministic helper functions using canonical scenario inputs and action refs.
- Acceptance criteria: Helper returns all required metrics with exact values from Section 11 or stops on documented fixture conflict; values carry provenance refs.
- Verification method: `deterministic-metric-helpers.test.ts`.
- Dependencies: P6-T03.
- What not to do: Do not silently substitute different numbers or omit metrics that are awkward to compute.

### Task P6-T05

- Task ID: P6-T05
- Task name: Build simulation result records
- Purpose: Turn helper metrics and Antigravity assumption review refs into contract-valid `SimulationResult` records.
- Files/directories involved: `packages/agents/src/simulation/results/simulation-result-builder.ts`, `packages/agents/src/simulation/simulation-baseline-orchestrator.ts`.
- Exact action to perform: Build before-response, after-DrainGuard, after-recovery, and degraded-mode simulation results linked to `simulation` AgentOutput and helper refs.
- Acceptance criteria: Each SimulationResult validates against contracts and links to scenario step, incident refs, action ledger refs, AgentRun, real or captured `simulation` AgentOutput, trace event, and helper metric refs; a blocked AgentOutput state cannot validate as final-ready.
- Verification method: `simulation-result-builder.test.ts`.
- Dependencies: P6-T04.
- What not to do: Do not produce final simulation results if Antigravity assumption review is missing without marking blocked status.

### Task P6-T06

- Task ID: P6-T06
- Task name: Implement fair rule-based baseline metrics
- Purpose: Produce same-input baseline comparison values without strawman behavior.
- Files/directories involved: `packages/agents/src/simulation/helpers/baseline-rule-metrics.ts`, `packages/agents/src/simulation/results/baseline-comparison-builder.ts`.
- Exact action to perform: Implement baseline behavior and metric output exactly as Section 13 specifies, including the 45-minute manual-review delay rationale and sensitivity note.
- Acceptance criteria: Baseline comparison returns exact demo-plan values, same-input metadata, manual-review delay rationale/sensitivity, and limited heat response rather than ignoring heat entirely.
- Verification method: `baseline-comparison-builder.test.ts`.
- Dependencies: P6-T03.
- What not to do: Do not make the baseline absurd, unsafe, or data-starved.

### Task P6-T07

- Task ID: P6-T07
- Task name: Link baseline fairness interpretation
- Purpose: Ensure Antigravity owns fairness explanation rather than dashboard prose.
- Files/directories involved: `packages/agents/src/simulation/results/baseline-comparison-builder.ts`, `packages/agents/src/simulation/__tests__/baseline-fairness.test.ts`.
- Exact action to perform: Link the baseline comparison to a `baseline` AgentOutput, fairness notes, manual-review delay assumption, helper metric refs, and trace event.
- Acceptance criteria: Baseline table cannot validate as final-ready without a real or captured fairness AgentOutput; blocked status renders honestly but remains non-ready even if user-approved as a reduced-evidence limitation; both required fairness notes are present.
- Verification method: `baseline-fairness.test.ts`.
- Dependencies: P6-T06.
- What not to do: Do not display final baseline as dashboard-only math.

### Task P6-T08

- Task ID: P6-T08
- Task name: Build false-alarm recovery outcome
- Purpose: Make mobile verification cause the full recovery workflow.
- Files/directories involved: `packages/agents/src/simulation/results/recovery-outcome-builder.ts`, action ledger refs, trace refs.
- Exact action to perform: Build recovery outcome after accepted `step_008_mobile_verification`, including the accepted Phase 5 `FieldVerificationReport` id/evidence refs, confidence shifts, alert correction, utility escalation, rescue release, traffic retention, heat support preservation, and metric deltas.
- Acceptance criteria: Recovery validates only after accepted mobile verification with matching Phase 5 mobile evidence refs; weak/failed/delayed reports do not trigger likely/confirmed water-main recovery.
- Verification method: `recovery-outcome-builder.test.ts`.
- Dependencies: P6-T05.
- What not to do: Do not let dashboard controls or scenario controls trigger main-path recovery.

### Task P6-T09

- Task ID: P6-T09
- Task name: Build water-main correction outcome
- Purpose: Preserve the competing-hypothesis model while correcting the flood framing.
- Files/directories involved: `packages/agents/src/simulation/results/recovery-outcome-builder.ts`, classification refs, alert refs, utility message refs.
- Exact action to perform: Apply confidence targets from Section 16 and link corrected alert/utility/resource outcomes to the same G-10 incident and same accepted verification id used by recovery.
- Acceptance criteria: `inc_g10_water_001` remains the single water incident; water-main confidence 85-92; flood confidence 30-55; prior flood classification remains in history; correction links cite the same accepted mobile evidence id.
- Verification method: Recovery and water-main correction assertions inside `recovery-outcome-builder.test.ts`.
- Dependencies: P6-T08.
- What not to do: Do not create a separate water-main incident.

### Task P6-T10

- Task ID: P6-T10
- Task name: Build heat emergency outcome
- Purpose: Complete compact but real heat outcome evidence.
- Files/directories involved: `packages/agents/src/simulation/results/heat-outcome-builder.ts`, simulation result refs, stakeholder message refs.
- Exact action to perform: Generate heat outcome metrics using Section 17 values and link protected resources, health/hospital message, public heat safety draft, and command summary.
- Acceptance criteria: Heat has outcome metric, protected resource, stakeholder messages, and trace/action refs; baseline and DrainGuard heat values match Section 17.
- Verification method: Heat assertions in `simulation-result-builder.test.ts` or dedicated heat outcome test.
- Dependencies: P6-T05, P6-T06.
- What not to do: Do not broaden heat into a separate full product module.

### Task P6-T11

- Task ID: P6-T11
- Task name: Build resource reallocation outcome
- Purpose: Make post-verification resource changes explicit and measurable.
- Files/directories involved: `packages/agents/src/simulation/results/recovery-outcome-builder.ts`, `packages/agents/src/simulation/__tests__/action-ledger-integration.test.ts`.
- Exact action to perform: Link utility crew primary response, rescue release/reassignment, traffic retention, and heat resource preservation to action ledger entries.
- Acceptance criteria: At least one `resource_release` or `resource_reallocation` ledger entry exists and links to metric delta, trace event, and the same accepted mobile verification id/evidence artifact.
- Verification method: `action-ledger-integration.test.ts`.
- Dependencies: P6-T08.
- What not to do: Do not describe resource changes only in text.

### Task P6-T12

- Task ID: P6-T12
- Task name: Build public alert sequencing outcome
- Purpose: Show staged alerting reduces side-effect risk and supports correction.
- Files/directories involved: `packages/agents/src/simulation/results/public-alert-outcome-builder.ts`, public alert refs, stakeholder message refs.
- Exact action to perform: Link baseline broad alert and DrainGuard staged alert to `alertSideEffectRiskScore`, human approval state, correction/retraction after verification, and action ledger refs.
- Acceptance criteria: Baseline alert side-effect risk is 72; DrainGuard is 34; all alert outputs are simulated drafts with human approval labels; approval state changes go through a request/result boundary and never directly mutate canonical `PublicAlert` objects in UI code.
- Verification method: Public alert outcome test and dashboard alert panel test.
- Dependencies: P6-T06, P6-T08.
- What not to do: Do not use real send language or omit correction after verification.

### Task P6-T13

- Task ID: P6-T13
- Task name: Build stale traffic degraded-mode outcome
- Purpose: Complete the main degraded-mode proof.
- Files/directories involved: `packages/agents/src/simulation/results/degraded-mode-outcome-builder.ts`, `DataQualityStatus` refs, `DegradedModeEvent` refs.
- Exact action to perform: Generate stale traffic outcome for `step_009_traffic_stale`, including fallback, confidence impact, source quality, action ledger, trace refs, and simulation uncertainty note.
- Acceptance criteria: Degraded output includes `confidenceImpactScore = -20`, source quality labeling, cached traffic plus field reports fallback, and `degraded_mode_fallback` ledger ref.
- Verification method: `degraded-mode-outcome-builder.test.ts`.
- Dependencies: P6-T05.
- What not to do: Do not represent stale traffic as a generic UI error.

### Task P6-T14

- Task ID: P6-T14
- Task name: Build rate-limit/API-failure fallback outcome
- Purpose: Provide secondary robustness evidence for API failure or rate limiting, required if low-location-confidence cannot be evidence-backed.
- Files/directories involved: `packages/agents/src/simulation/results/robustness-outcome-builder.ts`, scenario robustness refs.
- Exact action to perform: Implement or finalize `step_r03_rate_limit_fallback` outcome with adapter unavailable/rate-limited status, deterministic fallback source, manual escalation guidance if needed, trace, and ledger refs.
- Acceptance criteria: Robustness card and evidence manifest can cite a real outcome or an explicit blocked status with reason; no silent omission; if this is replacing low-location-confidence as the second secondary proof, blocked status keeps robustness readiness blocked.
- Verification method: `robustness-outcome-builder.test.ts`.
- Dependencies: P6-T13.
- What not to do: Do not pretend optional real API failure occurred if no adapter or fixture supports it.

### Task P6-T15

- Task ID: P6-T15
- Task name: Build duplicate-signal robustness outcome
- Purpose: Prove duplicate reports do not inflate confidence.
- Files/directories involved: `packages/agents/src/simulation/results/robustness-outcome-builder.ts`, signal fusion refs.
- Exact action to perform: Link `step_r01_duplicate_social_downweight` to duplicate signal, downweighted cluster contribution, confidence cap/no-inflation result, trace event, and dashboard robustness card.
- Acceptance criteria: Duplicate proof has trace-backed downweighting and no new incident creation; it is paired with low-location-confidence or rate-limit/API-failure proof before robustness is marked ready.
- Verification method: `robustness-outcome-builder.test.ts`.
- Dependencies: P6-T14 may run independently after P6-T03.
- What not to do: Do not use duplicate signal as another supporting report.

### Task P6-T16

- Task ID: P6-T16
- Task name: Build low-location-confidence robustness proof
- Purpose: Provide the default second secondary robustness proof beyond stale traffic and duplicate signal.
- Files/directories involved: robustness outcome builder, dashboard robustness cards, evidence manifest.
- Exact action to perform: Expose `step_r02_low_location_confidence` as a robustness card and manifest entry when prior fixtures support it; if not, document it as blocked/planned and require P6-T14 rate-limit/API-failure proof as the second secondary robustness example.
- Acceptance criteria: Low-location proof is evidence-backed by default, or honestly left planned/blocked with rate-limit/API-failure promoted to required replacement evidence.
- Verification method: Robustness test or manifest review.
- Dependencies: P6-T15.
- What not to do: Do not mark VM-021 ready without evidence.

### Task P6-T17

- Task ID: P6-T17
- Task name: Integrate simulation and baseline with action ledger
- Purpose: Connect metric outcomes to operational actions.
- Files/directories involved: `packages/agents/src/simulation/results/*`, action ledger integration tests.
- Exact action to perform: Ensure every final metric row links to related ledger entries where applicable, especially traffic reroute, hospital prepare, utility ticket, public alert draft, alert correction, resource release/reallocation, and degraded fallback.
- Acceptance criteria: Action ledger integration tests pass and dashboard can render compact ledger links for simulation/baseline rows.
- Verification method: `action-ledger-integration.test.ts`.
- Dependencies: P6-T05 through P6-T15.
- What not to do: Do not leave metrics disconnected from actions.

### Task P6-T18

- Task ID: P6-T18
- Task name: Add agent ownership validation
- Purpose: Prevent simulation/baseline from appearing as scripted dashboard math.
- Files/directories involved: `packages/agents/src/simulation/__tests__/agent-ownership-provenance.test.ts`, validation helpers.
- Exact action to perform: Add validations that final-ready simulation and baseline objects require real or captured AgentOutput links plus helper metric refs; blocked ownership states must render as non-ready, with any user-approved reduced-evidence path recorded only as a limitation in `evidence/demo/reduced_evidence_approval.md`.
- Acceptance criteria: Tests fail if final metric values appear without AgentOutput and helper provenance, or if blocked ownership is marked evidence-ready/full-complete.
- Verification method: `agent-ownership-provenance.test.ts`.
- Dependencies: P6-T05, P6-T07.
- What not to do: Do not loosen validation to make UI easier.

### Task P6-T19

- Task ID: P6-T19
- Task name: Update dashboard Evidence view for final simulation and baseline
- Purpose: Replace preview/pending evidence panels with final results when available.
- Files/directories involved: dashboard Evidence components listed in Section 10.
- Exact action to perform: Render final before/after table, baseline table, fairness notes, provenance links, action ledger links, and blocked states where evidence is unavailable.
- Acceptance criteria: Evidence view shows final simulation and baseline proof without dashboard-owned metric calculations.
- Verification method: Dashboard simulation/baseline panel tests and browser screenshots.
- Dependencies: P6-T05, P6-T07, P6-T18.
- What not to do: Do not add a fourth dashboard view or citywide evidence page.

### Task P6-T20

- Task ID: P6-T20
- Task name: Update dashboard recovery, degraded, and robustness proof panels
- Purpose: Make recovery and robustness evidence visible in dashboard.
- Files/directories involved: `RecoveryEvidencePanel.tsx`, `RobustnessEvidenceCards.tsx`, degraded components, action ledger panel.
- Exact action to perform: Render water-main correction, resource reallocation, alert correction, stale traffic fallback, duplicate downweight proof, low-location-confidence proof by default, and rate-limit fallback proof if needed or extra, with trace/action/provenance links.
- Acceptance criteria: Panels show evidence-backed outcomes and honest blocked states; stale traffic plus at least two secondary robustness proofs beyond stale are visible before robustness is ready.
- Verification method: Dashboard recovery/degraded/robustness tests and screenshots.
- Dependencies: P6-T08 through P6-T16.
- What not to do: Do not accept README-only robustness proof.

### Task P6-T21

- Task ID: P6-T21
- Task name: Update mobile replan outcome summary
- Purpose: Show responder-relevant outcomes caused by accepted verification.
- Files/directories involved: mobile files listed in Section 10.
- Exact action to perform: Render accepted report summary, accepted Phase 5 mobile evidence refs, water-main/flood confidence shift, utility escalation, rescue release/reassignment, alert correction status, and trace/action refs.
- Acceptance criteria: Mobile summary is concise, responder-relevant, cites the accepted `FieldVerificationReport` id/evidence artifact, and does not show full baseline table or compute metrics locally.
- Verification method: `post-submit-outcome-summary.test.tsx` and mobile screenshot.
- Dependencies: P6-T08, P6-T11, P6-T12.
- What not to do: Do not make mobile a dashboard clone.

### Task P6-T22

- Task ID: P6-T22
- Task name: Update mobile degraded outcome notice
- Purpose: Show stale traffic fallback to responder when relevant.
- Files/directories involved: `DegradedModeNotice.tsx`, mobile adapter tests.
- Exact action to perform: Render stale traffic fallback copy and source-quality label when assignment is affected.
- Acceptance criteria: Mobile notice is controlled and does not block valid verification workflow.
- Verification method: `mobile-degraded-outcome-notice.test.tsx`.
- Dependencies: P6-T13.
- What not to do: Do not show generic app failure wording.

### Task P6-T23

- Task ID: P6-T23
- Task name: Update package exports and documentation
- Purpose: Make new simulation/baseline outputs consumable and understandable.
- Files/directories involved: `packages/agents/src/index.ts`, package READMEs, `README.md`.
- Exact action to perform: Export new builders/selectors; document how simulation, baseline, recovery, and degraded outputs are produced and consumed; limit README changes to evidence stubs/module notes; state that final submission package remains future work.
- Acceptance criteria: Docs are accurate and do not claim demo video, final README, package readiness, cost/latency/privacy completion, Antigravity usage recording, or submission completion.
- Verification method: README and export review.
- Dependencies: P6-T02 through P6-T22.
- What not to do: Do not rewrite project planning docs or overclaim final readiness.

### Task P6-T24

- Task ID: P6-T24
- Task name: Update verification matrix conservatively
- Purpose: Record real evidence from this phase without completing final submission rows.
- Files/directories involved: `planning/supporting/verification_matrix.md`.
- Exact action to perform: Update only rows listed in Section 30 with evidence paths, scenario step ids, and precise statuses.
- Acceptance criteria: Matrix cites evidence manifest and screenshots; no final prototype/demo/submission row is marked complete.
- Verification method: Manual diff review.
- Dependencies: P6-T19 through P6-T23.
- What not to do: Do not rewrite requirement text or source references.

### Task P6-T25

- Task ID: P6-T25
- Task name: Create simulation/baseline evidence manifest
- Purpose: Capture implementation and verification evidence for auditors and final submission planning.
- Files/directories involved: `evidence/demo/phase6_simulation_baseline_evidence.md`.
- Exact action to perform: Create and fill the manifest with real dependency status, Phase 6 checklist status, Phase 5 mobile evidence refs, commands, metric values/formulas/assumptions, AgentOutput refs or approved reduced-evidence blocker, `evidence/demo/reduced_evidence_approval.md` reference if applicable, helper refs, core screenshot gate status, matrix updates, and final git status.
- Acceptance criteria: Manifest is complete, factual, and contains no fake evidence or placeholders.
- Verification method: Manifest review against test output, screenshots, and git status.
- Dependencies: P6-T24.
- What not to do: Do not leave fields as pending unless a check is explicitly blocked with reason.

### Task P6-T26

- Task ID: P6-T26
- Task name: Run automated verification and record results
- Purpose: Prove code and UI behavior before browser capture.
- Files/directories involved: agents package, dashboard app, mobile app, root workspace, evidence manifest.
- Exact action to perform: Run active package-manager test, typecheck, and build commands for affected packages/apps; record results in evidence manifest.
- Acceptance criteria: Tests/typecheck/build pass or blockers are recorded with exact failing command and reason.
- Verification method: Command output and manifest entries.
- Dependencies: P6-T25 may be skeleton before this task; finalization occurs after.
- What not to do: Do not claim passing tests without running commands.

### Task P6-T27

- Task ID: P6-T27
- Task name: Capture browser and mobile evidence
- Purpose: Produce visible proof for dashboard and mobile integration.
- Files/directories involved: `apps/dashboard/`, `apps/mobile/`, `evidence/screenshots/`, evidence manifest.
- Exact action to perform: Run dashboard and mobile/Expo web where feasible; capture required core screenshots from Sections 27 through 29; record any skipped core capture only with environment blocker, attempted command/URL/viewport, fallback evidence, and matrix status impact.
- Acceptance criteria: Required screenshots exist for normal completion, or environment-blocked captures are documented with fallback evidence and non-ready/blocked matrix status; screenshots show real running UI, not placeholders.
- Verification method: Browser/mobile verification and screenshot file review.
- Dependencies: P6-T19 through P6-T22, P6-T26.
- What not to do: Do not create fake screenshot files or use static mockups as evidence.

### Task P6-T28

- Task ID: P6-T28
- Task name: Finalize evidence manifest
- Purpose: Ensure evidence is audit-ready.
- Files/directories involved: `evidence/demo/phase6_simulation_baseline_evidence.md`.
- Exact action to perform: Update manifest with final command results, screenshot list, blocked/skipped checks, matrix diff summary, and final git status.
- Acceptance criteria: Manifest matches actual artifacts and contains no unsupported claims.
- Verification method: Compare manifest with file tree, screenshots, matrix diff, and git status.
- Dependencies: P6-T26, P6-T27.
- What not to do: Do not omit failed checks or dependency blockers.

### Task P6-T29

- Task ID: P6-T29
- Task name: Verify forbidden scope and cleanup
- Purpose: Confirm this phase did not create forbidden artifacts or modify planning source docs.
- Files/directories involved: entire workspace.
- Exact action to perform: Run final git status; inspect changed paths; search for Phase 8 scope, citywide dashboard features, real alert/send language, fake trace placeholders, and planning doc modifications; confirm `planning/phases/phase8.md` was not created, deleted, or modified by this implementation phase.
- Acceptance criteria: Changed files match Sections 9 and 10; no forbidden source planning docs or extra phase files were created; unrelated dirty files are reported separately.
- Verification method: Git status, `rg --files`, targeted search.
- Dependencies: P6-T28.
- What not to do: Do not revert user-owned unrelated changes.

### Task P6-T30

- Task ID: P6-T30
- Task name: Prepare Phase 8 handoff summary
- Purpose: Give the next planner accurate information for documentation and submission packaging.
- Files/directories involved: final implementation response, evidence manifest, verification matrix.
- Exact action to perform: Summarize implemented simulation/baseline/recovery/degraded outputs, evidence artifacts, tests, screenshots, blocked items, and what remains for Phase 8.
- Acceptance criteria: Handoff clearly states final documentation/demo package is not complete and names evidence ready for Phase 8.
- Verification method: Compare summary against manifest and matrix.
- Dependencies: P6-T29.
- What not to do: Do not create, delete, or modify `planning/phases/phase8.md`; pre-existing cleaned-stack phase files are allowed. Do not begin final submission packaging.

## 33. Step-by-step verification tasks

Run these after or alongside implementation tasks where dependencies allow. Verification evidence must be recorded in `evidence/demo/phase6_simulation_baseline_evidence.md`.

### Task P6-V01

- Task ID: P6-V01
- Task name: Verify dependency gate and optional-note handling
- Purpose: Confirm implementation started from the correct phase state.
- Files/directories involved: prior phase outputs, optional coordinator-supplied carry-forward notes, evidence manifest.
- Exact action to perform: Inspect manifest dependency section and confirm optional coordinator-supplied notes were reviewed only when explicitly provided.
- Acceptance criteria: No unresolved dashboard carry-forward blocker is ignored; missing optional notes are recorded as absent, not silently assumed complete.
- Verification method: Manifest and file tree review.
- Dependencies: P6-T01.
- What not to do: Do not proceed on top of unresolved P0/P1 blockers.

### Task P6-V02

- Task ID: P6-V02
- Task name: Verify metric values and provenance
- Purpose: Confirm before/after and baseline metrics are explicit and traceable.
- Files/directories involved: simulation helpers, metric provenance, tests, dashboard panels.
- Exact action to perform: Run metric helper and simulation tests; inspect dashboard output for exact metric names, values, units, labels, formula summaries, helper refs, and AgentOutput refs.
- Acceptance criteria: Section 11 and Section 13 metric values appear exactly; every displayed final metric has provenance and recomputable helper evidence.
- Verification method: Automated tests plus screenshot review.
- Dependencies: P6-T03 through P6-T07, P6-T19.
- What not to do: Do not accept metrics that only exist as rendered text.

### Task P6-V03

- Task ID: P6-V03
- Task name: Verify baseline fairness
- Purpose: Ensure baseline comparison is credible.
- Files/directories involved: baseline builder, dashboard baseline panel, trace refs, evidence manifest.
- Exact action to perform: Inspect baseline comparison for same inputs, same resources, same zones, same metric definitions, mobile verification arrival, manual delay rationale/sensitivity, and real or captured `baseline` AgentOutput.
- Acceptance criteria: Baseline is simple but fair; it does not ignore heat completely; fairness notes and real/captured `baseline` AgentOutput are present for normal readiness, or blocker/reduced-evidence approval is recorded explicitly in `evidence/demo/reduced_evidence_approval.md`.
- Verification method: `baseline-fairness.test.ts`, dashboard screenshot, manifest review.
- Dependencies: P6-T06, P6-T07, P6-T19.
- What not to do: Do not accept strawman baseline framing.

### Task P6-V04

- Task ID: P6-V04
- Task name: Verify mobile-triggered recovery causality
- Purpose: Protect the core DrainGuard adaptation story.
- Files/directories involved: recovery builder, mobile replan summary, dashboard recovery panel, Phase 5 mobile evidence refs, tests.
- Exact action to perform: Run accepted, weak, incomplete, delayed, unable, and dashboard-replay cases through recovery tests and inspect UI states and evidence refs.
- Acceptance criteria: Main recovery occurs only after accepted mobile verification; weak/failed states do not show likely/confirmed water-main recovery; recovery UI cites the accepted `FieldVerificationReport` id and Phase 5 mobile evidence artifact.
- Verification method: `recovery-outcome-builder.test.ts`, mobile/dashboard tests, screenshots.
- Dependencies: P6-T08, P6-T09, P6-T21.
- What not to do: Do not accept dashboard-only recovery.

### Task P6-V05

- Task ID: P6-V05
- Task name: Verify heat and resource outcomes
- Purpose: Confirm heat remains compact but real and resource trade-offs are visible.
- Files/directories involved: heat outcome builder, resource reallocation builder, dashboard Evidence view, mobile summary.
- Exact action to perform: Inspect heat metrics, protected resources, resource utilization, utility escalation, rescue release, traffic retention, and stakeholder messages.
- Acceptance criteria: Heat outcome values match Section 17; resource reallocation matches Section 18; action ledger links exist.
- Verification method: Heat/resource tests and screenshot review.
- Dependencies: P6-T10, P6-T11, P6-T19, P6-T21.
- What not to do: Do not accept heat as text-only context.

### Task P6-V06

- Task ID: P6-V06
- Task name: Verify public alert sequencing outcome
- Purpose: Confirm staged alerts reduce side effects and stay safe.
- Files/directories involved: public alert outcome builder, dashboard alert/evidence panels, action ledger.
- Exact action to perform: Inspect broad baseline alert, staged DrainGuard alert, side-effect risk values, human approval labels, and post-verification correction/retraction.
- Acceptance criteria: Baseline risk 72, DrainGuard risk 34; all alerts are simulated drafts; correction is linked to mobile verification.
- Verification method: Public alert tests and screenshots.
- Dependencies: P6-T12, P6-T19, P6-T20.
- What not to do: Do not allow real send wording.

### Task P6-V07

- Task ID: P6-V07
- Task name: Verify stale traffic degraded-mode proof
- Purpose: Confirm degraded mode is visible and operationally meaningful.
- Files/directories involved: degraded outcome builder, dashboard degraded panel, mobile degraded notice, action ledger, trace refs.
- Exact action to perform: Trigger or render `step_009_traffic_stale`; inspect stale source, fallback copy, `confidenceImpactScore`, source quality label, trace ref, action ref, and simulation uncertainty note.
- Acceptance criteria: Stale traffic proof is visible in dashboard and relevant mobile view; source quality is not mislabeled as incident confidence.
- Verification method: Degraded-mode tests, screenshot review, manifest review.
- Dependencies: P6-T13, P6-T20, P6-T22.
- What not to do: Do not accept a banner-only degraded mode.

### Task P6-V08

- Task ID: P6-V08
- Task name: Verify secondary robustness proof
- Purpose: Confirm at least two secondary robustness cases beyond stale traffic are evidence-backed.
- Files/directories involved: robustness builder, dashboard robustness cards, evidence screenshots, matrix.
- Exact action to perform: Inspect `step_r01_duplicate_social_downweight` and `step_r02_low_location_confidence` outputs by default; inspect `step_r03_rate_limit_fallback` if low-location is blocked or as extra evidence.
- Acceptance criteria: Duplicate plus one additional secondary proof beyond stale are real evidence-backed outcomes before robustness is ready; VM rows are updated only for evidence-backed cases and blocked cases stay non-ready.
- Verification method: Robustness tests, screenshots, matrix diff review.
- Dependencies: P6-T14 through P6-T16, P6-T20.
- What not to do: Do not mark missing secondary robustness as complete.

### Task P6-V09

- Task ID: P6-V09
- Task name: Verify action ledger integration
- Purpose: Ensure visible outcomes are tied to actions.
- Files/directories involved: action ledger integration tests, dashboard action ledger panel, mobile action ledger list.
- Exact action to perform: Check all required action types and links from Section 26.
- Acceptance criteria: Required actions have incident, stakeholder/message where relevant, metric delta, trace, AgentOutput, and scenario step refs.
- Verification method: `action-ledger-integration.test.ts` and UI review.
- Dependencies: P6-T17, P6-T19 through P6-T21.
- What not to do: Do not accept unlinked action descriptions.

### Task P6-V10

- Task ID: P6-V10
- Task name: Verify dashboard and mobile integration boundaries
- Purpose: Confirm UI renders evidence without owning business logic.
- Files/directories involved: dashboard components, mobile components, adapters, tests.
- Exact action to perform: Inspect code and tests to confirm final metrics come from agent/simulation selectors or outputs, not component-local formulas.
- Acceptance criteria: Dashboard shows full evidence; mobile shows concise outcome summary; neither computes final metrics locally.
- Verification method: Component tests and targeted code review.
- Dependencies: P6-T19 through P6-T22.
- What not to do: Do not accept duplicated metric constants in UI files.

### Task P6-V11

- Task ID: P6-V11
- Task name: Verify tests, typecheck, and build
- Purpose: Confirm changed packages/apps remain healthy.
- Files/directories involved: root workspace, agents package, dashboard app, mobile app.
- Exact action to perform: Run active package-manager test, typecheck, and build commands for affected targets.
- Acceptance criteria: Commands pass or blockers are recorded with exact failure details and no success claim.
- Verification method: Command output and manifest entries.
- Dependencies: P6-T26.
- What not to do: Do not skip typecheck if tests pass.

### Task P6-V12

- Task ID: P6-V12
- Task name: Verify browser and mobile screenshots
- Purpose: Confirm evidence is visible in real UI.
- Files/directories involved: running dashboard/mobile app, `evidence/screenshots/`, evidence manifest.
- Exact action to perform: Verify dashboard at 1440 x 900, 1280 x 800, 768 x 1024, and 390 x 844; verify mobile/Expo web at 360 x 740, 390 x 844, and 430 x 932 where feasible; capture required screenshots.
- Acceptance criteria: Core screenshots are real and captured for normal completion, or environment blockers include fallback evidence and non-ready/blocked matrix status; no overlap, clipped text, unlabeled critical states, or hidden primary evidence.
- Verification method: Browser/mobile visual QA and screenshot review.
- Dependencies: P6-T27.
- What not to do: Do not claim visual verification from tests alone.

### Task P6-V13

- Task ID: P6-V13
- Task name: Verify evidence manifest and matrix honesty
- Purpose: Ensure recorded evidence matches actual artifacts.
- Files/directories involved: evidence manifest, screenshots, `planning/supporting/verification_matrix.md`, README updates.
- Exact action to perform: Compare manifest, screenshots, matrix diff, README claims, Phase 5 mobile evidence refs, and Antigravity ownership status.
- Acceptance criteria: Manifest is factual; matrix updates cite real artifacts; README updates stay limited to evidence stubs/module notes; final prototype/demo/submission rows are not completed by this phase.
- Verification method: Manual diff and file review.
- Dependencies: P6-T24, P6-T28.
- What not to do: Do not let documentation substitute for missing evidence.

### Task P6-V14

- Task ID: P6-V14
- Task name: Verify safety and synthetic labels
- Purpose: Preserve privacy and simulated authority boundaries.
- Files/directories involved: dashboard/mobile UI, messages, alerts, screenshots.
- Exact action to perform: Inspect UI and evidence for synthetic data labels, simulated alert labels, human approval copy, and absence of real personal data.
- Acceptance criteria: All scenario data and public alerts are clearly labeled; no real send or dispatch language appears.
- Verification method: Screenshot review and targeted search.
- Dependencies: P6-T19 through P6-T22, P6-T27.
- What not to do: Do not use real API output as primary evidence.

### Task P6-V15

- Task ID: P6-V15
- Task name: Verify forbidden scope and final git state
- Purpose: Confirm phase stayed within simulation/baseline scope.
- Files/directories involved: full workspace.
- Exact action to perform: Run final `git status --short`; inspect changed paths; search for forbidden planning doc changes, Phase 8 scope, citywide dashboard features, real alert send code, fake evidence, and final submission packaging; confirm `planning/phases/phase8.md` was not created, deleted, or modified by this implementation phase.
- Acceptance criteria: Changed files match Sections 9 and 10; no forbidden files created or modified; unrelated dirty files are reported separately.
- Verification method: Git status, path review, targeted `rg` searches.
- Dependencies: P6-T29.
- What not to do: Do not revert user-owned unrelated changes.

## 34. Browser/mobile verification requirements

Required dashboard verification:

- Start the dashboard dev server with the active package-manager command.
- Open the dashboard at the local URL.
- Verify viewports:
  - 1440 x 900
  - 1280 x 800
  - 768 x 1024
  - 390 x 844
- Check console for runtime errors.
- Run a lightweight timed dashboard walkthrough after the mobile opening: Operations initial/heat, Decisions allocation/alert, after-mobile recovery, degraded banner, and Evidence simulation/baseline close. Record the duration and whether the dashboard remained secondary to the mobile verification hinge.
- Walk the Evidence view sequence:
  - before/after simulation
  - same-input baseline comparison
  - recovery outcome after accepted mobile verification
  - degraded-mode proof
  - duplicate-signal proof
  - low-location-confidence proof by default
  - rate-limit/API-failure proof if low-location is blocked or as extra evidence
- Capture required screenshots from Section 27.

Required mobile verification:

- Start Expo mobile or Expo web with the active package-manager command.
- Verify viewports:
  - 360 x 740
  - 390 x 844
  - 430 x 932
- Confirm post-submit summary remains readable and action-oriented.
- Confirm post-submit summary cites the accepted `FieldVerificationReport` id and Phase 5 mobile evidence artifact used by recovery.
- Confirm degraded notice is visible when relevant.
- Confirm mobile does not expose full baseline table.
- Capture `phase6_mobile_replan_outcome_summary.png` for normal completion, or document an environment blocker, fallback evidence, and non-ready/blocked matrix status.

Evidence manifest must record all commands, URLs, viewports, skipped checks, and screenshot paths.

## 35. Manual review checklist

An auditor can use this checklist to judge Phase 6 implementation:

- `planning/phases/phase7.md` expands blueprint **Phase 6: Simulation, baseline comparison, recovery, and degraded mode**.
- Optional coordinator-supplied carry-forward note status is recorded only if the coordinator explicitly provides those notes.
- Phase 6 dashboard carry-forward constraints relevant to this phase are applied or guarded.
- Simulation is deterministic, scenario-bounded, and labeled as estimated.
- Before/after metrics include all required metric names and values.
- Baseline comparison uses the exact demo-plan table values.
- Baseline uses same inputs, resources, zones, metric definitions, and field verification signal.
- Baseline is simple but not absurd.
- Antigravity owns simulation assumption review and baseline fairness explanation through real or captured AgentOutputs for normal readiness.
- Deterministic helpers own arithmetic and expose helper metric provenance, formula summaries, assumptions, and recomputable inputs.
- Dashboard does not compute final metrics locally.
- Mobile verification remains the causal trigger for recovery and cites the accepted Phase 5 mobile evidence artifact.
- Water-main correction stays inside `inc_g10_water_001`.
- Heat emergency has outcome metrics and protected resources.
- Resource release/reassignment is visible and ledger-linked.
- Public alert side-effect risk improves and correction is visible.
- Stale traffic degraded mode shows fallback, source quality, trace, and action refs.
- Duplicate-signal proof is trace-backed.
- At least one additional secondary robustness proof beyond stale and duplicate is evidence-backed, defaulting to low-location-confidence or using rate-limit/API-failure as replacement.
- Action ledger links every visible outcome to actions.
- Action ledger statuses use contract-valid enum values; correction uses `actionType = alert_correction`, not a `corrected` status.
- Dashboard remains in three views and scenario-bounded.
- Mobile shows only responder-relevant outcome summary.
- Core evidence screenshots are real, or environment blockers keep affected rows non-ready with fallback evidence.
- Verification matrix updates are conservative.
- No final submission package or demo video was created, and `planning/phases/phase8.md` was not created, deleted, or modified by this phase; pre-existing cleaned-stack phase files are allowed.

## 36. Definition of done

Phase 6 is done when:

- Deterministic simulation helpers and result builders exist.
- Before/after metric values are explicit, validated, and provenance-linked.
- Baseline comparison uses same inputs and exact demo-plan values.
- Baseline fairness explanation is Antigravity-owned through a real or captured `baseline` AgentOutput for full readiness.
- Simulation assumption review is Antigravity-owned through a real or captured `simulation` AgentOutput for full readiness.
- False-positive flood recovery updates classification, alerts, resources, messages, action ledger, traces, and metrics after accepted mobile verification.
- Water-main correction preserves competing hypothesis history.
- Heat outcome metric is complete and visible.
- Resource reallocation outcome is visible and ledger-linked.
- Public alert sequencing outcome shows side-effect improvement and correction.
- Stale traffic degraded-mode proof is visible in dashboard and relevant mobile view.
- Duplicate-signal robustness evidence and one additional secondary robustness proof beyond stale exist; default pairing is duplicate plus low-location-confidence, with rate-limit/API-failure as the replacement if low-location is blocked.
- Dashboard Evidence view renders final simulation/baseline/recovery/degraded proof without owning metric logic.
- Mobile post-submit summary renders responder-relevant outcome evidence.
- Tests, typecheck, and build pass or blockers are recorded.
- Browser/mobile verification is completed, or environment blockers are documented with fallback evidence and non-ready/blocked matrix status.
- Required evidence manifest and core screenshots exist for normal readiness, or skipped core captures are treated as blockers rather than silent completion.
- `planning/supporting/verification_matrix.md` is updated honestly for real evidence only.
- No source planning documents or extra phase files were created or modified.

If Antigravity ownership, the second secondary robustness proof, or any core screenshot is blocked, the phase may produce an honest reduced-evidence handoff, but it is not fully done for cross-phase acceptance.

## 37. Do's

- Do keep the simulation deterministic and demo-safe.
- Do keep all metrics labeled as scenario estimates.
- Do use exact baseline values from `planning/supporting/demo_plan.md`.
- Do make baseline same-input and fair.
- Do keep Antigravity responsible for interpretation and fairness explanation.
- Do keep deterministic helpers responsible only for arithmetic and provenance.
- Do require formula summaries, assumptions, and recomputable helper inputs for final metrics.
- Do preserve mobile verification as the recovery trigger.
- Do cite Phase 5 mobile evidence refs in recovery proof.
- Do show degraded mode visibly.
- Do show at least two secondary robustness examples beyond stale traffic.
- Do link metrics to action ledger, trace, AgentOutput, and helper refs.
- Do keep dashboard scenario-bounded and inside three views.
- Do keep mobile outcome display responder-relevant.
- Do update `planning/supporting/verification_matrix.md` conservatively.
- Do record blocked Antigravity or screenshot evidence honestly and keep it non-ready for full completion.

## 38. Don'ts

- Do not create `planning/phases/phase8.md`.
- Do not modify existing planning/support source documents.
- Do not make baseline a strawman.
- Do not hide simulation/baseline as dashboard-only math.
- Do not compute final metrics in dashboard or mobile components.
- Do not reclassify water-main before accepted mobile verification.
- Do not let dashboard replay replace mobile verification in the main demo.
- Do not broaden the dashboard into citywide operations.
- Do not add new crisis types, sources, ids, schemas, confidence labels, or severity labels.
- Do not depend on live APIs for the primary demo.
- Do not present estimated values as scientific predictions.
- Do not create fake traces, screenshots, recordings, or matrix evidence.
- Do not begin final README, demo video, or submission packaging work.

## 39. Risks and mitigations

| Risk | Impact | Warning sign | Mitigation |
| --- | --- | --- | --- |
| Baseline looks unfair | Judges distrust comparison | Baseline ignores heat or lacks same-input note | Use same inputs/resources/zones and limited but real heat response |
| Simulation looks like dashboard math | Agentic score weakens | Metric constants live in dashboard components | Require AgentOutput and helper metric provenance for every final metric |
| Mobile causality weakens | Mandatory mobile loop looks decorative | Recovery can complete from dashboard controls | Validate recovery only after accepted `FieldVerificationReport` |
| Degraded mode is shallow | Robustness evidence weak | Only a banner appears | Require DataQualityStatus, fallback action, trace, and simulation uncertainty |
| Recovery is only a label swap | CIRO recovery requirement under-proven | Incident label changes but actions do not | Require alert, utility, resource, ledger, trace, and metric updates |
| Heat remains cosmetic | Multi-crisis proof weak | Heat has no outcome metric | Require heat coverage, outreach time, and severity outcome |
| Metric overprecision | Safety/trust issue | Values look like real predictions | Label as scenario estimates and include assumptions |
| Secondary robustness shortfall | Robustness evidence gap | Only stale traffic plus duplicate proof are visible | Require duplicate plus low-location by default, or duplicate plus rate-limit as replacement |
| Blocked ownership treated as complete | Evidence credibility gap | Matrix says ready while AgentOutput is blocked | Keep rows non-ready; record any reduced-evidence approval only as a limitation in `evidence/demo/reduced_evidence_approval.md` |
| Formula-less metrics look hardcoded | Judges doubt causality | Values appear only as fixture literals | Require formula summaries, inputs, assumptions, and recomputation tests |
| Fixture-only mobile causality | Mobile looks decorative | Recovery lacks accepted Phase 5 report id | Link recovery, correction, resources, alerts, and mobile summary to the same accepted verification evidence |
| Rate-limit fallback unsupported | Robustness evidence gap | `step_r03` silently absent when needed as replacement | Implement replacement proof or keep robustness readiness blocked |
| Dashboard scope creep | Phase becomes too large | New dashboard pages or citywide controls appear | Keep Evidence view enhancements within existing three-view shell |
| Evidence capture slips | Later docs lack proof | Manifest lacks screenshots or command output | Capture evidence before finalizing manifest |
| Matrix overclaims | Cross-phase audit fails | Final rows marked complete | Update only phase-owned evidence rows |

## 40. Handoff notes for Phase 8 planner

The next phase-plan artifact should likely be `planning/phases/phase8.md`, expanding blueprint **Phase 7: Documentation, demo rehearsal, evidence capture, and submission package** unless `planning/blueprint.md` changes by explicit user instruction.

Phase 8 planner should assume this phase provides the items below only if the evidence manifest and matrix show no unresolved blockers or reduced-evidence approvals:

- Final before/after simulation evidence.
- Final same-input baseline comparison evidence.
- Baseline fairness notes and real/captured Antigravity ownership, or an explicit blocker/reduced-evidence note that Phase 8 must not package as final proof.
- Recovery outcome evidence after mobile verification.
- Heat outcome metric evidence.
- Resource reallocation evidence.
- Public alert sequencing outcome evidence.
- Degraded-mode evidence and at least two secondary robustness proofs beyond stale traffic.
- Core evidence screenshots and `phase6_simulation_baseline_evidence.md`, or named environment blockers that Phase 8 must treat as unfinished evidence.
- Verification matrix updates for simulation, baseline, recovery, degraded mode, and robustness.

Phase 8 planner should focus on:

- README final evidence package.
- Demo rehearsal and 3-5 minute recording.
- Antigravity usage recording plan or final recording.
- Cost/latency/scalability notes.
- Privacy/safety note.
- Final screenshots/traces organization.
- Submission checklist and backup demo path.

Phase 8 planner must not:

- Reopen baseline fairness or metric definitions unless this phase left a blocker.
- Rebuild simulation/baseline logic in README prose.
- Replace missing evidence with claims.
- Create final submission claims without checking actual artifacts.
- Treat blocked Antigravity ownership, missing second robustness proof, or skipped core screenshots as final-ready evidence. A user-approved reduced-evidence path must stay labeled as a limitation, not full completion, and must be recorded in `evidence/demo/reduced_evidence_approval.md`.

## 41. Handoff notes for Phase 7 implementation agent

You are implementing `planning/phases/phase7.md`, which expands blueprint **Phase 6: Simulation, baseline comparison, recovery, and degraded mode**.

Before writing code:

1. Read every source document in Section 4.
2. Confirm previous implementation outputs exist.
3. Review optional coordinator-supplied carry-forward notes only if explicitly provided.
4. Confirm active package manager.
5. Run starting `git status --short`.
6. Stop if dashboard, mobile, scenario, contracts, or agent ownership dependencies are missing.

While implementing:

- Keep changes limited to Sections 9 and 10.
- Keep the file list lean; consolidate helpers/builders when existing repository patterns make that cleaner.
- Put metric arithmetic in deterministic helpers with provenance.
- Put interpretation and fairness in real or captured Antigravity-owned outputs for normal readiness; blocked status is honest but not final-ready.
- Keep recovery triggered by accepted mobile verification.
- Link recovery proof to Phase 5 mobile evidence refs.
- Upgrade dashboard Evidence view without broadening dashboard scope.
- Keep mobile summary concise and responder-relevant.
- Capture core evidence only from real running UI; document skipped core captures as environment blockers with fallback evidence and non-ready matrix impact.
- Preserve user changes.

Before final handoff:

- Run all feasible verification tasks from Section 33.
- Run browser/mobile verification from Section 34.
- Finalize `evidence/demo/phase6_simulation_baseline_evidence.md`.
- Update `planning/supporting/verification_matrix.md` only with real evidence.
- State clearly that final documentation, demo video, usage recording, and submission package remain Phase 8 work.

## 42. Handoff notes for Phase 7 auditor

Audit `planning/phases/phase7.md` implementation against:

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
- `planning/phases/phase6.md`
- optional coordinator-supplied carry-forward notes, if explicitly provided
- `planning/phases/phase7.md`

Fatal audit failures:

- Simulation/baseline final metrics are computed or owned by dashboard components.
- Baseline uses different inputs, resources, zones, or metric definitions from DrainGuard.
- Baseline ignores heat completely or is framed as an absurd strawman.
- Water-main correction occurs before accepted mobile verification in the main path.
- Recovery is only a label change without operational outcomes.
- Dashboard replay replaces mobile verification in the main story.
- Degraded mode has no fallback, trace, action ledger, or source-quality proof.
- Required metric values are missing or untraceable.
- Antigravity simulation/baseline ownership is missing, or blocked ownership is marked evidence-ready/full-complete.
- Fewer than two secondary robustness examples beyond stale traffic are trace-backed.
- Core screenshots are skipped without environment blocker, fallback evidence, and non-ready/blocked status.
- Metrics lack formula summaries, assumptions, helper refs, or recomputation path.
- Recovery/mobile proof is not linked to the accepted Phase 5 mobile evidence artifact.
- Evidence screenshots or traces are fake.
- Source planning docs were modified.
- `planning/phases/phase8.md` was created, deleted, or modified by this phase, or final submission artifacts were created. Pre-existing cleaned-stack phase files are allowed.

P1 audit concerns:

- Heat outcome metric is absent.
- Resource reallocation is not visible.
- Public alert sequencing outcome lacks side-effect comparison.
- Duplicate-signal proof or the second secondary robustness proof is missing without honest blocker.
- Action ledger links are incomplete.
- Browser/mobile verification is skipped without reason.
- Verification matrix overclaims final prototype, demo, README, or submission readiness.

Phase 6 can be accepted only if Phase 8 can package real simulation, baseline, recovery, degraded-mode, and robustness evidence without changing scenario timeline, mobile contracts, dashboard scope, or Antigravity trace boundaries.
