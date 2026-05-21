# Phase 3: Antigravity agent orchestration and trace timeline

This `planning/phases/phase4.md` artifact is the fourth phase-plan file in the repository, but it expands the blueprint's exact next phase name: **Phase 3: Antigravity agent orchestration and trace timeline**.

Active planning paths: use `context.md`, `planning/blueprint.md`, this assigned file under `planning/phases/`, and relevant support docs under `planning/supporting/`. Root-level planning doc names are not active execution targets. Do not create duplicate root-level planning files to satisfy missing-path checks. Do not read `planning/mastermind.md`, archived source files, or archived audit/remediation files during execution; any carry-forward constraints must be present in this active plan or in explicit coordinator notes.

Cleaned-stack phase-file rule: all phase plans already exist in `planning/phases/`. Forbidden next-phase checks in this file are based on starting file inventory and git diff, not file existence. Pre-existing cleaned-stack phase files are allowed; this implementation phase must not create, delete, or modify later phase files unless the user explicitly requests plan remediation.

## 1. Phase title

**Phase 3: Antigravity agent orchestration and trace timeline**

## 2. Phase goal

Implement the DrainGuard CIRO Antigravity orchestration layer for the approved six-agent workflow, producing contract-valid `AgentRun`, `AgentOutput`, `AgentTraceEvent`, and action-ledger linkage records for the deterministic scenario.

At the end of this phase, later mobile, dashboard, simulation, baseline, documentation, and demo phases must be able to consume a judge-readable evidence timeline that proves observe, reason, decide, act, evaluate, and adapt behavior without redefining scenario steps, data contracts, agent roles, or trace fields.

## 3. Why this phase matters

DrainGuard CIRO wins or loses credibility on whether it looks agentic rather than scripted. The scenario engine can emit signals, but the hackathon requires Google Antigravity to coordinate multi-agent crisis detection, signal fusion, severity analysis, resource allocation, stakeholder communication, action simulation, recovery, and robustness evidence.

This phase turns stable scenario inputs into traceable agent decisions. It is the bridge from "the demo has data" to "the system observed uncertainty, reasoned over conflicting evidence, decided what to do, acted through simulated operational outputs, evaluated outcomes, and adapted after mobile verification and degraded data."

This phase also protects downstream UI work. The mobile responder app and dashboard must not invent their own explanation trails. They should render evidence from canonical `AgentRun`, `AgentOutput`, `AgentTraceEvent`, and `ActionLedgerEntry` records produced or linked by this phase.

## 4. Source documents to follow

The implementation agent must read these files before executing this phase:

- `context.md`
- `planning/blueprint.md`
- `planning/phases/phase1.md`
- `planning/phases/phase2.md`
- `planning/phases/phase3.md`
- `planning/phases/phase4.md`
- `planning/supporting/architecture.md`
- `planning/supporting/data_contracts.md`
- `planning/supporting/visual_design.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/verification_matrix.md`
- Optional coordinator-supplied carry-forward notes, if explicitly provided.

Authoritative priority for this phase:

1. `planning/supporting/data_contracts.md` for schema fields, enum values, id prefixes, canonical scenario step ids, validation rules, evidence logging rules, and relationship chains.
2. `planning/blueprint.md` for exact phase name, six approved agents, Antigravity trace acceptance gate, simulation/baseline ownership rule, action ledger requirements, and phase sequencing.
3. `planning/supporting/architecture.md` for orchestration boundaries, state-update ownership, agent responsibilities, action ledger lifecycle, degraded mode, simulation, and baseline ownership.
4. `planning/phases/phase3.md` for scenario-engine outputs, handoff constraints, planned agent linkage refs, and no-fake-trace guardrails.
5. `planning/supporting/demo_plan.md` for required trace moments and demo timing from `step_001_social_water` through `step_011_baseline_compare`.
6. `planning/supporting/verification_matrix.md` for evidence rows VM-002, VM-003, VM-005 through VM-023, VM-030 through VM-034, and VM-040.
7. `context.md` for locked choices: six focused agents, weighted confidence, composite severity, mobile-first verification, scenario-bounded dashboard, and synthetic-data safety.
8. `planning/supporting/visual_design.md` for later mobile/dashboard evidence feed requirements without implementing UI.
9. Optional coordinator-supplied carry-forward notes only if they are explicitly provided for this task.

## 5. Inputs

Required planning inputs:

- Approved six Antigravity roles: Signal Fusion; Classification and Confidence; Severity and Evolution; Resource Allocation; Communication and Alert Sequencing; Verification, Recovery, and Robustness.
- Canonical scenario step ids: `step_001_social_water` through `step_011_baseline_compare`, plus `step_r01_duplicate_social_downweight`, `step_r02_low_location_confidence`, and `step_r03_rate_limit_fallback`.
- Required trace event kinds: `observe`, `reason`, `decide`, `act`, `evaluate`, and `adapt`.
- Required agent output types: `signal_fusion`, `classification`, `severity`, `allocation`, `alert_sequence`, `verification_task`, `recovery`, `degraded_mode`, `simulation`, and `baseline`.
- Approved provenance labels: `antigravity_generated`, `captured_replay`, `deterministic_helper`, `static_fixture`, and `human_demo_control` where allowed by the relevant contract.
- Required evidence paths: `evidence/traces/`, `evidence/screenshots/`, `evidence/demo/`, `README.md`, and `planning/supporting/verification_matrix.md`.
- Resolved Signal Fusion contract: `planning/supporting/data_contracts.md` defines `AgentOutput.outputType = signal_fusion`, owned by the Signal Fusion Agent. Phase 4 implementation must use this exact output type for Signal Fusion outputs, must not invent alternatives, and must fail validation if Signal Fusion output uses any non-contract or other-agent output type.

Required execution inputs from previous implemented phases:

- Phase 1 artifact implementation, expanding blueprint Phase 0, must have created workspace setup, package structure, README skeleton, and evidence directories.
- Phase 2 artifact implementation, expanding blueprint Phase 1, must have created executable shared contracts, validators, static fixtures, canonical scenario step registry, and static planned agent linkage records.
- Phase 3 artifact implementation, expanding blueprint Phase 2, must have created deterministic scenario engine outputs, mock signal stream emitters, engine snapshots, degraded-mode injection, secondary robustness injection, and scenario-engine evidence logs.
- `packages/contracts/` must export schemas, enums, object refs, validators, and contract types for all objects this phase produces or links.
- `packages/scenario/` must export deterministic scenario engine controls, snapshots, fixture refs, and planned agent linkage refs.
- No implementation dependency may require live social, traffic, weather, utility, or emergency APIs for the primary scenario.

Blocking input rules:

- If prior setup, contract, fixture, or scenario-engine artifacts do not exist, stop and report the missing dependency. Do not silently recreate prior phase work inside this phase.
- If Phase 3 dependency constraints incorporated in `planning/phases/phase3.md` or implemented outputs are unresolved and affect scenario refs, planned linkage, replay labels, degraded-mode data quality, selector readiness, or matrix discipline, stop before building agent orchestration. Optional coordinator-supplied carry-forward notes may add blockers only when explicitly provided.
- If `AgentRun`, `AgentOutput`, `AgentTraceEvent`, or `ActionLedgerEntry` exported schemas differ from `planning/supporting/data_contracts.md`, stop and report a required clarification. Do not edit `planning/supporting/data_contracts.md`.
- Signal Fusion trace rows that use `agentOutputIds` must point to contract-valid `AgentOutput` records with `outputType: "signal_fusion"` and an `AgentRun` whose `agentName` is `signal_fusion`. Do not edit `planning/supporting/data_contracts.md` inside this phase.
- If no live Antigravity execution path or real captured Antigravity replay evidence is available, implementation may build the orchestration code and tests, but it must not mark Antigravity evidence complete or create succeeded evidence rows that imply real Antigravity execution occurred.
- Before Phase 5/6 final UI evidence rendering, this phase must produce at least one real or captured Antigravity trace set showing signal fusion, classification or severity, allocation or recovery, and degraded-mode reasoning. If live/captured Antigravity evidence remains blocked after Phase 4 implementation, pause for user approval before proceeding to final judging evidence that depends on Antigravity claims. Any approved reduced-evidence path must be recorded in `evidence/demo/reduced_evidence_approval.md` with approval date, approved limitation, affected VM rows, allowed README/demo wording, fallback artifact paths, why full evidence was blocked, and whether submission is still recommended.

## 6. Outputs

Phase outputs:

- `packages/agents/` implementation for the six approved agent roles and orchestration flow.
- Antigravity adapter boundary that supports live Antigravity execution when available and captured replay of real Antigravity runs when live execution is unavailable.
- Agent orchestration that consumes scenario-engine events and snapshots without owning signal streams or scenario timing.
- Contract-valid `AgentRun` records for each agent run or captured replay used as evidence.
- Contract-valid `AgentOutput` records linked to state delta refs, action ledger ids, trace event ids, tool/action refs, or explicit no-tool-call reasons, including Signal Fusion outputs that use the approved `signal_fusion` output type.
- Contract-valid `AgentTraceEvent` records covering observe, reason, decide, act, evaluate, and adapt moments.
- Action ledger linkage from agent decisions to `ActionLedgerEntry` records using exact contract action types and exact contract statuses where applicable.
- Evidence timeline export that is clearly labeled as Antigravity trace evidence only when backed by live or captured Antigravity run data.
- Agent evidence feed selectors for future mobile and dashboard phases, using canonical object refs rather than new UI-specific business state.
- Tests for role coverage, step coverage, trace relationship integrity, no fake traces, no invalid no-tool-call loopholes, simulation/baseline ownership links, and scenario-bounded behavior.
- Evidence manifest under `evidence/demo/` documenting what was implemented, which commands ran, what trace exports exist, and whether evidence is live, captured replay, test-only, or blocked.
- Conservative `planning/supporting/verification_matrix.md` update for real agent orchestration evidence only.

Outputs this phase must not produce:

- Mobile responder UI.
- Dashboard UI.
- New scenario steps or stream sources.
- New crisis types or agent roles.
- Full Phase 6 simulation or baseline metric engine.
- Fake Antigravity traces, fake raw trace refs, fake screenshots, or fake recordings.
- Real public alert sending, real dispatching, real social media scraping, or real personal-data collection.
- `planning/phases/phase5.md` or any other phase file.

## 7. Non-goals

This phase must not:

- Modify archived/historical source files or active planning documents except the exact active file this phase explicitly permits for evidence updates.
- Redefine canonical scenario step ids, schemas, enum values, score thresholds, provenance labels, or trace event kinds.
- Add agent roles beyond the six locked DrainGuard workflow agents.
- Move scenario step advancement, stream emission, or mock signal generation into the agent package.
- Let deterministic helper calculations own interpretation, fairness explanation, assumption review, or evidence linkage.
- Present `AgentTraceEvent` rows as Antigravity evidence unless they link to real live or captured Antigravity run evidence.
- Use `noToolCallReason` to hide missing action/tool refs for state-changing Antigravity outputs.
- Build mobile or dashboard screens.
- Make dashboard replay controls replace the mobile verification story.
- Expand the product into a citywide crisis platform.

## 8. Dependencies from Phase 1, Phase 2, and Phase 3

This repository's phase-file numbering intentionally differs from blueprint phase numbering:

- `planning/phases/phase1.md` expands blueprint Phase 0: Project setup and evidence discipline.
- `planning/phases/phase2.md` expands blueprint Phase 1: Scenario model and shared contract implementation planning using the approved `planning/supporting/data_contracts.md`.
- `planning/phases/phase3.md` expands blueprint Phase 2: Scenario engine and mock signal streams.
- This file, `planning/phases/phase4.md`, expands blueprint Phase 3: Antigravity agent orchestration and trace timeline.

Hard dependencies from Phase 1 implementation:

- Workspace package setup exists.
- `apps/`, `packages/`, and `evidence/` directories exist.
- `packages/agents/` exists at least as a documented package shell.
- `README.md`, `.gitignore`, `.env.example`, evidence READMEs, and `evidence/demo/phase0_setup_evidence.md` exist.
- Evidence folders contain fake-evidence guardrails.

Hard dependencies from Phase 2 implementation:

- `packages/contracts/` exports `AgentRun`, `AgentOutput`, `AgentTraceEvent`, `ActionLedgerEntry`, scenario, signal, incident, classification, severity, allocation, communication, verification, degraded-mode, simulation, baseline, dashboard, and mobile view model schemas.
- Contract validation rejects invalid ids, missing required fields, non-UTC timestamps, out-of-range scores, invalid enum values, unsafe synthetic-data labels, and relationship drift.
- `packages/scenario/` exports static fixtures and refs for signals, incidents, classifications, severity, allocations, communications, verification, degraded/data-quality, simulation/baseline examples, action ledger, and planned agent evidence.
- Planned agent linkage coverage exists for signal fusion, initial classification, heat escalation, severity assessment, allocation decision, alert sequencing, verification task creation, mobile status/submission, recovery/reclassification, degraded traffic fallback, simulation update, and baseline comparison.

