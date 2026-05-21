# Phase 1: Scenario model and shared contract implementation planning using the approved `planning/supporting/data_contracts.md`

Requested file: `planning/phases/phase2.md`.

Blueprint phase being expanded: **Phase 1: Scenario model and shared contract implementation planning using the approved `planning/supporting/data_contracts.md`**.

This file intentionally preserves the blueprint's exact next phase name even though the requested artifact name is `planning/phases/phase2.md`. The prior file, `planning/phases/phase1.md`, expands blueprint `Phase 0: Project setup and evidence discipline`, so this file is the second phase-plan artifact while expanding blueprint Phase 1.

The user-facing intent for this phase is: **Data contracts and scenario model planning**.

Implementation agents must not create `planning/phases/phase3.md`, must not modify `planning/supporting/data_contracts.md`, and must not treat this phase as the scenario engine or Antigravity agent implementation phase.

Active planning paths: use `context.md`, `planning/blueprint.md`, this assigned file under `planning/phases/`, and relevant support docs under `planning/supporting/`. Root-level planning doc names are not active execution targets. Do not create duplicate root-level planning files to satisfy missing-path checks. Do not read `planning/mastermind.md`, archived source files, or archived audit/remediation files during execution; any carry-forward constraints must be present in this active plan or in explicit coordinator notes.

Cleaned-stack phase-file rule: all phase plans already exist in `planning/phases/`. Forbidden next-phase checks in this file are based on starting file inventory and git diff, not file existence. Pre-existing cleaned-stack phase files are allowed; this implementation phase must not create, delete, or modify later phase files unless the user explicitly requests plan remediation.

## 1. Phase title

**Phase 1: Scenario model and shared contract implementation planning using the approved `planning/supporting/data_contracts.md`**

## 2. Phase goal

Implement the shared TypeScript contract layer and static scenario model foundation that future scenario-engine, agent, mobile, dashboard, simulation, baseline, and evidence phases must use.

This phase turns `planning/supporting/data_contracts.md` into executable schemas, enums, validation helpers, canonical step registries, and deterministic synthetic fixture data without inventing new product scope.

At the end of this phase, later agents must be able to:

- Import one shared contract package.
- Validate DrainGuard CIRO objects against the approved contract.
- Load the canonical DrainGuard demo scenario model and fixture set.
- Derive mobile and dashboard view models from canonical object references.
- Validate scenario step ids, score bands, enum values, synthetic labels, and referential integrity.
- Prepare Phase 3 to implement the deterministic scenario engine and mock streams without redefining shapes.

## 3. Why this phase matters

DrainGuard CIRO has many moving parts: noisy signals, competing hypotheses, heat escalation, constrained resources, alert drafts, mobile verification, recovery, degraded mode, simulation, baseline comparison, and trace evidence. If each implementation phase invents its own object shapes, the demo will look polished but behave inconsistently.

This phase prevents that by making `planning/supporting/data_contracts.md` executable. It is the boundary between planning prose and buildable shared language.

It matters especially because:

- Mobile and dashboard must read the same incidents, tasks, alerts, allocations, traces, and evidence.
- The G-10 water incident must preserve both `urban_flood` and `water_main_burst` hypotheses until accepted field verification changes confidence.
- The heat emergency must be a compact but real second incident, not a decorative card.
- Confidence and severity must stay separate.
- Every major state change must be linkable to a canonical scenario step id and later to `AgentRun`, `AgentOutput`, and `AgentTraceEvent`.
- Synthetic data and simulated alerts must be enforced early, not patched in during final demo prep.

## 4. Source documents to follow

The implementation agent must read these files before executing this phase:

- `context.md`
- `planning/blueprint.md`
- `planning/phases/phase1.md`
- `planning/phases/phase2.md`
- `planning/supporting/architecture.md`
- `planning/supporting/data_contracts.md`
- `planning/supporting/visual_design.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/verification_matrix.md`

Authoritative priority for this phase:

1. `planning/supporting/data_contracts.md` for schema names, fields, enums, ids, score bands, validation rules, canonical scenario step ids, and fixture requirements.
2. `context.md` for locked product decisions and out-of-scope boundaries.
3. `planning/blueprint.md` for exact phase name, phase scope, global definition of done, and product boundaries.
4. `planning/phases/phase1.md` for setup/evidence dependencies and numbering handoff.
5. `planning/supporting/architecture.md` for module boundaries, state ownership, and write boundaries.
6. `planning/supporting/verification_matrix.md` for requirement ids, scenario step mapping, and evidence expectations.
7. `planning/supporting/demo_plan.md` for the exact scenario timeline and evidence beats.
8. `planning/supporting/visual_design.md` for mobile/dashboard view-model expectations and UI boundaries.

## 5. Inputs

Required planning inputs:

- Approved `planning/supporting/data_contracts.md`.
- Existing phase handoff in `planning/phases/phase1.md`.
- Blueprint phase list and definition of done.
- Verification rows VM-004 through VM-024, VM-029 through VM-035, and VM-040.
- Architecture state model and integration boundaries.
- Demo canonical step ids from `planning/supporting/data_contracts.md` and `planning/supporting/demo_plan.md`.

Required execution inputs from the repository:

- Phase 0 setup artifacts produced by implementation of `planning/phases/phase1.md` must exist before this phase is implemented:
  - Root `package.json`.
  - Workspace structure under `packages/`.
  - `packages/contracts/`.
  - `packages/scenario/`.
  - `packages/shared/`.
  - `README.md`.
  - `evidence/traces/`, `evidence/screenshots/`, and `evidence/demo/`.
  - Existing `.gitignore` and `.env.example`.
- Node.js and the active Phase 0 package manager available. npm is the default only if Phase 0 established npm workspaces and did not preserve a different manager.
- No dependency on live APIs.

If these setup artifacts do not exist, the implementation agent must stop and report that Phase 0 setup has not been executed. It must not silently recreate Phase 0 inside this phase.

## 6. Outputs

Phase outputs:

- Shared TypeScript contract package under `packages/contracts/`.
- Scenario model and static fixture package under `packages/scenario/`.
- Exact enum exports matching `planning/supporting/data_contracts.md`.
- Exact id-prefix constants and validators matching `planning/supporting/data_contracts.md`.
- Confidence, severity, source credibility, data quality, and allocation score helper constants.
- Runtime validation for required fields, enum values, scores, timestamps, synthetic flags, optional real weather rules, and relationship integrity.
- Contract-valid `ScenarioTimelineEvent` fixtures for main demo steps plus canonical step coverage metadata for secondary robustness ids.
- Canonical scenario step registry covering all main and secondary robustness ids, treated as a readonly helper derived from `planning/supporting/data_contracts.md`, not as a new product schema.
- Static synthetic fixtures for zones, zone risk, resources, resource assignments, signal inputs, signal clusters, incidents, classifications, severity snapshots, allocation candidates, action ledger entries, messages, alerts, verification artifacts, degraded/data-quality artifacts, simulation/baseline examples, and planned agent-evidence link expectations.
- Mobile and dashboard view-model selectors that reference canonical objects instead of copying business state into divergent shapes.
- Focused automated tests for contract validation, scenario fixture integrity, scenario step coverage, scoring labels, heat clinic/call mapping, synthetic-data safety, and view-model reference alignment.
- Documentation updates that explain how future phases must consume the shared contracts.
- Conservative `planning/supporting/verification_matrix.md` update for Phase 1 contract/scenario-model implementation evidence, using only narrow contract/static-fixture/planned-linkage status labels and never marking product behavior complete.

Outputs this phase must not produce:

- Running scenario engine.
- Live stream emitters.
- Antigravity agent orchestration.
- Real or fake Antigravity trace exports.
- Mobile UI screens.
- Dashboard UI screens.
- Simulation engine logic.
- Baseline algorithm implementation beyond static contract-aligned example data.

## 7. Non-goals

This phase must not:

- Modify `planning/supporting/data_contracts.md`.
- Modify `planning/blueprint.md`, `context.md`, `planning/supporting/architecture.md`, `planning/supporting/visual_design.md`, `planning/supporting/demo_plan.md`, or `planning/phases/phase1.md`.
- Create `planning/phases/phase3.md`.
- Implement scenario step advancement, timers, replay controls, or mock stream emitters.
- Implement Antigravity agents or call Google Antigravity.
- Create succeeded `AgentRun` records or exported traces that imply Antigravity behavior occurred.
- Build Expo mobile screens.
- Build Next.js dashboard screens.
- Add real weather as a dependency for validation or tests.
- Scrape social media or use real personal data.
- Add crisis types beyond `urban_flood`, `water_main_burst`, `heat_emergency`, and `unknown`.
- Treat `clinic_call` as a top-level signal source.
- Split `water_main_burst` into a separate G-10 incident before verification.
- Make dashboard state the canonical store.
- Mark product behavior requirements complete because schemas or fixtures exist.

## 8. Dependencies from Phase 1

This `planning/phases/phase2.md` plan depends on the successful implementation of `planning/phases/phase1.md`, which expands blueprint Phase 0.

Hard dependencies from Phase 1:

- Repository structure exists.
- `packages/contracts/` exists and is documented as the future shared contract package.
- `packages/scenario/` exists and is documented as the future deterministic scenario package.
- Root workspace tooling exists.
- Evidence folders exist.
- README skeleton exists and keeps mobile central, dashboard bounded, and synthetic-data safety visible.
- Phase 0 setup evidence manifest exists under `evidence/demo/`.
- `planning/supporting/verification_matrix.md` has not been rewritten or overclaimed.

Blocking conditions:

- If `packages/contracts/` or `packages/scenario/` is missing, stop.
- If `planning/supporting/data_contracts.md` is missing or changed in a way that removes required schema sections, stop.
- If implementation would require changing `planning/supporting/data_contracts.md`, stop and report a required clarification instead of editing it.
- If there is no clear package manager baseline, stop and ask the user to run Phase 0 implementation or provide package-manager clarification first.
- If Phase 0 preserved pnpm, Yarn, Bun, or another manager, do not run npm install commands, do not create `package-lock.json`, and use the active manager's workspace scripts instead.

Soft dependencies:

- TypeScript, Vitest, and a runtime schema library such as Zod are preferred for executable contracts.
- If Phase 0 selected an equivalent test or validation tool, use the existing tool rather than adding a second competing stack.

## 9. Files/directories expected to be created

Expected directories:

- `packages/contracts/src/`
- `packages/contracts/src/schemas/`
- `packages/contracts/src/validation/`
- `packages/contracts/src/__tests__/`
- `packages/scenario/src/`
- `packages/scenario/src/fixtures/`
- `packages/scenario/src/selectors/`
- `packages/scenario/src/__tests__/`

Expected contract package files:

- `packages/contracts/package.json`
- `packages/contracts/tsconfig.json`
- `packages/contracts/src/index.ts`
- `packages/contracts/src/enums.ts`
- `packages/contracts/src/id-prefixes.ts`
- `packages/contracts/src/scales.ts`
- `packages/contracts/src/object-refs.ts`
- `packages/contracts/src/schemas/signals.ts`
- `packages/contracts/src/schemas/incidents.ts`
- `packages/contracts/src/schemas/resources.ts`
- `packages/contracts/src/schemas/communications.ts`
- `packages/contracts/src/schemas/verification.ts`
- `packages/contracts/src/schemas/simulation-baseline.ts`
- `packages/contracts/src/schemas/degraded-data-quality.ts`
- `packages/contracts/src/schemas/agent-evidence.ts`
- `packages/contracts/src/schemas/action-ledger.ts`
- `packages/contracts/src/schemas/scenario.ts`
- `packages/contracts/src/schemas/view-models.ts`
- `packages/contracts/src/schemas/zones.ts`
- `packages/contracts/src/validation/id-validation.ts`
- `packages/contracts/src/validation/score-validation.ts`
- `packages/contracts/src/validation/timestamp-validation.ts`
- `packages/contracts/src/validation/synthetic-safety-validation.ts`
- `packages/contracts/src/validation/relationship-validation.ts`
- `packages/contracts/src/validation/fixture-validation.ts`
- `packages/contracts/src/__tests__/contract-validation.test.ts`

