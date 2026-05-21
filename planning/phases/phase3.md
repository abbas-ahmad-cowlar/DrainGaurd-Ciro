# Phase 2: Scenario engine and mock signal streams

Requested file: `planning/phases/phase3.md`.

Blueprint phase being expanded: **Phase 2: Scenario engine and mock signal streams**.

This file intentionally preserves the blueprint's exact next phase name even though the requested artifact name is `planning/phases/phase3.md`. The prior file, `planning/phases/phase2.md`, expands blueprint `Phase 1: Scenario model and shared contract implementation planning using the approved data_contracts.md`, so this file is the third phase-plan artifact while expanding blueprint Phase 2.

The user-facing intent for this phase is: **implement the deterministic scenario engine and mock signal streams that drive the DrainGuard demo**.

Implementation agents must not create `planning/phases/phase4.md`, must not modify the planning stack, must not redefine contracts, and must not implement Antigravity agents, mobile screens, dashboard screens, simulation algorithms, or baseline comparison logic in this phase.

Active planning paths: use `context.md`, `planning/blueprint.md`, this assigned file under `planning/phases/`, and relevant support docs under `planning/supporting/`. Root-level planning doc names are not active execution targets. Do not create duplicate root-level planning files to satisfy missing-path checks. Do not read `planning/mastermind.md`, archived source files, or archived audit/remediation files during execution; any carry-forward constraints must be present in this active plan or in explicit coordinator notes.

Cleaned-stack phase-file rule: all phase plans already exist in `planning/phases/`. Forbidden next-phase checks in this file are based on starting file inventory and git diff, not file existence. Pre-existing cleaned-stack phase files are allowed; this implementation phase must not create, delete, or modify later phase files unless the user explicitly requests plan remediation.

## 1. Phase title

**Phase 2: Scenario engine and mock signal streams**

## 2. Phase goal

Implement a deterministic scenario engine that can start, advance, reset, and replay the approved DrainGuard CIRO timeline using the shared contracts and static fixtures from the previous phase.

At the end of this phase, future agents must be able to:

- Run the canonical scenario from `step_001_social_water` through `step_011_baseline_compare` without live APIs.
- Emit normalized mock signal stream events for citizen/social, weather/rainfall/heat, traffic, field/utility, and vulnerability/resource inventory sources.
- Inject the approved degraded-mode and secondary robustness events deterministically.
- Produce scenario state snapshots and engine-level evidence logs that later Antigravity, mobile, dashboard, simulation, baseline, and submission phases can consume.
- Preserve explicit links from scenario steps to future `AgentRun`, `AgentOutput`, `AgentTraceEvent`, action ledger, mobile, dashboard, and verification-matrix evidence without faking Antigravity execution.

## 3. Why this phase matters

DrainGuard CIRO is a hackathon prototype, so the demo must feel alive while remaining repeatable under pressure. A deterministic scenario engine is the backbone that makes this possible.

This phase matters because:

- The demo cannot depend on unpredictable social, weather, traffic, or API data.
- Antigravity agents need stable inputs to observe, reason, decide, act, evaluate, and adapt.
- Mobile and dashboard phases need one shared source of scenario truth.
- The recovery moment depends on exact timing: utility clue, mobile verification, reclassification, degraded traffic, then evidence close.
- Degraded-mode evidence must be injectable on demand instead of accidental.
- Evidence logs must tie every signal and state snapshot to canonical scenario step ids.
- Future implementers must not invent new crisis types, stream sources, step ids, or state shapes.

## 4. Source documents to follow

The implementation agent must read these files before executing this phase:

- `context.md`
- `planning/blueprint.md`
- `planning/phases/phase1.md`
- `planning/phases/phase2.md`
- `planning/phases/phase3.md`
- `planning/supporting/architecture.md`
- `planning/supporting/data_contracts.md`
- `planning/supporting/visual_design.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/verification_matrix.md`
- Optional coordinator-supplied carry-forward notes, if explicitly provided.

Authoritative priority for this phase:

1. `planning/phases/phase3.md` for task order, allowed files, non-goals, and verification.
2. `planning/supporting/data_contracts.md` for schema names, enum values, ids, score bands, validation rules, canonical scenario step ids, and required mock fixtures.
3. `planning/phases/phase2.md` for shared contract and static fixture package expectations.
4. `planning/supporting/architecture.md` for scenario engine, state store, ingestion, write boundaries, and mocked-vs-real boundaries.
5. `planning/supporting/demo_plan.md` for exact timeline, scenario step ids, demo timing, and backup path.
6. `planning/supporting/verification_matrix.md` for requirement ids, evidence expectations, and phase ownership.
7. `context.md` and `planning/blueprint.md` for locked product scope and out-of-scope constraints.
8. `planning/supporting/visual_design.md` for mobile/dashboard feed needs without implementing UI.
9. Optional coordinator-supplied carry-forward notes only if they are explicitly provided for this task.

Contract conflict rule:

- If this plan conflicts with `planning/supporting/data_contracts.md` on schema names, enum values, ids, score bands, validation rules, fixture requirements, or canonical scenario step ids, the implementation agent must stop and report the conflict. It must not reinterpret or override the contract inside this phase.

## 5. Inputs

Required planning inputs:

- Approved DrainGuard CIRO support planning stack.
- Existing `planning/phases/phase1.md` setup plan and `planning/phases/phase2.md` contract/scenario model plan.
- Canonical scenario step ids from `planning/supporting/data_contracts.md` and `planning/supporting/demo_plan.md`.
- Required fixtures and validation rules from `planning/supporting/data_contracts.md`.
- Architecture boundary that the scenario engine emits inputs but does not classify incidents or allocate resources.
- Verification rows VM-004, VM-019, VM-020, VM-021, VM-022, VM-024, VM-033 as direct scenario-engine evidence targets for this phase. VM-040 may receive only narrow engine-evidence notes and must not be marked complete by Phase 3 work.
- Any prior-phase dependency constraints incorporated in `planning/phases/phase2.md` or implemented Phase 2 outputs. Optional coordinator-supplied carry-forward notes may be reviewed only if explicitly provided.

Required execution inputs from previous implemented phases:

- Root workspace setup from Phase 0 implementation.
- `packages/contracts/` implemented and exporting shared contracts and validators.
- `packages/scenario/` implemented and exporting static fixtures, canonical step registry, and fixture validation helpers.
- Existing tests and package scripts from Phase 1 implementation.
- Evidence that Phase 2 dependency constraints have been addressed in `planning/phases/phase2.md` or in equivalent implemented Phase 2 outputs.
- Evidence folders from Phase 0 implementation:
  - `evidence/traces/`
  - `evidence/screenshots/`
  - `evidence/demo/`

Blocking input rule:

- If Phase 0 setup or Phase 1 shared contracts/static fixtures have not been implemented yet, the Phase 3 implementation agent must stop and report that dependency. It must not silently recreate prior phase work inside this phase.
- If Phase 2 dependency status is unclear, the Phase 3 implementation agent must stop and report the blocker before implementing the engine. It must not work around missing Phase 2 contract, fixture, selector, or planned-linkage responsibilities inside this phase.

## 6. Outputs

Phase outputs:

- Deterministic scenario engine package code inside `packages/scenario/`.
- Manual scenario controls exposed as package functions or a small local CLI/test harness, not as UI.
- Mock signal stream emitters for the approved five practical streams.
- Engine state snapshots for every main scenario step.
- Secondary robustness event injection for duplicate/downweighted social signal, low-location-confidence signal, and rate-limit/API fallback.
- Degraded traffic event injection for `step_009_traffic_stale`.
- Engine-level event log export for local evidence, clearly labeled as scenario engine evidence and not Antigravity trace evidence.
- Replay/reset behavior for deterministic demo rehearsal.
- Tests proving deterministic ordering, stable ids, stream boundaries, synthetic-data safety, degraded-mode injection, and contract validation.
- Documentation updates in allowed README files explaining how future phases consume the engine.
- Conservative `planning/supporting/verification_matrix.md` update for scenario-engine/mock-stream evidence only.

Verification matrix status policy:

- Phase 3 may add evidence notes or narrow statuses such as `scenario_engine_ready`, `mock_stream_ready`, `engine_evidence_ready`, or `offline_backbone_ready` only where deterministic engine behavior or mock stream tests provide real evidence.
- Phase 3 must not mark mobile UI, dashboard UI, Antigravity execution, simulation behavior, baseline behavior, final prototype, final demo, VM-038, VM-040, or Phase 6/7 evidence complete because of scenario engine work.
- Phase 3 must not mark VM-002, VM-003, VM-014, VM-015, or VM-023 complete unless later real Antigravity, simulation, or baseline behavior already exists outside this phase and is explicitly evidenced.

Outputs this phase must not produce:

- Antigravity agent orchestration.
- Succeeded `AgentRun` records.
- Fake `AgentTraceEvent` exports.
- Mobile responder UI.
- Dashboard UI.
- Real public alert sending.
- Real social media scraping.
- Live traffic integration.
- Full simulation or baseline implementation.
- `planning/phases/phase4.md` or any other phase plan.

## 7. Non-goals

This phase must not:

- Modify archived/historical source files or active planning documents except the exact active file this phase explicitly permits for evidence updates.
- Redefine any schema, enum, score band, id prefix, or scenario step id from `planning/supporting/data_contracts.md`.
- Continue implementation if `planning/phases/phase3.md` and `planning/supporting/data_contracts.md` disagree on schemas, enum values, ids, score bands, validation rules, fixture requirements, or canonical step ids.
- Add new crisis types outside `urban_flood`, `water_main_burst`, `heat_emergency`, and `unknown`.
- Add new top-level signal sources outside the approved Signal Source Enum.
- Treat `clinic_call` as a top-level signal source.
- Build product UI.
- Implement Antigravity prompts, agents, tool calls, or orchestration.
- Claim that Antigravity decisions occurred.
- Implement resource allocation decision logic beyond replaying static fixture outputs needed for engine state.
- Implement before/after simulation or baseline calculations beyond emitting existing static fixture references.
- Depend on live weather, traffic, social, utility, or emergency APIs for the primary demo.
- Create fake screenshots, fake traces, fake recordings, or fake agent evidence.
- Make the dashboard the source of truth.
- Make mobile verification optional in the overall product story.

## 8. Dependencies from Phase 1 and Phase 2

This section uses the repository's current phase-file numbering:

- `planning/phases/phase1.md` expands blueprint Phase 0: setup and evidence discipline.
- `planning/phases/phase2.md` expands blueprint Phase 1: scenario model and shared contract implementation planning.
- `planning/phases/phase3.md` expands blueprint Phase 2: scenario engine and mock signal streams.

Hard dependencies from `planning/phases/phase1.md` implementation:

- Root package workspace exists.
- `apps/`, `packages/`, and evidence folders exist.
- `README.md`, `.gitignore`, `.env.example`, and setup/evidence READMEs exist.
- `evidence/demo/phase0_setup_evidence.md` exists.
- Evidence folders have fake-evidence guardrails.

Hard dependencies from `planning/phases/phase2.md` implementation:

- `@drainguard/contracts` or equivalent shared contract package exists.
- `@drainguard/scenario` or equivalent static scenario package exists.
- Canonical scenario step registry exists and includes all main and secondary step ids.
- Static fixtures exist for zones, resources, signals, incidents, classifications, severity, allocations, communications, verification, degraded/data quality, simulation/baseline examples, and planned agent evidence.
- Contract validation, fixture validation, and view-model selector tests exist.
- No fake succeeded Antigravity runs were created.
- Phase 2 dependency closure has been checked. The implementation agent must confirm `planning/phases/phase2.md` or implemented Phase 2 outputs cover `SignalCluster`, `ActionLedgerEntry`, `ResourceAssignment`, contract-valid `ScenarioTimelineEvent` fixtures, multi-source `step_006_heat_escalation`, fifth-stream provenance, planned `AgentRun`/`AgentOutput`/trace linkage, conservative matrix discipline, mobile/dashboard selectors, water-main confidence thresholds, alert/routing validation, and package-manager preservation.

Blocking conditions:

- If contract exports are missing, stop.
- If static fixtures are missing, stop.
- If canonical scenario step ids differ from `planning/supporting/data_contracts.md`, stop.
- If prior phases were not implemented, stop instead of implementing their scope.
- If Phase 2 dependency status is unclear, stop. If explicitly supplied coordinator notes identify an unresolved P1 blocker for engine dependencies, stop and report it; absent archived audit/remediation files must not block by themselves.
- If implementation would require editing `planning/supporting/data_contracts.md`, stop and report the required clarification.
- If Phase 0 did not establish a clear package-manager baseline, or if active package-manager preservation is ambiguous, stop and report the dependency before modifying package metadata.

## 9. Files/directories expected to be created

These files are expected during Phase 3 implementation, not during this planning task.

Expected directories:

- `packages/scenario/src/engine/`
- `packages/scenario/src/streams/`
- `packages/scenario/src/playback/`
- `packages/scenario/src/evidence/`
- `packages/scenario/src/__tests__/engine/`

Expected engine files:

- `packages/scenario/src/engine/scenario-engine.ts`
- `packages/scenario/src/engine/scenario-state.ts`
- `packages/scenario/src/engine/scenario-event-log.ts`
- `packages/scenario/src/engine/scenario-snapshots.ts`
- `packages/scenario/src/engine/scenario-controls.ts`
- `packages/scenario/src/engine/degraded-mode-injection.ts`
- `packages/scenario/src/engine/robustness-injection.ts`
- `packages/scenario/src/engine/agent-linkage-plan.ts`

Expected mock stream files:

- `packages/scenario/src/streams/citizen-social-stream.ts`
- `packages/scenario/src/streams/weather-stream.ts`
- `packages/scenario/src/streams/traffic-stream.ts`
- `packages/scenario/src/streams/field-utility-stream.ts`
- `packages/scenario/src/streams/vulnerability-resource-stream.ts`
- `packages/scenario/src/streams/mock-stream-registry.ts`

Expected playback/evidence files:

- `packages/scenario/src/playback/scenario-playback.ts`
- `packages/scenario/src/playback/replay-snapshot-store.ts`
- `packages/scenario/src/evidence/scenario-engine-evidence.ts`

Expected tests:

- `packages/scenario/src/__tests__/engine/scenario-engine.test.ts`
- `packages/scenario/src/__tests__/engine/mock-streams.test.ts`
- `packages/scenario/src/__tests__/engine/deterministic-playback.test.ts`
- `packages/scenario/src/__tests__/engine/degraded-mode-injection.test.ts`
- `packages/scenario/src/__tests__/engine/robustness-injection.test.ts`
- `packages/scenario/src/__tests__/engine/evidence-linkage.test.ts`
- `packages/scenario/src/__tests__/engine/synthetic-safety.test.ts`

Expected evidence artifact after implementation verification:

- `evidence/demo/phase2_scenario_engine_evidence.md`

Evidence naming rule:

- The evidence filename is blueprint-phase-numbered. Its header must be `# Phase 2 Scenario Engine Evidence (implemented from phase3.md)` or equivalent wording that states it was produced by implementing `planning/phases/phase3.md`, which expands blueprint Phase 2.

Optional generated evidence artifact if the implementation includes an export command:

- `evidence/traces/scenario_engine_sr_dg_demo_001.json`

The optional export must be labeled as scenario engine event evidence, not as an Antigravity trace.

## 10. Files expected to be modified

Existing files the Phase 3 implementation agent may modify:

- `packages/scenario/src/index.ts`
- `packages/scenario/package.json`
- `packages/scenario/README.md`
- `README.md`
- `planning/supporting/verification_matrix.md`
- `package.json`
- `package-lock.json`

Modification rules:

- `packages/scenario/src/index.ts`: export scenario engine, stream, playback, and evidence helpers.
- `packages/scenario/package.json`: add package scripts only if needed for scenario engine tests or evidence export.
- `packages/scenario/README.md`: document how to run the deterministic engine and what it does not do.
- `README.md`: update current implementation status and local scenario-engine usage only.
- `planning/supporting/verification_matrix.md`: update only rows whose evidence is genuinely improved by deterministic scenario engine and mock streams.
- `package.json`: update only if active workspace scripts or package dependencies require it.
- `package-lock.json`: update only if npm is the active Phase 0 package manager and dependencies require it. Do not create or update `package-lock.json` when a non-npm manager is active.

Package-manager preservation rule:

- Before modifying package metadata or installing dependencies, inspect Phase 0 package-manager metadata and use the active manager. Do not introduce a second lockfile or a second package manager. If the active manager is ambiguous, stop and report the blocker.

Existing files that must not be modified:

- `context.md`
- `planning/blueprint.md`
- `planning/supporting/architecture.md`
- `planning/supporting/visual_design.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/data_contracts.md`
- `planning/phases/phase1.md`
- `planning/phases/phase2.md`
- `planning/phases/phase3.md` after implementation begins, unless the user explicitly asks for plan remediation.

## 11. Scenario engine requirements

The scenario engine must be a deterministic state machine over the approved DrainGuard scenario.

Required responsibilities:

- Maintain `scenarioRunId = sr_dg_demo_001`.
- Start a fresh scenario run from the approved initial state.
- Advance one canonical step at a time.
- Reset to the opening state without retaining stale state.
- Replay from exported snapshots.
- Emit events for every canonical main step and secondary robustness step.
- Store current state plus append-only history.
- Return snapshots after every state transition.
- Preserve source fixture ids, signal ids, incident ids, action ids, and planned agent linkage ids.
- Preserve `SignalCluster`, `ScenarioTimelineEvent`, `DataQualityStatus`, `DegradedModeEvent`, `ActionLedgerEntry`, `ResourceAssignment`, planned `AgentRun`, planned `AgentOutput`, and expected trace linkage refs where Phase 2 fixtures provide them.
- Validate every emitted event against shared contracts and fixture validation.
- Label all synthetic data as synthetic.
- Keep optional real-weather data disabled unless auxiliary mode is explicitly enabled.
- Provide a hook for future mobile verification submission at `step_008_mobile_verification` without implementing mobile UI.
- Provide scenario controls for future dashboard use without implementing dashboard UI.

Required boundaries:

- The engine emits inputs and applies deterministic fixture-backed state transitions.
- The engine does not decide classifications, allocate resources, sequence alerts, or evaluate recovery as an agent.
- Any classification/allocation/message/simulation state included in snapshots must come from existing approved fixtures or planned agent linkage records.
- The engine must not create succeeded Antigravity evidence.
- Every main-step engine event must either preserve a contract-valid `ScenarioTimelineEvent` fixture or project an engine event row with equivalent required fields: `scenarioStepId`, `scenarioTimeSeconds`, event type, source, state delta summary, snapshot id, object refs, data-quality refs, action ledger refs, planned agent linkage refs, and provenance label.

## 12. Canonical scenario timeline requirements

The engine must support exactly these main demo steps in this order:

| Step id | Scenario time | Required event | Required stream or control | Required engine effect |
| --- | --- | --- | --- | --- |
| `step_001_social_water` | T+00:00 | First G-10 water report | citizen/social | Emit low-confidence water accumulation signal |
| `step_002_social_cluster` | T+00:20 | Additional G-10 reports cluster | citizen/social | Emit clustered citizen/social signals and cluster update |
| `step_003_rainfall_support` | T+00:40 | Rainfall supports flood hypothesis | weather/rainfall | Emit rainfall support signal and state snapshot with probable flood fixture refs |
| `step_004_traffic_spike` | T+01:00 | Traffic congestion spike | traffic | Emit congestion signal and severity/side-effect fixture refs |
| `step_005_heat_signal` | T+01:20 | Early heat-stress clinic/call subtype | citizen/social subtype | Emit possible heat signal with `payload.signalSubtype = clinic_call` |
| `step_006_heat_escalation` | T+01:40 | Heat index and vulnerability corroborate | weather plus vulnerability/resource | Emit separate heat-index and vulnerability/resource refs under the same canonical step id, then expose heat escalation, resource inventory, and allocation-plan fixture refs |
| `step_007_utility_clue` | T+02:40 | Utility clue suggests pipe leakage | utility report | Emit `source: utility_report`, water-main hypothesis rise, verification-task fixture ref, and alert draft refs |
| `step_008_mobile_verification` | T+03:00 | Field responder verification accepted | field responder injection | Accept or replay `source: field_responder` verification fixture and emit recovery-trigger state refs |
| `step_009_traffic_stale` | T+03:40 | Traffic feed becomes stale | traffic degraded injection | Emit `DataQualityStatus`, `DegradedModeEvent`, and fallback action refs |
| `step_010_simulation_update` | T+04:00 | Simulation update appears | scenario control | Emit static simulation-result refs for later simulation phase |
| `step_011_baseline_compare` | T+04:15 | Baseline comparison appears | scenario control | Emit static baseline-comparison refs for later baseline phase |

The engine must support exactly these secondary robustness fixture ids:

- `step_r01_duplicate_social_downweight`
- `step_r02_low_location_confidence`
- `step_r03_rate_limit_fallback`

Secondary robustness events may be triggered outside the main demo sequence. They must be deterministic and evidence-ready without interrupting the main timeline.

Multi-source step rule:

- `step_006_heat_escalation` is one canonical scenario step that may route to multiple stream emitters. It must not create duplicate step ids.
- The step must emit or expose separate fixture-backed outputs for the heat-index contribution and vulnerability/resource contribution using approved source provenance, including `weather_feed` and `vulnerability_profile` where Phase 2 fixtures provide contract-valid signals.
- If a `ScenarioTimelineEvent` represents `step_006_heat_escalation`, its `source` must remain a single approved enum value and both weather and vulnerability/resource refs must appear in `objectRefs`. Do not encode an array in `ScenarioTimelineEvent.source`.

Field/utility source rule:

- `field/utility` is only a practical stream grouping label.
- `step_007_utility_clue` must use `source: utility_report`.
- `step_008_mobile_verification` must use `source: field_responder`.
- The engine must reject any invented source enum such as `field_utility`.

Secondary robustness support rule:

- The engine must recognize `step_r03_rate_limit_fallback`. If fixture support exists, it must emit fixture-backed fallback evidence. If fixture support is unavailable, it must return a deterministic documented unsupported result without mutating the main timeline state and without claiming full rate-limit fallback evidence.

## 13. Mock signal stream requirements

The phase must implement mock streams using approved fixtures from `packages/scenario`.

Approved practical streams:

- Citizen/social stream.
- Weather stream for rainfall and heat index.
- Traffic stream.
- Field/utility stream.
- Vulnerability/resource inventory stream.

Stream requirements:

- Each stream emits contract-valid `Signal`, `ScenarioTimelineEvent`, or related fixture-backed objects.
- Every emitted signal includes `scenarioRunId`, `scenarioStepId`, `scenarioTimeSeconds`, timestamps, source, source label, location or zone, credibility, freshness, data-quality flags, and `synthetic`.
- No stream may emit a step id outside the canonical registry.
- No stream may introduce a new crisis type or source enum.
- Streams must be deterministic and must not depend on wall-clock timing for correctness.
- Stream outputs must be inspectable by tests without running mobile, dashboard, or Antigravity.
- Stream outputs must preserve object refs needed for later trace and action ledger linkage.
- A single canonical step may emit multiple stream outputs when `planning/supporting/data_contracts.md` requires multiple sources, especially `step_006_heat_escalation`.
- The five-stream proof must identify citizen/social, weather, traffic, field/utility, and vulnerability/drain-risk/resource inventory contributions without counting `clinic_call` as a sixth stream.
- The vulnerability/drain-risk/resource inventory stream must expose source provenance for `vulnerability_profile`, `drain_risk_map`, and `resource_inventory` through contract-valid `Signal` objects or linked `ZoneRiskProfile`/`ResourceInventorySnapshot` refs with clear source metadata.

## 14. Social/citizen signal requirements

The citizen/social stream must cover:

- `step_001_social_water`.
- `step_002_social_cluster`.
- `step_005_heat_signal`.
- `step_r01_duplicate_social_downweight`.
- `step_r02_low_location_confidence`.

Required behavior:

- Emit synthetic G-10 water report text with no real handles, names, phone numbers, exact homes, or personal data.
- Emit a clustered report update that increases mention velocity and improves location confidence.
- Emit the early heat clinic/call fixture as `source: citizen_social`, not as a new top-level stream.
- For `step_005_heat_signal`, preserve `sourceLabel = Synthetic clinic/call report` and `payload.signalSubtype = clinic_call`.
- Support duplicate/downweighted social signal injection through `step_r01_duplicate_social_downweight`.
- Support low-location-confidence injection through `step_r02_low_location_confidence`.
- Preserve suspicion/data-quality flags where fixtures define them.

Acceptance implication:

- A future judge should be able to see that citizen/social data helped start the scenario, but did not by itself produce overconfident decisions.

## 15. Weather/rainfall signal requirements

The weather stream must cover:

- `step_003_rainfall_support`.
- `step_006_heat_escalation`.
- Optional auxiliary real-weather status if implemented.

Required behavior:

- Emit deterministic mock rainfall that supports, but does not confirm, the urban flood hypothesis.
- Emit deterministic mock heat index that corroborates the heat emergency with synthetic vulnerability context.
- For `step_006_heat_escalation`, emit the heat-index contribution under the same canonical step id as the vulnerability/resource contribution. Do not split it into a new step.
- Keep rainfall and heat index separate enough that the future UI can show both contributions.
- Mark mock weather as synthetic.
- If optional real-weather auxiliary mode exists, it must be disabled by default, clearly marked `optional_real_weather`, and unable to override deterministic demo weather.
- If optional real weather fails, the engine must record auxiliary adapter status without changing the primary timeline.

Acceptance implication:

- The main demo must run identically with network access disabled.

## 16. Traffic signal requirements

The traffic stream must cover:

- `step_004_traffic_spike`.
- `step_009_traffic_stale`.
- `step_r03_rate_limit_fallback` when modeled through traffic instead of optional real weather.

Required behavior:

- Emit a congestion spike near G-10 that supports impact and routing concern.
- Emit stale or unavailable traffic state at `step_009_traffic_stale`.
- Create or reference `DataQualityStatus`, `DegradedModeEvent`, and fallback action ledger fixture refs for stale traffic.
- `step_009_traffic_stale` must expose `DataQualityStatus.status`, `confidenceImpactScore`, derived `sourceDataQualityScore`, `fallbackMode`, affected signal ids, user-visible message, and `DegradedModeEvent.eventType`.
- Preserve last-known cached traffic context for future dashboard/mobile degraded banners.
- Apply data-quality labels as source quality, not incident confidence.
- Any displayed data-quality score must be labeled source quality, not incident confidence.
- Keep traffic feed synthetic and deterministic.

Acceptance implication:

- Degraded mode must be triggered by an explicit event, not by random failure.

## 17. Field/utility report signal requirements

The field/utility stream must cover:

- `step_007_utility_clue`.
- `step_008_mobile_verification`.

Required behavior:

- Emit a utility clue that strengthens the water-main hypothesis while preserving flood as a competing hypothesis.
- Emit the utility clue with `source: utility_report`.
- Create or reference the verification-task fixture expected by the mobile app.
- Support a controlled field responder verification injection for tests and future mobile integration.
- At `step_008_mobile_verification`, use the approved fixture indicating shallow localized water, visible pipe leakage, partial road blockage, high responder confidence, and accepted report quality.
- Treat the verification event as `source: field_responder`, but do not implement mobile UI.
- Do not allow water-main reclassification before accepted verification in the main demo path.

Acceptance implication:

- The engine creates the causal opening for mobile verification, while Phase 4 later makes the mobile app the visible user action.

## 18. Heat clinic/call signal requirements

The heat clinic/call signal is part of the citizen/social stream, not a sixth top-level stream.

Required behavior:

- `step_005_heat_signal` must create an early possible heat concern.
- The signal must use `source: citizen_social`.
- The signal must use `sourceLabel: Synthetic clinic/call report`.
- The payload must include `signalSubtype: clinic_call`.
- The event must not activate a full heat incident alone unless the approved fixture says possible/low-confidence state exists.
- `step_006_heat_escalation` must provide corroborating heat index and vulnerability context.
- Engine snapshots must make the heat incident visible as a compact but real second incident after escalation.

Acceptance implication:

- Future agent/UI phases can show a lightweight false-negative or early-low-confidence escalation story without inventing a new stream.

## 19. Vulnerability/resource inventory signal requirements

The vulnerability/resource stream must cover:

- Synthetic heat-zone vulnerability context.
- Drain-risk or road-capacity context for G-10.
- Fixed demo resource inventory.
- Resource inventory snapshots required by allocation fixtures.

Required behavior:

- Emit or expose `Zone`, `ZoneRiskProfile`, `Resource`, and `ResourceInventorySnapshot` fixture refs.
- Expose source provenance for `vulnerability_profile`, `drain_risk_map`, and `resource_inventory` through contract-valid `Signal` objects where available, or through linked `ZoneRiskProfile` and `ResourceInventorySnapshot` refs with clear source metadata when those records represent the context rather than signal rows.
- For `step_006_heat_escalation`, expose the vulnerability/resource contribution under the same canonical step id as the heat-index contribution.
- Keep vulnerability data aggregate and synthetic.
- Keep resource pool fixed:
  - `res_rescue_01`
  - `res_rescue_02`
  - `res_medical_01`
  - `res_medical_02`
  - `res_traffic_01`
  - `res_traffic_02`
  - `res_utility_01`
  - `res_water_01`
- Do not add extra resource types or citywide inventories.
- Preserve enough inventory state for future allocation and baseline phases to compare resource use.

Acceptance implication:

- The heat emergency has real allocation consequences, and resource scarcity is visible to later phases.

## 20. Scenario playback requirements

The engine must support playback for rehearsal, tests, dashboard controls, and backup demo evidence.

Required controls:

- Start scenario.
- Advance next step.
- Advance to a specific canonical step only when all prior required main steps are already applied or replayed.
- Reset scenario.
- Replay from exported snapshot.
- Trigger secondary robustness fixture by id.
- Trigger degraded traffic fixture by id.
- Export scenario event log.

Required behavior:

- Replaying the same step sequence must produce the same object ids and state snapshot values.
- Reset must return to the opening state and clear transient state.
- Playback must label replayed evidence as replayed or captured when used for backup demo.
- Replay snapshots and controls must include provenance fields or equivalent metadata for `provenance`, `captured`, `replayed`, `capturedFromStepId`, `capturedAt`, `sourceInteraction`, and `replayLabel` where replayed evidence is exported or shown.
- A replayed `step_008_mobile_verification` may be used only as backup evidence and must be labeled as captured/replayed mobile verification. It must not be presented as a live dashboard-originated action.
- The engine must not silently skip required steps.
- The engine must not allow unknown step ids.

## 21. Deterministic demo mode requirements

Deterministic demo mode is the primary mode.

Required behavior:

- Use the canonical scenario step order.
- Use fixed scenario times from `planning/supporting/demo_plan.md`.
- Use fixture timestamps or deterministic timestamp derivation.
- Avoid random values unless a fixed seed is already approved by fixtures.
- Avoid network calls.
- Avoid wall-clock timers as the source of truth.
- Produce stable snapshots suitable for screenshots, evidence logs, and tests.
- Run fully offline.

Acceptance implication:

- The same command or test run must produce the same timeline, state, and evidence log across repeated runs.

## 22. Optional real-weather auxiliary mode requirements

Optional real-weather auxiliary mode is allowed only if it is small, isolated, and disabled by default.

Requirements if implemented:

- Use `optional_real_weather` as the source.
- Mark `optionalRealData: true`.
- Mark `synthetic: false` only for the optional real weather object.
- Never replace or override `step_003_rainfall_support` or `step_006_heat_escalation` in deterministic demo mode.
- Store adapter status separately from primary scenario state.
- If the adapter fails, emit or expose a data-quality note without failing the scenario.
- Do not require API keys for tests.
- Do not add optional weather output to the primary source-count proof unless the deterministic five-stream proof already passes.