Hard dependencies from Phase 3 implementation:

- Scenario engine can start, advance, reset, and replay the canonical scenario deterministically.
- Engine emits normalized mock stream events for the approved five practical streams.
- Engine exposes snapshots and object refs for every main scenario step.
- Engine supports deterministic degraded traffic injection at `step_009_traffic_stale`.
- Engine supports secondary robustness injection for duplicate social downweight and low-location-confidence evidence, with optional rate-limit fallback if fixture support exists.
- Engine evidence is labeled as scenario engine evidence, not Antigravity trace evidence.
- Engine does not create succeeded `AgentRun` records or fake raw/captured Antigravity trace refs.

Phase 3 carry-forward gate:

- Confirm Phase 3 dependency constraints are closed or implemented equivalently before using Phase 3 outputs.
- Stop if unresolved Phase 3 P1 findings affect object refs, planned agent linkage, degraded-mode fixture data, replay/captured labels, selector readiness, or matrix status discipline.

Blocking conditions:

- Stop if prior phases are not implemented.
- Stop if Phase 3 dependency carry-forward status cannot be verified for dependencies used by this phase.
- Stop if Phase 3 engine exports do not expose enough object refs for `AgentRun`, `AgentOutput`, and `AgentTraceEvent` linkage.
- Stop if implementation would require editing `planning/supporting/data_contracts.md` or changing the approved scenario step table. For Signal Fusion `AgentOutput` linkage, use the approved `signal_fusion` output type from `planning/supporting/data_contracts.md` and fail validation on any local workaround or substitute output type.

## 9. Files/directories expected to be created

These files are expected during Phase 4 implementation, not during this planning task.

Expected directories:

- `packages/agents/src/`
- `packages/agents/src/adapters/`
- `packages/agents/src/orchestration/`
- `packages/agents/src/roles/`
- `packages/agents/src/trace/`
- `packages/agents/src/ledger/`
- `packages/agents/src/evidence/`
- `packages/agents/src/simulation/`
- `packages/agents/src/__tests__/`
- `packages/agents/src/__tests__/fixtures/`

Expected package files:

- `packages/agents/package.json`
- `packages/agents/tsconfig.json`
- `packages/agents/src/index.ts`

Expected adapter files:

- `packages/agents/src/adapters/antigravity-executor.ts`
- `packages/agents/src/adapters/captured-replay-executor.ts`
- `packages/agents/src/adapters/test-only-executor.ts`
- `packages/agents/src/adapters/executor-types.ts`

Expected orchestration files:

- `packages/agents/src/orchestration/agent-orchestrator.ts`
- `packages/agents/src/orchestration/agent-step-plan.ts`
- `packages/agents/src/orchestration/agent-state-router.ts`
- `packages/agents/src/orchestration/provenance-policy.ts`
- `packages/agents/src/orchestration/scenario-snapshot-reader.ts`

Expected role files:

- `packages/agents/src/roles/signal-fusion-agent.ts`
- `packages/agents/src/roles/classification-confidence-agent.ts`
- `packages/agents/src/roles/severity-evolution-agent.ts`
- `packages/agents/src/roles/resource-allocation-agent.ts`
- `packages/agents/src/roles/communication-alert-sequencing-agent.ts`
- `packages/agents/src/roles/verification-recovery-robustness-agent.ts`

Expected trace files:

- `packages/agents/src/trace/agent-run-builder.ts`
- `packages/agents/src/trace/agent-output-builder.ts`
- `packages/agents/src/trace/trace-event-builder.ts`
- `packages/agents/src/trace/trace-timeline.ts`
- `packages/agents/src/trace/trace-export.ts`
- `packages/agents/src/trace/tool-call-policy.ts`
- `packages/agents/src/trace/no-tool-call-policy.ts`
- `packages/agents/src/trace/trace-validation.ts`

Expected ledger/evidence files:

- `packages/agents/src/ledger/action-ledger-linker.ts`
- `packages/agents/src/evidence/evidence-feed-selectors.ts`
- `packages/agents/src/evidence/phase3-agent-evidence-manifest-builder.ts`

Expected simulation/baseline ownership files:

- `packages/agents/src/simulation/simulation-ownership.ts`
- `packages/agents/src/simulation/baseline-ownership.ts`

Expected tests:

- `packages/agents/src/__tests__/agent-role-coverage.test.ts`
- `packages/agents/src/__tests__/agent-orchestrator.test.ts`
- `packages/agents/src/__tests__/trace-linkage.test.ts`
- `packages/agents/src/__tests__/signal-fusion-contract-gate.test.ts`
- `packages/agents/src/__tests__/raw-trace-ref-policy.test.ts`
- `packages/agents/src/__tests__/tool-call-policy.test.ts`
- `packages/agents/src/__tests__/no-fake-trace-evidence.test.ts`
- `packages/agents/src/__tests__/action-ledger-linkage.test.ts`
- `packages/agents/src/__tests__/verification-quality-gate.test.ts`
- `packages/agents/src/__tests__/matrix-honesty.test.ts`
- `packages/agents/src/__tests__/simulation-baseline-ownership.test.ts`
- `packages/agents/src/__tests__/multi-crisis-reasoning.test.ts`
- `packages/agents/src/__tests__/recovery-reasoning.test.ts`
- `packages/agents/src/__tests__/degraded-mode-reasoning.test.ts`
- `packages/agents/src/__tests__/evidence-feed-selectors.test.ts`

Expected evidence artifacts after implementation verification:

- `evidence/demo/phase3_agent_orchestration_evidence.md`
- `evidence/traces/antigravity_trace_sr_dg_demo_001.json` only when backed by live or captured Antigravity run evidence.

## 10. Files expected to be modified

Existing files the implementation agent for this `planning/phases/phase4.md` artifact may modify:

- `packages/agents/README.md`
- `packages/agents/package.json`
- `packages/agents/src/index.ts`
- `package.json`
- `package-lock.json` only if npm is the active package manager and dependency/script updates require it
- `README.md`
- `planning/supporting/verification_matrix.md`

Conditional existing files the implementation agent may modify only if Phase 3 exports are insufficient and the change is a narrow export/documentation change:

- `packages/scenario/src/index.ts`
- `packages/scenario/README.md`
- `packages/scenario/package.json`

Modification rules:

- `packages/agents/README.md`: document role responsibilities, executor modes, evidence labels, trace export behavior, and no-fake-trace guardrails.
- `packages/agents/package.json`: add package scripts and dependencies only for agent orchestration tests and export helpers.
- `packages/agents/src/index.ts`: export orchestration, role, trace, ledger, evidence feed, and ownership helpers.
- `package.json`: add root scripts only for this package's tests or evidence export.
- `README.md`: update current implementation status and Antigravity orchestration usage only; do not claim mobile/dashboard/simulation/baseline completion.
- `planning/supporting/verification_matrix.md`: update only rows whose evidence is genuinely improved by agent orchestration or real/captured Antigravity traces; do not mark UI, final demo, or Phase 6 metric behavior complete.
- `packages/scenario/*`: only expose already-existing engine outputs or document consumption; do not move agent logic into scenario code.

Existing files that must not be modified:

- `context.md`
- `planning/blueprint.md`
- `planning/supporting/architecture.md`
- `planning/supporting/visual_design.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/data_contracts.md`
- `planning/phases/phase1.md`
- `planning/phases/phase2.md`
- optional coordinator-supplied carry-forward notes, if explicitly provided
- `planning/phases/phase3.md`
- `planning/phases/phase4.md` after implementation begins, unless the user explicitly asks for plan remediation.

## 11. Agent orchestration requirements

LLM-backed execution requirement:

- The real evidence path for this phase must use Google Antigravity / Gemini-backed LLM agent calls, or a captured replay of a real prior Google Antigravity / Gemini-backed run.
- The `antigravity-executor` must be designed as the production evidence adapter. It may wrap the concrete Antigravity/Gemini API, CLI, SDK, or exported run interface chosen during implementation, but it must not return hardcoded role outputs and call them agent evidence.
- The `captured-replay-executor` may replay only artifacts captured from real LLM-backed Antigravity/Gemini runs. It must preserve source run ids, trace refs, tool/action refs where available, and captured-replay labeling.
- The `test-only-executor` may support unit tests and local validation only. Its outputs must be rejected by trace export, README evidence, final screenshots, final demo narration, and verification-matrix completion claims.
- If live Antigravity/Gemini execution and real captured replay are both unavailable, this phase may implement code and tests, but Antigravity evidence remains blocked until the user approves a reduced-evidence path in `evidence/demo/reduced_evidence_approval.md`.

The orchestration layer must:

- Consume deterministic scenario-engine snapshots and object refs.
- Never emit mock signal streams itself.
- Run only the six approved agents.
- Map each canonical scenario step to one or more required agent roles.
- Produce `AgentRun`, `AgentOutput`, and `AgentTraceEvent` records through shared contract validators.
- Preserve step ids and scenario run ids from the scenario engine.
- Route state-changing outputs through the state-update boundary or state router; agent outputs are evidence and proposals, not a second state store.
- Link visible state changes to trace events and action ledger entries where applicable.
- Support live Antigravity mode and captured replay mode with clear provenance labels.
- Support test-only executor mode for automated tests, with test-only outputs kept out of `evidence/traces/`.
- Fail closed when a state-changing Antigravity-generated or captured-replay output lacks tool/action refs. `noToolCallReason` is valid only for non-state-changing observe, reason, or evaluate records.
- Export a trace timeline only when every row validates and every Antigravity evidence row links to a real live or captured run reference.
- Stop export if Signal Fusion trace rows lack contract-valid `agentOutputIds` pointing to approved `signal_fusion` AgentOutputs.

Minimum step-to-agent coverage:

- `step_001_social_water`: Signal Fusion observe.
- `step_002_social_cluster`: Signal Fusion observe/evaluate duplicate and mention velocity context.
- `step_003_rainfall_support`: Classification reason/decide for probable flood while preserving water-main as competing hypothesis.
- `step_004_traffic_spike`: Severity reason/evaluate severity and side-effect risk.
- `step_005_heat_signal`: Signal Fusion observe and Classification reason for early possible heat signal.
- `step_006_heat_escalation`: Severity decide and Resource Allocation decide for multi-crisis trade-off.
- `step_007_utility_clue`: Classification reason, Communication act, and Verification act for utility clue, alert draft, and mobile task creation.
- `step_008_mobile_verification`: Verification adapt, Classification adapt, Resource Allocation adapt, Communication adapt, and action-ledger update.
- `step_009_traffic_stale`: Verification/Robustness evaluate and Communication/Allocation conservative fallback reasoning where state changes are affected.
- `step_010_simulation_update`: Severity or Resource Allocation evaluate `simulation` AgentOutput ownership and assumption review.
- `step_011_baseline_compare`: Verification/Recovery/Robustness evaluate `baseline` AgentOutput ownership and fairness explanation.
- `step_r01_duplicate_social_downweight`: Signal Fusion evaluate duplicate/downweight reasoning.
- `step_r02_low_location_confidence`: Signal Fusion or Verification evaluate confidence cap or verification/escalation reasoning.
- `step_r03_rate_limit_fallback`: Verification/Robustness evaluate cached/manual fallback if fixture support exists.

## 12. Agent role requirements

Only these six role names may appear in `AgentRun.agentName`, contract-valid `AgentOutput.agentName` where that role owns an allowed output type, and `AgentTraceEvent.agentName`:

- `signal_fusion`
- `classification_confidence`
- `severity_evolution`
- `resource_allocation`
- `communication_alerting`
- `verification_recovery_robustness`

Each role implementation must define:

- Observed input refs.
- Reasoning responsibilities.
- Allowed output types.
- Allowed state delta refs.
- Required trace event kinds.
- Allowed action ledger action types.
- When tool/action refs are required.
- When no-tool-call reasons are allowed.
- Which scenario steps it owns.
- Which verification matrix rows it helps prove.

Role implementations must not:

- Create new agent names.
- Return free-form objects outside shared contracts.
- Own scenario timing.
- Own deterministic metric arithmetic unless the output is labeled as deterministic helper calculation and linked to an Antigravity review.
- Claim a state change without a trace event.

## 13. Signal Fusion Agent requirements

The Signal Fusion Agent must:

- Observe scenario signals, source credibility, freshness, location confidence, duplicate flags, mention velocity, suspicion flags, and data-quality state.
- Produce `AgentOutput` records with `outputType: "signal_fusion"` for clustering, incident-candidate refs, duplicate/downweight decisions, low-location-confidence reasoning, and linked data-quality state.
- Produce `AgentTraceEvent` rows for clustering and evidence quality, including `observe` and `evaluate` where applicable, and link `agentOutputIds` to contract-valid `signal_fusion` outputs.
- Link `outputObjectRefs` and `stateDeltaRefs` only to existing `Signal`, `SignalCluster`, detected/candidate `Incident`, and `DataQualityStatus` refs allowed by `planning/supporting/data_contracts.md`.
- Do not use `classification`, `severity`, `allocation`, `alert_sequence`, `verification_task`, `recovery`, `degraded_mode`, `simulation`, or `baseline` as a substitute Signal Fusion output type.
- Fail validation if Signal Fusion emits any non-contract output type, any other agent's output type, or a `signal_fusion` output whose refs exceed the narrow allowed contract scope.
- Explain duplicate/downweighted social signals using `step_r01_duplicate_social_downweight`.
- Explain low-location-confidence limits using `step_r02_low_location_confidence`.
- Keep `clinic_call` as `payload.signalSubtype = clinic_call` under `citizen_social`; never convert it into a new top-level source.

Acceptance behavior:

- Signal fusion trace rows cite input signal ids.
- `step_002_social_cluster` creates or references a clustered signal set.
- Duplicate and low-confidence examples reduce confidence or trigger verification/escalation reasoning instead of inflating certainty.
- No signal fusion trace row claims classification, allocation, alerting, or recovery ownership.
- Signal Fusion trace rows use non-empty `agentOutputIds` that point to valid `signal_fusion` outputs when exported; fake or decorative trace rows remain forbidden.

## 14. Classification Agent requirements

The Classification and Confidence Agent must:

- Maintain flood and water-main hypotheses for the same `inc_g10_water_001` incident until accepted verification changes confidence.
- Treat heat emergency classification as compact but real once heat index and synthetic vulnerability corroborate the early clinic/call signal.
- Use weighted evidence factors from `context.md` DG-D010 and score bands from `planning/supporting/data_contracts.md`.
- Produce `classification` AgentOutputs for initial classification, utility clue update, and post-mobile-verification recovery.
- Produce trace rows that cite evidence for and against each hypothesis.
- Request or support field verification when contradiction exists rather than silently overwriting the flood hypothesis.
- Preserve classification history so UI phases can show confidence deltas.

Acceptance behavior:

- G-10 water incident is not reclassified or confirmed as water-main before accepted mobile verification in the main path.
- Water-main confidence can become likely after utility/field evidence and confirmed only when accepted mobile verification supports it.
- Post-verification flood confidence drops and water-main confidence rises with explicit `confidenceDelta`.
- Classification outputs link to `CrisisClassification`, `FieldVerificationTask`, `FieldVerificationReport`, `PublicAlert`, or `ActionLedgerEntry` refs where relevant.

## 15. Severity Assessment Agent requirements

The Severity and Evolution Agent must:

- Estimate or review severity for the G-10 water incident and synthetic heat incident using composite severity factors from `context.md` DG-D011.
- Keep confidence and severity separate.
- Explain affected population or radius, urgency/time-to-peak, vulnerability factor, spread/escalation risk, expected duration, infrastructure impact, and confidence adjustment where those fields exist.
- Produce `severity` AgentOutputs and trace rows for severity assessment and evolution.
- Review simulation assumptions for affected population, severity, duration, and heat outcome before deterministic helpers compute or present metric deltas.
- Reassess severity after allocation, mobile verification, and degraded traffic where those events affect risk.

Acceptance behavior:

- Heat severity is compact but real, not decorative.
- Severity trace rows link to `SeverityAssessment` refs and affected incident ids.
- At least one heat outcome assumption is reviewed for later simulation evidence.
- Severity rows do not perform allocation selection; they may provide inputs to the Resource Allocation Agent.

## 16. Resource Allocation Agent requirements

The Resource Allocation Agent must:

- Consume severity, confidence, resource availability, candidate plans, travel assumptions, zone risk, and data quality.
- Compare 2-3 candidate plans: flood-heavy, balanced/heat-protective, and recovery/utility-focused when applicable.
- Explain trade-offs using impact reduction, response time, vulnerability coverage, scarcity, confidence risk, alert side-effect risk, and road-access assumptions.
- Select allocations without sending every useful resource to the dramatic water incident by default.
- Protect at least one relevant heat response resource after heat escalation.
- After mobile verification, release or reassign at least one flood-oriented resource if life-safety flood risk drops.
- Make utility crew primary for likely or confirmed water-main burst.
- Produce `allocation` AgentOutputs and `simulation` ownership AgentOutputs where selected-plan assumption review is required.
- Link allocation decisions to action ledger entries.

Acceptance behavior:

- Allocation trace rows include `resourceTradeOff`.
- Allocation outputs link to `AllocationPlan`, `CandidatePlanScore`, `ResourceAllocation`, `ResourceAssignment`, `ActionLedgerEntry`, and simulation helper refs where relevant.
- Stale traffic can trigger conservative allocation/routing assumptions without pretending exact routing is known.
- Deterministic metric math may be helper-computed, but the agent owns selected-plan interpretation and assumption review.

## 17. Public Alert Sequencing Agent requirements

The Communication and Alert Sequencing Agent must:

- Consume classification, severity, zone risk, road capacity, congestion/data quality, stakeholder set, and human approval state.
- Compare all-at-once broadcast against staged zone messaging.
- Draft simulated public, traffic police, responder, health/hospital, utility, and command/media messages where relevant.
- Keep public alerts as simulated drafts with "Simulated draft, not sent" preserved for later UI.
- Never suppress or delay imminent life-safety warnings in the simulation.
- Delay only lower-risk guidance, corridor routing instructions, correction updates, or non-urgent advisory messages when justified.
- Update, narrow, or retract flood wording after water-main evidence strengthens.
- Produce `alert_sequence` AgentOutputs and action ledger entries for message/alert lifecycle changes.

Acceptance behavior:

- Alert sequencing trace rows include side-effect risk and staging rationale.
- Corrected or retracted alerts reference previous alert/message refs where available.
- Human approval state is preserved; no real alert sending is exposed.
- Heat emergency receives a health/hospital or heat-safety message, not only a water-incident message.

## 18. Field Verification/Replanning Agent requirements

The Verification, Recovery, and Robustness Agent must:

- Create targeted verification tasks when evidence conflicts or location/data quality is insufficient.
- Produce mobile verification task rationale at `step_007_utility_clue`.
- Evaluate `ResponderStatusUpdate` and `FieldVerificationReport` at `step_008_mobile_verification`.
- Trigger recovery/reclassification, resource release/reassignment, message correction, utility escalation, and trace adaptation after accepted verification.
- Handle delayed, unable, incomplete, or contradictory verification without overconfident reclassification.
- Own degraded-mode fallback reasoning for stale traffic and secondary robustness evidence.
- Own same-input baseline fairness explanation after recovery.
- Produce `verification_task`, `recovery`, `degraded_mode`, `simulation`, and `baseline` AgentOutputs where applicable.

Acceptance behavior:

- Mobile verification remains the causal trigger for the strongest adaptation moment.
- Accepted mobile evidence must include quality checks for `acceptedAsEvidence`, source/water-depth or pipe-leakage/source evidence, road blockage impact, simulated photo metadata flag when provided, location confidence, responder confidence, completeness, and notes/status history.
- Incomplete, delayed, unable, low-confidence, or contradictory responder reports must cap confidence and may request more verification; they must not trigger confirmed reclassification.
- Recovery language frames correction as adaptation to better evidence.
- Degraded traffic fallback trace links to `DegradedModeEvent`, `DataQualityStatus`, fallback action ledger entries, and affected decisions.
- Baseline fairness trace states that both systems receive the same `step_008_mobile_verification` signal, while only DrainGuard replans immediately.

## 19. Simulation/Baseline ownership requirements

This phase does not implement the full Phase 6 simulation or baseline metric engine. It must implement the Antigravity ownership layer that Phase 6 will use.

Simulation ownership requirements:

- `simulation` AgentOutputs must be emitted or reviewable by Severity and Evolution, Resource Allocation, or Verification/Recovery/Robustness depending on the step.
- The responsible Antigravity run must choose or review the response action being simulated.
- The responsible agent must review assumptions, side effects, confidence limitations, and heat/recovery outcome relevance.
- Deterministic helpers may compute response time, congestion, affected population/radius, severity, resource utilization, alert side-effect risk, and correction time.
- Helper metric refs must be linked through `AgentOutput.metricComputationRefs`.
- Assumption refs must be linked through `AgentOutput.assumptionRefs`.
- Dashboard metric cards in later phases must be able to expose the trace link that shows which agent reviewed assumptions.

Baseline ownership requirements:

- `baseline` AgentOutputs must be emitted or reviewable by Verification/Recovery/Robustness.
- The baseline fairness explanation must state same inputs, same resource pool, same zone model, same metric definitions, and same field verification signal.
- The baseline explanation must state that the 45-minute baseline correction delay is an assumed scenario delay, not a measured real-world claim.
- Deterministic helpers may compute the comparison table, but Antigravity owns interpretation, limitations, and fairness explanation.
- `BaselineComparison` refs must link to `AgentRun`, `AgentOutput`, `AgentTraceEvent`, and evidence records.

Acceptance behavior:

- No simulation or baseline metric table may appear as standalone dashboard math in later phases.
- This phase must make missing simulation/baseline helper support visible as a blocked or planned metric computation ref, not as fake completed evidence.

## 20. AgentRun requirements

Every `AgentRun` record must satisfy `planning/supporting/data_contracts.md` Section 31A.

Required behavior:

- Use `run_` ids.
- Preserve `scenarioRunId`.
- Include one or more canonical `scenarioStepIds`.
- Use one approved `agentName`.
- Include UTC `startedAt` and `completedAt`.
- Use status `planned`, `running`, `succeeded`, `failed`, or `captured_replay`.
- Include `inputObjectRefs` and `outputObjectRefs`.
- Include `toolCallRefs` when available.
- Include `rawTraceRef` only when it points to a real live Antigravity raw log, a real captured Antigravity replay artifact, or a non-demo test fixture reference used only in automated tests.
- Include `durationMs`, tool call count, `agentCallCount`, `optionalApiCallCount`, fallback/degraded status, model/runtime label, `estimatedCostUsd` when available, `measurementType`, `provenance`, and `synthetic`.
- Include `traceEventIds` and `agentOutputIds` after outputs are built.
- Include `errorSummary` when status is `failed`.
- Include `noToolCallReason` only under the policy in Section 24.

Evidence mode policy:

| Mode | Allowed `AgentRun.status` | Allowed `AgentRun.provenance` | `rawTraceRef` requirement | Exportability | Manifest behavior |
| --- | --- | --- | --- | --- | --- |
| Live Antigravity/Gemini-backed LLM execution | `succeeded` or `failed` | `antigravity_generated` | Must point to a real raw live run log, provider trace artifact, Antigravity export, or Gemini-backed run record | May export only when all rows validate and required tool/action refs exist | Record command/interface used, model/runtime label, artifact path, and validation result |
| Captured replay of real Antigravity/Gemini-backed run | `captured_replay` | `captured_replay` | Must point to a real previously captured Antigravity/Gemini-backed replay artifact | May export only when replay artifact is real, labeled, and state-changing tool/action refs are preserved | Record capture source, replay label, model/runtime label if known, limitations, and validation result |
| Test-only executor | `planned`, `running`, `succeeded`, or `failed` only inside test fixtures | `deterministic_helper` | Must point to a test fixture or in-memory test reference, never a demo evidence path | Must not export to `evidence/traces/` or be described as Antigravity evidence | Record test-only status only in test output or manifest implementation notes |
| Blocked/no evidence | No demo `AgentRun` evidence is written | Not applicable for demo trace rows | No fabricated path is allowed | No trace JSON export | Manifest records blocked status and missing live/captured Antigravity evidence |

If `AgentRun.rawTraceRef` cannot be represented honestly under the current validator for a non-live/non-captured run, stop and report a required clarification instead of fabricating a path.

Evidence rule:

- `status = succeeded` with `provenance = antigravity_generated` is allowed only for real live Antigravity execution evidence.
- `status = captured_replay` is allowed only for previously captured real Antigravity evidence and must be labeled in README or evidence manifest.
- Test-only executor records must not be exported under `evidence/traces/` as demo evidence.
- Captured replay rows that changed visible state but lack preserved tool/action detail are non-exportable and blocked; `noToolCallReason` cannot make them demo evidence.