Expected scenario package files:

- `packages/scenario/package.json`
- `packages/scenario/tsconfig.json`
- `packages/scenario/src/index.ts`
- `packages/scenario/src/fixtures/scenario-run.ts`
- `packages/scenario/src/fixtures/scenario-steps.ts`
- `packages/scenario/src/fixtures/zones.ts`
- `packages/scenario/src/fixtures/resources.ts`
- `packages/scenario/src/fixtures/resource-assignments.ts`
- `packages/scenario/src/fixtures/signals.ts`
- `packages/scenario/src/fixtures/signal-clusters.ts`
- `packages/scenario/src/fixtures/incidents.ts`
- `packages/scenario/src/fixtures/classifications.ts`
- `packages/scenario/src/fixtures/severity.ts`
- `packages/scenario/src/fixtures/allocations.ts`
- `packages/scenario/src/fixtures/communications.ts`
- `packages/scenario/src/fixtures/action-ledger.ts`
- `packages/scenario/src/fixtures/verification.ts`
- `packages/scenario/src/fixtures/degraded-data-quality.ts`
- `packages/scenario/src/fixtures/simulation-baseline.ts`
- `packages/scenario/src/fixtures/agent-evidence-plan.ts`
- `packages/scenario/src/fixtures/fixture-set.ts`
- `packages/scenario/src/selectors/mobile-view-model.ts`
- `packages/scenario/src/selectors/dashboard-view-model.ts`
- `packages/scenario/src/__tests__/scenario-fixtures.test.ts`
- `packages/scenario/src/__tests__/view-models.test.ts`

Optional files only if the existing workspace lacks equivalents:

- `tsconfig.base.json`

Do not create app UI files in `apps/mobile/` or `apps/dashboard/` during this phase.

## 10. Files expected to be modified

Existing files the implementation agent for this `planning/phases/phase2.md` artifact may modify while expanding blueprint Phase 1:

- `package.json`
- Active lockfile, such as `package-lock.json` only when npm is active.
- `README.md`
- `packages/contracts/README.md`
- `packages/scenario/README.md`
- `planning/supporting/verification_matrix.md`

Modification rules:

- `package.json`: add workspace scripts and dependencies only for shared contracts/scenario validation.
- `package-lock.json`: allow npm to update it if npm is the active Phase 0 package manager and dependencies are installed; do not create or update it when a non-npm manager is active.
- `README.md`: update current implementation status and shared contract/scenario model usage only.
- `packages/contracts/README.md`: replace setup-only notes with contract implementation usage while preserving source-of-truth reference to `planning/supporting/data_contracts.md`.
- `packages/scenario/README.md`: document static fixtures and state that the engine is next phase.
- `planning/supporting/verification_matrix.md`: update only rows whose evidence is genuinely improved by executable contracts, static scenario fixtures, or planned evidence-linkage fixtures; do not mark UI, agents, scenario engine, simulation behavior, baseline behavior, robustness demo behavior, final prototype, or end-to-end evidence complete.

Matrix update allowlist and status policy:

- Phase 2 may add evidence notes or narrow statuses such as `contract_schema_ready`, `static_fixture_ready`, `planned_linkage_ready`, or `phase1_contract_model_ready` only where executable contracts or static fixtures provide real evidence.
- Phase 2 must keep product behavior rows `planned` unless real behavior exists from a later implementation phase.
- Phase 2 must not mark VM-002, VM-003, VM-014, VM-015, VM-023, VM-033, VM-038, or VM-040 complete based only on schemas, static fixtures, or planned linkage records.
- Any matrix note for agent, simulation, baseline, robustness, mobile, dashboard, or end-to-end evidence must state that actual behavior evidence remains planned for later phases.

Existing files that must not be modified:

- `planning/supporting/data_contracts.md`
- `planning/blueprint.md`
- `context.md`
- `planning/supporting/architecture.md`
- `planning/supporting/visual_design.md`
- `planning/supporting/demo_plan.md`
- `planning/phases/phase1.md`
- `planning/phases/phase2.md` after implementation begins, unless the user explicitly asks for plan remediation.

## 11. Data model implementation requirements

The contract package must implement every approved schema name from `planning/supporting/data_contracts.md` without renaming, dropping, or broadening it.

Required enum exports:

- Crisis Type Enum.
- Signal Source Enum.
- Resource Type Enum.
- Stakeholder Type Enum.
- Action Type Enum.
- Incident Status Enum.
- Alert Status Enum.
- Scenario Event Type Enum.

Required core schema exports:

- `Signal`
- `SignalCluster`
- `Incident`
- `CrisisClassification`
- `SeverityAssessment`
- `Resource`
- `ResourceAllocation`
- `AllocationPlan`
- `StakeholderMessage`
- `PublicAlert`
- `FieldVerificationTask`
- `FieldVerificationReport`
- `ResponderStatusUpdate`
- `SimulationResult`
- `BaselineComparison`
- `DegradedModeEvent`
- `AgentTraceEvent`
- `AgentRun`
- `AgentOutput`
- `ActionLedgerEntry`
- `ScenarioTimelineEvent`
- `DashboardViewModel`
- `MobileViewModel`
- `Zone`
- `ZoneRiskProfile`
- `ResourceInventorySnapshot`
- `ResourceAssignment`
- `CandidatePlanScore`
- `DataQualityStatus`

Implementation requirements:

- Use `lowerCamelCase` field names.
- Keep enum values in exact `snake_case`.
- Use id prefixes exactly as defined in `planning/supporting/data_contracts.md`.
- Preserve required vs optional fields from `planning/supporting/data_contracts.md`.
- Treat helper types as implementation helpers only; do not document them as new product schemas.
- Export a single public package surface from `packages/contracts/src/index.ts`.
- Ensure mobile, dashboard, scenario, agents, simulation, and evidence code can import from the same contract package.
- Include runtime validation, not only static TypeScript types, because fixtures and future trace exports must be checked.

Required clarification rule:

- If a field in `planning/supporting/data_contracts.md` is ambiguous during implementation, add a code comment or README note labeled `required clarification` and stop if the ambiguity blocks validation. Do not resolve ambiguity by editing `planning/supporting/data_contracts.md` or inventing a new schema.

## 12. Scenario model requirements

The scenario model package must provide a deterministic, static model of the approved DrainGuard story. It is not the engine that advances time.

Required scenario identity:

- `scenarioRunId`: `sr_dg_demo_001`.
- Main location: Islamabad G-10 service road.
- Heat location: anonymized synthetic vulnerable heat zone.
- Primary water incident: `inc_g10_water_001`.
- Heat incident: `inc_heat_zone_h_001`.

Required scenario model contents:

- Canonical scenario step registry.
- `ScenarioTimelineEvent` fixture records for main demo steps.
- Secondary robustness fixture records for evidence-only steps.
- Zones and zone risk profiles.
- Fixed resource pool.
- Static signal fixtures for all selected sources, including explicit coverage for the vulnerability/drain-risk/resource-inventory context stream.
- `SignalCluster` fixtures that prove citizen/social clustering and duplicate/downweight behavior.
- Initial and later classification snapshots that preserve history.
- Severity snapshots for water and heat incidents.
- Allocation plan fixtures for flood-heavy, balanced, verification-aware or heat-protective, recovery/utility, and baseline summaries.
- `ResourceAssignment` fixtures or derived records for mobile/dashboard assignment rows.
- `ActionLedgerEntry` fixtures for proposed, selected, corrected, reallocated, released, degraded, simulation, and baseline actions.
- Stakeholder messages and public alerts as simulated drafts.
- Verification task, responder status updates, and verification report examples.
- Degraded/data-quality examples.
- Static simulation and baseline example data using the approved metric names.
- Planned agent-evidence linkage records that declare expected `AgentRun`, `AgentOutput`, and trace relationships for Phase 3 without claiming successful Antigravity execution.

Boundary:

- This phase may define scenario fixtures and selectors.
- This phase must not implement `startScenario`, `advanceStep`, timers, stream polling, WebSocket updates, mobile submit handlers, dashboard controls, or Antigravity orchestration.
- Any helper metadata that is not an approved schema from `planning/supporting/data_contracts.md` must remain an internal implementation helper and must not be documented as a new product schema.

## 13. Canonical scenario step ID requirements

The scenario step registry must include exactly these main demo step ids:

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

The scenario step registry must include exactly these secondary robustness step ids:

- `step_r01_duplicate_social_downweight`
- `step_r02_low_location_confidence`
- `step_r03_rate_limit_fallback`

Each registry row must include:

- `scenarioStepId`.
- Demo time or evidence-use label.
- Event title.
- Source.
- Created or updated object types.
- Expected state delta.
- Required trace event kind.
- Whether it is visible in the main demo.

Contract-valid timeline requirement:

- The exported scenario timeline must include `ScenarioTimelineEvent` fixture records for main demo steps with `id`, `scenarioRunId`, `scenarioStepId`, `type`, `occurredAt`, `scenarioTimeSeconds`, `title`, `description`, `source`, `objectRefs`, `stateDeltaSummary`, `visibleInDemo`, and `synthetic`.
- The registry may include convenience metadata such as expected objects and trace kind, but it must be readonly helper metadata derived from the canonical table in `planning/supporting/data_contracts.md`, not a new product schema.
- Secondary robustness ids may use evidence-only coverage metadata and planned evidence objects, but they must not introduce alternate step ids.
- `step_006_heat_escalation` must not encode multiple values in `ScenarioTimelineEvent.source`. If a single timeline event represents the heat escalation step, it must use one approved source value and include separate weather and vulnerability object refs; if this cannot be represented cleanly, implementation must stop with a `required clarification` note instead of inventing a field.

Validation requirements:

- No fixture may use a `scenarioStepId` outside the canonical registry.
- Every main demo step must have at least one fixture or expected object reference.
- Every secondary robustness step must have at least one fixture or planned evidence object.
- Screenshot, trace, and matrix references in later phases must use these exact ids.

## 14. Mock data fixture requirements

All fixtures must be synthetic unless explicitly modeling optional real weather as auxiliary. The primary fixture set must not require optional real weather.

Required zone fixtures:

- `zone_g10_service_road`
- `zone_h_synthetic_heat`
- `zone_utility_depot`
- `zone_command_center`
- `zone_g10_corridor`
- `zone_g10_low_risk`

Required resource fixtures:

- `res_rescue_01`
- `res_rescue_02`
- `res_medical_01`
- `res_medical_02`
- `res_traffic_01`
- `res_traffic_02`
- `res_utility_01`
- `res_water_01`

Required resource-assignment fixtures or derived records:

- At least one contract-valid `ResourceAssignment` for the responder-facing G-10 verification assignment.
- At least one heat-support assignment row showing medical outreach or water/cooling support.
- Assignment rows must derive from canonical `ResourceAllocation` records and keep `resourceAllocationId`, `resourceId`, `incidentId`, ETA/status, and trace linkage intact.

Required signal cluster fixtures:

- `clu_g10_water_001` for `step_002_social_cluster`.
- Cluster coverage for rainfall support or later updates where the G-10 signal set changes.
- Cluster coverage for `step_r01_duplicate_social_downweight` showing duplicate count/downweight behavior without inflating confidence.
- Cluster fixtures must validate `sourceCounts`, `mentionVelocityPerMinute`, `duplicateCount`, `contradictionLevelScore`, `confidenceContributionScore`, and referenced signal ids.

Required incident fixtures:

- `inc_g10_water_001`
- `inc_heat_zone_h_001`

Required plan fixtures:

- Flood-heavy candidate plan.
- Balanced selected plan before verification.
- Verification-aware or heat-protective candidate plan.
- Recovery or utility-focused plan after verification.
- Rule-based baseline summary using the same input signals, resources, zones, and metric names.

Required communication fixtures:

- G-10 staged public alert draft.
- G-10 corrected or narrowed public alert after verification.
- Utility repair message.
- Traffic police message.
- Health/hospital heat message.
- Public heat safety draft.
- Command center or media summary.

Required action ledger fixtures:

- Allocation proposal and selected plan entries.
- Public alert draft and corrected/narrowed alert entries.
- Verification task creation and verification submission or acceptance entries.
- Utility ticket entry.
- Resource release or reassignment entry after accepted verification.
- Degraded-mode fallback entry.
- Simulation update and baseline comparison entries when those fixtures reference action evidence.
- Every action ledger fixture must use an `act_` id, approved Action Type Enum value, canonical scenario step id, relevant object refs, and trace or planned-trace linkage.

Required evidence-adjacent fixtures:

- `FieldVerificationTask` created at `step_007_utility_clue`.
- `ResponderStatusUpdate` records for assigned/en route/on scene/submitted or accepted flow.
- `FieldVerificationReport` accepted at `step_008_mobile_verification`.
- `DegradedModeEvent` and `DataQualityStatus` for stale traffic.
- `DataQualityStatus` for duplicate social downweight.
- `DataQualityStatus` for low-location-confidence signal.
- Optional `DegradedModeEvent` for rate-limit fallback if implemented as a secondary fixture.

Required planned evidence linkage fixtures:

- Planned `AgentRun` records in `packages/scenario/src/fixtures/agent-evidence-plan.ts`.
- Planned `AgentOutput` records linked to those planned runs.
- Expected `AgentTraceEvent` linkage records that declare future trace relationships without claiming real Antigravity execution.
- These planned records must cover required trace beats and stay free of fake succeeded statuses or fake raw trace refs.

## 15. Signal source fixture requirements

The fixture set must represent the five practical mock streams selected in `context.md` and `planning/supporting/data_contracts.md`:

- Citizen/social reports.
- Weather feed.
- Traffic feed.
- Field responder or utility report.
- Vulnerability/drain-risk/resource inventory context.

Concrete signal requirements:

- `step_001_social_water`: first G-10 water report from `citizen_social`.
- `step_002_social_cluster`: additional G-10 reports from `citizen_social`, with mention velocity and improved location confidence.
- `step_003_rainfall_support`: rainfall support from `weather_feed`.
- `step_004_traffic_spike`: traffic congestion signal from `traffic_feed`.
- `step_005_heat_signal`: heat clinic/call subtype encoded as `citizen_social`, not a new source.
- `step_006_heat_escalation`: heat index from `weather_feed` plus vulnerability context from `vulnerability_profile`; represent these as separate contract-valid `Signal` fixtures using the same canonical `scenarioStepId`.
- `step_007_utility_clue`: utility clue from `utility_report`.
- `step_008_mobile_verification`: accepted field evidence from `field_responder`.
- `step_009_traffic_stale`: stale or unavailable traffic data from `traffic_feed`.
- `step_r01_duplicate_social_downweight`: duplicate or rumor-like `citizen_social` example.
- `step_r02_low_location_confidence`: low-location-confidence `citizen_social` example.
- `step_r03_rate_limit_fallback`: optional rate-limit or unavailable source example using `traffic_feed` or `optional_real_weather`.

Fifth-stream coverage requirements:

- The vulnerability/drain-risk/resource-inventory stream must be measurable through explicit `Signal` fixtures using approved sources or through linked `ZoneRiskProfile` and `ResourceInventorySnapshot` records with source provenance.
- `vulnerability_profile`, `drain_risk_map`, and `resource_inventory` must either appear as approved source values in fixtures or be intentionally mapped to specific canonical context records.
- Tests must prove the five practical streams are represented and that source provenance is visible to future scenario-engine, dashboard, and evidence phases.

Each signal fixture must include:

- `id`.
- `scenarioRunId`.
- `scenarioStepId`.
- `source`.
- `sourceLabel`.
- `observedAt`.
- `receivedAt`.
- `scenarioTimeSeconds`.
- `zoneId`.
- `location`.
- `locationConfidenceScore`.
- `sourceCredibilityScore`.
- `freshnessSeconds`.
- `urgencyScore`.
- `contradictionLevelScore`.
- `crisisTypeHint`.
- `payload`.
- `dataQualityFlags`.
- `expectedTraceEffect`.
- `synthetic`.

## 16. Heat clinic/call signal mapping requirements

The heat clinic/call signal must follow `planning/supporting/data_contracts.md` exactly.

Required mapping:

- `scenarioStepId`: `step_005_heat_signal`.
- `source`: `citizen_social`.
- `sourceLabel`: `Synthetic clinic/call report`.
- `payload.signalSubtype`: `clinic_call`.
- `payload.heatSymptomsCount`: present.
- `payload.clinicOrCallCredibilityScore`: present.
- `crisisTypeHint`: `heat_emergency`.
- `synthetic`: `true`.

Forbidden mapping:

- Do not add `clinic_call` to Signal Source Enum.
- Do not add `emergency_call` as a new source unless `planning/supporting/data_contracts.md` is changed by a future explicit planning revision.
- Do not model the clinic/call fixture with real clinic, patient, phone, or address data.

Validation must fail if `clinic_call` appears as a top-level signal source.

## 17. Incident lifecycle model requirements

The contract and scenario fixtures must support the compact operational lifecycle:

- `detected`
- `classified`
- `action_proposed`
- `dispatched`
- `awaiting_verification`
- `verified`
- `reclassified_or_confirmed`
- `recovering`
- `resolved`

G-10 water incident requirements:

- It must preserve the same `incidentId`: `inc_g10_water_001`.
- It must hold both `urban_flood` and `water_main_burst` as hypotheses before accepted verification.
- It must pass through `awaiting_verification` before becoming `reclassified_or_confirmed`.
- It must preserve `classificationHistoryIds`.
- It must not create a separate water-main incident for the same G-10 water accumulation story.
- It must show recovery as operational change: classification, resources, alerts, messages, action ledger, simulation/baseline references, and trace expectations.
- It must not label water-main as `likely` unless water-main confidence is 75-89.
- It must not label water-main as `confirmed` unless water-main confidence is 90-100 and backed by accepted mobile verification.
- After accepted verification, urban-flood confidence must drop into the planned possible or low-probable range while preserving that water accumulation remains real.

Heat incident requirements:

- It must use `incidentId`: `inc_heat_zone_h_001`.
- It may skip `awaiting_verification` if corroborated by heat index and synthetic vulnerability fixtures.
- It must have real allocation and communication consequences.

## 18. Confidence/scoring implementation requirements

The contract package must implement the approved score scales as reusable constants and helpers.

Severity requirements:

- `low`: 0-24.
- `guarded`: 25-49.
- `high`: 50-74.
- `critical`: 75-100.
- Severity factors and weights must match `planning/supporting/data_contracts.md`.
- Severity and confidence must remain separate fields and separate helper functions.

Confidence requirements:

- `possible`: 0-49.
- `probable`: 50-74.
- `likely`: 75-89.
- `confirmed`: 90-100.
- Confidence factors and weights must match `planning/supporting/data_contracts.md`.
- `confidenceScore = clamp(round(weightedSum - contradictionPenaltyScore), 0, 100)` where a helper is implemented.
- Contradiction penalty range must be 0-30.
- Labels must never include new enum-like values such as `uncertain` or `strong_evidence`.

Source credibility requirements:

- `low`: 0-39.
- `moderate`: 40-69.
- `high`: 70-89.
- `verified`: 90-100.

Data-quality score requirements:

- If displayed, derive source quality as `clamp(100 + confidenceImpactScore, 0, 100)`.
- Label derived source-quality values as source quality, not incident confidence.

Allocation score requirements:

- Allocation plan score factors and weights must match `planning/supporting/data_contracts.md`.
- Candidate plan score fixtures must use the same factor names as `AllocationPlan.scoreFactors`.

## 19. Evidence linkage requirements

The phase must make evidence linkage enforceable even before real Antigravity traces exist.

Required linkage rules:

- Every scenario-created object must include `scenarioRunId` and `scenarioStepId` where the schema requires it.
- Every visible state-changing object must be able to link to a `ScenarioTimelineEvent`.
- Incident, classification, severity, allocation, alert, message, verification, degraded, simulation, baseline, and action ledger objects must include trace references where the schema requires or allows them.
- Every public alert correction must reference the previous alert it changes.
- Every released or reassigned allocation must reference prior allocation where possible.
- Every `SimulationResult` and `BaselineComparison` fixture must include links to planned agent output or trace refs only as planned evidence, not as succeeded trace evidence.
- Documentation must state that actual trace exports belong to Phase 3 and later.

Forbidden evidence behavior:

- Do not create files under `evidence/traces/` claiming Antigravity decisions occurred.
- Do not create raw/captured trace refs that point to nonexistent evidence and label them as succeeded.
- Do not mark VM-002, VM-003, VM-014, VM-015, VM-023, VM-033, VM-038, or VM-040 complete based only on schemas, static fixtures, or planned linkage.

## 20. AgentRun/AgentOutput/trace linkage requirements

This phase must implement the `AgentRun`, `AgentOutput`, and `AgentTraceEvent` schemas and validate their relationships. It must not execute or fake agent runs.

Required schema behavior:

- `AgentTraceEvent.agentRunId` must reference an `AgentRun`.
- `AgentTraceEvent.agentOutputIds` must reference one or more `AgentOutput` records when the trace is Antigravity-generated.
- `AgentOutput.agentRunId` must reference an `AgentRun`.
- `AgentRun.traceEventIds` and `AgentRun.agentOutputIds`, when present, must reference existing records.
- For `AgentRun.provenance = antigravity_generated` and `status = succeeded`, validators must require at least one `toolCallRefs` item unless `noToolCallReason` is present.
- `noToolCallReason` is valid only for reasoning or evaluation outputs that do not perform an external or state-changing action.
- State-changing succeeded Antigravity records require at least one tool/action reference.
- `AgentOutput.outputType` values `simulation` and `baseline` must support `assumptionRefs` and `metricComputationRefs`.
- `AgentRun.measurementType` must be one of `measured`, `estimated`, or `assumed`.

Fixture behavior allowed in this phase:

- `packages/scenario/src/fixtures/agent-evidence-plan.ts` may include planned agent evidence records with `AgentRun.status = planned`.
- Planned records must be documented as future expected evidence, not completed Antigravity execution.
- Planned records must use canonical step ids and approved agent names only.
- Planned records must remain contract-valid without implying real Antigravity execution; required cost, latency, call-count, and measurement fields may use clearly labeled assumed values only when the contract allows them.
- Planned records must not point `rawTraceRef` to nonexistent exported trace files. If `AgentRun.rawTraceRef` cannot be represented honestly for `status = planned`, implementation must add a `required clarification` note and stop that fixture work instead of weakening the schema or faking evidence.
- Planned evidence coverage must include signal fusion, initial classification, heat escalation, severity assessment, allocation decision, alert sequencing, verification task creation, mobile status/submission, recovery/reclassification, degraded traffic fallback, simulation update, and baseline comparison.
- Planned evidence coverage must include all six approved agent names and the required trace event kinds `observe`, `reason`, `decide`, `act`, `evaluate`, and `adapt`.