Recommended implementation choice:

- Defer live fetching unless the repo already has safe environment handling and a very small adapter boundary. The deterministic mock weather stream is enough for this phase.

## 23. Evidence logging requirements

The engine must prepare evidence without faking agent traces.

Required engine evidence:

- Scenario run start.
- Step advances.
- Scenario event rows with `scenarioStepId`, `scenarioTimeSeconds`, event type, source, state delta summary, snapshot id, `objectRefs`, data-quality refs, action ledger refs, planned agent linkage refs, and provenance label.
- Emitted signals by step.
- Stream source and data-quality labels.
- State snapshot ids after each step.
- Signal cluster refs where a step creates or updates a cluster.
- Incident, classification, severity, allocation, message, alert, verification, simulation, baseline, and action ledger refs where static fixtures make them visible in engine state.
- Degraded-mode injection event.
- Secondary robustness injection events.
- Planned agent linkage refs for future phases.
- Export timestamp and provenance label.

Evidence artifact requirements:

- `evidence/demo/phase2_scenario_engine_evidence.md` must summarize what was implemented, commands run, deterministic run result, generated logs, skipped optional features, and remaining handoff notes.
- Any JSON export under `evidence/traces/` must be clearly labeled as scenario engine evidence, not Antigravity trace evidence.
- Evidence must cite scenario step ids and verification matrix rows.
- Evidence must not claim mobile, dashboard, Antigravity, simulation, or baseline behavior exists.
- Evidence export must include an object-ref coverage table with one row per canonical main step and secondary robustness event attempted. Each row must list emitted signals, changed fixture refs, data-quality refs, action ledger refs, planned agent refs, snapshot id, and related verification matrix row ids.
- The evidence filename is blueprint-phase-numbered. The manifest header must state that it was produced by implementing `planning/phases/phase3.md`, which expands blueprint Phase 2.

Required wording:

- Use "scenario engine event log" for engine output.
- Do not call the engine export an "Antigravity trace".

## 24. AgentRun/AgentOutput linkage requirements

This phase must preserve linkage hooks for the next blueprint phase, but must not create fake successful runs.

Required behavior:

- Each scenario step should expose expected future agent responsibilities from existing fixture/planned evidence records where available.
- Each engine event should carry enough object refs for future `AgentRun`, `AgentOutput`, and `AgentTraceEvent` records to link back to:
  - scenario step id
  - signal ids
  - incident ids
  - classification/severity/allocation/message/alert refs
  - action ledger refs where fixture-backed
  - data-quality or degraded-mode refs
- Planned agent evidence must remain planned, pending, or not-yet-executed.
- No `AgentRun.status = succeeded` may be generated by this phase.
- No raw/captured Antigravity trace reference may be invented.
- Planned linkage coverage must be checked for signal fusion, initial classification, heat escalation, severity assessment, allocation decision, alert sequencing, verification task creation, mobile status/submission, recovery/reclassification, degraded traffic fallback, simulation update, and baseline comparison.
- If planned refs are missing for a required trace beat, the engine linkage test must fail unless the missing fixture is explicitly documented as a Phase 2 blocker. Do not paper over the gap with invented run ids, fake tool-call refs, or raw trace refs.

Acceptance implication:

- Phase 4 planner can design Antigravity orchestration against stable engine outputs without changing engine files.

## 25. Dashboard/mobile feed requirements

This phase does not build UI, but it must provide engine outputs that future UI phases can consume.

Mobile feed requirements:

- The engine must expose assignment-relevant state after `step_007_utility_clue`.
- The verification task must be visible in state as a future mobile assignment.
- The engine must accept or replay the `step_008_mobile_verification` fixture through a controlled injection path.
- The engine must not let dashboard-only controls replace the mobile verification story in final product wording.

Dashboard feed requirements:

- The engine must expose scenario-bounded state only.
- The engine must support Operations, Decisions, and Evidence view-model selectors from the previous phase without adding citywide fields.
- The engine must expose current step, signal timeline, data quality, active incidents, fixture-backed allocations/messages/alerts, degraded mode, and evidence refs.
- Dashboard controls in future phases may call engine controls, but must not create arbitrary incidents or real actions.

Shared feed requirements:

- Mobile and dashboard must read the same canonical engine state.
- Derived view models must reference canonical object ids.
- Synthetic-data labels and simulated-alert labels must remain present in state.
- Existing Phase 2 mobile/dashboard selectors must be run against engine snapshots where those selectors exist. Required checkpoints are opening state, `step_007_utility_clue`, `step_008_mobile_verification`, `step_009_traffic_stale`, and `step_011_baseline_compare`.
- Selector checks must include `getAssignmentFeedItems`, `getMobileHypothesisSummary`, `getVerificationQuestionSet`, `getPostSubmitReplanResult`, `getDashboardOperationsSummary`, `getCandidatePlanSummaries`, `getAlertSequenceItems`, `getEvidenceMetricCards`, and `getTraceRowSummaries` where Phase 2 implemented them or equivalent selector names.
- Selector outputs must preserve canonical ids and must not create divergent mobile/dashboard business state.

## 26. Degraded-mode event injection requirements

The primary degraded-mode event is `step_009_traffic_stale`.

Required behavior:

- The engine must explicitly trigger stale traffic through a deterministic control or timeline step.
- The event must create or expose:
  - stale traffic signal or feed status
  - `DataQualityStatus`
  - `DegradedModeEvent`
  - fallback action ledger ref
  - cached traffic reference
  - field-report fallback reference where available
- `DataQualityStatus` must expose `status`, `confidenceImpactScore`, derived `sourceDataQualityScore`, `fallbackMode`, affected signal ids, and user-visible message.
- `DegradedModeEvent` must expose `eventType`, affected signal ids, fallback mode, confidence impact, user-visible message, and action ledger ref where available.
- Data quality impact must be labeled as source quality or confidence impact, not as a new incident confidence score unless the contract says the incident is affected.
- Future alert sequencing must be able to become conservative because of this event, but this phase must not implement alert-agent logic.

Secondary robustness injection:

- `step_r01_duplicate_social_downweight` must show duplicate or rumor-like social signal handling.
- `step_r02_low_location_confidence` must show location uncertainty and confidence cap/escalation guidance refs.
- `step_r03_rate_limit_fallback` must show rate-limit or optional API fallback guidance.
- The engine must recognize `step_r03_rate_limit_fallback`; if fixture support exists it must emit fixture-backed fallback evidence, otherwise it must return a deterministic documented unsupported result without mutating main timeline state.

Evidence requirement:

- At least `step_009_traffic_stale`, `step_r01_duplicate_social_downweight`, and `step_r02_low_location_confidence` must be covered by tests and engine evidence. `step_r03_rate_limit_fallback` should be covered if fixture support exists.
- Engine evidence must report whether `step_r03_rate_limit_fallback` was emitted, skipped due to missing fixture support, or intentionally deferred without a false claim.

## 27. Testing requirements

Automated tests must prove:

- Canonical main steps execute in exact order.
- Secondary robustness ids are accepted only through explicit injection controls.
- Unknown step ids are rejected.
- Reset and replay are deterministic.
- Every emitted object validates against shared contracts.
- Every stream emits only approved source enum values.
- `step_006_heat_escalation` includes heat-index and vulnerability/resource refs under the same `scenarioStepId`.
- The five practical streams are represented with measurable source provenance.
- `step_007_utility_clue` uses `source: utility_report` and `step_008_mobile_verification` uses `source: field_responder`.
- `clinic_call` remains a payload subtype under `citizen_social`.
- No new crisis types or resource types are introduced.
- All primary emitted objects are synthetic.
- Optional real weather is disabled by default.
- Degraded traffic injection creates expected data-quality and degraded-mode refs.
- Engine evidence export is labeled as scenario engine evidence, not Antigravity trace evidence.
- No succeeded `AgentRun` is created.
- Required planned agent linkage beats are present without fake raw trace refs or fake tool-call refs.
- Mobile/dashboard feed selectors can consume engine state without divergent copies.
- Replayed mobile verification cannot be presented as a live dashboard-originated action.
- No UI files are created by this phase.

Manual verification must prove:

- The phase did not modify forbidden planning files.
- Documentation does not overclaim product behavior.
- `planning/supporting/verification_matrix.md` updates are conservative.
- The engine can run the full deterministic timeline without live APIs.

## 28. Step-by-step implementation tasks

### Task P2-T01

- Task ID: P2-T01
- Task name: Confirm dependencies and current workspace state
- Purpose: Verify that Phase 0 setup and Phase 1 shared contracts/static fixtures exist before implementation.
- Files/directories involved: `package.json`, active package-manager metadata, `packages/contracts/`, `packages/scenario/`, `evidence/`, `planning/phases/phase1.md`, `planning/phases/phase2.md`, optional coordinator-supplied carry-forward notes, `planning/phases/phase3.md`.
- Exact action to perform: Read the required source documents, record starting `git status --short`, verify required packages and evidence folders exist, inspect Phase 0 package-manager metadata, confirm `planning/phases/phase3.md` is the active plan, and verify Phase 2 dependency carry-forward status from implemented outputs and any explicitly supplied coordinator notes.
- Acceptance criteria: Dependencies are present, active package manager is known, Phase 2 dependency carry-forward status is clear, or implementation stops with a clear blocker report.
- Verification method: File existence checks and starting git status recorded in final handoff.
- Dependencies: None.
- What not to do: Do not recreate missing prior-phase outputs inside this phase; do not introduce a second package manager or lockfile.

Phase 2 dependency carry-forward check for this task:

- Confirm `planning/phases/phase2.md` or implemented Phase 2 outputs include concrete coverage for `SignalCluster`, `ActionLedgerEntry`, `ResourceAssignment`, contract-valid `ScenarioTimelineEvent` fixtures, multi-source heat escalation, planned agent linkage, matrix discipline, fifth-stream coverage, mobile/dashboard selectors, water-main confidence thresholds, alert/routing validation, and package-manager preservation.
- If any unresolved P1 finding from optional coordinator-supplied carry-forward notes blocks those dependencies, stop and report the blocker instead of implementing around it.

### Task P2-T02

- Task ID: P2-T02
- Task name: Inspect contract and fixture exports
- Purpose: Understand the existing exports that the engine must consume.
- Files/directories involved: `packages/contracts/src/index.ts`, `packages/scenario/src/index.ts`, `packages/scenario/src/fixtures/`, `packages/scenario/src/selectors/`.
- Exact action to perform: Identify exported schemas, validators, canonical step registry, fixture set, view-model selectors, and planned agent evidence records.
- Acceptance criteria: Implementation notes list which exports will be consumed and no missing required export is ignored.
- Verification method: Manual inspection and dependency notes in final summary.
- Dependencies: P2-T01.
- What not to do: Do not edit contract files to make engine implementation easier.