## 21. AgentOutput requirements

Every `AgentOutput` record must satisfy `planning/supporting/data_contracts.md` Section 31B.

Required behavior:

- Use `out_` ids.
- Preserve `scenarioRunId`, `scenarioStepId`, and `agentRunId`.
- Use one approved `outputType`.
- Include a concise judge-readable summary.
- Include `stateDeltaRefs`.
- Include `actionLedgerEntryIds`, even if empty for pure reasoning outputs.
- Include `traceEventIds`.
- Include `provenance` and `synthetic`.
- Include `confidenceDelta`, `severityDelta`, or `resourceTradeOff` when applicable.
- Include `toolCallRefs` when a tool/action call or state-changing operation occurred.
- Include `noToolCallReason` only for reasoning or evaluation without external/state-changing action.
- Include `assumptionRefs` and `metricComputationRefs` for `simulation` and `baseline` outputs.

Output-type ownership:

- `classification`: Classification and Confidence Agent.
- `signal_fusion`: Signal Fusion Agent.
- `severity`: Severity and Evolution Agent.
- `allocation`: Resource Allocation Agent.
- `alert_sequence`: Communication and Alert Sequencing Agent.
- `verification_task`: Verification, Recovery, and Robustness Agent.
- `recovery`: Verification, Recovery, and Robustness Agent, with Classification, Resource Allocation, and Communication outputs linked where they update state.
- `degraded_mode`: Verification, Recovery, and Robustness Agent.
- `simulation`: Severity, Resource Allocation, or Verification/Recovery/Robustness agent, depending on the reviewed action.
- `baseline`: Verification, Recovery, and Robustness Agent.
- Signal Fusion owns only `signal_fusion`. It may not emit any other output type, and `signal_fusion` outputs must remain limited to the refs and evidence scope allowed by `planning/supporting/data_contracts.md`.

## 22. AgentTraceEvent requirements

Every `AgentTraceEvent` record must satisfy `planning/supporting/data_contracts.md` Section 31.

Required behavior:

- Use `trace_` ids.
- Preserve `scenarioRunId`, `scenarioStepId`, `agentRunId`, and `agentOutputIds`.
- Use UTC `occurredAt`.
- Use one approved `agentName`.
- Use one approved `eventKind`.
- Include input signal ids and incident ids where relevant.
- Include `summary` and `decision`.
- Include `provenance`.
- Include `outputObjectRefs`.
- Set `exportable = true` only for rows that are suitable for demo evidence.
- Set `synthetic = true` for scenario data.
- Include `actionLedgerEntryIds` when the event proposes, updates, retracts, releases, or archives an action.
- Include `confidenceDelta`, `severityDelta`, or `resourceTradeOff` when those changes occur.
- Include `parentTraceEventId` for chained reasoning where useful.
- Include `rawTraceRef` only when a real raw/captured Antigravity log exists.
- Include `toolCallRefs` when required by Section 23.
- Do not set `AgentTraceEvent.provenance = captured_replay`; current contracts do not allow that value for trace rows. Captured replay status must be represented through linked `AgentRun.status`, `AgentRun.provenance`, `AgentOutput.provenance`, and export/manifest metadata.
- Signal Fusion trace rows must not be exported unless their `agentOutputIds` point to contract-valid `signal_fusion` AgentOutputs; any missing or substitute output linkage fails validation.

Minimum trace timeline coverage:

- Signal interpretation.
- Signal fusion and incident-candidate creation.
- Duplicate/downweight and low-location-confidence reasoning when those fixtures are used.
- Confidence scoring.
- Crisis classification.
- Severity assessment.
- Resource trade-off.
- Alert sequencing.
- Mobile verification task.
- Field report adaptation.
- False-positive flood classification recovery.
- Degraded-mode fallback.
- Simulation assumption review.
- Baseline fairness review.

## 23. Tool-call reference requirements

Tool/action refs are required when an Antigravity-generated or captured-replay run/output changes visible state or causes a simulated operational action.

Required tool/action refs include:

- State update operation refs for classification, lifecycle, severity, allocation, alert, message, degraded mode, simulation, or baseline state changes.
- Action ledger creation/update refs for proposed, pending approval, simulated, updated, retracted, released, degraded-mode fallback, or archived actions.
- Message drafting refs for stakeholder message creation, correction, or retraction.
- Verification task creation refs.
- Trace export refs when evidence is exported.
- Raw/captured Antigravity run refs when available.

Tool/action refs are not required for pure observe, reason, or evaluate outputs that do not change state, do not create actions, and do not update messages, alerts, allocations, or evidence exports. Those cases require an explicit no-tool-call reason under Section 24.

Acceptance behavior:

- A succeeded Antigravity-generated state-changing run without `toolCallRefs` must fail validation.
- Captured replay rows must preserve tool/action refs from the captured run when available.
- When a captured run changed visible state but lacks raw tool/action detail, mark the affected rows non-exportable or blocked in the manifest. Do not pass demo evidence export with `noToolCallReason`.
- Captured replay rows that are pure observe, reason, or evaluate may use a precise `noToolCallReason` only when no state, action, message, alert, allocation, degraded-mode, simulation, baseline, export, or ledger change occurred.

## 24. No-tool-call reason requirements

`noToolCallReason` is allowed only for Antigravity-generated or captured outputs that produce reasoning or evaluation without external or state-changing action.

Allowed examples:

- Signal Fusion observes and summarizes a signal cluster without writing canonical state because the cluster already exists in the scenario snapshot.
- Classification explains competing hypotheses for a judge-readable trace row without changing classification state.
- Severity reviews assumptions for simulation before deterministic helpers compute metric arithmetic.
- Verification/Recovery/Robustness reviews baseline fairness without writing baseline metrics.

Disallowed examples:

- Reclassifying G-10 water incident without a state update ref.
- Creating a mobile verification task without a task/action ref.
- Selecting or updating resource allocations without allocation/action refs.
- Drafting, correcting, narrowing, or retracting alerts without message/action refs.
- Creating degraded-mode fallback action without data-quality/action refs.
- Exporting evidence without export/action refs.

Acceptance behavior:

- Validation must reject broad no-tool-call reasons such as "not needed" or "no tool available."
- A valid reason must state why no external or state-changing operation occurred and which existing object refs were only observed or evaluated.
- A valid `noToolCallReason` never substitutes for missing state-update, message, alert, allocation, verification, degraded-mode, export, simulation, baseline, or action-ledger refs.

## 25. Action ledger linkage requirements

The action ledger is the operational memory of this phase. Agent outputs that propose, simulate, update, retract, release, or archive an action must link to `ActionLedgerEntry` records.

Required linked action types:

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

Required linked action statuses:

- `proposed`
- `pending_approval`
- `approved_for_simulation`
- `simulated`
- `updated`
- `retracted`
- `released`
- `archived`

Required linkage:

- `ActionLedgerEntry.triggerRef` must point to a signal, agent output, field verification report, data-quality event, or scenario step object that caused the action.
- `ActionLedgerEntry.targetRef` must point to the affected resource, alert, message, task, incident, or fallback mode target.
- `relatedTraceEventIds` must include the trace row that explains the action.
- `relatedMessageId`, `relatedAlertId`, `relatedResourceAllocationIds`, and `relatedSimulationResultId` must be filled when those objects exist.
- `simulated = true` and `synthetic = true` must be preserved.

Acceptance behavior:

- A later dashboard phase can render compact action ledger rows without inventing links.
- The next mobile phase artifact (`planning/phases/phase5.md`, blueprint Phase 4) can render responder-relevant actions without seeing command-only actions.
- No ledger entry represents a real dispatch or public alert.

## 26. Evidence timeline requirements

The evidence timeline must be judge-readable and exportable.

Required timeline content:

- One row per major agent decision or adaptation.
- Scenario step id.
- Scenario timestamp or occurred-at timestamp.
- Agent name.
- Trace kind.
- Summary.
- Decision or action.
- Input signals and incident refs.
- Confidence, severity, resource, alert, lifecycle, or data-quality delta where relevant.
- Agent run id.
- Agent output id.
- Tool/action ref or explicit no-tool-call reason.
- Raw/captured trace reference when available.
- Action ledger refs where relevant.
- Provenance label.
- Synthetic/captured replay label where applicable.
- Signal Fusion `signal_fusion` validation status where Signal Fusion trace linkage is included.

Required timeline behavior:

- The timeline must show observe, reason, decide, act, evaluate, and adapt across the full scenario.
- The timeline must link from initial signals to recovery, degraded mode, simulation review, and baseline fairness review.
- The timeline must distinguish scenario-engine evidence from Antigravity trace evidence.
- Captured replay rows must be labeled as captured replay in the export and evidence manifest.
- Captured replay rows must keep contract-valid `AgentTraceEvent.provenance`; replay status is shown through linked run/output provenance and manifest metadata.

## 27. Confidence and scoring requirements

Confidence and scoring must remain explainable and contract-aligned.

Confidence requirements:

- Use source credibility, geolocation confidence, signal freshness, signal volume/velocity, weather support, traffic support, field report strength, and contradiction level.
- Cite strongest supporting and contradicting signals in classification outputs.
- Preserve confidence labels from `planning/supporting/data_contracts.md`.
- Apply contradiction penalties when contradicting signal refs exist.
- Treat stale traffic as source quality or confidence impact, not as a new incident confidence score unless contract fixtures already model an affected incident score.

Severity requirements:

- Use affected population/radius, urgency/time-to-peak, vulnerability, spread/escalation risk, expected duration, infrastructure impact, and confidence adjustment.
- Keep severity score separate from classification confidence.
- Make heat severity influence allocation.

Scoring ownership requirements:

- Deterministic helpers may compute numeric scores and metric deltas.
- Agents must own assumption review, interpretation, fairness explanation, and evidence linkage.
- Every score displayed later must be traceable to a factor explanation, helper metric ref, agent output, or trace event.

## 28. Multi-crisis reasoning requirements

The orchestration must make the simultaneous heat emergency meaningful.

Required behavior:

- Keep two active incidents after heat escalation: `inc_g10_water_001` and `inc_heat_zone_h_001`.
- Resource Allocation Agent must compare the G-10 water incident against synthetic heat-zone risk.
- Severity and Evolution Agent must explain why vulnerable-population heat risk matters.
- Communication Agent must include heat-specific stakeholder messaging.
- Simulation ownership must include at least one heat outcome assumption, such as vulnerable-population coverage, time to medical/water outreach, or heat severity reduction estimate.

Acceptance behavior:

- Heat is not a decorative card.
- At least one resource remains assigned or protected for heat response.
- The trace explains why the system does not send all useful resources to the water incident.

## 29. False-alarm recovery reasoning requirements

The false-positive recovery is a correction of the initial flood hypothesis, not a claim that the water incident was fake.

Required behavior:

- Initial classification can be probable urban flood while preserving water-main as a competing hypothesis.
- Utility clue and mobile verification strengthen water-main confidence.
- Accepted mobile verification triggers the strongest adaptation.
- Public flood alert draft is corrected, narrowed, or retracted.
- Utility message is generated or updated.
- Rescue resource is released or reassigned if flood life-safety risk drops.
- Traffic support may remain if road impact persists.
- Trace language frames adaptation as better evidence, not careless failure.

Acceptance behavior:

- Recovery trace includes confidence delta, action delta, message delta, and resource consequence.
- No reclassification occurs before accepted mobile verification in the main path.
- The recovery timeline is impossible to explain fully without the mobile verification event.

## 30. Heat emergency reasoning requirements

The heat emergency must stay compact but real.

Required behavior:

- `step_005_heat_signal` uses `citizen_social` with `payload.signalSubtype = clinic_call`.
- `step_006_heat_escalation` uses heat index and synthetic vulnerability context.
- Heat confidence and severity rise after corroboration.
- Resource Allocation Agent protects a medical, water, or cooling support resource.
- Communication Agent drafts heat safety or health/hospital guidance.
- Simulation ownership includes heat outcome assumption review.
- No real personal vulnerability data is used.

Acceptance behavior:

- Heat escalation trace cites low-confidence detection and corroboration.
- Heat receives resource and message consequences.
- Heat does not become a full heatwave management module or a third-incident expansion.

## 31. Water-main burst reasoning requirements

Water-main burst is a competing hypothesis for `inc_g10_water_001`, not a separate G-10 incident before verification.

Required behavior:

- Flood remains plausible early due to citizen, rainfall, and traffic signals.
- Utility or field clue introduces pipe-leakage evidence.
- Classification Agent requests or supports field verification before reclassifying.
- Accepted mobile verification causes water-main confidence to rise and flood confidence to drop.
- Utility repair crew becomes primary for likely or confirmed water-main burst.
- Rescue resources are released or reassigned if life-safety flood risk drops.
- Public and stakeholder messages are corrected.