Fixture behavior not allowed:

- No `AgentRun.status = succeeded` unless a real Antigravity run actually happened in a future phase.
- No fake `rawTraceRef` file generation.
- No decorative trace rows disconnected from state changes.

## 21. Mobile view model requirements

The mobile view model must remain assignment-centered and derived from canonical state.

Required contract fields:

- `scenarioRunId`.
- `generatedAt`.
- `responderId`.
- `syntheticDataLabel`.
- `assignmentFeed`.
- `activeTask`.
- `incidentDetail`.
- `messagePreview`.
- `degradedNotices`.
- Optional `postSubmitResult`.
- Optional `localSyncStatus`.

Required selector exports from `packages/scenario/src/selectors/mobile-view-model.ts`:

- `getAssignmentFeedItems`.
- `getMobileHypothesisSummary`.
- `getVerificationQuestionSet`.
- `getResponderStatusHistory`.
- `getPostSubmitReplanResult`.

Selector rules:

- Selectors must return ids and summaries derived from canonical fixtures.
- Assignment feed rows must be derived from contract-valid `ResourceAssignment` objects or explicit `ResourceAssignment` fixtures generated from canonical `ResourceAllocation` records.
- Assignment feed rows must preserve task, incident, resource allocation, resource, ETA/status, support-unit, and trace references.
- Selectors must not mutate fixtures.
- Selectors must not create dashboard-only fields on mobile.
- Mobile writes are limited to future `ResponderStatusUpdate` and `FieldVerificationReport` flows; this phase models those shapes but does not implement write handlers.

## 22. Dashboard view model requirements

The dashboard view model must remain scenario-bounded and derived from canonical state.

Required contract fields:

- `scenarioRunId`.
- `generatedAt`.
- `currentStepId`.
- `syntheticDataLabel`.
- `operations`.
- `decisions`.
- `evidence`.
- `banners`.
- Optional `demoControls`.
- Optional `exportRefs`.

Required selector exports from `packages/scenario/src/selectors/dashboard-view-model.ts`:

- `getDashboardOperationsSummary`.
- `getCandidatePlanSummaries`.
- `getAlertSequenceItems`.
- `getEvidenceMetricCards`.
- `getTraceRowSummaries`.

Selector rules:

- Selectors must reference canonical object ids.
- Dashboard model must group data into Operations, Decisions, and Evidence.
- Demo controls must be labeled as scenario controls, not production controls.
- Dashboard must not include citywide search, arbitrary incident creation, production dispatch controls, user management, or all-hazards expansion.
- Backup replay controls may be represented only as planned demo controls and must be labeled replay/captured if used later.

## 23. Validation requirements

Validation must cover:

- Required field presence.
- Enum values.
- Id prefixes.
- ISO 8601 UTC timestamps with `Z`.
- Score ranges 0-100.
- Non-negative durations, counts, distances, and freshness values.
- `synthetic: true` for all primary scenario objects.
- Optional real weather rules: `synthetic: false`, `optionalRealData: true`, and auxiliary-only labeling.
- `step_005_heat_signal` heat clinic/call mapping.
- Contract-valid `ScenarioTimelineEvent` records for main demo steps and non-product helper metadata for the canonical registry.
- Five practical stream coverage, including vulnerability/drain-risk/resource-inventory provenance.
- `SignalCluster` fixtures for cluster source counts, mention velocity, duplicate/downweight behavior, contradiction score, and confidence contribution.
- Public alert rules: `simulated: true`, `humanApprovalRequired: true`, sequence fields, approval rationale, safety override flag, prior approval before `simulated_sent`, and previous-alert reference for corrected, narrowed, retracted, or superseded alerts.
- Incident lifecycle transition order.
- G-10 water incident cannot become `reclassified_or_confirmed` before accepted `FieldVerificationReport`.
- Water-main likely/confirmed confidence thresholds and post-verification flood confidence drop.
- Severity label matches score threshold.
- Confidence label matches score threshold.
- Contradicting signals include contradiction fields.
- Accepted verification raises field-evidence strength through the fields available in the contract.
- Stale traffic degraded mode applies confidence impact where routing or alert sequencing depends on traffic.
- Baseline comparison uses same input signals, resources, zones, and metric names.
- Travel or ETA claims in allocations or assignments cite `routingEvidenceSignalIds` or a clearly labeled scenario assumption.
- Dashboard and mobile view models reference canonical objects, including `ResourceAssignment` where assignment rows are shown.
- Planned agent evidence linkage covers required trace beats without fake succeeded runs or nonexistent raw trace refs.
- No fixture contains personal names, phone numbers, exact homes, real handles, patient data, or private location details.

Relationship validation must cover:

- Existing references for incident ids, signal ids, scenario step ids, resource ids, allocation ids, alert ids, message ids, action ledger ids, trace ids, agent run ids, agent output ids, zone ids, and task/report ids.
- Public alert corrections reference the previous alert.
- Reclassification preserves classification history.
- `ActionLedgerEntry`, `AgentRun`, `AgentOutput`, and `AgentTraceEvent` planned records can be followed through object refs without dangling ids.
- `SimulationResult`, `BaselineComparison`, and planned trace linkage can be followed through object refs without dangling ids.

## 24. Testing requirements

Required automated tests:

- Contract enums match approved values.
- Id prefix validators accept approved examples and reject wrong prefixes.
- Severity, confidence, source credibility, data quality, and allocation score helpers produce approved labels.
- Required schema validators reject missing required fields.
- Timestamp validator rejects non-UTC or non-ISO timestamps.
- Synthetic safety validator rejects real personal-data patterns in fixture text fields.
- Heat clinic/call mapping test rejects `clinic_call` as a top-level source.
- Scenario step registry contains all main and secondary ids.
- Main demo steps have contract-valid `ScenarioTimelineEvent` fixtures with approved event types.
- Every fixture uses a registered step id.
- Five practical streams are represented with visible provenance.
- `SignalCluster` fixtures validate source counts, mention velocity, duplicate count, contradiction score, confidence contribution, and signal references.
- Fixture set passes relationship validation.
- G-10 water incident has classification history with both flood and water-main hypotheses.
- G-10 water incident does not reclassify before accepted verification, and water-main/flood confidence labels match planned thresholds after verification.
- Heat incident has allocation and communication consequences.
- Public alerts are simulated drafts, require human approval, enforce approval-before-simulated-send, and link corrections/retractions to prior alerts.
- Action ledger fixtures exist for visible proposed, selected, corrected, reallocated, released, degraded, simulation, and baseline actions.
- Mobile view model references canonical task, incident, classification, severity, message, resource assignment, and degraded objects.
- Dashboard view model references canonical incident, resource, plan, alert, message, evidence, and trace-plan objects.
- Planned agent evidence does not claim succeeded Antigravity execution, does not point to nonexistent raw traces, covers required trace beats, and rejects invalid state-changing succeeded runs without tool/action refs.

Required commands:

- Active package-manager install command if dependencies were added and the active lockfile needs update.
- Active package-manager typecheck command or workspace-specific equivalent.
- Active package-manager contract package test command, such as `npm test --workspace @drainguard/contracts` when npm is active.
- Active package-manager scenario package test command, such as `npm test --workspace @drainguard/scenario` when npm is active.
- `git status --short`.

If the root workspace uses different scripts after Phase 0, use the existing script names and record the exact commands in the final implementation summary.

## 25. Step-by-step implementation tasks

### Task P1-T01

- Task ID: P1-T01
- Task name: Confirm phase numbering, scope, and Phase 0 dependency
- Purpose: Ensure the implementation agent is building blueprint Phase 1 in `planning/phases/phase2.md` and not the later scenario-engine phase.
- Files/directories involved: repository root, `planning/phases/phase1.md`, `planning/phases/phase2.md`, `planning/blueprint.md`, `planning/supporting/data_contracts.md`, `packages/contracts/`, `packages/scenario/`.
- Exact action to perform: Read `planning/phases/phase1.md` and `planning/phases/phase2.md`; confirm `planning/phases/phase2.md` expands blueprint **Phase 1: Scenario model and shared contract implementation planning using the approved `planning/supporting/data_contracts.md`**; confirm Phase 0 setup artifacts exist; run `git status --short`; record starting workspace state.
- Acceptance criteria: Phase numbering is understood; required source docs and setup directories exist; no files are edited during this task.
- Verification method: Use `Test-Path` for required files/directories and inspect `git status --short`.
- Dependencies: None.
- What not to do: Do not create `planning/phases/phase3.md`; do not start writing contracts if Phase 0 setup is absent; do not modify planning docs.

### Task P1-T02

- Task ID: P1-T02
- Task name: Configure contracts and scenario workspaces
- Purpose: Give contract and scenario packages a testable TypeScript home without scaffolding apps.
- Files/directories involved: active package-manager metadata, active lockfile, `tsconfig.base.json` if needed, `packages/contracts/package.json`, `packages/contracts/tsconfig.json`, `packages/scenario/package.json`, `packages/scenario/tsconfig.json`.
- Exact action to perform: Inspect Phase 0 package-manager metadata first; add package metadata for `@drainguard/contracts` and `@drainguard/scenario`; wire them into the existing workspace; add or reuse TypeScript, runtime validation, and test tooling; add scripts for typecheck and package tests; install dependencies with the active package manager if required.
- Acceptance criteria: Workspaces resolve locally; package scripts exist; no app framework files are generated; root package remains aligned with Phase 0 package-manager choice.
- Verification method: Run active workspace listing or script discovery, then run the active package-manager install command if dependencies changed.
- Dependencies: P1-T01.
- What not to do: Do not add a second package manager; do not create `package-lock.json` when a non-npm manager is active; do not scaffold Expo or Next.js; do not create UI files.

### Task P1-T03

- Task ID: P1-T03
- Task name: Implement enum, id-prefix, object-ref, and score foundations
- Purpose: Establish shared constants used by every schema and fixture.
- Files/directories involved: `packages/contracts/src/enums.ts`, `packages/contracts/src/id-prefixes.ts`, `packages/contracts/src/scales.ts`, `packages/contracts/src/object-refs.ts`, `packages/contracts/src/index.ts`.
- Exact action to perform: Implement exact enum values, id prefix map, object reference shape, severity scale, confidence scale, source credibility scale, data-quality score helper, and allocation scoring weights from `planning/supporting/data_contracts.md`; export them from the package index.
- Acceptance criteria: All approved enum values and score bands are represented exactly; no new enum values exist; helpers preserve confidence/severity separation.
- Verification method: Add or prepare enum/score assertions in `contract-validation.test.ts`; run contract tests after P1-T24.
- Dependencies: P1-T02.
- What not to do: Do not add extra crisis types, signal sources, confidence labels, or severity labels.

### Task P1-T04

- Task ID: P1-T04
- Task name: Implement signal schemas
- Purpose: Make signal ingestion objects executable and validate source metadata consistently.
- Files/directories involved: `packages/contracts/src/schemas/signals.ts`, `packages/contracts/src/index.ts`.
- Exact action to perform: Implement `Signal` and `SignalCluster` schemas with required/optional fields from `planning/supporting/data_contracts.md`, including `expectedTraceEffect`, support/contradiction arrays, duplicate and suspicion fields, and synthetic/optional real weather flags.
- Acceptance criteria: Signal schemas accept contract-compliant objects and reject missing required source, score, timestamp, location, payload, and synthetic fields.
- Verification method: Contract tests instantiate valid and invalid signal examples.
- Dependencies: P1-T03.
- What not to do: Do not treat `clinic_call` as a source enum; do not add real social media fields.