### Task P2-T03

- Task ID: P2-T03
- Task name: Create scenario engine directory structure
- Purpose: Establish focused files for engine, streams, playback, evidence, and tests.
- Files/directories involved: directories listed in Section 9.
- Exact action to perform: Create only the approved `engine`, `streams`, `playback`, `evidence`, and `__tests__/engine` directories under `packages/scenario/src/`.
- Acceptance criteria: Required directories exist and no UI or app directories are changed.
- Verification method: File tree listing.
- Dependencies: P2-T01.
- What not to do: Do not create mobile, dashboard, agent orchestration, or simulation-engine directories.

### Task P2-T04

- Task ID: P2-T04
- Task name: Implement scenario state container
- Purpose: Hold canonical current scenario state and append-only history.
- Files/directories involved: `packages/scenario/src/engine/scenario-state.ts`.
- Exact action to perform: Implement state construction from approved fixture data, current-step tracking, completed-step tracking, event history, snapshot history, and reset behavior using shared contracts.
- Acceptance criteria: State can represent opening state, applied steps, snapshots, and reset without mutating fixture source objects.
- Verification method: Scenario engine state tests.
- Dependencies: P2-T02, P2-T03.
- What not to do: Do not store divergent mobile or dashboard business-state copies.

### Task P2-T05

- Task ID: P2-T05
- Task name: Implement scenario event log
- Purpose: Capture deterministic engine events for tests and evidence.
- Files/directories involved: `packages/scenario/src/engine/scenario-event-log.ts`.
- Exact action to perform: Implement append-only engine event records with scenario run id, step id, scenario time, event type, source stream, state delta summary, emitted object refs, data-quality refs, action ledger refs, snapshot id, provenance label, and future agent linkage refs.
- Acceptance criteria: Every step advance creates an event log row with canonical ids, complete object-ref coverage where fixtures provide refs, and no Antigravity success claims.
- Verification method: Evidence-linkage tests and manual log inspection.
- Dependencies: P2-T04.
- What not to do: Do not name these records Antigravity traces.

### Task P2-T06

- Task ID: P2-T06
- Task name: Implement scenario snapshots
- Purpose: Make each scenario step replayable and inspectable.
- Files/directories involved: `packages/scenario/src/engine/scenario-snapshots.ts`.
- Exact action to perform: Implement snapshot creation after start, every main step, every degraded injection, and every secondary robustness injection.
- Acceptance criteria: Snapshot ids are stable, linked to scenario step ids, preserve `ScenarioTimelineEvent` object refs and selector-ready canonical ids, and validate against existing fixture/view-model contracts.
- Verification method: Deterministic playback tests.
- Dependencies: P2-T04, P2-T05.
- What not to do: Do not include raw secrets, live API output, or fake screenshots in snapshots.

### Task P2-T07

- Task ID: P2-T07
- Task name: Implement citizen/social stream
- Purpose: Emit synthetic social/citizen signals and robustness fixtures.
- Files/directories involved: `packages/scenario/src/streams/citizen-social-stream.ts`.
- Exact action to perform: Implement deterministic emission for `step_001_social_water`, `step_002_social_cluster`, `step_005_heat_signal`, `step_r01_duplicate_social_downweight`, and `step_r02_low_location_confidence` from approved fixtures.
- Acceptance criteria: Stream emits only `citizen_social`, keeps `clinic_call` as payload subtype, and preserves synthetic/data-quality labels.
- Verification method: Mock stream tests and synthetic safety tests.
- Dependencies: P2-T02, P2-T03.
- What not to do: Do not scrape real social data; do not add `clinic_call` as a signal source.

### Task P2-T08

- Task ID: P2-T08
- Task name: Implement weather stream
- Purpose: Emit deterministic rainfall and heat-index support.
- Files/directories involved: `packages/scenario/src/streams/weather-stream.ts`.
- Exact action to perform: Implement deterministic emission for `step_003_rainfall_support` and the heat-index portion of `step_006_heat_escalation`; if auxiliary real-weather status is included, keep it disabled by default and isolated.
- Acceptance criteria: Main weather events run offline, `step_006_heat_escalation` shares the canonical step id with vulnerability/resource refs, and optional real weather cannot override mock timeline.
- Verification method: Mock stream tests with network disabled or no API keys present.
- Dependencies: P2-T02, P2-T03.
- What not to do: Do not make live weather a required dependency.

### Task P2-T09

- Task ID: P2-T09
- Task name: Implement traffic stream and stale traffic fixture
- Purpose: Emit traffic congestion and deterministic degraded-mode traffic event.
- Files/directories involved: `packages/scenario/src/streams/traffic-stream.ts`.
- Exact action to perform: Implement deterministic emission for `step_004_traffic_spike`, `step_009_traffic_stale`, and traffic-backed `step_r03_rate_limit_fallback` if fixtures support it.
- Acceptance criteria: Traffic spike and stale traffic events expose source quality, cached traffic refs, data-quality refs, and degraded-mode refs.
- Verification method: Mock stream tests and degraded-mode injection tests.
- Dependencies: P2-T02, P2-T03.
- What not to do: Do not call real traffic APIs.

### Task P2-T10

- Task ID: P2-T10
- Task name: Implement field/utility stream
- Purpose: Emit the contradiction and verification events that drive recovery.
- Files/directories involved: `packages/scenario/src/streams/field-utility-stream.ts`.
- Exact action to perform: Implement deterministic emission for `step_007_utility_clue` with `source: utility_report` and controlled field responder injection/replay for `step_008_mobile_verification` with `source: field_responder`.
- Acceptance criteria: Utility clue creates verification-task refs; accepted verification cannot be applied before `step_007_utility_clue`; source enum tests reject swapped or invented source values; no mobile UI is implemented.
- Verification method: Mock stream tests and lifecycle tests.
- Dependencies: P2-T02, P2-T03.
- What not to do: Do not let the engine reclassify before accepted verification in the main path.

### Task P2-T11

- Task ID: P2-T11
- Task name: Implement vulnerability/resource stream
- Purpose: Expose synthetic vulnerability, zone risk, drain-risk, and resource inventory context.
- Files/directories involved: `packages/scenario/src/streams/vulnerability-resource-stream.ts`.
- Exact action to perform: Implement deterministic exposure of `Zone`, `ZoneRiskProfile`, `Resource`, and `ResourceInventorySnapshot` fixture refs at the relevant timeline points, with clear source provenance for `vulnerability_profile`, `drain_risk_map`, and `resource_inventory` either through signals or linked context refs.
- Acceptance criteria: Heat emergency receives aggregate synthetic vulnerability context, fixed resource pool is available to future allocation phases, and a five-stream proof can identify vulnerability/drain-risk/resource inventory contributions without counting `clinic_call` as a sixth stream.
- Verification method: Mock stream tests and fixture relationship validation.
- Dependencies: P2-T02, P2-T03.
- What not to do: Do not add citywide resource inventory or personal vulnerability data.

### Task P2-T12

- Task ID: P2-T12
- Task name: Implement mock stream registry
- Purpose: Provide one place for the engine to route canonical step ids to approved streams.
- Files/directories involved: `packages/scenario/src/streams/mock-stream-registry.ts`.
- Exact action to perform: Map every main and secondary step id to its stream handler, stream handlers, or scenario-control handler.
- Acceptance criteria: Registry covers all canonical step ids exactly once at the scenario-step level, rejects unknown ids, and allows `step_006_heat_escalation` to route to multiple stream emitters without creating duplicate step ids.
- Verification method: Mock stream coverage tests.
- Dependencies: P2-T07 through P2-T11.
- What not to do: Do not add alternate aliases for scenario step ids.

### Task P2-T13

- Task ID: P2-T13
- Task name: Implement scenario controls
- Purpose: Provide start, advance, reset, replay, and injection operations for tests and future UI controls.
- Files/directories involved: `packages/scenario/src/engine/scenario-controls.ts`.
- Exact action to perform: Implement scenario controls for start, advance next, advance to existing step with dependency checks, reset, trigger secondary robustness event, trigger degraded traffic event, replay captured mobile verification only as backup provenance, and export current state.
- Acceptance criteria: Controls enforce canonical order, reject invalid transitions, and cannot create a live-looking dashboard-originated mobile verification result.
- Verification method: Scenario engine tests.
- Dependencies: P2-T04 through P2-T12.
- What not to do: Do not implement dashboard buttons or mobile controls.

### Task P2-T14

- Task ID: P2-T14
- Task name: Implement degraded-mode injection
- Purpose: Make stale traffic and fallback behavior explicit and repeatable.
- Files/directories involved: `packages/scenario/src/engine/degraded-mode-injection.ts`.
- Exact action to perform: Implement deterministic injection for `step_009_traffic_stale` and expose affected object refs for data quality, degraded mode, fallback action, cached traffic, field-report fallback where available, and future alert sequencing.
- Acceptance criteria: Degraded mode appears only after injection or timeline step and is linked to `DataQualityStatus.status`, `confidenceImpactScore`, derived `sourceDataQualityScore`, `fallbackMode`, affected signal ids, `DegradedModeEvent.eventType`, source-quality labels, and fallback refs.
- Verification method: Degraded-mode injection tests.
- Dependencies: P2-T09, P2-T13.
- What not to do: Do not simulate a random API outage.

### Task P2-T15

- Task ID: P2-T15
- Task name: Implement secondary robustness injection
- Purpose: Prepare trace-backed or screenshot-backed robustness evidence for later phases.
- Files/directories involved: `packages/scenario/src/engine/robustness-injection.ts`.
- Exact action to perform: Implement deterministic injection for `step_r01_duplicate_social_downweight`, `step_r02_low_location_confidence`, and `step_r03_rate_limit_fallback` when fixture support exists; if `step_r03_rate_limit_fallback` fixture support is unavailable, return a deterministic documented unsupported result without mutating main timeline state.
- Acceptance criteria: Secondary events are outside the main timeline unless explicitly triggered, produce contract-valid state/log refs where supported, and never claim unsupported rate-limit evidence.
- Verification method: Robustness injection tests.
- Dependencies: P2-T07, P2-T09, P2-T13.
- What not to do: Do not make secondary robustness events look like additional primary crises.

### Task P2-T16