Acceptance behavior:

- Trace rows show both hypotheses before recovery.
- Reclassification is linked to accepted `FieldVerificationReport`.
- Water accumulation remains real; the corrected item is the cause and response plan.

## 32. Degraded-mode reasoning requirements

The featured degraded-mode case is stale or unavailable traffic data at `step_009_traffic_stale`.

Required behavior:

- Verification/Recovery/Robustness Agent evaluates stale traffic fallback.
- Trace links to `DegradedModeEvent`, `DataQualityStatus`, affected traffic signal refs, cached traffic refs, and fallback action ledger entry.
- Confidence or routing certainty is reduced where traffic quality affects decisions.
- Alert sequencing becomes more conservative where road capacity is uncertain.
- Mobile/dashboard feed selectors expose data-quality notice refs for future UI.
- Secondary robustness evidence supports duplicate/downweight and low-location-confidence traces.

Acceptance behavior:

- Stale traffic does not make the whole app look failed.
- Degraded mode is visible as controlled fallback.
- README-only robustness claims remain insufficient.

## 33. Dashboard/mobile evidence feed requirements

This phase must not build UI, but it must provide canonical feeds that later UI phases can render.

Mobile evidence feed requirements:

- Expose responder-relevant agent outputs and action ledger refs.
- Include mobile verification task creation, status/submission refs, replan result refs, degraded notices affecting the responder, and trace event reference for confirmation/replan result.
- Do not expose command-only action ledger entries as mobile actions unless responder awareness is required.
- Preserve "Synthetic demo data" and "Simulated draft, not sent" labels through referenced objects.

Dashboard evidence feed requirements:

- Expose scenario-bounded trace timeline rows.
- Expose action ledger refs for Decisions view.
- Expose simulation/baseline ownership refs for Evidence view, even if full Phase 6 metrics are not implemented yet.
- Expose degraded-mode and secondary robustness trace refs.
- Avoid citywide fields or production command authority.

Shared feed requirements:

- Feed selectors must reference canonical objects instead of copying business state into divergent UI shapes.
- Feed selectors must preserve scenario step ids, agent run ids, output ids, trace ids, action ids, and evidence labels.

## 34. Testing requirements

Automated tests must prove:

- Only six approved agents exist.
- Each main scenario step has required agent coverage.
- Observe, reason, decide, act, evaluate, and adapt appear in trace coverage.
- `AgentRun`, `AgentOutput`, and `AgentTraceEvent` records validate against shared contracts.
- Signal Fusion emits only the approved `signal_fusion` `AgentOutput.outputType`, cannot masquerade as another agent's output type, and fails validation if required output linkage is missing or non-contract.
- Antigravity-generated and captured-replay state-changing outputs require tool/action refs.
- `noToolCallReason` is accepted only for pure reasoning/evaluation cases.
- No fake raw trace refs are exported.
- `rawTraceRef` behavior is tested for live, captured replay, test-only, and blocked modes.
- Captured replay labeling never uses invalid `AgentTraceEvent.provenance = captured_replay`.
- Test-only executor outputs do not appear in `evidence/traces/` as demo evidence.
- Action ledger linkage exists for required action types and exact contract statuses.
- Simulation and baseline outputs include assumption refs and metric helper refs.
- Multi-crisis heat reasoning affects allocation.
- Water-main reclassification is gated by accepted mobile verification.
- Mobile verification quality gates reject or cap confidence for incomplete, delayed, unable, low-confidence, or contradictory field reports.
- Degraded traffic fallback links to data-quality and action-ledger refs.
- Mobile and dashboard evidence feed selectors reference canonical objects.
- Matrix update tests or manual diff checks enforce allowed status labels and deny UI/final-demo overclaiming from this phase.
- No mobile or dashboard UI files are created.

Manual verification must prove:

- The phase did not modify forbidden planning files.
- Phase 3 dependency carry-forward gate was checked before orchestration implementation.
- Documentation does not overclaim live Antigravity evidence when only test executor output exists.
- `planning/supporting/verification_matrix.md` updates are conservative and evidence-backed.
- Any exported trace file is backed by live or captured Antigravity evidence and labels its provenance.
- Any Signal Fusion trace output gap fails validation or is recorded as an implementation evidence blocker, not hidden by fake output or decorative logs.
- Scenario remains bounded to DrainGuard CIRO.

## 35. Step-by-step implementation tasks

### Task P3-T01

- Task ID: P3-T01
- Task name: Confirm prior phase artifacts and package manager baseline
- Purpose: Prevent this phase from silently recreating setup, contract, fixture, or scenario-engine work.
- Files/directories involved: repository root, `package.json`, active lockfile, `packages/contracts/`, `packages/scenario/`, `packages/agents/`, `evidence/`.
- Exact action to perform: Inspect the current repository for Phase 1, Phase 2, and Phase 3 implementation artifacts listed in Section 8. Confirm the active package manager from existing lockfiles and root package metadata. Confirm Phase 3 dependency constraints are closed or implemented equivalently for Phase 4 dependencies. Review optional coordinator-supplied carry-forward notes only if explicitly provided. Record missing dependencies or unresolved carry-forward blockers in the implementation notes before making any package changes.
- Acceptance criteria: Required prior artifacts exist; Phase 3 dependency carry-forward status is verified for agent-orchestration dependencies; active package manager is identified; no conflicting lockfile is created; missing prior artifacts or unresolved Phase 3 P1 dependency issues cause a stop report instead of local recreation.
- Verification method: Run file existence checks and package-manager inspection commands appropriate to the active workspace, then record results in `evidence/demo/phase3_agent_orchestration_evidence.md`.
- Dependencies: Phase 1, Phase 2, and Phase 3 implementations, plus Phase 3 dependency carry-forward status for dependencies consumed by this phase.
- What not to do: Do not create prior phase artifacts, install a second package manager, or edit planning documents.

### Task P3-T02

- Task ID: P3-T02
- Task name: Create agents package structure
- Purpose: Establish the implementation boundary for Antigravity orchestration without mixing it into scenario, mobile, or dashboard packages.
- Files/directories involved: `packages/agents/package.json`, `packages/agents/tsconfig.json`, `packages/agents/src/index.ts`, `packages/agents/src/adapters/`, `packages/agents/src/orchestration/`, `packages/agents/src/roles/`, `packages/agents/src/trace/`, `packages/agents/src/ledger/`, `packages/agents/src/evidence/`, `packages/agents/src/simulation/`, `packages/agents/src/__tests__/`.
- Exact action to perform: Create the expected agents package directories and package metadata using the active workspace conventions from prior phases. Configure package dependencies on `packages/contracts` and `packages/scenario` exports, not on UI apps.
- Acceptance criteria: Agents package builds or type-checks with the active workspace setup; package imports shared contracts and scenario outputs; no files are created under `apps/mobile/` or `apps/dashboard/`.
- Verification method: Run the package type-check or equivalent workspace validation command and inspect created paths.
- Dependencies: P3-T01.
- What not to do: Do not implement UI, scenario streams, or alternate contracts in this package.

### Task P3-T03

- Task ID: P3-T03
- Task name: Implement executor adapter boundary
- Purpose: Separate live Antigravity execution, captured replay, and test-only execution so evidence provenance stays honest.
- Files/directories involved: `packages/agents/src/adapters/antigravity-executor.ts`, `packages/agents/src/adapters/captured-replay-executor.ts`, `packages/agents/src/adapters/test-only-executor.ts`, `packages/agents/src/adapters/executor-types.ts`.
- Exact action to perform: Define a shared executor interface that returns observed input refs, run metadata, raw/captured trace refs, tool/action refs, status, measurement labels, and structured role output payloads. Implement live Antigravity, captured replay, and test-only adapters behind the interface using the Section 20 evidence-mode policy. Ensure test-only output cannot be exported as demo evidence and blocked/no-evidence mode writes no fake trace JSON.
- Acceptance criteria: All executor modes expose the same typed interface; live and captured modes require real trace provenance before evidence export; test-only mode is clearly labeled and blocked from `evidence/traces/`; `rawTraceRef` never points to a nonexistent or demo-looking fake path.
- Verification method: Add and run adapter unit tests proving provenance labels, rawTraceRef handling, and test-only export rejection.
- Dependencies: P3-T02.
- What not to do: Do not fake live Antigravity responses, use test fixtures as demo evidence, or require live APIs for unit tests.

### Task P3-T04

- Task ID: P3-T04
- Task name: Implement role definitions and ownership maps
- Purpose: Lock the six approved agents and prevent role drift.
- Files/directories involved: `packages/agents/src/roles/*.ts`, `packages/agents/src/orchestration/agent-step-plan.ts`.
- Exact action to perform: Create role modules for the six approved agent names. For each role, declare observed input refs, allowed output types, owned scenario steps, required trace event kinds, allowed action ledger action types, and evidence matrix rows. For Signal Fusion, declare ownership of only the approved `signal_fusion` `AgentOutput.outputType`.
- Acceptance criteria: No role outside the approved six is exported; each main and required robustness step has a mapped owner; each output type has an approved owner; Signal Fusion emits only `signal_fusion` and cannot masquerade as another role's output.
- Verification method: Run `agent-role-coverage.test.ts` and `signal-fusion-contract-gate.test.ts` to assert role names, output ownership, step coverage, and Signal Fusion contract validation.
- Dependencies: P3-T02.
- What not to do: Do not add Simulation Agent, Baseline Agent, Dashboard Agent, Mobile Agent, or other new roles.

### Task P3-T05

- Task ID: P3-T05
- Task name: Implement scenario snapshot reader
- Purpose: Let agents consume Phase 3 scenario-engine outputs without owning streams or timeline controls.
- Files/directories involved: `packages/agents/src/orchestration/scenario-snapshot-reader.ts`, `packages/agents/src/orchestration/agent-orchestrator.ts`.
- Exact action to perform: Implement a reader that accepts scenario engine run id, current step id, emitted object refs, snapshots, and planned agent linkage refs from `packages/scenario`. Normalize those refs into agent input bundles for each role.
- Acceptance criteria: Agent inputs preserve scenario step ids, signal ids, incident ids, data-quality refs, and action ledger refs from the engine; unknown step ids are rejected; no mock signals are emitted from agents.
- Verification method: Run orchestrator tests using Phase 3 engine fixtures and assert input bundles match canonical refs.
- Dependencies: P3-T03, P3-T04.
- What not to do: Do not create new step ids, stream emitters, or fixture objects in the agents package.

### Task P3-T06

- Task ID: P3-T06
- Task name: Implement AgentRun builder
- Purpose: Produce contract-valid run-level evidence for live or captured Antigravity work.
- Files/directories involved: `packages/agents/src/trace/agent-run-builder.ts`, `packages/agents/src/trace/trace-validation.ts`.
- Exact action to perform: Build `AgentRun` records from executor results, scenario input refs, output refs, timing, status, cost/call counts, provenance, measurement type, raw trace refs, tool refs, and optional error/no-tool-call fields. Enforce the Section 20 evidence-mode table for live, captured replay, test-only, and blocked modes.
- Acceptance criteria: Builder validates required fields; rejects succeeded Antigravity-generated or captured-replay state-changing runs with missing tool refs; accepts `noToolCallReason` only for non-state-changing observe/reason/evaluate cases; supports captured replay status honestly.
- Verification method: Run trace-linkage, raw-trace-ref-policy, and tool-call-policy tests with valid and invalid run cases.
- Dependencies: P3-T03, P3-T05.
- What not to do: Do not point `rawTraceRef` to nonexistent evidence files, test-only fixtures masquerading as demo evidence, or fake Antigravity artifacts; do not fill cost/latency fields without measured/estimated/assumed labels.

### Task P3-T07

- Task ID: P3-T07
- Task name: Implement AgentOutput builder
- Purpose: Record structured agent outputs before controlled state-update logic applies them.
- Files/directories involved: `packages/agents/src/trace/agent-output-builder.ts`, role modules, `packages/agents/src/simulation/*.ts`.
- Exact action to perform: Build `AgentOutput` records for signal fusion, classification, severity, allocation, alert sequence, verification task, recovery, degraded mode, simulation, and baseline outputs. Include state delta refs, trace event refs, action ledger ids, deltas, trade-off summaries, tool refs, no-tool-call reasons, assumption refs, and metric computation refs where required. Signal Fusion outputs must use `outputType: "signal_fusion"` and only the object refs allowed by `planning/supporting/data_contracts.md`.
- Acceptance criteria: Every output validates against shared contracts; `simulation` and `baseline` outputs include assumption refs and helper metric refs when metric helpers are involved; outputs are not treated as a second canonical state store; Signal Fusion output attempts fail if they use any non-contract output type or any output type other than `signal_fusion`.
- Verification method: Run output validation, signal-fusion-contract-gate, and simulation-baseline ownership tests.
- Dependencies: P3-T06.
- What not to do: Do not create output types outside the approved enum or store UI-specific state in outputs.