### Task P1-T05

- Task ID: P1-T05
- Task name: Implement incident, classification, and severity schemas
- Purpose: Preserve incident lifecycle, hypothesis history, confidence, and severity fields across future phases.
- Files/directories involved: `packages/contracts/src/schemas/incidents.ts`, `packages/contracts/src/index.ts`.
- Exact action to perform: Implement `Incident`, `CrisisClassification`, and `SeverityAssessment` schemas; include nested hypothesis objects, classification history, current severity references, related signals, action/trace ids, affected population, duration, peak impact, and uncertainty range.
- Acceptance criteria: Schemas can model the same G-10 incident with flood and water-main hypotheses; severity and confidence fields remain separate.
- Verification method: Contract tests validate sample water and heat incidents and reject a reclassified incident with no classification history.
- Dependencies: P1-T03.
- What not to do: Do not model water-main burst as a separate G-10 incident; do not collapse severity and confidence into one risk score.

### Task P1-T06

- Task ID: P1-T06
- Task name: Implement resource and allocation schemas
- Purpose: Support constrained-resource allocation, plan comparison, recovery reallocation, and baseline fairness.
- Files/directories involved: `packages/contracts/src/schemas/resources.ts`, `packages/contracts/src/index.ts`.
- Exact action to perform: Implement `Resource`, `ResourceAllocation`, `AllocationPlan`, `ResourceInventorySnapshot`, `ResourceAssignment`, and `CandidatePlanScore` schemas with resource statuses, allocation statuses, plan strategy labels, scoring factors, routing evidence, and trace/action links.
- Acceptance criteria: Schemas support 2-3 candidate plans, selected plan, released/reassigned allocations, and same-input candidate scores.
- Verification method: Contract tests validate resource pool and allocation examples.
- Dependencies: P1-T03.
- What not to do: Do not add large city resource inventory types; do not add optimization-solver-only fields.

### Task P1-T07

- Task ID: P1-T07
- Task name: Implement communication, alert, and action ledger schemas
- Purpose: Keep stakeholder messaging, simulated public alerts, and action memory consistent.
- Files/directories involved: `packages/contracts/src/schemas/communications.ts`, `packages/contracts/src/schemas/action-ledger.ts`, `packages/contracts/src/index.ts`.
- Exact action to perform: Implement `StakeholderMessage`, `PublicAlert`, and `ActionLedgerEntry` schemas with simulated/human approval requirements, alert correction links, sequence fields, stakeholder types, action lifecycle statuses, trigger/target refs, and trace/action relationships.
- Acceptance criteria: Public alerts require `simulated: true` and `humanApprovalRequired: true`; `simulated_sent` requires prior `approved_for_simulation`; corrected, narrowed, retracted, or superseded alerts reference the previous alert; action ledger entries can represent proposal, approval, simulation, update, retraction, release, and degraded fallback.
- Verification method: Contract tests validate public alert and action ledger examples and reject real-send style alert states, missing prior-alert links, and missing approval-state requirements.
- Dependencies: P1-T03.
- What not to do: Do not add real alert delivery fields; do not imply messages are sent outside the simulation.

### Task P1-T08

- Task ID: P1-T08
- Task name: Implement mobile verification schemas
- Purpose: Make the responder feedback loop executable before mobile UI work begins.
- Files/directories involved: `packages/contracts/src/schemas/verification.ts`, `packages/contracts/src/index.ts`.
- Exact action to perform: Implement `FieldVerificationTask`, `FieldVerificationReport`, and `ResponderStatusUpdate` schemas with task status values, required evidence, question set, observation fields, report quality scores, accepted evidence flag, resulting signal id, and trace/action links.
- Acceptance criteria: Schemas support assigned, en route, on scene, submitted, unable, delayed, accepted, and needs-follow-up states; accepted reports can produce a field responder signal.
- Verification method: Contract tests validate task/report/status examples and reject missing required observation fields.
- Dependencies: P1-T03.
- What not to do: Do not implement mobile submit handlers; do not require real photos.

### Task P1-T09

- Task ID: P1-T09
- Task name: Implement simulation, baseline, degraded, and data-quality schemas
- Purpose: Prepare later evidence phases to use approved metric and fallback shapes.
- Files/directories involved: `packages/contracts/src/schemas/simulation-baseline.ts`, `packages/contracts/src/schemas/degraded-data-quality.ts`, `packages/contracts/src/index.ts`.
- Exact action to perform: Implement `SimulationResult`, `BaselineComparison`, `DegradedModeEvent`, and `DataQualityStatus` schemas with approved metrics, assumptions, helper provenance fields, same-input fields, fallback mode, confidence impact, and source quality score.
- Acceptance criteria: Schemas support estimated before/after metrics, same-input baseline comparison, stale traffic fallback, duplicate downweight, low-location confidence, and optional rate-limit fallback.
- Verification method: Contract tests validate simulation/baseline/degraded examples and reject baseline comparisons with missing same-input fields.
- Dependencies: P1-T03.
- What not to do: Do not implement simulation math engine; do not make degraded mode only a banner field.

### Task P1-T10

- Task ID: P1-T10
- Task name: Implement AgentRun, AgentOutput, and AgentTraceEvent schemas
- Purpose: Enforce future Antigravity evidence linkage without generating fake traces.
- Files/directories involved: `packages/contracts/src/schemas/agent-evidence.ts`, `packages/contracts/src/index.ts`.
- Exact action to perform: Implement `AgentRun`, `AgentOutput`, and `AgentTraceEvent` schemas with approved agent names, event kinds, provenance values, output types, run status values, measurement labels, tool-call refs, no-tool-call reason, assumption refs, metric computation refs, and object refs.
- Acceptance criteria: Schemas can validate planned, captured replay, deterministic helper, and Antigravity-generated records; succeeded state-changing Antigravity-generated records require tool/action refs; `noToolCallReason` is allowed only for reasoning or evaluation outputs that do not perform an external or state-changing action.
- Verification method: Contract tests validate planned records and reject succeeded state-changing records missing tool refs, records with fake raw trace refs, and invalid no-tool-call reasons.
- Dependencies: P1-T03.
- What not to do: Do not create actual exported trace files; do not claim Antigravity execution happened in this phase.

### Task P1-T11

- Task ID: P1-T11
- Task name: Implement scenario, zone, and view-model schemas
- Purpose: Give scenario fixtures, mobile selectors, and dashboard selectors approved contract shapes.
- Files/directories involved: `packages/contracts/src/schemas/scenario.ts`, `packages/contracts/src/schemas/zones.ts`, `packages/contracts/src/schemas/view-models.ts`, `packages/contracts/src/index.ts`.
- Exact action to perform: Implement `ScenarioTimelineEvent`, `Zone`, `ZoneRiskProfile`, `DashboardViewModel`, and `MobileViewModel` schemas with required fields and optional demo/export/local sync fields.
- Acceptance criteria: Scenario timeline events support manual control labels and trace ids; view models are ID/reference-heavy and do not become canonical state stores.
- Verification method: Contract tests validate scenario event, zone, dashboard view, and mobile view examples.
- Dependencies: P1-T03.
- What not to do: Do not add production dashboard controls; do not create citywide zone models.

### Task P1-T12

- Task ID: P1-T12
- Task name: Implement primitive validation utilities
- Purpose: Centralize basic validation rules used by schemas and fixture tests.
- Files/directories involved: `packages/contracts/src/validation/id-validation.ts`, `packages/contracts/src/validation/score-validation.ts`, `packages/contracts/src/validation/timestamp-validation.ts`, `packages/contracts/src/validation/synthetic-safety-validation.ts`, `packages/contracts/src/index.ts`.
- Exact action to perform: Implement reusable validators for id prefixes, score ranges, UTC timestamps, non-negative values, synthetic flags, optional real weather flags, and personal-data pattern rejection in fixture text.
- Acceptance criteria: Validators are exported and used by tests; invalid ids, out-of-range scores, non-UTC timestamps, and obvious personal-data patterns fail.
- Verification method: Contract validation tests cover positive and negative cases.
- Dependencies: P1-T03 through P1-T11.
- What not to do: Do not build broad PII detection beyond hackathon-practical fixture checks; do not block synthetic operational labels.

### Task P1-T13

- Task ID: P1-T13
- Task name: Implement relationship and fixture validation utilities
- Purpose: Catch dangling ids and cross-object contract drift before UI or agent work begins.
- Files/directories involved: `packages/contracts/src/validation/relationship-validation.ts`, `packages/contracts/src/validation/fixture-validation.ts`, `packages/contracts/src/index.ts`.
- Exact action to perform: Implement fixture-level validation for scenario step ids, scenario timeline event ids, incident ids, signal ids, signal cluster ids, resource ids, resource assignment ids, allocation ids, zone ids, alert/message ids, action ids, trace ids, agent run ids, and agent output ids; include lifecycle, confidence label, severity label, alert status sequence, routing evidence, baseline, planned-evidence, and view-model reference checks.
- Acceptance criteria: A full fixture set can be validated with one exported validation entry point; validation reports actionable path/object ids when a relationship fails.
- Verification method: Scenario fixture tests run the full validation entry point.
- Dependencies: P1-T12.
- What not to do: Do not hide validation errors behind generic false values; do not require real evidence files to exist in this phase.

### Task P1-T14

- Task ID: P1-T14
- Task name: Create canonical scenario run, step registry, and timeline fixtures
- Purpose: Make scenario step ids the stable anchor for all later engine, trace, screenshot, and demo work.
- Files/directories involved: `packages/scenario/src/fixtures/scenario-run.ts`, `packages/scenario/src/fixtures/scenario-steps.ts`, `packages/scenario/src/index.ts`.
- Exact action to perform: Create the static `sr_dg_demo_001` scenario run metadata, contract-valid `ScenarioTimelineEvent` fixtures for all main demo steps, and readonly registry metadata for all main and secondary robustness step ids, including event title, source, expected objects, expected state delta, trace event kind, visibility, and demo time or evidence use.
- Acceptance criteria: Registry contains exactly all required ids from Section 13; each main step has a contract-valid `ScenarioTimelineEvent` with visibility `true`; secondary robustness steps have visibility `false` and evidence-only coverage metadata; `step_006_heat_escalation` does not encode an array in `ScenarioTimelineEvent.source`.
- Verification method: Scenario fixture tests assert step coverage, uniqueness, required `ScenarioTimelineEvent` fields, approved event types, and no extra product schema is exported for registry metadata.
- Dependencies: P1-T13.
- What not to do: Do not implement step advancement or timing behavior.

### Task P1-T15

- Task ID: P1-T15
- Task name: Create zone and zone-risk fixtures
- Purpose: Provide privacy-safe geography for alert sequencing, routing assumptions, baseline fairness, and view models.
- Files/directories involved: `packages/scenario/src/fixtures/zones.ts`.
- Exact action to perform: Create synthetic `Zone` and `ZoneRiskProfile` fixtures for G-10 water incident zone, synthetic heat zone, utility depot, command center, corridor, and low-risk zone; use approximate synthetic anchors only.
- Acceptance criteria: Every zone has valid ids, adjacency, type, approximate location, synthetic flag, and risk profile where relevant.
- Verification method: Scenario fixture validation verifies zone references and safety rules.
- Dependencies: P1-T14.
- What not to do: Do not include exact homes, real sensitive locations, or personal data.

### Task P1-T16