- Task ID: P2-T16
- Task name: Implement agent linkage plan projection
- Purpose: Preserve future Antigravity linkage without faking execution.
- Files/directories involved: `packages/scenario/src/engine/agent-linkage-plan.ts`.
- Exact action to perform: Project planned agent evidence refs from fixtures into engine events and snapshots as pending future links for signal fusion, initial classification, heat escalation, severity assessment, allocation decision, alert sequencing, verification task creation, mobile status/submission, recovery/reclassification, degraded traffic fallback, simulation update, and baseline comparison.
- Acceptance criteria: Engine events show expected agent responsibilities and object refs, required planned linkage beats are present or documented as Phase 2 blockers, but no succeeded runs, invented raw trace refs, or fake tool-call refs are created.
- Verification method: Evidence-linkage tests.
- Dependencies: P2-T05, P2-T12.
- What not to do: Do not create successful `AgentRun` or raw Antigravity trace files.

### Task P2-T17

- Task ID: P2-T17
- Task name: Implement scenario engine orchestrator
- Purpose: Connect state, streams, controls, snapshots, degraded injection, robustness injection, and evidence linkage.
- Files/directories involved: `packages/scenario/src/engine/scenario-engine.ts`.
- Exact action to perform: Implement the public engine interface that future phases will import to run deterministic scenario progression.
- Acceptance criteria: A full run from start through `step_011_baseline_compare` succeeds offline and yields stable snapshots/logs.
- Verification method: Scenario engine tests and deterministic playback tests.
- Dependencies: P2-T04 through P2-T16.
- What not to do: Do not call Antigravity, live APIs, mobile handlers, or dashboard code.

### Task P2-T18

- Task ID: P2-T18
- Task name: Implement playback and replay snapshot store
- Purpose: Support rehearsal and backup demo replay from deterministic snapshots.
- Files/directories involved: `packages/scenario/src/playback/scenario-playback.ts`, `packages/scenario/src/playback/replay-snapshot-store.ts`.
- Exact action to perform: Implement in-memory playback over engine snapshots and optional export/import of snapshot data for tests and evidence with replay provenance metadata.
- Acceptance criteria: Replay reproduces the same sequence; labels replayed state as replay/captured where appropriate; and marks any replayed `step_008_mobile_verification` as captured/replayed mobile verification, not live dashboard action.
- Verification method: Deterministic playback tests.
- Dependencies: P2-T17.
- What not to do: Do not claim replayed state is a live mobile or Antigravity run.

### Task P2-T19

- Task ID: P2-T19
- Task name: Implement scenario engine evidence exporter
- Purpose: Create local evidence that the engine runs deterministically.
- Files/directories involved: `packages/scenario/src/evidence/scenario-engine-evidence.ts`, `evidence/demo/phase2_scenario_engine_evidence.md`, optional `evidence/traces/scenario_engine_sr_dg_demo_001.json`.
- Exact action to perform: Implement a safe export helper or script that writes engine event evidence, object-ref coverage, and an implementation evidence manifest after verification.
- Acceptance criteria: Evidence labels output as scenario engine evidence, includes step ids, object refs, snapshot ids, matrix refs, rate-limit fallback support status, and avoids Antigravity/mobile/dashboard/simulation/baseline behavior claims.
- Verification method: Evidence export test or manual dry run.
- Dependencies: P2-T17, P2-T18.
- What not to do: Do not fabricate product screenshots or Antigravity traces.

### Task P2-T20

- Task ID: P2-T20
- Task name: Export scenario engine public API
- Purpose: Make engine and streams available to future packages.
- Files/directories involved: `packages/scenario/src/index.ts`.
- Exact action to perform: Export the public engine controls, playback helpers, stream registry, evidence export helper, and relevant types through the scenario package index.
- Acceptance criteria: Future phases can import engine functions from the package without reaching into private fixture files.
- Verification method: Typecheck and import smoke test.
- Dependencies: P2-T17 through P2-T19.
- What not to do: Do not export private mutable fixture internals as the public API.

### Task P2-T21

- Task ID: P2-T21
- Task name: Add scenario engine tests
- Purpose: Prove engine correctness before UI and agents depend on it.
- Files/directories involved: test files listed in Section 9.
- Exact action to perform: Add focused tests for timeline order, stream output, multi-source heat escalation, five-stream provenance, selector integration, deterministic replay, degraded injection, robustness injection, evidence linkage, synthetic safety, and no fake AgentRun success.
- Acceptance criteria: Tests cover every canonical main step, every secondary robustness id policy, required planned linkage beats, source enum boundaries, and selector-ready snapshots.
- Verification method: Scenario package test command.
- Dependencies: P2-T17 through P2-T20.
- What not to do: Do not reduce existing fixture validation coverage.

### Task P2-T22

- Task ID: P2-T22
- Task name: Update package scripts if needed
- Purpose: Make scenario engine verification easy for future agents.
- Files/directories involved: `packages/scenario/package.json`, root `package.json`, `package-lock.json`.
- Exact action to perform: Inspect Phase 0 package-manager metadata, then add or update only necessary scripts for scenario engine tests, typecheck, and optional evidence export if existing workspace scripts do not already cover them.
- Acceptance criteria: Scripts are narrow, use the active workspace manager, do not scaffold apps or run live APIs, and do not create or update `package-lock.json` unless npm is the active manager.
- Verification method: Run package scripts locally with the active workspace-manager equivalent.
- Dependencies: P2-T21.
- What not to do: Do not add app dev server scripts in this phase.

### Task P2-T23

- Task ID: P2-T23
- Task name: Update scenario package and root documentation
- Purpose: Explain how future agents use the scenario engine without overclaiming behavior.
- Files/directories involved: `packages/scenario/README.md`, `README.md`.
- Exact action to perform: Document deterministic engine usage, streams, controls, replay/captured provenance, degraded injection, secondary robustness injection, optional real-weather boundary, evidence export, and non-goals. Link `evidence/demo/phase2_scenario_engine_evidence.md` as blueprint Phase 2 scenario-engine evidence produced from `planning/phases/phase3.md`, not as previous `planning/phases/phase2.md` contract evidence.
- Acceptance criteria: Docs state no Antigravity, mobile UI, dashboard UI, simulation engine, or baseline algorithm was implemented in this phase, and replayed mobile verification is labeled backup/captured if documented.
- Verification method: Manual doc review.
- Dependencies: P2-T20, P2-T22.
- What not to do: Do not rewrite product scope or planning docs.

### Task P2-T24

- Task ID: P2-T24
- Task name: Update verification matrix conservatively
- Purpose: Record real scenario-engine evidence without marking later behavior complete.
- Files/directories involved: `planning/supporting/verification_matrix.md`.
- Exact action to perform: Update only rows related to deterministic mock streams, offline demo backbone, degraded-mode injection preparation, secondary robustness fixture injection, synthetic-data enforcement, selector-readiness evidence, and scenario evidence setup using allowed narrow statuses.
- Acceptance criteria: Matrix remains honest; statuses are limited to `scenario_engine_ready`, `mock_stream_ready`, `engine_evidence_ready`, `offline_backbone_ready`, or equivalent narrow labels; UI, Antigravity, simulation, baseline, final demo, VM-038, VM-040, and mobile rows remain planned unless genuinely implemented by earlier phases.
- Verification method: Manual matrix diff review.
- Dependencies: P2-T19, P2-T23.
- What not to do: Do not rewrite requirements or mark prototype complete.

### Task P2-T25

- Task ID: P2-T25
- Task name: Run final phase self-audit
- Purpose: Confirm implementation stayed inside Phase 2 boundaries.
- Files/directories involved: full repository diff.
- Exact action to perform: Run tests, typecheck with the active workspace manager, deterministic engine run, evidence export if available, git status, Phase 2 remediation dependency check, matrix diff review, and forbidden-file inspection.
- Acceptance criteria: Checks pass or skipped checks are explained; no unresolved Phase 2 P1 dependency blocks this phase; forbidden files are untouched; `planning/supporting/data_contracts.md` and planning docs remain unchanged; matrix updates use only allowed narrow statuses.
- Verification method: Verification tasks P2-V01 through P2-V13.
- Dependencies: P2-T24.
- What not to do: Do not stage or commit unless the user explicitly asks.

## 29. Step-by-step verification tasks

### Task P2-V01

- Task ID: P2-V01
- Task name: Verify source documents and dependencies
- Purpose: Confirm implementation used the approved planning stack and prior phase outputs.
- Files/directories involved: source documents, `packages/contracts/`, `packages/scenario/`, `evidence/`.
- Exact action to perform: Check that every required source document exists and that Phase 0 and Phase 1 outputs needed by this plan exist.
- Acceptance criteria: No required planning source or dependency is missing.
- Verification method: File existence checks.
- Dependencies: P2-T01.
- What not to do: Do not proceed by silently replacing missing prior outputs.

### Task P2-V02

- Task ID: P2-V02
- Task name: Verify canonical timeline order
- Purpose: Prove the main scenario progresses exactly as approved.
- Files/directories involved: `packages/scenario/src/engine/`, canonical step registry, engine tests.
- Exact action to perform: Run tests confirming `step_001_social_water` through `step_011_baseline_compare` execute in order and no unknown step id is accepted.
- Acceptance criteria: Timeline order test passes.
- Verification method: Scenario engine test command.
- Dependencies: P2-T17, P2-T21.
- What not to do: Do not allow aliases or convenience step ids.

### Task P2-V03

- Task ID: P2-V03
- Task name: Verify mock stream source boundaries
- Purpose: Ensure streams match approved data sources.
- Files/directories involved: `packages/scenario/src/streams/`, stream tests.
- Exact action to perform: Run tests confirming emitted stream sources use approved enum values and cover citizen/social, weather, traffic, field/utility, and vulnerability/drain-risk/resource inventory streams.
- Acceptance criteria: All stream source tests pass; no new source enum appears; `step_007_utility_clue` uses `utility_report`; `step_008_mobile_verification` uses `field_responder`; `step_006_heat_escalation` includes heat-index and vulnerability/resource refs under the same canonical step id.
- Verification method: Mock stream tests.
- Dependencies: P2-T07 through P2-T12, P2-T21.
- What not to do: Do not count `clinic_call` as a sixth top-level stream.

### Task P2-V04

- Task ID: P2-V04
- Task name: Verify heat clinic/call mapping
- Purpose: Protect the approved heat signal model.
- Files/directories involved: citizen/social stream and signal fixtures.
- Exact action to perform: Confirm `step_005_heat_signal` emits `source: citizen_social`, `sourceLabel: Synthetic clinic/call report`, and `payload.signalSubtype: clinic_call`.
- Acceptance criteria: Heat clinic/call mapping test passes.
- Verification method: Mock stream or synthetic safety test.
- Dependencies: P2-T07, P2-T21.
- What not to do: Do not add `emergency_call` or `clinic_call` to Signal Source Enum.

### Task P2-V05