### Task P3-T08

- Task ID: P3-T08
- Task name: Implement AgentTraceEvent builder and timeline
- Purpose: Create judge-readable trace rows linked to runs, outputs, scenario steps, state deltas, and action ledger entries.
- Files/directories involved: `packages/agents/src/trace/trace-event-builder.ts`, `packages/agents/src/trace/trace-timeline.ts`, `packages/agents/src/trace/trace-validation.ts`.
- Exact action to perform: Build trace events for observe, reason, decide, act, evaluate, and adapt. Link each trace to scenario step id, agent run id, output ids, input signals, incidents, output refs, action ledger refs, confidence/severity/resource deltas, tool refs, raw trace refs, contract-valid provenance, and synthetic labels.
- Acceptance criteria: Minimum trace categories in Section 22 are covered; every exportable trace row validates; no Antigravity evidence row lacks run/output linkage; Signal Fusion rows link to contract-valid `signal_fusion` outputs.
- Verification method: Run trace-linkage tests and inspect generated in-memory timeline for all main steps.
- Dependencies: P3-T07.
- What not to do: Do not create decorative logs that are not tied to contract objects.

### Task P3-T09

- Task ID: P3-T09
- Task name: Implement tool-call and no-tool-call policies
- Purpose: Enforce honest evidence around state-changing Antigravity outputs.
- Files/directories involved: `packages/agents/src/trace/tool-call-policy.ts`, `packages/agents/src/trace/no-tool-call-policy.ts`, `packages/agents/src/trace/trace-validation.ts`.
- Exact action to perform: Implement validation helpers that classify outputs as state-changing or reasoning-only, require tool/action refs for state-changing Antigravity-generated or captured-replay outputs, and validate precise no-tool-call reasons for non-state-changing outputs.
- Acceptance criteria: Broad no-tool-call reasons are rejected; state-changing missing-tool cases fail, including captured replay cases with missing state-changing detail; pure reasoning/evaluation cases with precise reasons pass.
- Verification method: Run `tool-call-policy.test.ts` and `no-fake-trace-evidence.test.ts`.
- Dependencies: P3-T06, P3-T07, P3-T08.
- What not to do: Do not allow no-tool-call reasons to bypass missing state update, message, alert, allocation, verification, degraded, export, or ledger refs.

### Task P3-T10

- Task ID: P3-T10
- Task name: Implement action ledger linker
- Purpose: Tie agent decisions to operational actions for the later dashboard and mobile views.
- Files/directories involved: `packages/agents/src/ledger/action-ledger-linker.ts`, `packages/agents/src/trace/agent-output-builder.ts`, `packages/agents/src/trace/trace-event-builder.ts`.
- Exact action to perform: Link agent outputs and trace events to existing or newly created `ActionLedgerEntry` refs for `traffic_reroute`, `responder_dispatch`, `hospital_prepare`, `utility_ticket`, `public_alert_draft`, `resource_release`, `resource_reallocation`, `verification_task`, `alert_correction`, and `degraded_mode_fallback`.
- Acceptance criteria: Every action-changing output has action ledger ids; each ledger entry uses exact contract action type and status values; post-verification recovery creates or updates `resource_release`, `resource_reallocation`, and `alert_correction` entries where relevant; each ledger entry links back to triggering object, target object, related trace ids, and related message/allocation/simulation ids when applicable.
- Verification method: Run `action-ledger-linkage.test.ts`.
- Dependencies: P3-T07, P3-T08, P3-T09.
- What not to do: Do not represent real dispatch or real public sending; all ledger entries remain simulated and synthetic.

### Task P3-T11

- Task ID: P3-T11
- Task name: Implement orchestration runner for canonical scenario
- Purpose: Coordinate agents across the deterministic scenario without changing the scenario engine.
- Files/directories involved: `packages/agents/src/orchestration/agent-orchestrator.ts`, `packages/agents/src/orchestration/agent-state-router.ts`, role modules, trace modules.
- Exact action to perform: Implement the orchestrator that accepts a scenario run and step sequence, selects role owners from `agent-step-plan`, invokes the configured executor, builds `AgentRun`, `AgentOutput`, `AgentTraceEvent`, and action ledger links, and returns an append-friendly trace timeline and state delta package for controlled state update.
- Acceptance criteria: Full main scenario from `step_001_social_water` to `step_011_baseline_compare` produces expected role coverage and trace kinds in order; secondary robustness injections are handled through explicit controls.
- Verification method: Run `agent-orchestrator.test.ts` with deterministic test executor and fixture snapshots.
- Dependencies: P3-T05 through P3-T10.
- What not to do: Do not advance scenario steps inside the agent package or mutate canonical state outside the state-update boundary.

### Task P3-T12

- Task ID: P3-T12
- Task name: Implement role-specific reasoning outputs
- Purpose: Ensure each approved agent produces the required scenario-specific explanation and linkage.
- Files/directories involved: all `packages/agents/src/roles/*.ts`.
- Exact action to perform: Implement role handlers for Signal Fusion, Classification and Confidence, Severity and Evolution, Resource Allocation, Communication and Alert Sequencing, and Verification/Recovery/Robustness using the requirements in Sections 13 through 18. Each handler must map scenario inputs to allowed output types and trace summaries. Signal Fusion must produce `signal_fusion` AgentOutputs for contract-approved signal, cluster, incident-candidate, and data-quality refs.
- Acceptance criteria: Role outputs cover signal clustering trace summaries, competing hypotheses, heat severity, allocation trade-off, alert sequencing, verification task creation, recovery, degraded fallback, simulation assumption review, and baseline fairness review. Mobile verification acceptance applies the Section 18 quality gate before recovery.
- Verification method: Run role-specific tests listed in Section 34.
- Dependencies: P3-T11.
- What not to do: Do not generate generic agent summaries disconnected from DrainGuard scenario objects.

### Task P3-T13

- Task ID: P3-T13
- Task name: Implement simulation and baseline ownership helpers
- Purpose: Make Antigravity ownership of simulation/baseline interpretation explicit before Phase 6 metric implementation.
- Files/directories involved: `packages/agents/src/simulation/simulation-ownership.ts`, `packages/agents/src/simulation/baseline-ownership.ts`, `packages/agents/src/trace/agent-output-builder.ts`.
- Exact action to perform: Implement helper functions that attach assumption refs, metric computation refs, responsible agent run ids, output ids, trace ids, and fairness/interpretation summaries to `simulation` and `baseline` AgentOutputs. Use existing deterministic helper refs from prior phases when available; otherwise represent missing helper computation as blocked in the evidence manifest, not as completed evidence.
- Acceptance criteria: `simulation` and `baseline` AgentOutputs cannot validate without assumption refs and metric helper refs when metrics are present; baseline fairness text includes same-input rule and 45-minute assumed manual-review delay caveat.
- Verification method: Run `simulation-baseline-ownership.test.ts`.
- Dependencies: P3-T07, P3-T12.
- What not to do: Do not implement full Phase 6 metric engine or claim real predictive accuracy.

### Task P3-T14

- Task ID: P3-T14
- Task name: Implement evidence feed selectors
- Purpose: Prepare canonical evidence feeds for future mobile and dashboard implementation without creating UI.
- Files/directories involved: `packages/agents/src/evidence/evidence-feed-selectors.ts`, `packages/agents/src/index.ts`.
- Exact action to perform: Create selectors that return dashboard trace timeline refs, dashboard action ledger refs, dashboard simulation/baseline ownership refs, mobile verification/replan refs, mobile degraded notice refs, and responder-relevant action refs. Selectors must return canonical object refs and labels, not copied business state.
- Acceptance criteria: Mobile feed remains central and includes verification task, status/submission, replan result, degraded notices, and trace refs; dashboard feed is scenario-bounded and includes trace, action ledger, recovery, degraded, simulation, baseline, and robustness refs; no citywide fields appear.
- Verification method: Run `evidence-feed-selectors.test.ts`.
- Dependencies: P3-T08, P3-T10, P3-T13.
- What not to do: Do not create mobile screens, dashboard views, or UI-specific state stores.

### Task P3-T15

- Task ID: P3-T15
- Task name: Implement trace export with provenance safeguards
- Purpose: Export evidence only when backed by valid live or captured Antigravity provenance.
- Files/directories involved: `packages/agents/src/trace/trace-export.ts`, `evidence/traces/`, `evidence/demo/phase3_agent_orchestration_evidence.md`.
- Exact action to perform: Implement export logic that writes `antigravity_trace_sr_dg_demo_001.json` only if all exportable rows validate and every Antigravity evidence row links to live or captured raw trace refs. If evidence is not available, record the blocked export in the evidence manifest without creating a fake trace file. Label captured replay through linked run/output provenance and manifest metadata, not invalid trace provenance.
- Acceptance criteria: Exported trace file contains only valid evidence rows; captured replay rows are labeled without setting `AgentTraceEvent.provenance = captured_replay`; no test-only rows are exported; blocked evidence does not create empty trace JSON.
- Verification method: Run export tests and inspect `evidence/traces/` plus evidence manifest.
- Dependencies: P3-T08, P3-T09, P3-T11.
- What not to do: Do not write empty, fake, decorative, or test-only trace exports.

### Task P3-T16

- Task ID: P3-T16
- Task name: Add package exports and workspace scripts
- Purpose: Make the agents package consumable by later phases and verifiable from the root workspace.
- Files/directories involved: `packages/agents/src/index.ts`, `packages/agents/package.json`, root `package.json`, active lockfile if needed.
- Exact action to perform: Export orchestrator, executor interfaces, role definitions, trace builders, action ledger linker, simulation/baseline ownership helpers, evidence feed selectors, and validation helpers. Add package and root scripts for agent tests and trace export only when aligned with the active package manager.
- Acceptance criteria: Later phases can import agents package APIs; workspace scripts run without needing UI apps; lockfile changes match active package manager.
- Verification method: Run package import/type-check and root agent test script.
- Dependencies: P3-T02 through P3-T15.
- What not to do: Do not expose internal test-only executor as a production evidence exporter.

### Task P3-T17

- Task ID: P3-T17
- Task name: Update agents documentation and README status
- Purpose: Explain how future phases consume orchestration outputs and how evidence provenance works.
- Files/directories involved: `packages/agents/README.md`, root `README.md`.
- Exact action to perform: Document the six roles, executor modes, trace/export requirements, tool-call/no-tool-call policy, action ledger linkage, simulation/baseline ownership, mobile/dashboard feed exports, and current evidence status. Root README updates must only claim what this phase implemented.
- Acceptance criteria: Documentation distinguishes live Antigravity, captured replay, deterministic helper calculations, static fixtures, human demo controls, and test-only executor outputs; no mobile/dashboard/simulation/baseline completion is claimed.
- Verification method: Manual README review and `rg` search for overclaiming phrases such as "sent", "real alert", "production", or unlabeled "trace" where "captured" or "test-only" is required.
- Dependencies: P3-T16.
- What not to do: Do not rewrite source planning documents or final submission sections beyond current implementation status.

### Task P3-T18

- Task ID: P3-T18
- Task name: Update verification matrix conservatively
- Purpose: Keep requirement evidence honest after agent orchestration implementation.
- Files/directories involved: `planning/supporting/verification_matrix.md`.
- Exact action to perform: Update only rows genuinely improved by this phase, especially VM-002, VM-003, VM-005 through VM-013, VM-017 through VM-023, VM-030 through VM-034, and VM-040. For VM-013, use only narrow action-simulation ownership statuses such as `action_ledger_linkage_ready` or `agent_action_refs_ready` when real agent/action refs exist; final visible UI and outcome proof remain later-phase evidence. Use allowlist status wording that reflects actual evidence, such as `agent_orchestration_ready`, `trace_policy_ready`, `captured_replay_blocked`, `simulation_ownership_ready`, `baseline_ownership_ready`, `trace_export_ready`, `captured_replay_ready`, or `blocked_pending_antigravity_capture`; keep UI and final demo rows planned unless real UI/demo evidence exists from another phase.
- Acceptance criteria: Matrix does not mark mobile, dashboard, final prototype, full simulation, full baseline, final documentation, screenshots, demo video, VM-038, or VM-040 complete because of this phase alone. VM-014, VM-015, and VM-023 remain planned unless actual metric outputs, dashboard UI, README evidence, and screenshots/recordings exist in later phases.
- Verification method: Review `git diff -- planning/supporting/verification_matrix.md` and compare changed rows to evidence artifacts.
- Dependencies: P3-T15, P3-T17.
- What not to do: Do not overclaim final evidence, screenshots, demo recordings, or UI behavior.