- Task ID: P1-T16
- Task name: Create fixed resource inventory fixtures
- Purpose: Model the constrained resource pool used by allocation, baseline, mobile, and dashboard phases.
- Files/directories involved: `packages/scenario/src/fixtures/resources.ts`.
- Exact action to perform: Create resources `res_rescue_01`, `res_rescue_02`, `res_medical_01`, `res_medical_02`, `res_traffic_01`, `res_traffic_02`, `res_utility_01`, and `res_water_01`; create at least one `ResourceInventorySnapshot` for the pre-allocation step with source provenance for the resource-inventory context stream.
- Acceptance criteria: Resource types, statuses, home/current zones, capacity, ETA, source provenance, and synthetic flags match the contract and selected resource pool.
- Verification method: Scenario fixture tests check required resource ids, counts by type, resource-inventory provenance, and no unapproved resource types.
- Dependencies: P1-T15.
- What not to do: Do not add drones, shelters, generators, or other unapproved resource types.

### Task P1-T17

- Task ID: P1-T17
- Task name: Create signal source and signal cluster fixtures
- Purpose: Provide deterministic input evidence for future scenario engine and signal fusion work.
- Files/directories involved: `packages/scenario/src/fixtures/signals.ts`, `packages/scenario/src/fixtures/signal-clusters.ts`.
- Exact action to perform: Create synthetic `Signal` fixtures for all main source events and secondary robustness examples listed in Sections 15 and 16; create `SignalCluster` fixtures for G-10 clustering and duplicate/downweight behavior; include payloads, scores, data quality flags, support/contradiction fields, and expected trace effects.
- Acceptance criteria: At least five practical streams are represented with visible provenance; `step_005_heat_signal` is mapped as `citizen_social` with `payload.signalSubtype = clinic_call`; `step_006_heat_escalation` has separate `weather_feed` and `vulnerability_profile` signals with the same scenario step id; stale, duplicate, and low-location examples exist; cluster fixtures validate source counts, mention velocity, duplicate count, contradiction score, and confidence contribution.
- Verification method: Scenario tests validate heat mapping, source coverage, five-stream provenance, score ranges, synthetic flags, cluster relationships, and canonical step ids.
- Dependencies: P1-T14 and P1-T15.
- What not to do: Do not use real social handles, real phone numbers, real clinic names, or live API data.

### Task P1-T18

- Task ID: P1-T18
- Task name: Create incident lifecycle, classification, and severity fixtures
- Purpose: Preserve the approved incident history and score examples for future agents/UI.
- Files/directories involved: `packages/scenario/src/fixtures/incidents.ts`, `packages/scenario/src/fixtures/classifications.ts`, `packages/scenario/src/fixtures/severity.ts`.
- Exact action to perform: Create G-10 water and heat incident fixtures, classification snapshots before and after contradiction/verification, severity assessments for water and heat, and classification history that keeps flood and water-main hypotheses visible.
- Acceptance criteria: G-10 water incident uses one incident id; water-main is a competing hypothesis; `reclassified_or_confirmed` occurs only after accepted verification; water-main likely/confirmed labels match the approved thresholds; post-verification flood confidence drops to the planned possible or low-probable range; heat incident has severity and affected population/duration/evolution.
- Verification method: Scenario lifecycle tests validate status order, classification history, hypothesis presence, confidence thresholds, post-verification confidence delta, and severity labels.
- Dependencies: P1-T17.
- What not to do: Do not replace history with only the current classification; do not make heat cosmetic.

### Task P1-T19

- Task ID: P1-T19
- Task name: Create allocation, communication, alert, and action ledger fixtures
- Purpose: Model the operational consequences that future agents and UI must expose.
- Files/directories involved: `packages/scenario/src/fixtures/allocations.ts`, `packages/scenario/src/fixtures/resource-assignments.ts`, `packages/scenario/src/fixtures/communications.ts`, `packages/scenario/src/fixtures/action-ledger.ts`.
- Exact action to perform: Create candidate and selected allocation plans, resource allocations, contract-valid resource assignment rows, candidate plan scores, stakeholder messages, public alert drafts/corrections, and action ledger entries for allocation proposal/selection, alert draft/correction, verification task, verification submission or acceptance, utility ticket, resource release or reassignment, degraded fallback, simulation update, and baseline comparison where applicable.
- Acceptance criteria: Fixtures show a balanced/heat-protective pre-verification plan, recovery/utility-focused post-verification plan, simulated public alerts with approval required, heat messages, utility message, traffic message, command summary, resource assignment rows derived from canonical allocations, and action ledger entries for every visible action-changing fixture.
- Verification method: Scenario tests validate plan score factors, same-input basis, alert simulation labels, prior-alert links, action links, routing evidence or scenario assumptions, resource assignment derivation, and required stakeholder coverage.
- Dependencies: P1-T18.
- What not to do: Do not add real alert sending, production dispatch, or citywide stakeholder networks.

### Task P1-T20

- Task ID: P1-T20
- Task name: Create verification and recovery fixtures
- Purpose: Make the mobile verification hinge concrete for future mobile and agent phases.
- Files/directories involved: `packages/scenario/src/fixtures/verification.ts`.
- Exact action to perform: Create `FieldVerificationTask` at `step_007_utility_clue`, responder status updates, accepted `FieldVerificationReport` at `step_008_mobile_verification`, and resulting `field_responder` signal id linkage.
- Acceptance criteria: Task question set includes required evidence fields; report observations include water depth, water source, visible pipe leakage, road blockage, drain overflow, flow direction, simulated photo flag, location confidence, and responder confidence; accepted report links to resulting signal.
- Verification method: Scenario tests validate required evidence, status history, report completeness, resulting signal link, and recovery step id.
- Dependencies: P1-T17 and P1-T18.
- What not to do: Do not implement mobile UI, mobile storage, or real photo handling.

### Task P1-T21

- Task ID: P1-T21
- Task name: Create degraded, data-quality, simulation, and baseline fixtures
- Purpose: Provide contract-aligned examples for later robustness and evidence phases.
- Files/directories involved: `packages/scenario/src/fixtures/degraded-data-quality.ts`, `packages/scenario/src/fixtures/simulation-baseline.ts`.
- Exact action to perform: Create stale traffic `DegradedModeEvent`, `DataQualityStatus` records for stale traffic, duplicate downweight, low-location confidence, and optional rate-limit fallback; create static `SimulationResult` and `BaselineComparison` examples using approved metric names and same-input fields.
- Acceptance criteria: Stale traffic includes fallback mode and confidence impact; baseline uses same input signals/resources/zones; simulation metrics are estimated and synthetic; values are labeled scenario estimates.
- Verification method: Scenario tests validate degraded/data-quality derivations, same-input baseline fields, metric names, and synthetic/estimated flags.
- Dependencies: P1-T19 and P1-T20.
- What not to do: Do not implement simulation calculations or baseline algorithm behavior; do not mark robustness evidence complete.

### Task P1-T22

- Task ID: P1-T22
- Task name: Create planned agent evidence linkage fixtures
- Purpose: Prepare Phase 3 agent orchestration to produce real run/output/trace records without inventing ids later.
- Files/directories involved: `packages/scenario/src/fixtures/agent-evidence-plan.ts`.
- Exact action to perform: Create planned `AgentRun`, `AgentOutput`, and expected `AgentTraceEvent` linkage records for signal fusion, initial classification, heat escalation, severity assessment, allocation decision, alert sequencing, verification task creation, mobile status/submission, recovery/reclassification, degraded traffic fallback, simulation update, and baseline comparison; set planned run statuses so no record claims successful Antigravity execution.
- Acceptance criteria: Planned records use approved agent names, output types, event kinds, scenario step ids, and object refs; coverage includes all six approved agent names and trace event kinds `observe`, `reason`, `decide`, `act`, `evaluate`, and `adapt`; no planned record is represented as real trace evidence; planned records do not point `rawTraceRef` to nonexistent files.
- Verification method: Scenario tests verify planned agent evidence has no `status = succeeded`, no fake raw trace refs, no dangling object refs, and full required trace-beat coverage.
- Dependencies: P1-T10 and P1-T21.
- What not to do: Do not write to `evidence/traces/`; do not fake raw trace exports or tool calls.

### Task P1-T23

- Task ID: P1-T23
- Task name: Assemble fixture set and exports
- Purpose: Provide a single importable scenario model for future phases.
- Files/directories involved: `packages/scenario/src/fixtures/fixture-set.ts`, `packages/scenario/src/index.ts`.
- Exact action to perform: Assemble all fixture arrays/records into one exported fixture set; export the canonical scenario run, contract-valid timeline events, step registry metadata, object collections, and validation entry point from `packages/scenario/src/index.ts`.
- Acceptance criteria: Future packages can import the full fixture set and run fixture validation without knowing internal fixture file layout; exported objects include signals, signal clusters, resources, resource assignments, allocations, action ledger entries, planned agent runs, planned agent outputs, and planned trace events where required.
- Verification method: Scenario tests import only from package index and validate the complete fixture set.
- Dependencies: P1-T14 through P1-T22.
- What not to do: Do not expose mutable singleton state or engine-like methods.

### Task P1-T24

- Task ID: P1-T24
- Task name: Implement mobile and dashboard view-model selectors
- Purpose: Ensure UI phases consume canonical state instead of inventing divergent read models.
- Files/directories involved: `packages/scenario/src/selectors/mobile-view-model.ts`, `packages/scenario/src/selectors/dashboard-view-model.ts`.
- Exact action to perform: Implement the required selector exports listed in Sections 21 and 22; derive `MobileViewModel` and `DashboardViewModel` objects from fixture-set references; derive assignment feed rows from contract-valid `ResourceAssignment` objects or explicit `ResourceAssignment` fixtures; include synthetic banners and simulated-alert labels.
- Acceptance criteria: Selectors return contract-valid view models; mobile remains assignment-centered; dashboard groups Operations, Decisions, and Evidence; all ids reference canonical objects, including resource assignment, task, incident, resource allocation, resource, ETA/status, support-unit, degraded, and trace refs.
- Verification method: View-model tests validate selector output and relationship integrity.
- Dependencies: P1-T23.
- What not to do: Do not add UI-specific business state, production controls, or citywide fields.

### Task P1-T25

- Task ID: P1-T25
- Task name: Write contract validation tests
- Purpose: Prove executable contracts match `planning/supporting/data_contracts.md`.
- Files/directories involved: `packages/contracts/src/__tests__/contract-validation.test.ts`.
- Exact action to perform: Add tests covering enums, id prefixes, scales, required fields, timestamp format, synthetic safety, optional real weather rules, public alert rules, scenario timeline event rules, routing evidence rules, and agent run/tool-call/no-tool-call validation.
- Acceptance criteria: Tests fail on known invalid contract objects and pass on valid examples from the fixture set or contract examples.
- Verification method: Run the contract package test command.
- Dependencies: P1-T03 through P1-T13.
- What not to do: Do not snapshot huge objects instead of asserting meaningful contract rules.

### Task P1-T26

- Task ID: P1-T26
- Task name: Write scenario fixture and view-model tests
- Purpose: Prove the static scenario model is complete, consistent, and ready for the next phase.
- Files/directories involved: `packages/scenario/src/__tests__/scenario-fixtures.test.ts`, `packages/scenario/src/__tests__/view-models.test.ts`.
- Exact action to perform: Add tests for canonical step coverage, contract-valid timeline events, fixture relationship integrity, five-stream provenance, signal cluster integrity, synthetic safety, heat clinic/call mapping, incident lifecycle, water-main confidence thresholds, confidence/severity labels, public alert lifecycle, routing evidence, action ledger coverage, stakeholder coverage, baseline same-input basis, planned agent evidence coverage/status, and selector outputs.
- Acceptance criteria: Scenario tests catch dangling refs, missing steps, source drift, invented timeline shapes, lifecycle violations, incomplete planned evidence, fake trace refs, missing action ledger entries, and view-model copies that do not point back to canonical objects.
- Verification method: Run the scenario package test command.
- Dependencies: P1-T14 through P1-T24.
- What not to do: Do not rely only on typechecking; do not omit secondary robustness fixtures from tests.