- Task ID: P2-V05
- Task name: Verify deterministic replay
- Purpose: Prove repeated runs produce stable results.
- Files/directories involved: `packages/scenario/src/playback/`, deterministic playback tests.
- Exact action to perform: Run the same full timeline twice and compare step ids, emitted object ids, snapshot ids, evidence log refs, and replay provenance labels.
- Acceptance criteria: Replay output is stable; captured/replayed mobile verification is labeled as backup mobile verification and cannot appear as a live dashboard action.
- Verification method: Deterministic playback test.
- Dependencies: P2-T18, P2-T21.
- What not to do: Do not use wall-clock time or random values as proof.

### Task P2-V06

- Task ID: P2-V06
- Task name: Verify degraded traffic injection
- Purpose: Confirm primary degraded mode is explicit and traceable.
- Files/directories involved: `packages/scenario/src/engine/degraded-mode-injection.ts`, traffic stream, degraded-mode tests.
- Exact action to perform: Trigger `step_009_traffic_stale` and verify stale traffic, `DataQualityStatus`, `DegradedModeEvent`, cached fallback refs, field-report fallback refs where available, and fallback action refs appear.
- Acceptance criteria: Degraded-mode test passes and asserts `DataQualityStatus.status`, `confidenceImpactScore`, derived `sourceDataQualityScore`, `fallbackMode`, affected signal ids, user-visible message, `DegradedModeEvent.eventType`, and source-quality labeling.
- Verification method: Degraded-mode injection test.
- Dependencies: P2-T14, P2-T21.
- What not to do: Do not accept a banner-only degraded mode with no data-quality object refs.

### Task P2-V07

- Task ID: P2-V07
- Task name: Verify secondary robustness injections
- Purpose: Confirm robustness evidence is prepared beyond the main stale-traffic event.
- Files/directories involved: `packages/scenario/src/engine/robustness-injection.ts`, robustness tests.
- Exact action to perform: Trigger `step_r01_duplicate_social_downweight`, `step_r02_low_location_confidence`, and `step_r03_rate_limit_fallback` according to the support policy.
- Acceptance criteria: Duplicate and low-location-confidence checks pass; rate-limit fallback emits fixture-backed evidence or returns a deterministic documented unsupported result with no main-timeline mutation and no false claim.
- Verification method: Robustness injection tests and implementation summary.
- Dependencies: P2-T15, P2-T21.
- What not to do: Do not invent unsupported secondary fixtures.

### Task P2-V08

- Task ID: P2-V08
- Task name: Verify synthetic-data and privacy safety
- Purpose: Ensure mock streams introduce no unsafe data.
- Files/directories involved: all stream and engine outputs.
- Exact action to perform: Run synthetic safety tests and manually scan emitted text for real names, phone numbers, social handles, exact homes, patient data, or private locations.
- Acceptance criteria: All primary objects are synthetic and contain no prohibited personal data.
- Verification method: Synthetic safety test plus manual review.
- Dependencies: P2-T07 through P2-T17, P2-T21.
- What not to do: Do not use real social posts or real clinic details.

### Task P2-V09

- Task ID: P2-V09
- Task name: Verify AgentRun/AgentOutput non-fabrication
- Purpose: Ensure this phase prepares linkage without claiming Antigravity execution.
- Files/directories involved: engine event log, agent linkage projection, evidence export.
- Exact action to perform: Run tests confirming engine output contains no succeeded `AgentRun`, no invented raw Antigravity trace refs, no fake tool-call refs, no exported Antigravity trace claims, and required planned linkage beats are present or documented as Phase 2 blockers.
- Acceptance criteria: Evidence-linkage tests pass and cover signal fusion, initial classification, heat escalation, severity assessment, allocation decision, alert sequencing, verification task creation, mobile status/submission, recovery/reclassification, degraded fallback, simulation update, and baseline comparison.
- Verification method: Evidence-linkage test and manual export inspection.
- Dependencies: P2-T16, P2-T19, P2-T21.
- What not to do: Do not create fake run ids as if Antigravity executed.

### Task P2-V10

- Task ID: P2-V10
- Task name: Verify package typecheck and tests
- Purpose: Ensure future phases can safely import the engine.
- Files/directories involved: `packages/scenario/`, root workspace.
- Exact action to perform: Run the root or package typecheck and all scenario package tests with the active workspace manager.
- Acceptance criteria: Typecheck and tests pass.
- Verification method: Active workspace-manager equivalent of `typecheck` and package test command.
- Dependencies: P2-T21, P2-T22.
- What not to do: Do not skip typecheck because tests pass; do not introduce a second package manager.

### Task P2-V11

- Task ID: P2-V11
- Task name: Verify engine evidence manifest
- Purpose: Confirm implementation evidence exists and is honest.
- Files/directories involved: `evidence/demo/phase2_scenario_engine_evidence.md`, optional `evidence/traces/scenario_engine_sr_dg_demo_001.json`.
- Exact action to perform: Inspect evidence manifest and optional export for scenario step ids, object-ref coverage table, matrix refs, commands run, deterministic output summary, rate-limit fallback support status, replay provenance labels, and no Antigravity/mobile/dashboard claims.
- Acceptance criteria: Evidence is clearly labeled as scenario engine evidence produced from `planning/phases/phase3.md`, and the blueprint-phase-numbered filename cannot be confused with previous `planning/phases/phase2.md` contract evidence.
- Verification method: Manual file review.
- Dependencies: P2-T19, P2-T25.
- What not to do: Do not call the export an Antigravity trace.

### Task P2-V12

- Task ID: P2-V12
- Task name: Verify documentation and verification matrix scope
- Purpose: Confirm docs and matrix do not overclaim.
- Files/directories involved: `README.md`, `packages/scenario/README.md`, `planning/supporting/verification_matrix.md`.
- Exact action to perform: Review diffs and confirm updates are limited to deterministic engine, mock streams, offline demo backbone, degraded/robustness injection preparation, selector-readiness evidence, and current implementation status.
- Acceptance criteria: Matrix uses only narrow statuses such as `scenario_engine_ready`, `mock_stream_ready`, `engine_evidence_ready`, or `offline_backbone_ready`; no UI, Antigravity, simulation, baseline, final prototype, final demo, VM-038, VM-040, Phase 6/7, or mobile requirement is marked complete because of engine work.
- Verification method: Manual diff review.
- Dependencies: P2-T23, P2-T24.
- What not to do: Do not rewrite the matrix.

### Task P2-V13

- Task ID: P2-V13
- Task name: Verify forbidden-file and scope boundaries
- Purpose: Ensure the phase did not drift into later work.
- Files/directories involved: full repository diff.
- Exact action to perform: Run `git status --short`; inspect changed files; confirm no forbidden planning documents, UI files, Antigravity agent files, simulation engine files, baseline algorithm files, or second package-manager lockfiles were created; confirm `planning/phases/phase4.md` was not created, deleted, or modified by this implementation phase.
- Acceptance criteria: Changed files match Sections 9 and 10, active package manager was preserved, and no unresolved Phase 2 P1 blocker remains hidden.
- Verification method: Git status and manual diff inspection.
- Dependencies: P2-T25.
- What not to do: Do not explain away later-phase files as harmless helpers.

## 30. Manual review checklist

An auditor should confirm:

- The file created for this plan is `planning/phases/phase3.md`.
- It expands blueprint **Phase 2: Scenario engine and mock signal streams**.
- `planning/phases/phase4.md` and other later phase files were not created, deleted, or modified by this phase; pre-existing cleaned-stack phase files are allowed.
- Existing planning/support documents were not modified.
- Phase 2 dependency carry-forward status was checked and no unresolved Phase 2 P1 dependency blocks the engine.
- Scenario engine uses approved contracts and fixtures from the previous phase.
- If any `planning/phases/phase3.md` wording conflicts with `planning/supporting/data_contracts.md`, implementation stopped rather than overriding the contract.
- Main timeline step ids match exactly:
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
- Secondary robustness ids are supported:
  - `step_r01_duplicate_social_downweight`
  - `step_r02_low_location_confidence`
  - `step_r03_rate_limit_fallback`
- `step_r03_rate_limit_fallback` either emits fixture-backed evidence or returns a deterministic documented unsupported result with no false claim.
- All data remains synthetic except optional real weather marked auxiliary.
- Optional real weather does not affect primary demo determinism.
- Citizen/social, weather, traffic, field/utility, and vulnerability/resource streams exist.
- Five-stream provenance covers `vulnerability_profile`, `drain_risk_map`, and `resource_inventory` through signals or linked context refs.
- `step_006_heat_escalation` keeps one canonical step id while exposing heat-index and vulnerability/resource refs.
- `step_007_utility_clue` uses `utility_report`, and `step_008_mobile_verification` uses `field_responder`.
- `clinic_call` remains a citizen/social payload subtype.
- Water-main burst remains a competing hypothesis for the G-10 water incident.
- The engine does not perform Antigravity reasoning.
- The engine does not produce fake succeeded `AgentRun` records.
- Evidence exports are labeled scenario engine evidence, not Antigravity traces.
- Evidence exports include object-ref coverage by scenario step and are labeled as produced from `planning/phases/phase3.md`.
- Degraded-mode injection is explicit and linked to data-quality objects.
- Degraded-mode source quality uses `DataQualityStatus.confidenceImpactScore` and derived `sourceDataQualityScore` labels, not incident confidence labels.
- Mobile and dashboard feed needs are supported without implementing UI.
- Mobile/dashboard selectors from Phase 2 can consume required engine snapshots without divergent state copies.
- Replayed mobile verification is clearly labeled captured/replayed backup evidence.
- Tests cover deterministic order, streams, degraded mode, robustness, synthetic safety, replay, and evidence linkage.
- Documentation and verification matrix updates are conservative.

## 31. Definition of done

Phase 2 is done when:

- Deterministic scenario engine exists under `packages/scenario/`.
- Engine can start, advance, reset, replay, trigger degraded mode, trigger secondary robustness fixtures, and export engine evidence.
- All main canonical scenario steps execute in exact order.
- Secondary robustness fixtures are injectable explicitly.
- Mock signal streams cover the five approved practical streams.
- Five-stream coverage includes measurable source provenance for vulnerability/drain-risk/resource inventory context.
- `step_006_heat_escalation` emits heat-index and vulnerability/resource refs under the same canonical step id without invalid `ScenarioTimelineEvent.source` arrays.
- `step_005_heat_signal` is emitted as `citizen_social` with `payload.signalSubtype = clinic_call`.
- `step_007_utility_clue` uses `source: utility_report`, and `step_008_mobile_verification` uses `source: field_responder`.
- `step_009_traffic_stale` produces data-quality and degraded-mode refs.
- `step_009_traffic_stale` exposes `DataQualityStatus.status`, `confidenceImpactScore`, derived `sourceDataQualityScore`, `fallbackMode`, affected signal ids, user-visible message, `DegradedModeEvent.eventType`, cached traffic ref, and fallback action ref.
- `step_008_mobile_verification` is supported as controlled field responder injection/replay without mobile UI.
- Engine state is shared and scenario-bounded.
- Mobile/dashboard selectors from the previous phase can consume engine snapshots.
- Planned agent linkage coverage includes required future trace beats without fake succeeded runs, raw trace refs, or tool-call refs.
- Evidence export includes object-ref coverage by step and states whether `step_r03_rate_limit_fallback` was emitted or documented unsupported.
- All emitted data validates against shared contracts.
- All primary data remains synthetic.
- Optional real weather, if present, is disabled by default and auxiliary.
- Engine evidence is exported or documented without fake Antigravity claims.
- Tests and typecheck pass.
- `README.md`, `packages/scenario/README.md`, and `planning/supporting/verification_matrix.md` are updated narrowly and honestly.
- `planning/supporting/verification_matrix.md` uses only narrow scenario-engine/mock-stream statuses and does not mark UI, Antigravity, simulation, baseline, final prototype, final demo, VM-038, VM-040, or Phase 6/7 evidence complete.
- No forbidden planning docs are modified.
- No UI, Antigravity, simulation, baseline, or new phase file is created.

## 32. Do's

- Do keep the engine deterministic.
- Do use the shared contracts and fixtures from Phase 1.
- Do preserve exact scenario step ids.
- Do emit only approved signal sources.
- Do keep `step_006_heat_escalation` as one canonical step with multiple fixture-backed outputs.
- Do prove fifth-stream provenance for vulnerability/drain-risk/resource inventory context.
- Do keep the heat clinic/call signal as a citizen/social subtype.
- Do label all synthetic data.
- Do make degraded-mode injection explicit.
- Do prepare agent linkage hooks without faking agent runs.
- Do support future mobile verification as the causal recovery hook.
- Do label replayed mobile verification as captured/replayed backup evidence.
- Do support dashboard scenario controls without building the dashboard.
- Do run existing mobile/dashboard selectors against engine snapshots where Phase 2 implemented them.
- Do test reset and replay.
- Do update documentation and matrix conservatively.
- Do preserve the active package manager.
- Do keep this phase practical for a hackathon.

## 33. Don'ts

- Do not modify `planning/supporting/data_contracts.md` or other planning/support docs.
- Do not create `planning/phases/phase4.md`.
- Do not implement Antigravity agents.
- Do not create fake Antigravity traces.
- Do not create succeeded `AgentRun` records.
- Do not build mobile or dashboard screens.
- Do not implement simulation or baseline algorithms.
- Do not add new crisis types or signal sources.
- Do not add a `field_utility` source or split `step_006_heat_escalation` into non-canonical duplicate steps.
- Do not depend on live APIs.
- Do not scrape social media.
- Do not add real personal data.
- Do not make optional real weather drive the demo.
- Do not make the dashboard the source of truth.
- Do not allow water-main reclassification before accepted verification.
- Do not mark later product behavior complete in `planning/supporting/verification_matrix.md`.
- Do not create or update `package-lock.json` if a non-npm manager is active.

## 34. Risks and mitigations

| Risk | Impact | Detection signal | Mitigation |
| --- | --- | --- | --- |
| Phase numbering confusion | Agent implements Antigravity phase instead of engine phase | Agent files or prompts appear in this phase | Use task ids `P2-*` and preserve blueprint Phase 2 title in `planning/phases/phase3.md` |
| Contract drift | Later mobile/dashboard/agents cannot share state | Engine invents fields or step ids | Validate every engine output against contract package |
| Fake agent evidence | Judges or auditors distrust traces | Succeeded `AgentRun` or Antigravity trace appears | Allow only planned/pending linkage refs |
| Non-deterministic demo | Recording fails or state changes between takes | Tests produce different snapshots | Use fixture time and deterministic playback tests |
| Optional real weather destabilizes story | Weather does not match scripted rain/heat sequence | Network/API failure changes output | Disable auxiliary mode by default and never override mock weather |
| Mobile centrality weakens | Future dashboard can replay recovery without mobile | Engine exposes dashboard-only verification action as primary | Label replay as backup and preserve mobile verification hook |
| Degraded mode is shallow | Robustness evidence looks like a banner only | No `DataQualityStatus` or fallback refs | Test degraded injection object links |
| Heat becomes cosmetic | Multi-crisis trade-off weakens | Heat stream lacks vulnerability/resource refs | Emit heat escalation plus resource inventory refs |
| Social data safety issue | Privacy/safety trust damaged | Real names, handles, or phone numbers appear | Run synthetic safety tests and manual scan |
| Overbuilding engine | Hackathon time lost | Engine grows into full event bus/product backend | Keep package-local controls and no UI/server requirement |
| Matrix overclaiming | Cross-phase audit distrusts evidence status | VM-038, VM-040, or later UI/agent/simulation rows marked complete | Use only narrow scenario-engine/mock-stream statuses |
| Package-manager drift | Future installs and tests become unreliable | Second lockfile or wrong manager appears | Inspect Phase 0 manager metadata and preserve the active manager |

## 35. Handoff notes for Phase 4 planner

The next phase-plan artifact will likely be `planning/phases/phase4.md`, but it should preserve the blueprint's next exact phase name:

**Phase 3: Antigravity agent orchestration and trace timeline**

Phase 4 planner should assume this phase provides:

- Deterministic scenario engine.
- Mock signal streams.
- Step-by-step state snapshots.
- Degraded-mode and secondary robustness injection.
- Engine evidence logs.
- Object-ref coverage by canonical scenario step.
- Planned `AgentRun`/`AgentOutput`/expected trace linkage refs without fake execution.
- Selector-ready snapshots for mobile and dashboard view-model selectors.
- Replay/captured provenance labels for backup mobile verification.

The next planner should focus on:

- Six Antigravity agent responsibilities.
- Agent inputs from engine events and snapshots.
- Agent outputs linked to contract objects.
- Structured trace timeline.
- Observe/reason/decide/act/evaluate/adapt coverage.
- State update boundaries.
- Tool/action refs or explicit no-tool-call reasons.
- Converting planned/pending linkage refs into real or captured `AgentRun`, `AgentOutput`, and `AgentTraceEvent` records only when real Antigravity execution or captured replay evidence exists.
- No fake traces and no UI implementation unless the later phase explicitly owns it.

The next planner must not:

- Redefine scenario steps.
- Redefine data contracts.
- Move mock stream emission into agents.
- Let agents depend on live APIs for primary demo.
- Treat scenario engine evidence as Antigravity evidence.
- Treat planned linkage refs as succeeded Antigravity runs.
- Change the scenario engine timeline or stream definitions to compensate for missing agent planning.
- Create mobile or dashboard UI plans unless the blueprint sequence has changed by explicit user instruction.

## 36. Handoff notes for Phase 3 implementation agent

You are implementing `planning/phases/phase3.md`, which expands blueprint Phase 2.

Before editing:

- Read every source document in Section 4.
- Confirm Phase 0 setup and Phase 1 contracts/static fixtures exist.
- Confirm Phase 2 dependency carry-forward status and stop if any unresolved Phase 2 P1 dependency blocks engine implementation.
- Inspect and preserve the active Phase 0 package manager.
- Record starting `git status --short`.
- Confirm `planning/supporting/data_contracts.md` is unchanged and remains source of truth.
- Stop if `planning/phases/phase3.md` conflicts with `planning/supporting/data_contracts.md` on schema names, enum values, ids, score bands, validation rules, fixture requirements, or canonical step ids.
- Confirm `planning/phases/phase3.md` is the active plan.

While editing:

- Create only files listed in Section 9 unless an existing repo pattern requires a narrow equivalent.
- Modify only files listed in Section 10.
- Keep implementation inside `packages/scenario/` except allowed docs, package metadata, evidence, and matrix updates.
- Use existing validators and fixtures.
- Keep evidence labels honest.
- Keep matrix updates within the allowed narrow scenario-engine/mock-stream statuses.
- Label replay/captured evidence explicitly and preserve mobile verification as the final product's causal hook.
- Preserve user changes.

Before final response:

- Run all feasible verification tasks in Section 29.
- Report exact commands run.
- Report files created and modified.
- Report skipped checks and why.
- Report Phase 2 dependency carry-forward status.
- Report package-manager preservation status.
- Report whether `step_r03_rate_limit_fallback` emitted evidence or returned a documented unsupported result.
- State clearly that no Antigravity agents, mobile UI, dashboard UI, simulation engine, or baseline algorithm were implemented.

## 37. Handoff notes for Phase 3 auditor

Audit this phase against:

- `planning/phases/phase3.md`
- `planning/supporting/data_contracts.md`
- `planning/phases/phase2.md`
- optional coordinator-supplied carry-forward notes, if explicitly provided
- `planning/supporting/architecture.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/verification_matrix.md`
- Actual file tree after implementation
- Scenario engine tests and typecheck output
- Engine evidence export
- Verification matrix diff
- Phase 2 dependency carry-forward evidence
- Active package-manager preservation
- Git diff

Audit priorities:

- Phase numbering and title are handled correctly.
- Scenario engine is deterministic and scenario-bounded.
- Mock streams use approved sources and fixtures.
- Canonical step ids are exact and complete.
- `step_006_heat_escalation` remains one canonical step with heat-index and vulnerability/resource refs.
- Fifth-stream provenance is measurable for vulnerability/drain-risk/resource inventory.
- `step_007_utility_clue` and `step_008_mobile_verification` use exact contract source enums.
- Secondary robustness injections exist.
- Degraded traffic injection creates real data-quality/fallback refs.
- Degraded traffic uses source-quality fields and derived `sourceDataQualityScore` correctly.
- Optional real weather is auxiliary or absent.
- Mobile/dashboard feed needs are supported without UI files.
- Agent linkage is prepared without fake execution.
- Planned linkage covers required future trace beats.
- Replay/captured mobile verification is labeled as backup evidence.
- Evidence exports are not mislabeled as Antigravity traces.
- Verification matrix updates use only narrow engine/mock-stream statuses.
- Documentation and matrix updates are honest.
- No planning/support docs were modified.
- `planning/phases/phase4.md` was not created, deleted, or modified by this phase; pre-existing cleaned-stack phase files are allowed.
- No UI, Antigravity, simulation, or baseline behavior slipped into this phase.

Auditor pass condition:

- Phase 2 can be accepted only if future Antigravity orchestration can consume stable deterministic engine outputs without changing the scenario timeline, data contracts, or mock stream definitions.