### Task P3-T19

- Task ID: P3-T19
- Task name: Create Phase 3 agent orchestration evidence manifest
- Purpose: Record real implementation and verification facts for this phase without fabricating evidence.
- Files/directories involved: `evidence/demo/phase3_agent_orchestration_evidence.md`.
- Exact action to perform: Create or finalize the evidence manifest with source docs read, Phase 3 dependency carry-forward gate result, prior dependency check, files created/modified, commands run, test results, export status, live/captured Antigravity status, missing evidence if blocked, matrix updates, remaining risks, and handoff notes for mobile/dashboard/simulation phases.
- Acceptance criteria: Manifest identifies this as blueprint Phase 3 agent orchestration evidence produced by implementing `planning/phases/phase4.md`; contains actual command outputs or summarized results, no fake screenshots/traces, explicit provenance for any exported trace, clear blocked status if real Antigravity evidence is unavailable, and explicit validation status for Signal Fusion `signal_fusion` output linkage.
- Verification method: Manual manifest review plus file existence check for referenced trace exports.
- Dependencies: P3-T01, P3-T15, P3-T18.
- What not to do: Do not invent command outputs, raw trace refs, demo recordings, or screenshots.

### Task P3-T20

- Task ID: P3-T20
- Task name: Run final phase test suite and polish
- Purpose: Ensure the implementation is ready for its one planned audit.
- Files/directories involved: `packages/agents/`, `packages/contracts/`, `packages/scenario/`, root package scripts, `README.md`, `planning/supporting/verification_matrix.md`, `evidence/demo/phase3_agent_orchestration_evidence.md`, `evidence/traces/`.
- Exact action to perform: Run the full agents test suite, relevant contract/scenario regression tests, type-checks, and trace export command if real/captured evidence is available. Fix only Phase 3 agent orchestration defects found by tests. Update the evidence manifest with final results, including Signal Fusion `signal_fusion` validation results.
- Acceptance criteria: Tests pass or failures are documented as blockers; no forbidden files are modified; no UI files are created; evidence export status is honest; Signal Fusion output linkage validates through `outputType: "signal_fusion"` or the implementation reports a validation blocker; final git status is summarized.
- Verification method: Run the commands listed in Section 36 and inspect final `git status --short`.
- Dependencies: P3-T01 through P3-T19.
- What not to do: Do not widen scope into mobile, dashboard, Phase 6 simulation/baseline engine, or final submission polish.

## 36. Step-by-step verification tasks

### Task P3-V01

- Task ID: P3-V01
- Task name: Verify prior dependency gate
- Purpose: Confirm this phase did not paper over missing prior work.
- Files/directories involved: `packages/contracts/`, `packages/scenario/`, `packages/agents/`, `evidence/`, root package metadata.
- Exact action to perform: Inspect required dependency artifacts from Section 8, verify Phase 3 dependency carry-forward status for consumed dependencies, and compare findings to evidence manifest notes.
- Acceptance criteria: Missing dependencies are either absent because implementation stopped, or present and documented; no unresolved Phase 3 carry-forward issue blocks agent orchestration; no prior phase scope was recreated.
- Verification method: Run file existence checks and review `evidence/demo/phase3_agent_orchestration_evidence.md`.
- Dependencies: P3-T01.
- What not to do: Do not accept implementation that silently created missing contract/scenario artifacts inside this phase.

### Task P3-V02

- Task ID: P3-V02
- Task name: Verify approved role coverage
- Purpose: Confirm role set is exactly the locked six-agent workflow.
- Files/directories involved: `packages/agents/src/roles/`, `packages/agents/src/orchestration/agent-step-plan.ts`, role coverage tests.
- Exact action to perform: Run role coverage tests and inspect exports for approved agent names only.
- Acceptance criteria: Only six approved agent enum values appear; every main scenario step has at least one required agent owner; no extra role is exported.
- Verification method: Run the active package-manager equivalent of the agents role coverage test.
- Dependencies: P3-T04.
- What not to do: Do not allow extra roles to sneak in as helper agents.

### Task P3-V03

- Task ID: P3-V03
- Task name: Verify AgentRun, AgentOutput, and AgentTraceEvent contract validation
- Purpose: Ensure trace evidence uses executable contracts instead of ad hoc objects.
- Files/directories involved: `packages/agents/src/trace/`, `packages/contracts/`, trace tests.
- Exact action to perform: Run tests that validate generated run, output, and trace records against shared schemas and relationship rules, including the Signal Fusion output contract gate.
- Acceptance criteria: Valid records pass; invalid ids, missing required fields, bad enum values, missing refs, unsafe provenance, invalid Signal Fusion output types, and Signal Fusion masquerading as another output type fail.
- Verification method: Run `trace-linkage.test.ts` and related contract regression tests.
- Dependencies: P3-T06, P3-T07, P3-T08.
- What not to do: Do not accept snapshots that only match TypeScript shapes without runtime contract validation.

### Task P3-V04

- Task ID: P3-V04
- Task name: Verify tool-call and no-tool-call policy
- Purpose: Prevent fake state-changing Antigravity outputs.
- Files/directories involved: `packages/agents/src/trace/tool-call-policy.ts`, `packages/agents/src/trace/no-tool-call-policy.ts`, policy tests.
- Exact action to perform: Run tests for state-changing outputs with and without tool refs, reasoning-only outputs with valid reasons, captured replay rows with missing state-changing detail, and invalid broad reasons.
- Acceptance criteria: State-changing missing-tool cases fail for live and captured replay modes; pure reasoning/evaluation valid no-tool-call cases pass; broad or evasive reasons fail.
- Verification method: Run `tool-call-policy.test.ts` and `no-fake-trace-evidence.test.ts`.
- Dependencies: P3-T09.
- What not to do: Do not manually waive policy failures.

### Task P3-V05

- Task ID: P3-V05
- Task name: Verify observe-reason-decide-act-evaluate-adapt coverage
- Purpose: Confirm the trace proves the required agentic loop.
- Files/directories involved: `packages/agents/src/trace/trace-timeline.ts`, orchestrator tests, exported trace if available.
- Exact action to perform: Run the canonical scenario through the orchestrator and inspect event kinds across the full timeline.
- Acceptance criteria: The timeline includes at least one `observe`, `reason`, `decide`, `act`, `evaluate`, and `adapt` event, linked to canonical step ids and contract-valid agent outputs. Signal Fusion trace rows link to `signal_fusion` outputs and fail validation if their output linkage is missing or substituted.
- Verification method: Run `agent-orchestrator.test.ts` and inspect the generated timeline summary in test output or evidence manifest.
- Dependencies: P3-T11.
- What not to do: Do not count scenario-engine event logs as Antigravity trace events.

### Task P3-V06

- Task ID: P3-V06
- Task name: Verify multi-crisis, heat, and allocation reasoning
- Purpose: Confirm the heat emergency has real operational consequence.
- Files/directories involved: Resource Allocation role, Severity role, Communication role, multi-crisis tests.
- Exact action to perform: Run tests that cover `step_005_heat_signal` and `step_006_heat_escalation`, then inspect allocation and message outputs.
- Acceptance criteria: Heat incident receives severity reasoning, at least one protected/assigned relevant resource, heat-specific message output, and simulation assumption review.
- Verification method: Run `multi-crisis-reasoning.test.ts`.
- Dependencies: P3-T12, P3-T13.
- What not to do: Do not accept heat as a static card without trace-backed allocation consequence.

### Task P3-V07

- Task ID: P3-V07
- Task name: Verify water-main recovery and mobile verification gate
- Purpose: Confirm recovery depends on accepted mobile verification.
- Files/directories involved: Classification role, Verification/Recovery role, Resource Allocation role, Communication role, recovery tests.
- Exact action to perform: Run the scenario through `step_008_mobile_verification` and inspect field-report quality, classification deltas, resource release/reallocation, utility message, alert correction, and trace adaptation.
- Acceptance criteria: Water-main reclassification/confirmation does not occur before accepted verification in the main path; accepted verification satisfies the Section 18 quality gate; incomplete/delayed/unable/low-confidence/contradictory reports cap confidence or request more verification; post-verification outputs include confidence delta, recovery action ledger refs, utility/correction refs, and adapt trace.
- Verification method: Run `recovery-reasoning.test.ts`.
- Dependencies: P3-T12.
- What not to do: Do not accept a hard-coded reclassification that bypasses the mobile report.

### Task P3-V08

- Task ID: P3-V08
- Task name: Verify degraded-mode and secondary robustness reasoning
- Purpose: Confirm robustness evidence is trace-backed.
- Files/directories involved: Verification/Recovery/Robustness role, Signal Fusion role, degraded-mode tests.
- Exact action to perform: Run stale traffic, duplicate social downweight, and low-location-confidence cases through the orchestrator.
- Acceptance criteria: Stale traffic links to data-quality, degraded-mode, fallback action ledger, and trace refs; duplicate and low-location-confidence cases produce evaluate traces without overconfident classification; Signal Fusion robustness traces use contract-valid `signal_fusion` outputs for duplicate/downweight and low-location-confidence reasoning.
- Verification method: Run `degraded-mode-reasoning.test.ts` plus relevant signal fusion robustness tests.
- Dependencies: P3-T12.
- What not to do: Do not accept README-only robustness claims.

### Task P3-V09

- Task ID: P3-V09
- Task name: Verify simulation and baseline ownership links
- Purpose: Ensure Phase 6 metric work will be agent-owned, not standalone dashboard math.
- Files/directories involved: `packages/agents/src/simulation/`, simulation-baseline tests.
- Exact action to perform: Run tests for `simulation` and `baseline` AgentOutputs, assumption refs, metric helper refs, fairness explanation, and trace linkage.
- Acceptance criteria: Simulation/baseline outputs cannot validate without ownership refs; baseline fairness explanation includes same-input rule and assumed 45-minute correction delay caveat.
- Verification method: Run `simulation-baseline-ownership.test.ts`.
- Dependencies: P3-T13.
- What not to do: Do not accept metric tables without Antigravity interpretation links.

### Task P3-V10

- Task ID: P3-V10
- Task name: Verify mobile/dashboard evidence feed selectors
- Purpose: Confirm later UI phases can consume canonical evidence without inventing new state.
- Files/directories involved: `packages/agents/src/evidence/evidence-feed-selectors.ts`, feed selector tests.
- Exact action to perform: Run selector tests for mobile and dashboard feeds and inspect returned refs.
- Acceptance criteria: Mobile feed keeps responder verification central and includes verification/replan/degraded responder refs; dashboard feed remains scenario-bounded and includes trace/action/simulation/baseline/degraded/robustness refs; selectors return canonical ids and labels only.
- Verification method: Run `evidence-feed-selectors.test.ts`.
- Dependencies: P3-T14.
- What not to do: Do not accept copied business objects or UI-only state fields.

### Task P3-V11

- Task ID: P3-V11
- Task name: Verify trace export honesty
- Purpose: Ensure exported evidence is real live/captured Antigravity evidence or explicitly blocked.
- Files/directories involved: `packages/agents/src/trace/trace-export.ts`, `evidence/traces/`, `evidence/demo/phase3_agent_orchestration_evidence.md`.
- Exact action to perform: Run trace export command if live/captured evidence is available. If unavailable, verify no trace JSON was created and the evidence manifest records the blocked status.
- Acceptance criteria: Exported trace file validates and labels provenance, or no export exists and blocked status is documented. No test-only rows are exported, no invalid `AgentTraceEvent.provenance = captured_replay` appears, and no fake `rawTraceRef` is referenced.
- Verification method: Inspect `evidence/traces/` and manifest references.
- Dependencies: P3-T15, P3-T19.
- What not to do: Do not create empty trace files to satisfy paths.

### Task P3-V12

- Task ID: P3-V12
- Task name: Verify documentation and matrix honesty
- Purpose: Confirm docs and matrix do not overclaim this phase.
- Files/directories involved: `README.md`, `packages/agents/README.md`, `planning/supporting/verification_matrix.md`, `evidence/demo/phase3_agent_orchestration_evidence.md`.
- Exact action to perform: Review docs and matrix changes against actual evidence. Search for claims of completed mobile UI, dashboard UI, full simulation, full baseline, final demo recording, screenshots, real alerts, real dispatch, production readiness, or completed VM rows outside this phase's evidence.
- Acceptance criteria: Docs only claim implemented agent orchestration and honest evidence status; matrix rows use allowlisted evidence statuses or blocked status; no unrelated rows are marked complete.
- Verification method: Manual diff review plus `rg` searches for risky terms.
- Dependencies: P3-T17, P3-T18, P3-T19.
- What not to do: Do not let documentation polish substitute for evidence.