### Task P1-T27

- Task ID: P1-T27
- Task name: Update documentation and verification matrix conservatively
- Purpose: Leave a clear handoff for Phase 3 without overclaiming product behavior.
- Files/directories involved: `README.md`, `packages/contracts/README.md`, `packages/scenario/README.md`, `planning/supporting/verification_matrix.md`.
- Exact action to perform: Document how to import contracts and fixtures; state that scenario engine, agents, mobile UI, dashboard UI, real traces, and simulation logic are later phases; update verification matrix rows only where executable contracts, static fixtures, or planned linkage provide real implementation evidence under the Section 10 matrix status policy.
- Acceptance criteria: Documentation references `planning/supporting/data_contracts.md` as source of truth; matrix updates use narrow labels such as `contract_schema_ready`, `static_fixture_ready`, `planned_linkage_ready`, or `phase1_contract_model_ready`; VM-002, VM-003, VM-014, VM-015, VM-023, VM-033, VM-038, and VM-040 are not marked complete based only on this phase.
- Verification method: Manual diff review and verification matrix row inspection against the Section 10 allowlist.
- Dependencies: P1-T25 and P1-T26.
- What not to do: Do not rewrite the matrix; do not modify `planning/supporting/data_contracts.md`; do not claim final evidence exists.

### Task P1-T28

- Task ID: P1-T28
- Task name: Run final phase self-audit and record handoff
- Purpose: Confirm the implementation stays inside phase boundaries and is ready for audit.
- Files/directories involved: full repository diff.
- Exact action to perform: Run all verification commands, inspect git diff for forbidden files, confirm `planning/supporting/data_contracts.md` is unchanged, confirm `planning/phases/phase3.md` was not created, deleted, or modified by this implementation phase, confirm no app UI files were created, and write final implementation summary with commands run and known risks.
- Acceptance criteria: All feasible checks pass or skipped checks are explained; forbidden files are untouched; phase outputs are complete.
- Verification method: Run `git status --short`, package tests, typecheck, and manual diff inspection.
- Dependencies: P1-T27.
- What not to do: Do not stage or commit unless the user explicitly asks; do not hide test failures.

## 26. Step-by-step verification tasks

### Task P1-V01

- Task ID: P1-V01
- Task name: Verify source documents and phase dependencies
- Purpose: Confirm implementation began from the approved planning stack.
- Files/directories involved: all source documents listed in Section 4; Phase 0 setup artifacts.
- Exact action to perform: Check each required source document exists; check Phase 0 directories and root workspace files exist.
- Acceptance criteria: No required source document or Phase 0 dependency is missing.
- Verification method: `Test-Path` or equivalent file existence checks.
- Dependencies: P1-T01.
- What not to do: Do not compensate for missing Phase 0 setup by expanding this phase scope.

### Task P1-V02

- Task ID: P1-V02
- Task name: Typecheck contract and scenario packages
- Purpose: Confirm shared exports compile before future phases depend on them.
- Files/directories involved: `packages/contracts/`, `packages/scenario/`, root workspace config.
- Exact action to perform: Run the root or package typecheck command.
- Acceptance criteria: Typecheck passes with no errors.
- Verification method: Active package-manager typecheck command, such as `npm run typecheck` when npm is active, or the exact workspace equivalent.
- Dependencies: P1-T24.
- What not to do: Do not ignore type errors by disabling strict checks globally.

### Task P1-V03

- Task ID: P1-V03
- Task name: Run contract validation tests
- Purpose: Prove the executable contract layer matches the approved data contracts.
- Files/directories involved: `packages/contracts/src/__tests__/contract-validation.test.ts`.
- Exact action to perform: Run contract package tests.
- Acceptance criteria: All contract validation tests pass.
- Verification method: Active package-manager contract package test command, such as `npm test --workspace @drainguard/contracts` when npm is active, or equivalent.
- Dependencies: P1-T25.
- What not to do: Do not update tests to match incorrect implementation; fix implementation instead.

### Task P1-V04

- Task ID: P1-V04
- Task name: Run scenario fixture tests
- Purpose: Prove the static scenario model is internally consistent.
- Files/directories involved: `packages/scenario/src/__tests__/scenario-fixtures.test.ts`.
- Exact action to perform: Run scenario package tests.
- Acceptance criteria: All fixture integrity tests pass.
- Verification method: Active package-manager scenario package test command, such as `npm test --workspace @drainguard/scenario` when npm is active, or equivalent.
- Dependencies: P1-T26.
- What not to do: Do not remove fixture coverage for robustness ids to get tests green.

### Task P1-V05

- Task ID: P1-V05
- Task name: Verify canonical scenario step coverage
- Purpose: Ensure future traces, screenshots, and scenario controls use stable ids.
- Files/directories involved: `packages/scenario/src/fixtures/scenario-steps.ts`, fixture set.
- Exact action to perform: Inspect or run tests confirming all main and secondary step ids are present exactly once, every fixture references a registered id, and every main demo step has a contract-valid `ScenarioTimelineEvent`.
- Acceptance criteria: No missing, duplicate, misspelled, or extra scenario step ids; main timeline events include required contract fields and approved event types; registry helper metadata is not exported or documented as a new product schema.
- Verification method: Scenario step coverage test.
- Dependencies: P1-T14 and P1-T26.
- What not to do: Do not add alternate ids for convenience.

### Task P1-V06

- Task ID: P1-V06
- Task name: Verify synthetic-data and privacy safety
- Purpose: Prevent unsafe fixture data from entering future UI and evidence artifacts.
- Files/directories involved: all scenario fixtures.
- Exact action to perform: Run synthetic safety validation and manually scan fixture text for personal names, phone numbers, real handles, exact homes, patient data, or private locations.
- Acceptance criteria: All primary objects have `synthetic: true`; no prohibited personal data appears.
- Verification method: Synthetic safety tests plus manual review.
- Dependencies: P1-T17 through P1-T23.
- What not to do: Do not use real social posts or real clinic/patient details.

### Task P1-V07

- Task ID: P1-V07
- Task name: Verify heat clinic/call mapping
- Purpose: Ensure the heat signal does not create source-enum drift.
- Files/directories involved: `packages/scenario/src/fixtures/signals.ts`, contract enums.
- Exact action to perform: Confirm `step_005_heat_signal` uses `source: citizen_social`, `sourceLabel: Synthetic clinic/call report`, and `payload.signalSubtype: clinic_call`.
- Acceptance criteria: No top-level `clinic_call` or `emergency_call` source exists.
- Verification method: Dedicated scenario test and manual fixture inspection.
- Dependencies: P1-T17 and P1-T26.
- What not to do: Do not add a new signal source to make the fixture feel cleaner.

### Task P1-V08

- Task ID: P1-V08
- Task name: Verify incident lifecycle and hypothesis history
- Purpose: Protect the core flood-vs-water-main story.
- Files/directories involved: incident, classification, verification, signal fixtures.
- Exact action to perform: Validate G-10 uses one incident id, preserves classification history, keeps both hypotheses before verification, reclassifies only after accepted field verification, and matches water-main/flood confidence thresholds after verification.
- Acceptance criteria: Lifecycle and history validation passes; water-main likely/confirmed labels match approved score ranges; flood confidence drops to the planned possible or low-probable range after accepted verification; heat incident remains separate.
- Verification method: Scenario lifecycle test and manual fixture review.
- Dependencies: P1-T18 and P1-T20.
- What not to do: Do not simplify the story by overwriting the old classification.

### Task P1-V09

- Task ID: P1-V09
- Task name: Verify mobile and dashboard view-model alignment
- Purpose: Confirm UI phases will derive from canonical objects.
- Files/directories involved: `packages/scenario/src/selectors/mobile-view-model.ts`, `packages/scenario/src/selectors/dashboard-view-model.ts`.
- Exact action to perform: Run view-model tests and inspect selector outputs for canonical ids, `ResourceAssignment`-derived assignment rows, synthetic labels, simulated alert banners, and no citywide dashboard fields.
- Acceptance criteria: View models validate against contracts and relationship validators; mobile remains assignment-centered through canonical task/resource assignment refs; dashboard remains scenario-bounded.
- Verification method: `view-models.test.ts`.
- Dependencies: P1-T24 and P1-T26.
- What not to do: Do not embed duplicate business-state snapshots that can drift from fixtures.

### Task P1-V10

- Task ID: P1-V10
- Task name: Verify AgentRun/AgentOutput/trace linkage guardrails
- Purpose: Ensure this phase prepares evidence linkage without faking evidence.
- Files/directories involved: `packages/contracts/src/schemas/agent-evidence.ts`, `packages/scenario/src/fixtures/agent-evidence-plan.ts`.
- Exact action to perform: Validate planned agent evidence records; confirm no planned record has `status = succeeded`; confirm no planned record points `rawTraceRef` to a nonexistent exported trace file; confirm planned records cover all required trace beats; confirm schemas reject state-changing succeeded Antigravity records with no tool/action refs and invalid no-tool-call reasons.
- Acceptance criteria: Planned evidence is clearly future-facing, complete across required trace beats, free of fake raw trace refs, and validators enforce real run requirements for later phases.
- Verification method: Contract and scenario tests.
- Dependencies: P1-T10 and P1-T22.
- What not to do: Do not create exported trace files or claim Antigravity runs occurred.

### Task P1-V11

- Task ID: P1-V11
- Task name: Verify documentation and matrix updates
- Purpose: Confirm documentation helps later agents without overclaiming.
- Files/directories involved: `README.md`, `packages/contracts/README.md`, `packages/scenario/README.md`, `planning/supporting/verification_matrix.md`.
- Exact action to perform: Review docs and matrix diff; confirm `planning/supporting/data_contracts.md` is referenced as source of truth; confirm matrix updates use only Section 10 narrow labels and behavior rows remain planned unless real behavior exists.
- Acceptance criteria: Docs mention current phase outputs; matrix updates are narrow and evidence-backed; VM-002, VM-003, VM-014, VM-015, VM-023, VM-033, VM-038, and VM-040 are not marked complete based only on this phase.
- Verification method: Manual diff review.
- Dependencies: P1-T27.
- What not to do: Do not mark mobile, dashboard, agents, scenario engine, simulation behavior, baseline behavior, robustness demo, final prototype, or end-to-end evidence complete.

### Task P1-V12

- Task ID: P1-V12
- Task name: Verify forbidden-file and scope boundaries
- Purpose: Ensure the implementation did not drift into later phases.
- Files/directories involved: full repository diff.
- Exact action to perform: Run `git status --short`; inspect changed files; confirm `planning/supporting/data_contracts.md` and other planning docs are unchanged except allowed `planning/supporting/verification_matrix.md`; confirm `planning/phases/phase3.md` was not created, deleted, or modified by this implementation phase; confirm no mobile UI, dashboard UI, engine, or Antigravity code was created.
- Acceptance criteria: Changed files match Sections 9 and 10; forbidden implementation artifacts do not exist; pre-existing cleaned-stack phase files are allowed.
- Verification method: `git status --short` and manual diff review.
- Dependencies: P1-T28.
- What not to do: Do not explain away forbidden code as "small helper" if it belongs to later phases.

## 27. Manual review checklist

Before implementation of this `planning/phases/phase2.md` artifact is accepted, manually confirm:

- `planning/phases/phase2.md` preserved the blueprint's exact Phase 1 name.
- `planning/supporting/data_contracts.md` was not modified.
- Contract exports cover every required schema name from `planning/supporting/data_contracts.md`.
- No new crisis type, signal source, resource type, stakeholder type, action type, incident status, alert status, or scenario event type was added.
- Canonical scenario step ids match Section 13 exactly.
- Main demo steps have contract-valid `ScenarioTimelineEvent` fixtures, and registry helper metadata did not become a new product schema.
- `SignalCluster`, `ActionLedgerEntry`, `ResourceAssignment`, `AgentRun`, `AgentOutput`, and `AgentTraceEvent` fixtures or planned records have explicit ownership and relationship tests.
- The five practical streams are represented, including vulnerability/drain-risk/resource-inventory context provenance.
- All fixture data is synthetic except optional real weather examples explicitly marked auxiliary.
- The heat clinic/call signal is encoded through `citizen_social` payload subtype.
- G-10 water-main burst is a competing hypothesis, not a separate incident.
- G-10 water-main/flood confidence labels match approved thresholds after verification.
- Heat emergency has incident, severity, allocation, message, and metric consequences.
- Confidence and severity remain separate.
- Public alerts are simulated drafts with human approval required.
- Public alert lifecycle tests enforce approval-before-simulated-send and previous-alert links for corrections/retractions.
- Mobile view model stays assignment-centered.
- Dashboard view model is limited to Operations, Decisions, and Evidence.
- Planned agent evidence does not claim real Antigravity execution.
- Planned agent evidence covers required trace beats and does not point raw trace refs to nonexistent files.
- Tests validate fixture relationships and view-model references.
- `planning/supporting/verification_matrix.md` updates use only narrow contract/static-fixture/planned-linkage labels and do not mark product behavior complete.
- No implementation code for scenario engine, agents, mobile UI, dashboard UI, simulation engine, or baseline algorithm was added.

## 28. Definition of done

This phase is done when:

- `@drainguard/contracts` exists and exports executable contract schemas, enums, score helpers, id validators, and relationship validators based on `planning/supporting/data_contracts.md`.
- `@drainguard/scenario` exists and exports a validated static DrainGuard scenario fixture set.
- All required schema names from `planning/supporting/data_contracts.md` are represented.
- All canonical scenario step ids and secondary robustness ids are represented, and main demo steps have contract-valid `ScenarioTimelineEvent` fixtures.
- Signal fixtures and signal-cluster fixtures cover the selected practical mock streams, fifth-stream context provenance, clustering, duplicate/downweight behavior, and exact heat clinic/call subtype mapping.
- G-10 water incident preserves competing hypotheses and lifecycle history.
- G-10 water incident confidence thresholds match the approved likely/confirmed bands after verification.
- Heat emergency is represented as a real second incident with consequences.
- Action ledger and resource assignment fixtures are present and linked to canonical allocations, messages, alerts, degraded events, simulation, baseline, and planned trace evidence where applicable.
- Mobile and dashboard view-model selectors derive from canonical fixture objects.
- Planned agent evidence linkage is present for required trace beats without fake succeeded runs, fake raw trace refs, or invalid no-tool-call loopholes.
- Contract tests pass.
- Scenario fixture tests pass.
- Typecheck passes.
- Documentation explains how later phases consume the contracts and fixtures.
- `planning/supporting/verification_matrix.md` is updated narrowly and honestly using Section 10 status policy.
- `planning/supporting/data_contracts.md` remains unchanged.
- No files outside this phase's allowed scope were created or modified.

## 29. Do's

- Do use `planning/supporting/data_contracts.md` as the schema source of truth.
- Do preserve exact enum values, id prefixes, score bands, and canonical step ids.
- Do keep all data synthetic unless optional real weather is explicitly auxiliary.
- Do make validation fail loudly on contract drift.
- Do keep mobile and dashboard view models derived from canonical state.
- Do preserve incident and classification history.
- Do keep confidence, severity, and source quality distinct.
- Do include all secondary robustness ids in fixtures and tests.
- Do include `SignalCluster`, `ActionLedgerEntry`, `ResourceAssignment`, `AgentRun`, `AgentOutput`, and `AgentTraceEvent` fixture or planned-record ownership.
- Do document planned agent evidence as planned, not executed.
- Do update `planning/supporting/verification_matrix.md` conservatively using only narrow contract/static-fixture/planned-linkage evidence labels.
- Do keep this phase practical for a hackathon.

## 30. Don'ts

- Do not modify `planning/supporting/data_contracts.md`.
- Do not create `planning/phases/phase3.md`.
- Do not implement the scenario engine.
- Do not implement Antigravity agents.
- Do not create fake Antigravity trace exports.
- Do not point planned `rawTraceRef` values to nonexistent exported trace files.
- Do not build mobile or dashboard screens.
- Do not add new crisis types, signal sources, resource types, or stakeholder types.
- Do not make `clinic_call` a signal source.
- Do not split water-main burst into a separate G-10 incident.
- Do not collapse severity and confidence.
- Do not make dashboard data the canonical store.
- Do not depend on live APIs.
- Do not include real personal or sensitive data.
- Do not mark prototype behavior complete because contracts or fixtures exist.
- Do not create a new product schema for scenario step registry metadata.

## 31. Risks and mitigations

| Risk | Impact | Detection signal | Mitigation |
| --- | --- | --- | --- |
| Phase numbering confusion | Agent implements blueprint Phase 2 instead of blueprint Phase 1 | Engine or stream files appear in this phase | State filename/phase mismatch at top and use task ids `P1-*` |
| Contract drift | Later phases cannot share state | UI, agents, or fixtures create fields not in `planning/supporting/data_contracts.md` | Implement runtime validation and relationship tests now |
| Schema overbuild | Phase slows down with non-demo fields | New schemas or broad production fields appear | Use only approved schema names; mark blockers as required clarification |
| Fake evidence | Judges or auditors distrust trace claims | Succeeded AgentRun or trace export appears before Antigravity phase | Allow only planned agent evidence records; no trace export files |
| Heat becomes cosmetic | Multi-crisis requirement weakens | Heat has no allocation/message/metric fixture | Require heat incident consequences and tests |
| Mobile weakens | Mandatory mobile app becomes passive | Mobile view model looks like dashboard summary | Keep selectors assignment-centered and verification-first |
| Dashboard scope creep | Later dashboard becomes citywide platform | View model includes citywide controls/search | Restrict dashboard to Operations, Decisions, Evidence |
| Optional real weather destabilizes fixtures | Tests depend on live data | Network required for fixture validation | Keep optional real weather auxiliary and disabled by default |
| Validation becomes too strict for hackathon speed | Implementation blocked on low-risk details | Tests require production-grade completeness | Validate contract-critical rules; keep non-critical fields optional as approved |
| Matrix overclaiming | Final audits distrust evidence status | Behavior rows marked complete | Update only contract/model evidence rows and keep behavior planned |

## 32. Handoff notes for Phase 3 planner

The next planner should account for the blueprint's numbering:

- `planning/phases/phase2.md` expands blueprint `Phase 1`.
- The next blueprint phase is `Phase 2: Scenario engine and mock signal streams`.
- If the user asks for the next phase file after this, the likely requested artifact is `planning/phases/phase3.md`, but it must preserve the blueprint's exact Phase 2 name.

Phase 3 planner should use the outputs of this phase to plan:

- Deterministic scenario engine.
- Manual step controls.
- Mock signal stream emission from static `Signal`, `SignalCluster`, zone-risk, resource-inventory, action-ledger, and planned-evidence fixtures.
- Replay behavior.
- Scenario state snapshots.
- Engine validation against contract-valid `ScenarioTimelineEvent` fixtures and canonical step registry metadata.
- Evidence hooks for future Antigravity traces and screenshots.
- Conversion of planned `AgentRun`, `AgentOutput`, and `AgentTraceEvent` records into real or captured evidence only after actual Antigravity execution or captured replay exists.
- Preservation of `step_006_heat_escalation` as separate weather and vulnerability inputs under the same canonical step id.

Phase 3 planner must not:

- Redefine contract schemas.
- Add new scenario step ids.
- Add live API dependency to the primary demo.
- Move Antigravity orchestration into the scenario engine.
- Treat static planned agent evidence from this phase as completed trace evidence.
- Treat `ResourceAssignment`, `ActionLedgerEntry`, or planned evidence fixtures as runtime actions.
- Add alternate step ids to make stream emission easier.

Phase 3 must make `step_001_social_water` through `step_011_baseline_compare` executable as deterministic timeline progression using the shared contracts and fixtures created here.

Downstream note for the Phase 4 mobile planner:

- Phase 4 should consume `MobileViewModel`, `ResourceAssignment`, `FieldVerificationTask`, `ResponderStatusUpdate`, `FieldVerificationReport`, and canonical incident/classification/severity refs from this phase.
- Phase 4 must not redefine mobile assignment rows, responder status values, verification report fields, synthetic labels, or post-submit replan result shapes.
- Phase 4 must keep mobile writes limited to responder status updates and field verification reports; classification, resource, alert, message, trace, and action-ledger changes remain downstream state updates through later engine/agent phases.

## 33. Handoff notes for Phase 2 implementation agent

You are implementing the file `planning/phases/phase2.md`, which expands blueprint Phase 1.

Before editing:

- Read every source document in Section 4.
- Confirm Phase 0 setup artifacts exist.
- Record starting `git status --short`.
- Confirm `planning/supporting/data_contracts.md` is the source of truth and must not be modified.

While editing:

- Create only the files listed in Section 9 unless an existing repository pattern requires a narrow equivalent.
- Modify only the files listed in Section 10.
- Implement tests close to the packages they verify.
- Keep contract helpers and scenario fixtures small, readable, and hackathon-practical.
- Preserve user changes in the worktree.

Before final response:

- Run all verification tasks in Section 26.
- Report exact commands run.
- Report files created and modified.
- Report skipped checks and why.
- State clearly that no scenario engine, Antigravity agents, mobile UI, dashboard UI, real traces, or simulation engine were implemented.

## 34. Handoff notes for Phase 2 auditor

Audit this phase against:

- `planning/phases/phase2.md`
- `planning/supporting/data_contracts.md`
- `planning/blueprint.md`
- `planning/phases/phase1.md`
- `planning/supporting/architecture.md`
- `planning/supporting/visual_design.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/verification_matrix.md`
- Actual file tree after implementation
- Package tests and typecheck output
- Git diff

Audit priorities:

- Phase numbering and title are handled correctly.
- `planning/supporting/data_contracts.md` is unchanged.
- Every approved schema name is represented.
- No unapproved schema, enum, or scenario id was introduced.
- Validation rules cover score bands, ids, timestamps, synthetic flags, optional real weather, alerts, lifecycle, relationships, and view models.
- Fixtures cover required zones, resources, signals, incidents, plans, messages, alerts, verification, degraded mode, simulation/baseline examples, and secondary robustness ids.
- Heat clinic/call is encoded as a `citizen_social` payload subtype.
- Water-main burst remains a competing hypothesis for the same G-10 incident.
- Mobile view model is central and assignment-focused.
- Dashboard view model is scenario-bounded.
- Planned agent evidence does not fake successful Antigravity execution.
- `planning/supporting/verification_matrix.md` changes are conservative and evidence-backed.
- No scenario engine, Antigravity orchestration, mobile UI, dashboard UI, real trace export, or simulation/baseline behavior slipped into this phase.