### Task P3-V13

- Task ID: P3-V13
- Task name: Verify forbidden file and scope guardrails
- Purpose: Confirm this phase stayed within planned scope.
- Files/directories involved: full repository git diff.
- Exact action to perform: Inspect `git status --short` and relevant diffs. Confirm no forbidden planning documents were modified, no UI files were created, `planning/phases/phase5.md` was not created, deleted, or modified by this implementation phase, and no new crisis types, sources, or agent roles were added.
- Acceptance criteria: Only allowed files changed; no UI implementation exists; pre-existing `planning/phases/phase5.md` is allowed but was not created, deleted, or modified by this phase; scope remains scenario-bounded.
- Verification method: Run `git status --short`, `rg --files apps`, and targeted `rg` searches for new roles/source/crisis values.
- Dependencies: P3-T20.
- What not to do: Do not revert user-owned unrelated changes; report them separately if present.

## 37. Manual review checklist

- The file being executed is `planning/phases/phase4.md`, and it expands blueprint **Phase 3: Antigravity agent orchestration and trace timeline**.
- Only six approved agents are implemented.
- Agents consume scenario engine outputs; they do not own streams or step timing.
- `AgentRun`, `AgentOutput`, and `AgentTraceEvent` objects validate against shared contracts.
- Signal Fusion output linkage uses the approved `AgentOutput.outputType = signal_fusion` contract and fails validation if any substitute output type is used.
- Trace rows cover observe, reason, decide, act, evaluate, and adapt.
- Every state-changing Antigravity-generated or captured-replay output has tool/action refs.
- Every no-tool-call reason is precise and limited to reasoning/evaluation without state change.
- Action ledger entries use exact contract action types/statuses and link to triggering object, target object, trace ids, and related canonical objects.
- Simulation and baseline outputs include Antigravity assumption/fairness ownership links.
- False-positive flood recovery depends on accepted mobile verification that satisfies the field-evidence quality gate.
- Heat emergency has real allocation/message/metric-assumption consequence.
- Stale traffic degraded mode has trace-backed fallback.
- Duplicate/downweight and low-location-confidence secondary robustness are trace-backed through contract-valid `signal_fusion` outputs where Signal Fusion owns the reasoning.
- Evidence export is live/captured Antigravity evidence or honestly blocked.
- At least one real or captured Antigravity trace set covers signal fusion, classification or severity, allocation or recovery, and degraded-mode reasoning before later final UI evidence rendering; otherwise the handoff explicitly requires user approval before Phase 5/6 final evidence rendering.
- Captured replay status is represented through run/output provenance and manifest metadata, not invalid trace provenance.
- README and verification matrix do not overclaim UI, full simulation, final demo, screenshots, or prototype completion.
- No forbidden source planning documents are modified.
- `planning/phases/phase5.md` was not created, deleted, or modified by this phase; pre-existing cleaned-stack phase files are allowed.

## 38. Definition of done

This phase is done when:

- Agents package exists and passes tests.
- Six approved roles are implemented with role ownership maps.
- Orchestrator consumes deterministic scenario-engine outputs and produces validated run/output/trace records.
- Canonical scenario steps have trace coverage for observe, reason, decide, act, evaluate, and adapt.
- Signal fusion, classification, severity, allocation, alert sequencing, verification/recovery, degraded mode, simulation ownership, and baseline ownership are represented.
- Signal Fusion emits `AgentOutput` records only with `outputType: "signal_fusion"` and only with the narrow object refs allowed by `planning/supporting/data_contracts.md`.
- Action ledger linkage is explicit for operational actions.
- Tool-call and no-tool-call policies prevent fake state-changing traces.
- Mobile/dashboard evidence feed selectors expose canonical refs for later UI phases.
- Evidence manifest records actual commands, outputs, export status, blockers, and handoff notes.
- Exported trace evidence, if present, is backed by live or captured Antigravity run provenance.
- `planning/supporting/verification_matrix.md` is updated conservatively based on real evidence.
- No implementation files outside allowed phase scope are created or modified.

## 39. Do's

- Do keep the implementation scenario-bounded.
- Do keep mobile verification central to the recovery story.
- Do validate every run/output/trace record against shared contracts.
- Do make evidence linkage explicit from signal to agent output to action to trace to later UI.
- Do use the approved `signal_fusion` output type for Signal Fusion trace linkage and fail validation for any non-contract or substitute output type.
- Do label captured replay evidence clearly.
- Do keep `AgentTraceEvent.provenance` values inside the trace-event contract enum.
- Do separate deterministic helper arithmetic from Antigravity interpretation.
- Do make simulation and baseline ownership available before Phase 6.
- Do record blockers honestly in the evidence manifest.
- Do preserve synthetic and simulated labels.

## 40. Don'ts

- Do not create fake Antigravity traces.
- Do not create decorative logs without object refs.
- Do not create fake `AgentOutput` records or use another agent's output type for Signal Fusion.
- Do not add new agent roles.
- Do not reclassify water-main before accepted mobile verification in the main path.
- Do not let dashboard replay replace mobile verification in the main story.
- Do not implement mobile screens, dashboard screens, full simulation engine, or full baseline engine in this phase.
- Do not modify source planning documents.
- Do not create `planning/phases/phase5.md`.
- Do not use real personal data, real social scraping, real alerts, or real dispatch.
- Do not overclaim verification matrix statuses.

## 41. MVP cutline

Must finish in this phase:

- Six role definitions and ownership maps.
- Orchestrator coverage for the main 11 scenario steps.
- Contract validators for run/output/trace records.
- Strict tool-call and no-tool-call policy.
- Action ledger linkage for recovery and degraded-mode actions.
- Mobile-first evidence feed selectors and scenario-bounded dashboard feed selectors.
- Simulation and baseline ownership refs, without full metric-engine implementation.
- Honest evidence manifest, tests, and matrix updates.

Nice to finish if time and fixtures allow:

- Real live Antigravity trace export.
- Real captured replay export.
- `step_r03_rate_limit_fallback` robustness evidence.

Blocked only with approval gate for handoff:

- No live/captured Antigravity evidence is acceptable only for code handoff if the manifest clearly records blocked status, no fake trace JSON exists, and later phases are instructed to pause for user approval and record any approval in `evidence/demo/reduced_evidence_approval.md` before final UI/judging evidence rendering.
- Full simulation metric tables and full baseline metric engine, because those remain later-phase work.

## 42. Risks and mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Live Antigravity execution is unavailable | Phase cannot honestly produce live trace evidence | Implement adapter boundary and captured replay support; mark evidence blocked if no real capture exists; never export fake traces |
| Signal Fusion uses the wrong `AgentOutput.outputType` | Trace export can fail validation or invite fake output records | Require `outputType: "signal_fusion"` for Signal Fusion and fail validation for every substitute or non-contract type |
| Agents look like labels over static fixtures | Judges see scripted UI instead of agentic workflow | Require run/output/trace records with observed inputs, reasoning, actions, state deltas, evaluation/adaptation, and tool/action refs |
| Trace linkage becomes too complex | Later UI phases cannot render evidence quickly | Keep trace summaries concise and link through canonical ids, not nested custom objects |
| no-tool-call reasons hide missing actions | Fake evidence can pass tests | Validate no-tool-call reasons only for non-state-changing reasoning/evaluation |
| Captured replay provenance is represented in the wrong field | Trace rows fail contract validation or hide replay status | Keep `AgentTraceEvent.provenance` contract-valid and label replay through linked run/output provenance plus manifest metadata |
| Simulation/baseline ownership drifts to dashboard math | Phase 6 evidence becomes weak | Add `simulation` and `baseline` AgentOutputs with assumption refs, metric helper refs, and Antigravity interpretation |
| Mobile centrality weakens | Mandatory mobile deliverable looks decorative | Make verification task creation and `step_008_mobile_verification` adaptation explicit in trace/feed outputs |
| Dashboard scope creep | Later dashboard becomes citywide product | Evidence feed selectors remain scenario-bounded and expose only DrainGuard refs |
| Matrix overclaims completion | Audits lose trust | Use conservative statuses and tie each change to manifest or trace evidence |

## 43. Handoff notes for Phase 5 planner

The next phase-plan artifact should likely be `planning/phases/phase5.md`, expanding blueprint **Phase 4: Mobile responder app** unless `planning/blueprint.md` has changed by explicit user instruction.

Phase 5 planner should assume this phase provides:

- Six-agent orchestration package.
- Role ownership maps.
- Trace timeline exports or honest blocked status.
- Signal Fusion trace/output linkage through the approved `signal_fusion` AgentOutput contract.
- Mobile evidence feed selector with verification task, status/submission, replan result, degraded notice, and trace refs.
- Agent-generated verification task evidence at `step_007_utility_clue`.
- Adaptation evidence at `step_008_mobile_verification`.
- Action ledger refs for responder-relevant tasks and recovery outcomes.

Phase 5 planner should focus on:

- Expo mobile responder app.
- Assignment feed.
- Incident detail.
- Verification task form.
- Status updates.
- Message review.
- Confirmation/replan result.
- Degraded notices.
- Synthetic labels.
- Making mobile verification the causal trigger for recovery in the demo.

Phase 5 planner must not:

- Recreate agents or trace contracts.
- Move recovery causality into dashboard controls.
- Make mobile a passive dashboard.
- Create citywide mobile features.
- Treat missing Antigravity evidence as complete if this phase recorded a blocker.
- Treat invalid or missing Signal Fusion `AgentOutput` linkage as complete evidence.

## 44. Handoff notes for Phase 4 implementation agent

Before implementation:

- Read every source document listed in Section 4.
- Confirm previous implementation phases exist.
- Confirm Phase 3 dependency carry-forward status for dependencies consumed by this phase.
- Inspect active package manager.
- Treat existing uncommitted changes as user-owned.
- Use existing contracts and scenario exports.
- Stop rather than editing `planning/supporting/data_contracts.md` or planning docs.
- Stop before export if Signal Fusion output linkage does not validate against the approved `signal_fusion` contract.

During implementation:

- Implement tests alongside code.
- Keep all writes inside allowed files.
- Use the active package manager.
- Keep `test-only-executor` output out of `evidence/traces/`.
- Record real command results in `evidence/demo/phase3_agent_orchestration_evidence.md`.
- Prefer blocked status over fake evidence when live/captured Antigravity evidence is unavailable.
- Prefer a validation failure or implementation blocker over fake Signal Fusion output records when `signal_fusion` linkage is missing or invalid.

Before final handoff:

- Run verification tasks in Section 36.
- Summarize trace export provenance.
- Summarize matrix changes.
- Summarize blockers and remaining risks.
- Confirm `planning/phases/phase5.md` was not created, deleted, or modified by this phase; pre-existing cleaned-stack phase files are allowed.

## 45. Handoff notes for Phase 4 auditor

Audit this phase against:

- `planning/phases/phase4.md` Sections 1 through 45.
- `planning/supporting/data_contracts.md` Sections 31, 31A, 31B, 32, 35G, 38, and 40.
- `planning/blueprint.md` Sections 15, 23, 25, 26, 31, and 32.
- `planning/supporting/architecture.md` Sections 9, 11, 13 through 20, and 21.
- `planning/supporting/demo_plan.md` Sections 6 through 8 and 21.
- `planning/supporting/verification_matrix.md` VM-002, VM-003, VM-005 through VM-023, VM-030 through VM-034, and VM-040.

Auditor priority checks:

- Fatal if fake Antigravity traces are exported.
- Fatal if Signal Fusion uses any `AgentOutput.outputType` other than `signal_fusion`, masquerades as another role, or exports trace rows that require output ids without contract-valid `signal_fusion` linkage.
- Fatal if new agent roles are introduced.
- Fatal if state-changing Antigravity outputs lack tool/action refs.
- Fatal if water-main reclassification bypasses accepted mobile verification in the main path.
- Fatal if the phase modifies forbidden planning documents.
- P1 if simulation/baseline outputs lack Antigravity ownership refs.
- P1 if action ledger linkage is incomplete for visible actions.
- P1 if trace coverage misses one of observe, reason, decide, act, evaluate, or adapt.
- P1 if matrix or README overclaims mobile, dashboard, full simulation, full baseline, screenshots, recordings, or final prototype evidence.
- P2 if docs are unclear about captured replay versus live Antigravity evidence.
- P2 if mobile/dashboard evidence feed selectors copy business state instead of returning canonical refs.

The auditor should produce a phase audit report only if requested by the user or workflow. The auditor should not remediate implementation directly unless explicitly assigned remediation.
