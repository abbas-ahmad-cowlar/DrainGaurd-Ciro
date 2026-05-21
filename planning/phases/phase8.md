# Phase 7: Documentation, demo rehearsal, evidence capture, and submission package

Requested file: `planning/phases/phase8.md`.

This `planning/phases/phase8.md` artifact is the eighth phase-plan file in the repository, but it expands the blueprint's exact next phase name: **Phase 7: Documentation, demo rehearsal, evidence capture, and submission package**.

The phase-file numbering is intentionally one ahead of the blueprint phase numbering. `planning/phases/phase7.md` expands blueprint **Phase 6: Simulation, baseline comparison, recovery, and degraded mode** and hands off to this file. This phase packages the completed DrainGuard CIRO prototype for judging without inventing product behavior, changing the demo story, or replacing missing evidence with claims.

Planning note: final-package constraints are incorporated directly into this active phase plan, including secondary robustness proof count, Antigravity simulation/baseline ownership, core captures, metric provenance, mobile-causality linkage, README boundaries, baseline delay rationale, and numbering labels. The phase must be executable from the active planning stack alone; optional coordinator-supplied carry-forward notes may be used only if explicitly provided. If any of those carry-forward constraints are not satisfied by real evidence or an honest blocker, Phase 8 must document the blocker and must not mark the affected README, manifest, recording, screenshot, trace, or `planning/supporting/verification_matrix.md` claim as ready.

Active planning paths: use `context.md`, `planning/blueprint.md`, this assigned file under `planning/phases/`, and relevant support docs under `planning/supporting/`. Root-level planning doc names are not active execution targets. Do not create duplicate root-level planning files to satisfy missing-path checks. Do not read `planning/mastermind.md`, archived source files, or archived audit/remediation files during execution; any carry-forward constraints must be present in this active plan or in explicit coordinator notes.

Cleaned-stack phase-file rule: all phase plans already exist in `planning/phases/`. Forbidden phase-file checks in this file are based on starting file inventory and git diff, not file existence. Pre-existing cleaned-stack phase files are allowed; this implementation phase must not create, delete, or modify phase plans unless the user explicitly requests plan remediation.

## 1. Phase title

**Phase 7: Documentation, demo rehearsal, evidence capture, and submission package**

## 2. Phase goal

Create the final judge-facing documentation and evidence package for DrainGuard CIRO.

At the end of this phase, the repository must contain a practical submission package that lets judges understand, run, inspect, and trust the prototype:

- `README.md` with setup, architecture, data schemas, Antigravity usage, demo flow, evidence links, assumptions, privacy/safety, baseline, robustness, cost, latency, scalability, limitations, and submission notes.
- Final documentation under `docs/submission/` that summarizes architecture, data schema, Antigravity evidence, privacy/safety, cost/latency/scalability, and judge-facing explanation without modifying source planning documents.
- Evidence folders populated with real traces, screenshots, recording notes, rehearsal logs, and submission manifest entries.
- A rehearsed 3-5 minute demo path that preserves the mobile verification hinge, baseline proof, degraded-mode proof, and Antigravity trace proof.
- A fallback demo path that can still tell the same story if live Antigravity, optional API, dashboard rendering, mobile mirroring, or recording logistics fail.
- `planning/supporting/verification_matrix.md` updated only with real completed evidence and honest blocked/skipped status where evidence is missing.

## 3. Why this phase matters

DrainGuard CIRO can only score well if the working prototype and the evidence are easy to inspect. The hackathon requires more than a polished UI: judges need to see Antigravity orchestration, mobile-centered adaptation, traceable decisions, simulated actions, baseline comparison, robustness evidence, privacy/safety posture, and cost/latency/scaling reasoning.

This phase matters because final submission work is where many good prototypes lose points. A missing README section, an unlinked trace export, an unrehearsed five-minute demo, or overclaimed synthetic evidence can make a strong build look unfinished. The goal is to make the evidence package calm, specific, and honest.

This phase is documentation and evidence packaging only. It does not add product features, change scoring logic, change scenario steps, edit source planning documents, or create new phase plans.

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
- `planning/phases/phase8.md`
- `planning/supporting/architecture.md`
- `planning/supporting/data_contracts.md`
- `planning/supporting/visual_design.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/verification_matrix.md`
- Optional coordinator-supplied final-package carry-forward notes, if explicitly provided.

Authoritative priority for this phase:

1. `context.md` for challenge context, selected decisions, deliverable expectations, source provenance, and active execution reading rules.
2. `planning/blueprint.md` for the exact phase name, final submission checklist, expected evidence paths, README requirements, and Phase 7 definition of done.
3. `planning/supporting/demo_plan.md` for exact demo timing, screen order, required recordings, screenshot list, narration, fallback path, and Antigravity usage recording expectation.
4. `planning/supporting/verification_matrix.md` for requirement-to-evidence rows VM-001 through VM-040 and honest evidence status.
5. `planning/phases/phase7.md` for the simulation, baseline, recovery, degraded-mode, and robustness evidence that this phase must package.
6. `planning/supporting/architecture.md` and `planning/supporting/data_contracts.md` for accurate architecture and schema documentation.
7. `planning/supporting/visual_design.md` for screenshot/rehearsal quality, readable labels, mobile-first emphasis, and no generic marketing presentation.
8. Optional coordinator-supplied final-package carry-forward notes only if they are explicitly provided for this task.

If this phase plan conflicts with `planning/blueprint.md`, `planning/supporting/demo_plan.md`, `planning/supporting/verification_matrix.md`, or `planning/supporting/data_contracts.md`, the implementation agent must stop and report the conflict. It must not edit source planning documents to make the conflict disappear.

## 5. Inputs

Required planning inputs:

- Project title: DrainGuard CIRO.
- Challenge: #AISeekho 2026 Google Antigravity Hackathon, Challenge 3, Crisis Intelligence & Response Orchestrator.
- Canonical scenario run id: `sr_dg_demo_001`.
- Canonical incidents: `inc_g10_water_001` and `inc_heat_zone_h_001`.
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
- Required demo runtime target: 4:40, acceptable range 3:45 to 4:55.
- Required main demo beats: mobile opening, multi-source fusion, heat incident, allocation trade-off, alert sequencing, mobile verification, recovery, degraded mode, before/after simulation, baseline comparison, and Antigravity trace evidence.
- Required labels: `Synthetic demo data`, `Scenario estimates`, `Same synthetic inputs`, `Simulated draft, not sent`, `Human approval required`, and `Traffic feed stale. Using cached traffic plus field reports.`
- Required baseline metrics: `responseTimeMinutes`, `congestionIndex`, `resourceUtilizationPct`, `heatVulnerabilityCoveragePct`, `alertSideEffectRiskScore`, and `correctionTimeMinutes`.
- Required privacy posture: synthetic data only, no personal data, no real public alerts, no real dispatch, no production authority.
- Required Antigravity evidence posture: traceable observe/reason/decide/act/evaluate/adapt events, AgentRun ids, AgentOutput ids, tool/action refs or explicit no-tool-call reasons, captured/raw trace refs, and cost/latency labels.
- Required LLM-backed evidence posture: final Antigravity claims must be backed by real Google Antigravity / Gemini-backed LLM agent execution or clearly labeled captured replay of a real prior run. Test-only adapters, hardcoded role payloads, fixture outputs, and deterministic helper arithmetic must be labeled as non-evidence and cannot satisfy agentic judging claims.
- Required final form/source posture: record whether the final submission form or organizer source was available, when it was checked, what deliverables it requires, and whether it changes the Antigravity usage recording requirement. If no source-backed exception exists, keep the 2-3 minute Antigravity usage recording required.

Required Phase 7 carry-forward evidence gates:

- At least two secondary robustness proofs beyond stale traffic are required for normal readiness. Default pair: `step_r01_duplicate_social_downweight` and `step_r02_low_location_confidence`; if low-location proof is unavailable, `step_r03_rate_limit_fallback` becomes must-finish or the affected robustness rows remain blocked.
- Normal readiness requires one real or captured `simulation` AgentOutput and one real or captured `baseline` AgentOutput linked to AgentRun, AgentTraceEvent, helper metric refs, and action ledger refs. Blocked Antigravity ownership may be documented honestly, but it is not evidence-ready without explicit user acceptance of reduced evidence recorded in `evidence/demo/reduced_evidence_approval.md`.
- Core captures for simulation, baseline, recovery, heat, degraded mode, mobile replan, trace timeline, and two secondary robustness cases are required unless a real environment blocker and fallback artifact are documented.
- Metric values must be packaged with formula summary, input refs, helper metric refs, AgentRun/AgentOutput refs, assumption values, clamp/range or scenario-estimate policy, and limitation notes.
- Recovery evidence must link to the accepted mobile verification artifact or clearly labeled captured replay artifact, accepted `FieldVerificationReport` id, `ResponderStatusUpdate` chain, trace/action refs, and live-vs-replayed provenance.
- Baseline manual-review delay must be labeled as an assumed synthetic scenario delay and include a sensitivity note explaining that DrainGuard remains faster because accepted mobile verification triggers immediate replanning.

Required implementation inputs from previous phases:

- Phase 1 implementation should provide repo setup, evidence folder discipline, package-manager baseline, and README skeleton or enough structure to create one.
- Phase 2 implementation should provide shared contracts, validators, canonical ids, fixtures, and view model boundaries.
- Phase 3 implementation should provide deterministic scenario engine outputs and mock streams.
- Phase 4 implementation should provide Antigravity orchestration, trace/action/evidence feed, AgentRun/AgentOutput refs, and captured trace strategy.
- Phase 5 implementation should provide mobile responder app evidence, accepted verification report flow, and mobile-triggered replan handoff.
- Phase 6 implementation should provide dashboard Operations, Decisions, and Evidence views with bounded scenario evidence.
- Phase 7 implementation should provide final simulation, baseline, recovery, degraded-mode, heat outcome, and robustness evidence or honest blockers.

Blocking input rules:

- Stop if the repository has no working prototype artifacts and the task would become implementation instead of documentation/evidence packaging.
- Stop if final docs would need to invent unimplemented behavior, fake screenshots, fake traces, fake costs, fake latency, or fake recordings.
- Stop if mobile verification evidence is absent and no honest blocked/fallback note exists.
- Stop if Antigravity trace evidence is absent and no captured-run or blocked-run explanation exists.
- Final package must include real/captured Antigravity evidence or an explicitly user-approved reduced-evidence note recorded in `evidence/demo/reduced_evidence_approval.md`. Without that approval record, affected README, recording, screenshot, trace, and `planning/supporting/verification_matrix.md` claims must remain blocked.
- If final evidence uses captured replay, README, demo narration, trace index, and screenshots must label it as captured replay from a real LLM-backed Antigravity/Gemini run, not as live execution.
- Stop if Phase 7 evidence for baseline, simulation, recovery, degraded mode, or robustness is missing and the README would otherwise overclaim completion.
- Stop if the Phase 7 carry-forward evidence gates above are not either satisfied by real/captured evidence or recorded as explicit blockers with affected matrix rows kept blocked.
- Stop if coordinator-supplied carry-forward notes are explicitly provided and cannot be reconciled against Phase 7 outputs, or reveal unresolved P0/P1 findings or evidence-affecting P2 findings that would make final claims, demo timing, matrix status, evidence, safety, or submission readiness dishonest.

## 6. Outputs

Phase outputs:

- Final `README.md`.
- Submission documentation under `docs/submission/`.
- Evidence package manifests under `evidence/`.
- Real trace exports under `evidence/traces/` or clear captured/blocked trace notes.
- Real screenshots under `evidence/screenshots/` or honest blocked/fallback notes; missing core captures must keep affected matrix rows blocked.
- Demo scripts, rehearsal logs, fallback plan, and recording checklist under `evidence/demo/`.
- Main 3-5 minute demo recording file or recording path note.
- Separate 2-3 minute Antigravity usage recording file or source-backed final-form exception note.
- Final submission manifest listing every included artifact, path, purpose, and evidence status.
- Final repository cleanup report.
- `planning/supporting/verification_matrix.md` updated with real evidence paths and honest statuses.

Hackathon output cutline:

- Global must-not-cut sequence for the May 20 deadline: mobile opening, multi-source water signal, heat as competing resource demand, candidate allocation trade-off, staged alert draft with simulated label, mobile verification submission, water-main recovery/reallocation, degraded-mode fallback, final trace/baseline proof, README/evidence links, and a recordable 3-5 minute demo path.
- Must finish: `README.md`, required submission docs under `docs/submission/`, evidence manifest, demo script, rehearsal log, screenshot index, trace index, baseline/recovery/degraded evidence links, privacy/safety note, cost/latency/scalability note, final submission checklist, fallback plan, final form/source status note, main 3-5 minute demo recording or exact outside-repo/upload path, separate 2-3 minute Antigravity usage recording or source-backed final-form exception, and verification matrix update.
- Should finish: final recordings stored directly in `evidence/demo/` when size permits, extra architecture/data-schema polish beyond required summaries, and a concise alternate shorter demo cut.
- Nice to finish: extra screenshots, alternate shorter demo cut, additional trace annotations, and optional visual evidence index thumbnails.
- Never pull forward: new product features, new schema fields, new agent behavior, new scenario steps, or a new phase file.
- Cut first: extra screenshots, advanced chart polish, optional real weather, optional rate-limit proof when duplicate plus low-location robustness evidence are available, noncritical dashboard polish, and docs beyond required submission sections. Do not broaden scope while mobile verification, Antigravity trace proof, baseline, degraded mode, README evidence links, and demo recording are incomplete.

Outputs this phase must not produce:

- Implementation code.
- New product behavior.
- New scenario steps.
- New crisis types, stakeholders, resource types, signal sources, or scoring definitions.
- Edits to source planning documents other than the required final `planning/supporting/verification_matrix.md` evidence status update.
- Fake traces, fake screenshots, fake recordings, or fabricated benchmark numbers.
- `planning/phases/phase9.md` or any other new phase file.

## 7. Non-goals

This phase must not:

- Modify archived/historical source files or active planning documents except the exact active file this phase explicitly permits for evidence updates.
- Create `planning/phases/phase9.md`.
- Write implementation code.
- Add or change app screens, data models, scenario logic, agent prompts, scoring logic, baseline calculations, or simulation helpers.
- Invent missing evidence in documentation.
- Change the demo story, ordering, or mobile-first hinge.
- Replace mobile verification with dashboard replay in the primary narrative.
- Present synthetic estimates as measured real-world outcomes.
- Present simulated public alert drafts as real alert delivery.
- Remove, rewrite, or delete audit files.
- Treat optional real weather as required for the demo.

## 8. Dependencies from previous phases

This repository's phase-file numbering intentionally differs from blueprint phase numbering:

- `planning/phases/phase1.md` expands blueprint Phase 0: Project setup and evidence discipline.
- `planning/phases/phase2.md` expands blueprint Phase 1: Scenario model and shared contract implementation planning using the approved `planning/supporting/data_contracts.md`.
- `planning/phases/phase3.md` expands blueprint Phase 2: Scenario engine and mock signal streams.
- `planning/phases/phase4.md` expands blueprint Phase 3: Antigravity agent orchestration and trace timeline.
- `planning/phases/phase5.md` expands blueprint Phase 4: Mobile responder app.
- `planning/phases/phase6.md` expands blueprint Phase 5: Full operations dashboard bounded to DrainGuard scenario.
- `planning/phases/phase7.md` expands blueprint Phase 6: Simulation, baseline comparison, recovery, and degraded mode.
- This file, `planning/phases/phase8.md`, expands blueprint Phase 7: Documentation, demo rehearsal, evidence capture, and submission package.

Hard dependencies from Phase 1:

- Evidence directory discipline exists or can be created without touching product code.
- Active package manager and run commands can be discovered from actual workspace files.
- README skeleton exists or `README.md` can be created in this phase.

Hard dependencies from Phase 2:

- Canonical contracts, ids, and schema names are stable enough to document.
- Data schema documentation can reference actual exported or planned contract names without creating new ones.

Hard dependencies from Phase 3:

- Deterministic scenario timeline exists or blockers are documented.
- Mock signal streams and synthetic-data labels are available for screenshots and demo narration.

Hard dependencies from Phase 4:

- AgentRun, AgentOutput, AgentTraceEvent, action refs, and evidence refs exist or their absence is documented.
- Antigravity trace evidence can be exported, captured, or honestly described as blocked.

Hard dependencies from Phase 5:

- Mobile responder task, status update, verification form, accepted report, and post-submit replan evidence exist or are explicitly blocked.
- Mobile screenshots or recordings can prove that the mobile action causes recovery.

Hard dependencies from Phase 6:

- Dashboard Operations, Decisions, and Evidence views exist or blockers are documented.
- Dashboard remains bounded to the selected DrainGuard scenario and supports the demo sequence.

Hard dependencies from Phase 7:

- Simulation/baseline/recovery/degraded-mode evidence exists or is documented as blocked.
- Baseline comparison uses same inputs and labels measured/estimated/assumed values.
- Recovery is operational, not just a label change.
- Stale traffic degraded mode and at least two secondary robustness cases are evidence-backed or honestly blocked.

## 9. Files/directories expected to be created

Expected documentation directories:

- `docs/`
- `docs/submission/`

Expected documentation files:

- `README.md` if absent, or a completed replacement/update if present.
- `docs/submission/architecture-summary.md`
- `docs/submission/data-schema-summary.md`
- `docs/submission/antigravity-evidence.md`
- `docs/submission/privacy-safety.md`
- `docs/submission/cost-latency-scalability.md`
- `docs/submission/baseline-robustness-notes.md`
- `docs/submission/judge-facing-explanation.md`
- `docs/submission/submission-checklist.md`

Expected evidence directories:

- `evidence/`
- `evidence/demo/`
- `evidence/screenshots/`
- `evidence/traces/`
- `evidence/archive/`

Expected evidence index files:

- `evidence/README.md`
- `evidence/demo/demo_script.md`
- `evidence/demo/demo_rehearsal_log.md`
- `evidence/demo/demo_recording_checklist.md`
- `evidence/demo/demo_fallback_plan.md`
- `evidence/demo/antigravity_usage_recording_script.md`
- `evidence/demo/reduced_evidence_approval.md` only if the user explicitly approves a reduced-evidence path
- `evidence/demo/submission_package_manifest.md`
- `evidence/screenshots/screenshot_index.md`
- `evidence/traces/trace_index.md`
- `evidence/archive/archive_index.md`

Expected trace artifacts, when real exports are available:

- `evidence/traces/final_antigravity_trace_sr_dg_demo_001.json`
- `evidence/traces/final_antigravity_trace_sr_dg_demo_001.md`
- `evidence/traces/final_agent_run_summary_sr_dg_demo_001.json`

Expected demo recording artifacts, when recordings are stored in the repo:

- `evidence/demo/final_demo_video.mp4`
- `evidence/demo/final_antigravity_usage_recording.mp4`

If video files are stored outside the repository because of size limits, create exact path/link notes in `evidence/demo/submission_package_manifest.md` and `README.md`.

Expected final screenshot artifacts:

- `evidence/screenshots/final_mobile_opening_assignment_shell.png`
- `evidence/screenshots/final_mobile_verification_task.png`
- `evidence/screenshots/final_mobile_incident_detail_competing_hypotheses.png`
- `evidence/screenshots/final_mobile_verification_form_before_submit.png`
- `evidence/screenshots/final_mobile_post_submit_plan_updated.png`
- `evidence/screenshots/final_dashboard_operations_signal_fusion.png`
- `evidence/screenshots/final_dashboard_operations_heat_escalation.png`
- `evidence/screenshots/final_dashboard_decisions_allocation_comparison.png`
- `evidence/screenshots/final_dashboard_decisions_alert_sequence.png`
- `evidence/screenshots/final_dashboard_recovery_after_mobile_verification.png`
- `evidence/screenshots/final_dashboard_degraded_mode_banner.png`
- `evidence/screenshots/final_dashboard_evidence_before_after_metrics.png`
- `evidence/screenshots/final_dashboard_evidence_baseline_comparison.png`
- `evidence/screenshots/final_dashboard_evidence_trace_timeline.png`
- `evidence/screenshots/final_dashboard_heat_evidence.png`
- `evidence/screenshots/final_robustness_duplicate_signal_downweight.png`
- `evidence/screenshots/final_robustness_low_location_confidence.png`
- `evidence/screenshots/final_robustness_rate_limit_or_api_fallback.png` if available

Expected cleanup/archive files:

- `evidence/archive/phase8_scratch_notes_preserved.md` only if Phase 8 creates scratch notes that contain useful rationale.

Archive folder clarification:

- `evidence/archive/` is an output-only Phase 8 evidence preservation folder. It is not the historical root `archive/` folder and does not authorize reading archived source, archived audits, or archived remediation files.
- Only Phase 8-created scratch notes may be summarized or preserved in `evidence/archive/`. Existing root audit/remediation files must be left untouched unless the user explicitly asks otherwise.

## 10. Files expected to be modified

Existing files the Phase 8 implementation agent may modify:

- `README.md` if it already exists.
- `planning/supporting/verification_matrix.md`, but only to update evidence paths, owner phase, status, and verification notes based on real completed artifacts.
- `apps/mobile/README.md` if it exists and needs final run/evidence notes.
- `apps/dashboard/README.md` if it exists and needs final run/evidence notes.
- `packages/agents/README.md` if it exists and needs final trace/export notes.
- `packages/scenario/README.md` if it exists and needs final deterministic scenario notes.
- `packages/contracts/README.md` if it exists and needs final schema documentation links.

Existing files this phase must not modify:

- Source planning documents: `context.md`, `planning/blueprint.md`, `planning/supporting/architecture.md`, `planning/supporting/visual_design.md`, `planning/supporting/demo_plan.md`, `planning/supporting/data_contracts.md`.
- Previous phase plans: `planning/phases/phase1.md` through `planning/phases/phase7.md`.
- Existing review/remediation files: preserve if present, but do not treat them as mandatory execution inputs.
- Product implementation files, unless a README in that package is being updated.
- Lockfiles, package manifests, app code, test code, fixtures, schemas, or generated build outputs.

## 11. README requirements

`README.md` must be the main judge-facing entry point. It must be accurate enough that a judge or reviewer can understand what the project is, run it if the prototype exists, and inspect evidence without reading every planning file.

Required README sections:

- Project title and one-line thesis.
- Hackathon challenge alignment.
- Demo scenario summary.
- What is real, mocked, synthetic, optional, and never real.
- Quick start or run instructions based on actual package scripts and workspace files.
- Tools, APIs, and local dependencies.
- Mobile app overview and why mobile verification is the causal hinge.
- Dashboard overview with Operations, Decisions, and Evidence views only.
- Architecture summary with module responsibilities and data flow.
- Data schema summary with links to `docs/submission/data-schema-summary.md` and `planning/supporting/data_contracts.md`.
- Antigravity usage and evidence section.
- Agent role table covering six agents.
- Trace/evidence table linking run ids, output ids, scenario steps, and artifact paths.
- Demo video section with target runtime, script link, final recording path, and fallback path.
- Baseline comparison section with same-input fairness note and exact metric names.
- Before/after simulation section with scenario-estimate labels.
- Recovery section explaining that the water accumulation is real and the flood hypothesis is corrected.
- Robustness/degraded-mode section covering stale traffic plus secondary robustness evidence.
- Privacy and synthetic-data note.
- Cost, latency, and scalability note with every number labeled measured, estimated, or assumed.
- Limitations and explicit out-of-scope list.
- Final submission checklist and artifact index.

README must not:

- Claim production readiness.
- Claim real emergency dispatch, real alert delivery, real social scraping, or personal data use.
- Claim live API dependence for the primary demo.
- Mark Antigravity evidence as live if it is captured/replayed.
- Mark baseline, simulation, recovery, degraded mode, or robustness complete without real evidence paths.
- Hide blockers behind vague wording.

The `Tools, APIs, and local dependencies` README section must state:

- Google Antigravity role and whether evidence is live, captured replay, blocked, or not applicable.
- Expo/React Native mobile app target, if implemented.
- React/Next.js operations dashboard target, if implemented.
- Deterministic mock streams and optional real weather adapter status.
- Package manager and scripts discovered from actual repository files.
- External APIs, browser/device tooling, recording tools, or local dependencies that are unavailable or blocked, with reasons.
- A clear note that external live APIs are not required for the primary demo path.

## 12. Architecture documentation requirements

Create `docs/submission/architecture-summary.md` as a final submission summary, not a replacement for `planning/supporting/architecture.md`.

The architecture summary must include:

- One-paragraph architecture thesis.
- Module table for Scenario Engine, Signal Ingestion, Antigravity Orchestration, Incident State Store, Confidence/Severity Scoring, Resource Allocation, Simulation/Baseline, Action Ledger, Notification/Alert Drafting, Mobile App, Dashboard, Trace/Evidence Logger, and Optional Real Weather Adapter.
- Data flow from scenario signal to normalized signal to agent output to state update to mobile/dashboard UI to trace/evidence export.
- Runtime boundary and state ownership.
- Mobile write boundary: responder status and field verification only.
- Dashboard write boundary: scenario controls and simulated alert approvals only.
- Antigravity provenance boundary: which outputs are agent-generated, deterministic helper calculations, static fixtures, or human demo controls.
- Replay/captured-evidence boundary for backup demo.
- Out-of-scope architecture list.

The architecture summary must reference `planning/supporting/architecture.md` as the planning source of truth and must not modify it.

## 13. Data schema documentation requirements

Create `docs/submission/data-schema-summary.md` as a judge-readable schema guide.

The schema summary must include:

- Object inventory table covering `Signal`, `SignalCluster`, `Incident`, `CrisisClassification`, `SeverityAssessment`, `Resource`, `ResourceAllocation`, `AllocationPlan`, `StakeholderMessage`, `PublicAlert`, `FieldVerificationTask`, `FieldVerificationReport`, `ResponderStatusUpdate`, `SimulationResult`, `BaselineComparison`, `DegradedModeEvent`, `AgentTraceEvent`, `AgentRun`, `AgentOutput`, `ActionLedgerEntry`, `ScenarioTimelineEvent`, `DashboardViewModel`, `MobileViewModel`, `Zone`, `ZoneRiskProfile`, `ResourceInventorySnapshot`, `ResourceAssignment`, `CandidatePlanScore`, and `DataQualityStatus`.
- Purpose, owner module, primary evidence use, and example artifact link for each major object.
- Canonical scenario step table from `step_001_social_water` through `step_011_baseline_compare`.
- Secondary robustness fixture ids.
- Confidence and severity scale summary.
- Synthetic-data and privacy flags.
- AgentRun/AgentOutput/AgentTraceEvent relationship.
- Simulation/baseline relationship and same-input rule.
- Action ledger relationship to traces, messages, incidents, and metrics.

The schema summary must reference `planning/supporting/data_contracts.md` for exact field definitions and must not add new fields, ids, enums, or scoring bands.

## 14. Antigravity/agent evidence documentation requirements

Create `docs/submission/antigravity-evidence.md` and `evidence/traces/trace_index.md`.

The documentation must explain:

- Six agent responsibilities.
- Which scenario steps each agent observes or changes.
- What counts as observe, reason, decide, act, evaluate, and adapt evidence.
- How AgentRun ids, AgentOutput ids, trace event ids, tool/action refs, and no-tool-call reasons are linked.
- How simulation and baseline AgentOutputs connect Antigravity interpretation to deterministic helper metrics.
- How captured traces are labeled if live Antigravity execution is unavailable during recording.
- How fallback/replay mode avoids implying live execution.
- Where raw/captured trace exports live.
- Which trace rows appear in the main demo and which are supplemental evidence.

Required trace index table columns:

- Scenario step id.
- Agent name.
- Trace event id.
- AgentRun id.
- AgentOutput id.
- Visible state change.
- Tool/action ref or no-tool-call reason.
- Artifact path.
- Evidence status: real, captured replay, blocked, or not applicable.

## 15. Demo video script requirements

Create `evidence/demo/demo_script.md`.

The script must preserve the `planning/supporting/demo_plan.md` story and timing:

- 0:00-0:20: mobile assignment shell with synthetic data label.
- 0:20-0:55: dashboard Operations signal fusion and initial flood vs water-main hypotheses.
- 0:55-1:25: heat incident escalation.
- 1:25-2:00: candidate allocation trade-off and selected plan.
- 2:00-2:25: staged alert draft and side-effect reasoning.
- 2:25-3:10: mobile responder status update and verification submission.
- 3:10-3:35: dashboard reclassification, resource release/reassignment, corrected messages, and action ledger.
- 3:35-3:50: stale traffic degraded-mode banner and trace row.
- 3:50-4:35: before/after metrics, same-input baseline, and Antigravity trace evidence.
- 4:35-4:40: close with mobile-first thesis and synthetic-data reminder.

The script must include:

- Exact screen order.
- Narration bullets for each segment.
- Scenario step controls to trigger.
- Screenshot/recording evidence expected from each segment.
- Cut ladder if rehearsal exceeds five minutes.
- Backup narration line from `planning/supporting/demo_plan.md`.

The script must not become a feature tour or add extra story beats.

## 16. Demo rehearsal requirements

Create `evidence/demo/demo_rehearsal_log.md`.

At minimum, record two rehearsals:

- Rehearsal 1: dry run with timing, blockers, missing artifacts, and cut decisions.
- Rehearsal 2: final pre-record run after fixes or fallback decisions, with target runtime between 3:45 and 4:55.

Each rehearsal entry must include:

- Date/time.
- Operator.
- Build/app URLs or device names used.
- Whether mobile, dashboard, traces, screenshots, and recordings were live or replayed.
- Segment timing actuals.
- Total runtime.
- Missed beats.
- Evidence capture status.
- Console/runtime issues observed.
- Final decision: ready, ready with fallback, or blocked.

Demo rehearsal must verify that the mobile verification submission visibly triggers dashboard replanning. If it does not, the main demo is blocked and the fallback path must be documented honestly.

The final pre-record rehearsal must happen before capturing the final main demo and Antigravity usage recordings. After recording, the implementation agent must play back the files or exact outside-repo artifacts and verify runtime, screen order, labels, audio/narration clarity, mobile hinge, baseline proof, degraded proof, and trace proof.

## 17. Screenshot/screen recording requirements

Create `evidence/screenshots/screenshot_index.md` and populate required screenshots from real running UI where possible.

The screenshot index must include:

- Artifact path.
- Screen name.
- Scenario step id.
- Viewport/device.
- Evidence claim supported.
- Synthetic/simulated labels visible.
- Capture status: captured, skipped with reason, or blocked.

Required screenshot set:

- Mobile opening assignment shell.
- Mobile verification task.
- Mobile incident detail with competing hypotheses.
- Mobile verification form before submit.
- Mobile post-submit plan updated state.
- Dashboard signal fusion.
- Dashboard heat escalation.
- Dashboard allocation comparison.
- Dashboard staged alert sequence.
- Dashboard recovery after mobile verification.
- Dashboard degraded-mode banner.
- Dashboard before/after metrics.
- Dashboard baseline comparison.
- Dashboard Antigravity trace timeline.
- Heat evidence.
- Duplicate signal downweight evidence.
- Low-location-confidence evidence.
- Rate-limit/API fallback evidence if implemented.

Core capture gate:

- Submission-critical captures are mobile opening, mobile verification task, mobile incident detail, mobile verification form, mobile post-submit plan-updated state, dashboard signal fusion, dashboard heat escalation, dashboard allocation comparison, dashboard staged alert sequence, dashboard recovery after mobile verification, dashboard degraded-mode banner, dashboard before/after metrics, dashboard baseline comparison, dashboard Antigravity trace timeline, heat evidence, duplicate signal downweight evidence, and low-location-confidence evidence.
- Core captures may be replaced only by a recorded clip, trace export, or exact outside-repo artifact path that supports the same claim and is listed in the manifest.
- If a core capture and fallback are both missing, the related `planning/supporting/verification_matrix.md` row must remain blocked and Phase 8 must not be marked ready for submission.
- Rate-limit/API fallback remains optional only if duplicate and low-location-confidence already satisfy the two-secondary-robustness proof gate. If low-location proof is unavailable, rate-limit/API fallback becomes a core capture or blocked evidence item.

Screen recordings:

- Main 3-5 minute demo recording.
- Separate 2-3 minute Antigravity usage recording unless the final submission form explicitly removes it.

If recording files are not stored in the repo, the manifest must name the exact external path or submission upload filename.

A script, screenshot sequence, or fallback plan does not satisfy the main demo recording requirement by itself. If the main demo recording is missing, Phase 8 is not submission-ready unless a user-accepted fallback video package or exact outside-repo/upload artifact path is recorded.

## 18. Evidence package requirements

Create `evidence/demo/submission_package_manifest.md`.

The manifest must include:

- Project name.
- Scenario run id.
- Artifact table with path, artifact type, evidence claim, source phase, status, and notes.
- Trace export table.
- Screenshot table.
- Recording table.
- README/doc table.
- Verification matrix update summary.
- Known blockers or skipped artifacts.
- Final submission checklist status.
- Final submission form/source status: source checked, date/time checked, availability, deliverable changes, exact exception wording if any, and whether Antigravity usage recording remains required.
- Phase 7 carry-forward checklist status for secondary robustness count, Antigravity simulation/baseline ownership, core captures, metric provenance, mobile-causality refs, README boundaries, baseline delay rationale, and numbering labels.

Required evidence categories:

- Mobile proof.
- Dashboard proof.
- Antigravity trace proof.
- Multi-source signal proof.
- Crisis classification/severity proof.
- Resource allocation proof.
- Public alert/stakeholder message proof.
- Mobile verification and recovery proof.
- Before/after simulation proof.
- Same-input baseline proof.
- Stale traffic degraded-mode proof.
- Secondary robustness proof.
- Privacy/synthetic-data proof.
- Cost/latency/scalability proof.
- Demo rehearsal proof.
- Fallback demo proof.

The evidence package must be traceable, not decorative. Every artifact should support a specific claim from `planning/supporting/verification_matrix.md`, `planning/blueprint.md`, or `planning/supporting/demo_plan.md`.

The manifest must distinguish complete evidence from blocked evidence. Blocked rows are acceptable for honesty, but they must keep the related README claim and `planning/supporting/verification_matrix.md` row from being marked ready.

## 19. Privacy and synthetic-data note requirements

Create `docs/submission/privacy-safety.md` and a README summary.

The note must state:

- All scenario data is synthetic or mock unless explicitly labeled optional auxiliary context.
- Synthetic citizen/social reports contain no real names, handles, phone numbers, home addresses, or personal identifiers.
- Vulnerability and population data are aggregate synthetic assumptions.
- Public alerts are simulated drafts and are not sent.
- Stakeholder messages are simulated and are not delivered.
- No real emergency dispatch or production command authority exists.
- Optional real weather, if used, is auxiliary and not required for the primary demo.
- Scores are decision-support estimates, not scientific probabilities or real-world forecasts.
- Screen recordings and screenshots should not expose personal accounts, tokens, API keys, private browser tabs, or local secrets.

The note must reference visible UI labels in the screenshot index.

## 20. Cost/latency/scalability note requirements

Create `docs/submission/cost-latency-scalability.md` and a README summary.

Every number must be labeled as one of:

- Measured.
- Estimated.
- Assumed.
- Not measured because the required live run was unavailable.

Required content:

- Antigravity calls per scenario run.
- AgentRun count per scenario run.
- Optional API calls per scenario run.
- Estimated or measured cost per demo run.
- Local response latency per scenario step.
- Slowest scenario step and reason.
- Screenshot/recording capture overhead if relevant.
- 10x scaling discussion.
- 100x scaling discussion.
- Known bottlenecks.
- What would need to change for production, clearly framed as out of scope.
- Source of each number: AgentRun summary, trace export, command output, manual timing, estimate formula, or explicit assumption.
- Measurement method when measured, or reason the value is estimated, assumed, or not measured.

If exact cost data is unavailable, the document must say so and use a labeled estimate or assumption. It must not silently invent measured numbers.

Do not invent performance or cost claims. Every number must link to a Phase 4/7 manifest, AgentRun summary, measured command output, or be labeled as an estimate or assumption with rationale.

## 21. Baseline comparison documentation requirements

Create the baseline section inside `docs/submission/baseline-robustness-notes.md` and summarize it in README.

The baseline documentation must explain:

- Baseline is a plausible rule-based system, not a strawman.
- Both baseline and DrainGuard use the same synthetic signals, zones, resources, and metric definitions.
- Both systems receive the mobile field verification signal at `step_008_mobile_verification`.
- DrainGuard replans immediately; baseline waits for simulated manual review.
- The baseline correction delay is an assumed scenario delay if not measured.
- Baseline manual-review delay rationale: the baseline logs the field report for coordinator review instead of triggering automatic replanning, so correction is delayed by manual triage.
- Baseline sensitivity note: even under a shorter manual review delay, DrainGuard remains faster because accepted mobile verification triggers immediate replanning.
- Metrics are scenario estimates.

Required metric table:

| Metric | Rule baseline | DrainGuard CIRO | Label |
| --- | --- | --- | --- |
| `responseTimeMinutes` | 28 | 18 | scenario estimate |
| `congestionIndex` | 78 | 54 | scenario estimate |
| `resourceUtilizationPct` | 88 | 72 | scenario estimate |
| `heatVulnerabilityCoveragePct` | 40 | 84 | scenario estimate |
| `alertSideEffectRiskScore` | 72 | 34 | scenario estimate |
| `correctionTimeMinutes` | 45 | 8 | assumed/estimated scenario value unless measured |

If Phase 7 implementation produced different contract-valid final values, use the implemented values and explain the difference from `planning/supporting/demo_plan.md`. Do not create a mismatch between README, dashboard, screenshots, and `planning/supporting/verification_matrix.md`.

Metric provenance table required for each baseline and before/after metric:

| Field | Requirement |
| --- | --- |
| Metric name | Use the exact contract/demo metric name. |
| Value and unit | Match implementation, dashboard, screenshots, README, and matrix. |
| Evidence label | Measured, estimated, assumed, or not measured. |
| Formula summary | Human-readable calculation or scenario-estimate rule. |
| Input object refs | Signals, incidents, resources, zones, action ledger entries, or scenario assumptions used. |
| Helper metric ref | Deterministic helper/provenance id, if available. |
| AgentRun/AgentOutput ref | `simulation` or `baseline` Antigravity ownership refs, or blocked status. |
| Assumption values | Any fixed scenario assumptions used to justify the value. |
| Clamp/range policy | Any threshold, rounding, clamp, or score-band rule applied. |
| Limitation note | What the metric does not prove, especially for synthetic estimates. |

## 22. Robustness/degraded-mode documentation requirements

Create the robustness section inside `docs/submission/baseline-robustness-notes.md` and summarize it in README.

Required degraded-mode proof:

- Stale or unavailable traffic feed at `step_009_traffic_stale`.
- Fallback to cached traffic plus field reports.
- Lowered data quality or confidence-impact label.
- More conservative alert sequencing.
- Trace row documenting fallback decision.
- Screenshot path.

Required secondary robustness proof:

- Duplicate citizen/social signal downweight: `step_r01_duplicate_social_downweight`.
- Low-confidence or missing location handling: `step_r02_low_location_confidence`.
- Rate-limit/API fallback: `step_r03_rate_limit_fallback`, if implemented or honestly blocked.

Normal robustness readiness requires at least two secondary robustness proofs beyond `step_009_traffic_stale`. The default required pair is duplicate downweight plus low-location-confidence handling. If low-location proof is unavailable, rate-limit/API fallback becomes must-finish or the affected robustness rows must remain blocked.

For each robustness case, document:

- Input condition.
- Expected behavior.
- Artifact path.
- Trace id or blocker reason.
- README claim status.

README-only robustness claims are not enough. Each case must be screenshot-backed, trace-backed, or explicitly marked blocked.

## 23. Submission checklist requirements

Create `docs/submission/submission-checklist.md` and mirror the highest-level status in README.

Required checklist items:

- Working prototype.
- Mobile responder app.
- Operations dashboard bounded to DrainGuard scenario.
- 3-5 minute demo video.
- 2-3 minute Antigravity usage recording or final-form exception.
- Antigravity traces/logs.
- README evidence package.
- Baseline comparison.
- Robustness evidence.
- False-positive flood classification recovery evidence.
- False-negative or early low-confidence heat escalation evidence.
- Before/after simulation evidence.
- Stakeholder notification evidence.
- Privacy/safety note.
- Cost/latency/scalability note.
- Clearly labeled synthetic data.
- Simulated alerts only, not real public alerting.
- Final verification matrix update.
- Backup demo path.
- Final submission form/source status.
- Phase 7 carry-forward gate status.

Each item must have a status:

- Complete with artifact path.
- Complete outside repo with exact submission filename/path.
- Blocked with reason.
- Not applicable with source reason.

No final-form exception is valid without a source note. If the final submission form is unavailable, the checklist must say so and keep the Antigravity usage recording required.

## 24. Final verification matrix update requirements

Update `planning/supporting/verification_matrix.md` after evidence capture.

Permitted changes:

- Add artifact paths to evidence notes.
- Update status from `planned` to a precise evidence-backed status such as `complete_evidence_captured`, `complete_recording_captured`, `complete_docs_only`, `blocked_evidence_missing`, or `not_applicable_final_form`.
- Add final verification method notes.
- Add demo timestamp references.
- Add scenario step ids if evidence paths make them clearer.

Status taxonomy:

| Row type | Allowed complete status | Blocked/incomplete status |
| --- | --- | --- |
| Documentation-only rows | `complete_docs_only` only when no behavior evidence is required | `blocked_evidence_missing` or `planned` |
| Recording rows | `complete_recording_captured` or complete outside repo with exact path | `blocked_evidence_missing` or source-backed `not_applicable_final_form` |
| Behavior/evidence rows | `complete_evidence_captured` with screenshot, trace, recording, command output, or manifest artifact | `blocked_evidence_missing`, `planned`, or another precise blocked status |
| Prototype/readiness rows | Complete only when working app evidence, recordings, screenshots, traces, README, manifest, and matrix links support the claim | `blocked_evidence_missing` or `planned` |

`complete_docs_only` may be used only for documentation-only rows or final-form/source-status rows. It must not be used for mobile behavior, Antigravity traces, dashboard behavior, simulation, baseline, robustness, working prototype, screenshots, or recordings.

Compact status mapping:

- Documentation rows: `complete_docs_only` only when no behavior evidence is required, otherwise `complete_evidence_captured`.
- Behavior/UI rows: `complete_evidence_captured` only.
- Recording rows: `complete_recording_captured`, exact outside-repo path, or source-backed `not_applicable_final_form`.
- Missing evidence: `blocked_evidence_missing`, `planned`, or another precise blocked status.

Do not use `complete_docs_only` for VM-001, VM-002, VM-003, VM-014 through VM-023, VM-027, VM-028, VM-038, or VM-040.

Forbidden changes:

- Do not change requirement text.
- Do not change source requirement references unless they were objectively wrong and the change is documented in the manifest.
- Do not remove rows.
- Do not mark rows complete without real evidence.
- Do not mark the prototype, demo, Antigravity usage recording, baseline, robustness, or README complete because prose exists.
- Do not overstate captured replay as live evidence.

Rows that require special care:

- VM-001 mobile proof.
- VM-002 and VM-003 Antigravity orchestration and traces.
- VM-014 and VM-015 simulation and impact visualization.
- VM-016 recovery.
- VM-017 heat false-negative/low-confidence escalation.
- VM-019 through VM-022 robustness/degraded mode.
- VM-023 baseline comparison.
- VM-024 privacy/synthetic safety.
- VM-025 cost/latency/scalability.
- VM-026 README/documentation.
- VM-027 demo video.
- VM-028 Antigravity usage recording.
- VM-038 working prototype.
- VM-040 end-to-end evidence package.

## 25. Demo fallback plan requirements

Create `evidence/demo/demo_fallback_plan.md`.

Fallback plan must cover:

- Live Antigravity unavailable: use saved trace export and label run as captured replay.
- Optional real weather unavailable: use deterministic mock weather.
- Dashboard rendering unstable: use pre-recorded dashboard clips or screenshots.
- Mobile mirroring unavailable: use recorded mobile clip showing verification submission.
- Scenario controls fail: use exported snapshots and screenshot sequence.
- Time exceeds 5 minutes: compress degraded mode to one banner and one trace row, then compress heat narration while preserving active heat evidence.
- Time collapses below 3 minutes: preserve signal fusion, resource trade-off, mobile verification, recovery, and trace/baseline proof.

Fallback plan must include the exact backup narration:

> For reliability, this recording uses deterministic scenario controls. The trace timeline shown here links each summary row to an Antigravity run id, output id, and captured trace reference for the same scenario run.

Fallback plan must not let dashboard replay replace mobile verification in the primary story. If replay is used, it must be labeled captured/replayed mobile verification.

## 26. Judge-facing explanation requirements

Create `docs/submission/judge-facing-explanation.md`.

The explanation must be concise enough to read before watching the demo:

- What DrainGuard CIRO is.
- Why the selected scenario matters.
- What Antigravity coordinates.
- Why mobile is central.
- How the system handles uncertainty.
- What changes after field verification.
- How the baseline comparison is fair.
- How degraded mode and robustness are shown.
- What is synthetic and what is real in the prototype.
- What the judge should inspect in the evidence package.

The explanation must not:

- Add new product features.
- Use marketing claims that are not backed by evidence.
- Say the system predicts real floods, sends real alerts, or dispatches real responders.

## 27. Repository cleanup requirements

Repository cleanup in this phase means making final artifacts inspectable. It does not mean deleting planning history or implementation files.

Required cleanup:

- Remove empty evidence files created by Phase 8 if they have no useful content.
- Move Phase 8 scratch notes that contain useful rationale to `evidence/archive/phase8_scratch_notes_preserved.md`. This output-only folder is not the historical root `archive/` folder and does not authorize reading archived source, archived audits, or archived remediation files.
- Ensure evidence indexes point to existing files or clearly mark skipped/blocked captures.
- Ensure README links resolve to existing paths.
- Ensure videos are either present or manifest paths are exact.
- Ensure screenshots use final names from Section 9 or explain deviations.
- Ensure no secrets, API keys, tokens, personal data, or unrelated local screenshots are included.
- Run `git status --short` and record changed paths in the final handoff.

For cleanup purposes, "empty evidence file" means a zero-byte or accidental Phase 8 scratch file only. Required index files must remain even if they contain only blocked, skipped, or outside-repo status rows. Do not delete `evidence/README.md`, `evidence/screenshots/screenshot_index.md`, `evidence/traces/trace_index.md`, `evidence/demo/submission_package_manifest.md`, `evidence/archive/archive_index.md`, or required submission docs because they are sparse.

Forbidden cleanup:

- Do not move or delete active planning docs, current audit/remediation files, final evidence artifacts, or verification matrix entries without user approval.
- Historical audit artifacts should not be packaged unless explicitly requested by the coordinator.
- Do not delete phase plans.
- Do not rewrite source planning docs for neatness.
- Do not remove evidence of blockers.
- Do not use destructive git commands.

## 28. Archive/temporary audit file handling requirements

Current audit/remediation files, if present outside the active planning stack, must not be moved or deleted without user approval.

`evidence/archive/` is for Phase 8-created evidence scratch preservation only. It is not the root `archive/` folder and must not be treated as permission to read historical archived planning, audit, or remediation files.

If Phase 8 creates temporary notes, rehearsal notes, audit scratch files, or manual review drafts:

- Preserve useful rationale in `evidence/archive/phase8_scratch_notes_preserved.md`.
- Record the original temporary filename and why the content was preserved.
- Delete only empty Phase 8 scratch files that contain no useful information, and record that cleanup in the final handoff.
- Archive only clearly marked scratch files, superseded generated indexes, temporary packaging drafts, or obsolete evidence copies after final replacements are linked.
- Do not move or delete current audit/remediation files without explicit user approval.

If the coordinator explicitly supplies prior-phase carry-forward notes:

- Review them before Phase 8 implementation.
- Summarize the Phase 7 carry-forward checklist in `evidence/demo/submission_package_manifest.md`.
- Do not modify, move, archive, or delete them.
- Stop if they contain unresolved blockers that would make final evidence dishonest.

Before deleting any Phase 8 scratch note, preserve useful rationale verbatim or summarize it with original filename, date, and reason for preservation. The final handoff must list any deleted Phase 8 scratch files and where useful rationale was preserved.

## 29. Testing/verification requirements

Phase 8 is documentation and evidence packaging, but it must verify the actual prototype before claiming readiness.

Required command and manual checks:

- Run `git status --short` before and after work.
- Discover actual package manager and scripts from repository files.
- Run available lint, typecheck, test, and build commands for affected apps/packages if scripts exist.
- Start the mobile app or Expo web target if available and capture required mobile screenshots.
- Start the dashboard target if available and capture required dashboard screenshots.
- Check browser console/runtime logs during demo rehearsal where feasible.
- Run a full scenario walkthrough from mobile opening through baseline close.
- Run or inspect trace export for AgentRun, AgentOutput, and AgentTraceEvent linkage.
- Verify all README links and evidence manifest paths.
- Reject preview artifacts for VM-014, VM-015, and VM-023 unless a final Phase 7 artifact is also linked and marked final in the evidence manifest.
- Record final submission form/source status and keep Antigravity usage recording required if no source-backed exception exists.
- Verify no fake evidence, secrets, personal data, real alert sending, or production authority language exists.
- Verify final demo runtime is between 3:45 and 4:55 or fallback is documented.

If any command cannot run, the implementation agent must record:

- Command attempted.
- Exact failure or reason skipped.
- Impact on evidence.
- Whether fallback evidence exists.

No success claim may be made without command output, screenshot, recording, trace export, or an explicitly documented blocker.

## 30. Step-by-step implementation tasks

Execution-order note: task identifiers remain stable for audit compatibility, but dependencies control execution order. In particular, P7-T23 is the final pre-record rehearsal/fallback readiness gate and must run before P7-T14 captures final recordings.

### Task P7-T01

- Task ID: P7-T01
- Task name: Run final documentation preflight
- Purpose: Establish current repo, implementation, optional coordinator-note, and evidence state before packaging.
- Files/directories involved: full workspace; optional coordinator-supplied carry-forward notes; `planning/phases/phase8.md`; `planning/supporting/verification_matrix.md`.
- Exact action to perform: Run `git status --short`; review optional coordinator-supplied carry-forward notes only if explicitly provided; build the Phase 7 carry-forward checklist from Section 5; check final submission form/source availability; list existing top-level docs, app/package directories, evidence folders, screenshots, traces, and recordings; record findings in the working notes that will later be summarized in `evidence/demo/submission_package_manifest.md`.
- Acceptance criteria: The implementation agent knows which artifacts exist, which are missing, whether Phase 7 carry-forward blockers or carry-forward evidence gates exist, whether a source-backed final-form exception exists, and which files are user-owned or unrelated.
- Verification method: Preflight notes in manifest plus final git status comparison.
- Dependencies: None.
- What not to do: Do not create docs before checking for carry-forward blockers; do not modify source planning documents.

### Task P7-T02

- Task ID: P7-T02
- Task name: Inventory actual prototype commands and evidence sources
- Purpose: Ensure README and rehearsal steps use real commands and real artifacts.
- Files/directories involved: root package files if present; `apps/mobile/`; `apps/dashboard/`; `packages/`; `evidence/`.
- Exact action to perform: Inspect actual package manifests, app directories, package READMEs, existing evidence manifests, screenshots, traces, and test scripts; identify the commands that can run mobile, dashboard, tests, typecheck, and build; record unavailable commands honestly.
- Acceptance criteria: A command inventory exists for README and rehearsal logs, with no guessed package-manager commands.
- Verification method: Compare README quick start and rehearsal log against actual files.
- Dependencies: P7-T01.
- What not to do: Do not install new tooling or edit package manifests during this documentation phase.

### Task P7-T03

- Task ID: P7-T03
- Task name: Create final documentation and evidence folder structure
- Purpose: Provide stable destinations for submission docs, traces, screenshots, demo assets, and archived notes.
- Files/directories involved: `docs/submission/`; `evidence/`; `evidence/demo/`; `evidence/screenshots/`; `evidence/traces/`; `evidence/archive/`.
- Exact action to perform: Create the expected documentation and evidence directories from Section 9 if absent; create index files with concrete headings and artifact tables; do not create empty placeholder claims.
- Acceptance criteria: All required directories exist; each index file explains what belongs there and can be filled with real artifact rows.
- Verification method: `rg --files docs evidence` confirms expected paths; manual review confirms no fake evidence rows.
- Dependencies: P7-T01.
- What not to do: Do not create product code directories or implementation files.

### Task P7-T04

- Task ID: P7-T04
- Task name: Draft final README evidence entry point
- Purpose: Make the project understandable and inspectable from `README.md`.
- Files/directories involved: `README.md`; `docs/submission/`; `evidence/`; `planning/supporting/verification_matrix.md`.
- Exact action to perform: Create or update `README.md` with all sections listed in Section 11; include `Tools, APIs, and local dependencies`; link to docs and evidence paths; mark unavailable artifacts as blocked or pending final capture rather than complete.
- Acceptance criteria: README covers challenge alignment, setup, tools/APIs/local dependencies, architecture, schemas, Antigravity, demo, baseline, robustness, privacy, cost/latency/scalability, limitations, evidence package, and final checklist.
- Verification method: README checklist review against Section 11.
- Dependencies: P7-T02, P7-T03.
- What not to do: Do not claim evidence exists until artifact paths exist or blocker notes are written.

### Task P7-T05

- Task ID: P7-T05
- Task name: Write accurate setup and run documentation
- Purpose: Let judges and auditors run or understand the prototype without guessing.
- Files/directories involved: `README.md`; package READMEs that already exist; root package files if present.
- Exact action to perform: Document the actual package manager, install command, mobile command, dashboard command, test command, typecheck command, build command, deterministic scenario run flow, local tooling, Antigravity execution/captured status, and optional/blocked API status; include skipped/unavailable command notes.
- Acceptance criteria: Every command in README corresponds to a real script or is explicitly labeled unavailable with reason, and every tool/API dependency is labeled real, mock, optional, blocked, or not required for the primary demo.
- Verification method: Run feasible documented commands or verify scripts exist; record skipped commands in manifest.
- Dependencies: P7-T02, P7-T04.
- What not to do: Do not invent standard commands such as `npm run dev` unless the repo actually supports them.

### Task P7-T06

- Task ID: P7-T06
- Task name: Write architecture submission summary
- Purpose: Give judges a compact view of how the prototype works without making them read `planning/supporting/architecture.md`.
- Files/directories involved: `docs/submission/architecture-summary.md`; `README.md`.
- Exact action to perform: Create the architecture summary required in Section 12; include module responsibilities, data flow, state ownership, mobile/dashboard write boundaries, Antigravity provenance, and mocked/real/optional/never-real boundaries.
- Acceptance criteria: Summary matches `planning/supporting/architecture.md` and does not introduce new modules, runtime claims, or production authority.
- Verification method: Manual cross-check against `planning/supporting/architecture.md` Sections 1-24.
- Dependencies: P7-T03.
- What not to do: Do not modify `planning/supporting/architecture.md`; do not add an architecture that contradicts the planning source of truth.

### Task P7-T07

- Task ID: P7-T07
- Task name: Write data schema submission summary
- Purpose: Explain the shared data model and evidence linkage in judge-readable form.
- Files/directories involved: `docs/submission/data-schema-summary.md`; `README.md`; `planning/supporting/data_contracts.md`.
- Exact action to perform: Create the schema guide required in Section 13 using object names, scenario ids, confidence/severity scales, synthetic-data flags, AgentRun/AgentOutput links, and action ledger relationships from `planning/supporting/data_contracts.md`.
- Acceptance criteria: All required core schemas are covered; exact fields are referenced to `planning/supporting/data_contracts.md`; no new schema field, enum, or id is introduced.
- Verification method: Manual cross-check against `planning/supporting/data_contracts.md` headings and canonical scenario table.
- Dependencies: P7-T03.
- What not to do: Do not simplify by omitting AgentRun, AgentOutput, AgentTraceEvent, ActionLedgerEntry, SimulationResult, BaselineComparison, or DataQualityStatus.

### Task P7-T08

- Task ID: P7-T08
- Task name: Write Antigravity evidence documentation and trace index
- Purpose: Make agent orchestration inspectable and traceable instead of decorative.
- Files/directories involved: `docs/submission/antigravity-evidence.md`; `evidence/traces/trace_index.md`; `README.md`; trace exports if present.
- Exact action to perform: Document six agent roles, scenario-step coverage, observe/reason/decide/act/evaluate/adapt evidence, run/output ids, trace ids, tool/action refs, no-tool-call reasons, captured/live labels, and artifact paths.
- Acceptance criteria: Every visible Antigravity claim in README has a trace row, export path, or blocker note.
- Verification method: Trace index review against `planning/supporting/verification_matrix.md` VM-002 and VM-003.
- Dependencies: P7-T03, P7-T04.
- What not to do: Do not label deterministic helper arithmetic as Antigravity reasoning.

### Task P7-T09

- Task ID: P7-T09
- Task name: Export or preserve final trace evidence
- Purpose: Ensure traces/logs needed for submission are saved and indexed.
- Files/directories involved: `evidence/traces/`; `evidence/traces/trace_index.md`; `docs/submission/antigravity-evidence.md`; agent trace export files if present.
- Exact action to perform: Export or copy real/captured Antigravity trace files into `evidence/traces/`; if export is blocked, create a precise blocked note in `trace_index.md` naming the missing command, source, or run; link trace artifacts to scenario step ids and AgentRun/AgentOutput ids.
- Acceptance criteria: Trace evidence is either present and linked or honestly blocked; no trace row is decorative.
- Verification method: Open trace files and verify ids referenced in docs exist in exports or blocker notes.
- Dependencies: P7-T08.
- What not to do: Do not manufacture JSON logs or screenshots to imitate Antigravity traces.

### Task P7-T10

- Task ID: P7-T10
- Task name: Write final demo script
- Purpose: Give the recording operator an executable 3-5 minute story.
- Files/directories involved: `evidence/demo/demo_script.md`; `planning/supporting/demo_plan.md`; `README.md`.
- Exact action to perform: Create the timestamped script from Section 15 with screen order, narration bullets, step controls, expected evidence, and cut ladder.
- Acceptance criteria: Script matches `planning/supporting/demo_plan.md` timing and preserves mobile verification as the causal hinge.
- Verification method: Manual script review against `planning/supporting/demo_plan.md` Sections 3, 4, 11, and 18.
- Dependencies: P7-T04.
- What not to do: Do not add extra features, extra crisis types, or a long technical architecture tour.

### Task P7-T11

- Task ID: P7-T11
- Task name: Write Antigravity usage recording script
- Purpose: Prepare the separate 2-3 minute Antigravity usage evidence unless final form removes it.
- Files/directories involved: `evidence/demo/antigravity_usage_recording_script.md`; `docs/submission/antigravity-evidence.md`; `README.md`.
- Exact action to perform: Write a short script that shows how Antigravity coordinated agents, traces, run ids, output ids, actions, simulation/baseline interpretation, and recovery/degraded-mode reasoning; include final-form exception language only if P7-T01 recorded a source-backed exception.
- Acceptance criteria: Script can be recorded in 2-3 minutes, does not duplicate the main demo feature tour, and remains required unless a source-backed final-form exception is recorded.
- Verification method: Timed read-through.
- Dependencies: P7-T08, P7-T10.
- What not to do: Do not omit this artifact unless the final submission form explicitly removes it.

### Task P7-T12

- Task ID: P7-T12
- Task name: Run and document first full demo rehearsal
- Purpose: Identify timing, UI, evidence, or recording blockers before final capture.
- Files/directories involved: `evidence/demo/demo_rehearsal_log.md`; mobile app; dashboard app; trace export; screenshot paths.
- Exact action to perform: Run the demo script end to end; time each segment; record live/replay status; note missing evidence and cut decisions.
- Acceptance criteria: Rehearsal log includes segment timings, total runtime, missed beats, blocker list, and ready/blocked decision.
- Verification method: Rehearsal log review.
- Dependencies: P7-T10.
- What not to do: Do not skip rehearsal and rely on the written script.

### Task P7-T13

- Task ID: P7-T13
- Task name: Capture required final screenshots
- Purpose: Produce static evidence for README, matrix, backup demo, and audit.
- Files/directories involved: `evidence/screenshots/`; `evidence/screenshots/screenshot_index.md`; running mobile/dashboard apps if available.
- Exact action to perform: Capture every required screenshot from Section 17 that the prototype can produce; apply the core capture gate; record skipped captures with exact reason, impact, fallback artifact, and affected matrix status; ensure synthetic/simulated labels are visible where required.
- Acceptance criteria: Screenshot index contains artifact rows for required captures, with scenario step ids and evidence claims; core captures are present or have accepted fallback artifacts and blocked matrix rows.
- Verification method: Open each screenshot and compare against expected claim and labels.
- Dependencies: P7-T12.
- What not to do: Do not use mock image files, design mockups, or planning diagrams as product evidence.

### Task P7-T14

- Task ID: P7-T14
- Task name: Capture final demo and Antigravity usage recordings
- Purpose: Produce the required submission videos or exact recording-path notes.
- Files/directories involved: `evidence/demo/`; `evidence/demo/demo_recording_checklist.md`; `evidence/demo/submission_package_manifest.md`.
- Exact action to perform: After P7-T23 passes or records an accepted fallback decision, record the 3-5 minute main demo and the 2-3 minute Antigravity usage recording if required; if files are stored outside repo, record exact filenames, external paths, or upload names in the manifest.
- Acceptance criteria: Main demo is 3:45 to 4:55 or a user-accepted fallback video package/exact outside-repo path is documented; Antigravity usage recording exists or a source-backed final-form exception is documented.
- Verification method: Play recordings after capture; confirm runtime, screen order, labels, audio/narration clarity, mobile hinge, baseline proof, degraded proof, and trace proof.
- Dependencies: P7-T11, P7-T13, P7-T23.
- What not to do: Do not record a feature tour that skips mobile verification or final trace/baseline proof.

### Task P7-T15

- Task ID: P7-T15
- Task name: Package baseline, simulation, recovery, and degraded-mode evidence
- Purpose: Turn Phase 7 outputs into final submission claims.
- Files/directories involved: `docs/submission/baseline-robustness-notes.md`; `evidence/screenshots/`; `evidence/traces/`; `README.md`; `planning/supporting/verification_matrix.md`.
- Exact action to perform: Document before/after simulation, same-input baseline, water-main recovery, heat outcome, stale traffic degraded mode, duplicate downweight, low-location confidence, and rate-limit/API fallback evidence using artifact paths, trace ids, recording timestamp fields to fill after P7-T14 where applicable, Phase 7 carry-forward status, metric provenance, and blocker notes.
- Acceptance criteria: Each claim is linked to screenshot, trace, recording timestamp, or blocker note; simulation/baseline claims include formula summary, input refs, helper metric refs, AgentRun/AgentOutput refs, assumptions, labels, and limitations; recovery claims cite accepted mobile verification refs or labeled captured replay.
- Verification method: Cross-check against `planning/phases/phase7.md` outputs and `planning/supporting/verification_matrix.md` VM-014 through VM-023.
- Dependencies: P7-T09, P7-T13.
- What not to do: Do not replace missing evidence with prose-only success claims.

### Task P7-T16

- Task ID: P7-T16
- Task name: Write privacy and synthetic-data documentation
- Purpose: Make safety boundaries obvious to judges.
- Files/directories involved: `docs/submission/privacy-safety.md`; `README.md`; screenshot index.
- Exact action to perform: Write the privacy/safety note from Section 19; link screenshots that show `Synthetic demo data` and `Simulated draft, not sent`; list real/optional/mock/never-real boundaries.
- Acceptance criteria: Documentation clearly states no personal data, no real alerts, no real dispatch, and synthetic/estimated labels.
- Verification method: Targeted review for unsafe wording and missing labels.
- Dependencies: P7-T13.
- What not to do: Do not imply that synthetic public alerts were delivered.

### Task P7-T17

- Task ID: P7-T17
- Task name: Write cost, latency, and scalability documentation
- Purpose: Satisfy required cost/scalability notes without overprecision.
- Files/directories involved: `docs/submission/cost-latency-scalability.md`; `README.md`; AgentRun summaries if present.
- Exact action to perform: Document calls, run counts, optional API calls, cost per demo run, local response latency, 10x/100x scaling, bottlenecks, source of each number, and measurement method or estimate/assumption rationale using measured/estimated/assumed/not-measured labels.
- Acceptance criteria: Every number has a label and source; unavailable numbers are clearly marked not measured; no production-scale claims are unsupported.
- Verification method: Manual review against Section 20 and `planning/supporting/verification_matrix.md` VM-025.
- Dependencies: P7-T08, P7-T09.
- What not to do: Do not invent measured values when only estimates or assumptions exist.

### Task P7-T18

- Task ID: P7-T18
- Task name: Write judge-facing explanation and limitations
- Purpose: Give reviewers a concise orientation before demo or repo inspection.
- Files/directories involved: `docs/submission/judge-facing-explanation.md`; `README.md`.
- Exact action to perform: Write the explanation from Section 26 and a limitations section covering scope boundaries, synthetic estimates, optional API status, prototype reliability, and out-of-scope production capabilities.
- Acceptance criteria: Explanation is concise, accurate, and evidence-backed.
- Verification method: Compare every claim against README evidence links and `planning/blueprint.md` out-of-scope list.
- Dependencies: P7-T04, P7-T15, P7-T16, P7-T17.
- What not to do: Do not use unsupported marketing language.

### Task P7-T19

- Task ID: P7-T19
- Task name: Create final submission checklist and manifest
- Purpose: Make final artifacts inspectable and prevent missed deliverables.
- Files/directories involved: `docs/submission/submission-checklist.md`; `evidence/demo/submission_package_manifest.md`; `README.md`.
- Exact action to perform: Create the checklist and manifest from Sections 18 and 23; include artifact path, evidence claim, source phase, status, final form/source status, Phase 7 carry-forward checklist status, and notes for every deliverable.
- Acceptance criteria: Every required deliverable has a status and artifact path, outside-repo path, blocker, or source-backed not-applicable reason; no Antigravity usage recording exception exists without final-form/source evidence.
- Verification method: Checklist review against `planning/blueprint.md` Section 36 and `planning/supporting/demo_plan.md` Section 21.
- Dependencies: P7-T13 through P7-T18.
- What not to do: Do not mark a deliverable complete without a concrete artifact.

### Task P7-T20

- Task ID: P7-T20
- Task name: Update final verification matrix honestly
- Purpose: Align `planning/supporting/verification_matrix.md` with real final artifacts.
- Files/directories involved: `planning/supporting/verification_matrix.md`; `README.md`; `evidence/`; `docs/submission/`.
- Exact action to perform: Update matrix rows with final evidence paths, demo timestamps, trace ids, screenshot ids, recording paths, and honest status values following Section 24 and its status taxonomy.
- Acceptance criteria: Rows VM-001 through VM-040 remain traceable; completed rows cite real artifacts; blocked rows explain missing evidence; no row overclaims; `complete_docs_only` is not used for behavior/evidence rows.
- Verification method: Matrix diff review and artifact existence check.
- Dependencies: P7-T19.
- What not to do: Do not change requirements or delete rows.

### Task P7-T21

- Task ID: P7-T21
- Task name: Reconcile README, docs, manifest, matrix, and link integrity
- Purpose: Prevent broken evidence links and stale README/matrix status mismatches in the final submission package.
- Files/directories involved: `README.md`; `docs/submission/`; `evidence/`; `planning/supporting/verification_matrix.md`.
- Exact action to perform: Compare README claims, artifact links, statuses, recording paths, screenshots, trace ids, blocked notes, final checklist, submission docs, evidence indexes, manifest, and matrix; fix links that point to renamed or missing artifacts; mark intentionally outside-repo recordings with exact path notes.
- Acceptance criteria: No internal doc link points to a missing file unless it is explicitly outside-repo or blocked; README, manifest, trace index, screenshot index, recordings, and matrix agree on every complete, blocked, not-applicable, and outside-repo artifact status.
- Verification method: Manual link/status review plus `Test-Path` or equivalent path checks.
- Dependencies: P7-T20.
- What not to do: Do not leave broken links because the artifact is "obvious."

### Task P7-T22

- Task ID: P7-T22
- Task name: Preserve useful scratch and audit rationale
- Purpose: Keep the final repo clean without losing evidence or reasoning.
- Files/directories involved: `evidence/archive/`; root audit/remediation files; Phase 8 scratch files if any.
- Exact action to perform: Move or summarize only Phase 8-created scratch notes into `evidence/archive/phase8_scratch_notes_preserved.md`; update `evidence/archive/archive_index.md`; leave root audit/remediation files untouched; delete only zero-byte or accidental scratch files after useful rationale is preserved. Do not read or use the historical root `archive/` folder for this cleanup task.
- Acceptance criteria: Useful rationale is preserved; no root audit/remediation file is deleted or modified; required index files remain even if sparse; no empty Phase 8 scratch file remains unless it is harmless and documented.
- Verification method: Archive index review and git status review.
- Dependencies: P7-T21.
- What not to do: Do not archive or delete current audit/remediation files without explicit user approval.

### Task P7-T23

- Task ID: P7-T23
- Task name: Run final pre-record rehearsal and fallback readiness check
- Purpose: Confirm the package is demo-ready under both primary and fallback paths before final recording.
- Files/directories involved: `evidence/demo/demo_rehearsal_log.md`; `evidence/demo/demo_fallback_plan.md`; demo recordings; screenshots; trace exports.
- Exact action to perform: Run final pre-record rehearsal after core docs/evidence are assembled; confirm runtime, evidence close, mobile hinge, baseline proof, degraded proof, trace proof, source/form status, and fallback path; record final readiness decision.
- Acceptance criteria: Rehearsal completes in acceptable runtime or fallback is ready with exact artifacts and narration before P7-T14 recording begins.
- Verification method: Final rehearsal log review.
- Dependencies: P7-T10, P7-T12, P7-T13, P7-T15, P7-T16, P7-T17, P7-T18.
- What not to do: Do not declare demo readiness without timing the final path.

### Task P7-T24

- Task ID: P7-T24
- Task name: Final repository cleanup and handoff report
- Purpose: Leave Phase 8 ready for audit and submission.
- Files/directories involved: full workspace; `README.md`; `docs/submission/`; `evidence/`; `planning/supporting/verification_matrix.md`.
- Exact action to perform: Run final `git status --short`; inspect changed paths; search for forbidden terms and fake-evidence patterns; record final changed files, commands run, skipped commands, blockers, and audit readiness in the final handoff.
- Acceptance criteria: Changed files are limited to Phase 8 docs/evidence and allowed matrix/README updates; no code/product files changed; no `planning/phases/phase9.md`; no source planning docs modified.
- Verification method: Git status, path review, targeted `rg` searches, and manual final checklist.
- Dependencies: P7-T01 through P7-T23, including post-recording playback verification from P7-T14.
- What not to do: Do not revert unrelated user changes; do not hide blockers.

## 31. Step-by-step verification tasks

### Task P7-V01

- Task ID: P7-V01
- Task name: Verify source and optional-note handling
- Purpose: Confirm Phase 8 respected the required planning stack and optional coordinator-note status.
- Files/directories involved: source planning docs; optional coordinator-supplied carry-forward notes; `evidence/demo/submission_package_manifest.md`.
- Exact action to perform: Check manifest/preflight notes for source-doc list, Phase 7 carry-forward status, Phase 7 carry-forward checklist status, final submission form/source status, and any blockers carried into Phase 8.
- Acceptance criteria: if coordinator-supplied carry-forward notes are explicitly provided, their relevant P1 and evidence-affecting P2 constraints are incorporated; any source-backed final-form exception is documented.
- Verification method: Manifest review.
- Dependencies: P7-T01.
- What not to do: Do not ignore explicitly provided coordinator notes.

### Task P7-V02

- Task ID: P7-V02
- Task name: Verify README completeness
- Purpose: Ensure README is a complete judge-facing entry point.
- Files/directories involved: `README.md`; `docs/submission/`; `evidence/`.
- Exact action to perform: Review README against Section 11 and confirm every required section exists with real links or blocker notes.
- Acceptance criteria: README covers setup, tools/APIs/local dependencies, architecture, schemas, Antigravity, demo, evidence, baseline, robustness, privacy, cost/latency/scalability, limitations, and checklist.
- Verification method: Manual checklist.
- Dependencies: P7-T04, P7-T05, P7-T16, P7-T17, P7-T19.
- What not to do: Do not pass README if evidence links are decorative or broken.

### Task P7-V03

- Task ID: P7-V03
- Task name: Verify architecture and schema documentation consistency
- Purpose: Confirm final docs summarize source truth without drift.
- Files/directories involved: `docs/submission/architecture-summary.md`; `docs/submission/data-schema-summary.md`; `planning/supporting/architecture.md`; `planning/supporting/data_contracts.md`.
- Exact action to perform: Cross-check module names, boundaries, schema names, ids, scales, and relationship claims against source docs.
- Acceptance criteria: No new modules, fields, enum values, ids, score bands, or production claims are introduced.
- Verification method: Manual cross-reference review.
- Dependencies: P7-T06, P7-T07.
- What not to do: Do not accept docs that simplify away mobile causality, action ledger, AgentRun/AgentOutput, or data-quality status.

### Task P7-V04

- Task ID: P7-V04
- Task name: Verify Antigravity evidence traceability
- Purpose: Ensure agent claims are supported by run/output/trace artifacts.
- Files/directories involved: `docs/submission/antigravity-evidence.md`; `evidence/traces/trace_index.md`; trace exports; README.
- Exact action to perform: For each agent role and demo trace claim, verify AgentRun id, AgentOutput id, trace id, scenario step id, visible state change, and artifact path or blocker reason.
- Acceptance criteria: Every Antigravity claim is traceable or honestly blocked.
- Verification method: Trace index and export review.
- Dependencies: P7-T08, P7-T09.
- What not to do: Do not accept unlabeled captured replay as live execution.

### Task P7-V05

- Task ID: P7-V05
- Task name: Verify demo script and rehearsal timing
- Purpose: Confirm the story fits the 3-5 minute requirement.
- Files/directories involved: `evidence/demo/demo_script.md`; `evidence/demo/demo_rehearsal_log.md`; recordings if present.
- Exact action to perform: Compare script and rehearsal log against `planning/supporting/demo_plan.md`; confirm final pre-record rehearsal is 3:45 to 4:55 or fallback is documented; confirm final recording playback preserves the same timing and beats.
- Acceptance criteria: Script preserves required beats, final rehearsal logs real segment times, and final recording is captured only after the pre-record rehearsal/fallback gate.
- Verification method: Timed rehearsal review and recording playback.
- Dependencies: P7-T10, P7-T12, P7-T14, P7-T23.
- What not to do: Do not pass a demo that skips mobile verification, baseline, degraded mode, or trace evidence.

### Task P7-V06

- Task ID: P7-V06
- Task name: Verify screenshots and recordings
- Purpose: Confirm visual evidence exists and is usable.
- Files/directories involved: `evidence/screenshots/`; `evidence/screenshots/screenshot_index.md`; `evidence/demo/`; recordings.
- Exact action to perform: Open each screenshot and recording; confirm labels, readability, evidence claim, scenario step, core capture status, fallback artifact status, and no secrets/personal data.
- Acceptance criteria: Core screenshots are captured or replaced by accepted fallback artifacts with blocked matrix rows where needed; recordings are playable or outside-repo paths are exact.
- Verification method: Visual artifact review.
- Dependencies: P7-T13, P7-T14.
- What not to do: Do not accept empty, outdated, blurred, cropped, or planning-only screenshots as final evidence.

### Task P7-V07

- Task ID: P7-V07
- Task name: Verify privacy and safety posture
- Purpose: Ensure final package cannot be mistaken for real emergency authority.
- Files/directories involved: `docs/submission/privacy-safety.md`; `README.md`; screenshots; demo script.
- Exact action to perform: Search and review for synthetic labels, simulated alert labels, no real dispatch language, no personal data, no secrets, and no production authority claims.
- Acceptance criteria: Privacy/safety note is complete and consistent with visible UI evidence.
- Verification method: Targeted `rg` search and manual review.
- Dependencies: P7-T16, P7-V06.
- What not to do: Do not pass if any final artifact implies a real public alert was sent.

### Task P7-V08

- Task ID: P7-V08
- Task name: Verify cost, latency, and scalability note
- Purpose: Confirm required operational notes are honest and labeled.
- Files/directories involved: `docs/submission/cost-latency-scalability.md`; `README.md`; AgentRun summaries.
- Exact action to perform: Check that every number is measured, estimated, assumed, or not measured; verify source/method, 10x/100x scaling, and bottlenecks are included.
- Acceptance criteria: VM-025 can cite the note without overclaiming, and no number lacks source or measurement/estimate rationale.
- Verification method: Documentation review.
- Dependencies: P7-T17.
- What not to do: Do not pass unlabeled cost or latency numbers.

### Task P7-V09

- Task ID: P7-V09
- Task name: Verify baseline comparison documentation
- Purpose: Confirm same-input baseline is fair and consistent.
- Files/directories involved: `docs/submission/baseline-robustness-notes.md`; README; dashboard screenshot; trace export; `planning/supporting/verification_matrix.md`.
- Exact action to perform: Check baseline metric values, same-input note, manual-review delay label and rationale, sensitivity note, metric provenance table, screenshot path, helper refs, and trace/AgentOutput refs.
- Acceptance criteria: Baseline comparison is documented as fair, modest, evidence-backed, and explainable without inventing metric rationale.
- Verification method: Cross-check against `planning/supporting/demo_plan.md`, Phase 7 evidence, and VM-023.
- Dependencies: P7-T15.
- What not to do: Do not pass if baseline is framed as absurd or uses different inputs.

### Task P7-V10

- Task ID: P7-V10
- Task name: Verify recovery, heat, degraded-mode, and robustness evidence
- Purpose: Ensure the strongest Challenge 3 evidence is packaged.
- Files/directories involved: `docs/submission/baseline-robustness-notes.md`; `evidence/screenshots/`; `evidence/traces/`; README; `planning/supporting/verification_matrix.md`.
- Exact action to perform: Inspect artifact links for water-main recovery, heat escalation/outcome, stale traffic degraded mode, duplicate downweight, low-location confidence, and rate-limit/API fallback.
- Acceptance criteria: Stale traffic plus at least two secondary robustness cases have screenshot/trace evidence or explicit blocker reason; duplicate and low-location are the default secondary pair; README and matrix statuses match evidence.
- Verification method: Artifact review against VM-016 through VM-022 and VM-031.
- Dependencies: P7-T15.
- What not to do: Do not accept README-only robustness claims.

### Task P7-V11

- Task ID: P7-V11
- Task name: Verify verification matrix honesty
- Purpose: Prevent final evidence overclaiming.
- Files/directories involved: `planning/supporting/verification_matrix.md`; README; evidence manifest.
- Exact action to perform: Review matrix diff; verify every completed status cites a real artifact; verify blocked/not-applicable statuses are explained; verify requirements were not rewritten; verify status taxonomy is followed.
- Acceptance criteria: Matrix remains a truthful requirement-to-evidence map; behavior/evidence rows are not marked `complete_docs_only`.
- Verification method: Manual diff review and artifact path checks.
- Dependencies: P7-T20.
- What not to do: Do not pass if final prototype/demo rows are complete without actual recordings or run evidence.

### Task P7-V12

- Task ID: P7-V12
- Task name: Verify fallback demo package
- Purpose: Confirm the demo can survive live-run instability.
- Files/directories involved: `evidence/demo/demo_fallback_plan.md`; screenshots; trace exports; recordings; manifest.
- Exact action to perform: Review fallback plan against Section 25 and confirm backup artifacts exist or blockers are documented.
- Acceptance criteria: Fallback path preserves the same story and labels captured/replayed evidence clearly.
- Verification method: Fallback artifact review.
- Dependencies: P7-T23.
- What not to do: Do not pass fallback if it replaces mobile verification with unlabeled dashboard replay.

### Task P7-V13

- Task ID: P7-V13
- Task name: Verify submission checklist and manifest
- Purpose: Confirm final package is complete enough for upload.
- Files/directories involved: `docs/submission/submission-checklist.md`; `evidence/demo/submission_package_manifest.md`; README.
- Exact action to perform: Compare checklist and manifest against `planning/blueprint.md` final checklist, `planning/supporting/demo_plan.md` evidence checklist, Phase 7 carry-forward checklist, and final form/source status.
- Acceptance criteria: Every required deliverable has a status and concrete path, external filename, blocker, or source-backed not-applicable reason; Antigravity usage recording is required unless the source status proves otherwise.
- Verification method: Checklist review.
- Dependencies: P7-T19.
- What not to do: Do not pass a checklist with vague "done" entries and no artifact paths.

### Task P7-V14

- Task ID: P7-V14
- Task name: Verify repository cleanup and forbidden file scope
- Purpose: Ensure Phase 8 created only allowed docs/evidence and matrix updates.
- Files/directories involved: full workspace.
- Exact action to perform: Run final `git status --short`; inspect changed paths; search for `planning/phases/phase9.md`, implementation code changes, source planning doc changes, fake evidence, secrets, real alert/send claims, and deleted audit/remediation rationale.
- Acceptance criteria: Changes are limited to README/docs/evidence, package README updates if applicable, and `planning/supporting/verification_matrix.md`; the active phase plan `planning/phases/phase8.md` is not modified unless the user explicitly requests plan remediation; no forbidden files are changed or created; required sparse index files and root audit/remediation files remain preserved.
- Verification method: Git status, path review, targeted `rg` searches.
- Dependencies: P7-T24.
- What not to do: Do not revert unrelated user-owned changes.

### Task P7-V15

- Task ID: P7-V15
- Task name: Verify no implementation work occurred
- Purpose: Keep Phase 8 within documentation and evidence packaging scope.
- Files/directories involved: `apps/`; `packages/`; product source files; tests; fixtures; schemas; package manifests.
- Exact action to perform: Inspect git diff for changes outside docs, evidence, README, and verification matrix; confirm no app code, tests, fixtures, schemas, or package manifests were edited.
- Acceptance criteria: No implementation code was written in Phase 8.
- Verification method: Git diff path review.
- Dependencies: P7-V14.
- What not to do: Do not excuse code changes as "small docs fixes" if they alter runtime behavior.

### Task P7-V16

- Task ID: P7-V16
- Task name: Verify Phase 8 audit readiness
- Purpose: Confirm this phase is ready for its one planned audit.
- Files/directories involved: `planning/phases/phase8.md`; `README.md`; `docs/submission/`; `evidence/`; `planning/supporting/verification_matrix.md`; final handoff.
- Exact action to perform: Review definition of done, manual checklist, final handoff, Phase 7 carry-forward gates, final form/source status, recording status, core capture gate, and matrix taxonomy; ensure blockers are clearly named; ensure auditor can inspect artifacts without guessing.
- Acceptance criteria: Phase 8 is ready for one audit pass, with complete docs/evidence or honest blockers, and the handoff names the final cross-phase submission-readiness audit gate.
- Verification method: Manual final readiness review.
- Dependencies: P7-V01 through P7-V15.
- What not to do: Do not call Phase 8 complete while hiding missing artifacts.

## 32. Manual review checklist

An auditor can use this checklist to judge Phase 8 implementation:

- `planning/phases/phase8.md` expands blueprint **Phase 7: Documentation, demo rehearsal, evidence capture, and submission package**.
- Optional coordinator-supplied carry-forward notes are reviewed only if explicitly provided, and any Phase 7 carry-forward gates they contain are documented.
- README exists and is the main judge-facing entry point.
- README has setup, tools/APIs/local dependencies, architecture, schemas, Antigravity, demo, evidence, baseline, robustness, privacy, cost/latency/scalability, limitations, and checklist sections.
- `docs/submission/architecture-summary.md` exists and matches `planning/supporting/architecture.md`.
- `docs/submission/data-schema-summary.md` exists and matches `planning/supporting/data_contracts.md`.
- `docs/submission/antigravity-evidence.md` exists and links trace evidence.
- `docs/submission/privacy-safety.md` exists and forbids real alerts/dispatch/personal data.
- `docs/submission/cost-latency-scalability.md` exists and labels every number.
- `docs/submission/baseline-robustness-notes.md` exists and covers baseline, recovery, degraded mode, robustness, metric provenance, baseline delay rationale, and sensitivity note.
- `docs/submission/judge-facing-explanation.md` exists and is concise.
- `docs/submission/submission-checklist.md` exists and has concrete statuses.
- `evidence/demo/demo_script.md` follows the timestamped story.
- Rehearsal log has at least two entries, including a final pre-record rehearsal, or explains why final recording was blocked.
- Main demo recording exists or exact outside-repo/upload path is recorded.
- Antigravity usage recording exists or source-backed final-form exception is documented.
- Screenshot index covers all required screenshots, core capture gate status, fallback artifacts, and honest blocked matrix status for any missing core capture.
- Trace index links AgentRun, AgentOutput, AgentTraceEvent, step ids, and artifact paths.
- Evidence manifest maps artifacts to claims and statuses.
- Mobile verification remains the demo hinge.
- Dashboard remains bounded to Operations, Decisions, and Evidence.
- Baseline comparison is same-input and not a strawman.
- Simulation metrics are labeled scenario estimates.
- Recovery shows operational consequences, not only a label change.
- Degraded-mode proof includes fallback, source quality, trace, and action refs.
- Secondary robustness proof is screenshot-backed, trace-backed, or honestly blocked.
- At least two secondary robustness proofs beyond stale traffic are evidence-backed for normal readiness, or affected rows remain blocked.
- Simulation and baseline evidence cite real/captured AgentOutput refs or user-approved reduced-evidence blocker status recorded in `evidence/demo/reduced_evidence_approval.md`.
- README, manifest, trace index, screenshot index, recordings, and matrix statuses are reconciled.
- Final submission form/source status is recorded.
- Synthetic data and simulated alert labels are visible.
- No personal data, secrets, real alert sending, or real dispatch claims exist.
- `planning/supporting/verification_matrix.md` updates cite real artifacts and do not rewrite requirements.
- Existing source planning docs and audit/remediation files are not modified.
- No implementation code is changed.
- No `planning/phases/phase9.md` is created.
- Final git status and blockers are recorded in the handoff.

## 33. Definition of done

Phase 7 is done when:

- README is complete and evidence-linked.
- Submission docs exist under `docs/submission/`.
- Evidence directories and indexes exist.
- Final trace exports or blocker notes exist.
- Core screenshots and recordings exist, or accepted fallback artifacts and honest blocked matrix statuses are documented.
- Demo script and fallback plan exist.
- At least two rehearsals are logged, including final pre-record rehearsal, or a blocked recording reason is explicit.
- Main demo recording exists or exact outside-repo/upload path is documented.
- Antigravity usage recording exists or source-backed final-form exception is documented.
- Baseline, simulation, recovery, degraded-mode, heat, and robustness evidence are packaged.
- Phase 7 carry-forward gates are satisfied by real/captured evidence or recorded as explicit blockers with affected matrix rows kept blocked.
- Core captures are present or replaced by accepted fallback artifacts with honest matrix status.
- Metric provenance is documented for baseline and before/after values.
- Privacy/safety note is complete.
- Cost/latency/scalability note is complete.
- Final form/source status is complete.
- Submission checklist and manifest are complete.
- `planning/supporting/verification_matrix.md` is updated honestly.
- `planning/supporting/verification_matrix.md` status taxonomy prevents docs-only completion for behavior evidence.
- README, docs, manifest, screenshot index, trace index, and matrix links resolve.
- No source planning docs are modified.
- No implementation code is modified.
- Existing audit/remediation files are preserved.
- No new product features, scenario changes, or phase files are created.
- Final handoff clearly states readiness for the one planned Phase 8 audit and any remaining blockers.
- Final handoff names the final cross-phase submission-readiness audit as the next gate before submission unless the user explicitly changes the workflow.

## 34. Do's

- Do keep documentation honest about mock and synthetic data.
- Do make README the fastest path to understanding the project.
- Do link every major claim to evidence.
- Do preserve mobile verification as the causal center.
- Do explain Antigravity traces with ids and artifact paths.
- Do label captured/replayed evidence clearly.
- Do keep baseline same-input and fair.
- Do label metrics as measured, estimated, assumed, or not measured.
- Do keep privacy/safety boundaries visible.
- Do rehearse the demo against the 3-5 minute window.
- Do prepare a fallback path.
- Do update `planning/supporting/verification_matrix.md` conservatively.
- Do preserve audit/remediation rationale.

## 35. Don'ts

- Do not write implementation code.
- Do not modify existing source planning documents.
- Do not create `planning/phases/phase9.md`.
- Do not invent new product features.
- Do not change the demo story.
- Do not fake traces, screenshots, videos, costs, latency, or test results.
- Do not present synthetic estimates as real predictions.
- Do not imply real public alert delivery or real dispatch.
- Do not remove audit files or remediation files.
- Do not hide missing evidence behind polished prose.
- Do not let dashboard replay replace mobile verification in the primary demo.
- Do not broaden scope into citywide operations or all-hazards crisis management.

## 36. Risks and mitigations

| Risk | Impact | Warning sign | Mitigation |
| --- | --- | --- | --- |
| README overclaims missing implementation | High | Completed claims without artifact paths | Require every claim to link to screenshot, trace, recording, command output, or blocker |
| Demo exceeds 5 minutes | High | First rehearsal runs over 5 minutes | Use cut ladder: compress degraded mode, compress heat narration, preserve mobile/recovery/baseline/trace |
| Final recording happens before readiness | High | final recording occurs before final timed rehearsal | Run final pre-record rehearsal and fallback gate before capture |
| Mobile feels secondary | High | Demo opens or hinges on dashboard replay | Start on mobile and require mobile verification before recovery |
| Antigravity evidence looks decorative | High | Trace docs lack run/output/action refs | Build trace index with ids and artifact paths |
| Baseline seems unfair | Medium | Baseline ignores heat or uses different inputs | Document same-input rule and manual-review delay assumption |
| Robustness evidence is prose-only | Medium | README lists cases without screenshot/trace | Require artifact path or blocked status per robustness case |
| Cost/latency numbers are invented | Medium | Numbers lack labels or source | Label measured/estimated/assumed/not measured and cite AgentRun summary if available |
| Recording artifacts too large for repo | Medium | Video files omitted without notes | Store outside repo only with exact filename/path in manifest and README |
| Audit files get deleted during cleanup | Medium | Cleanup treats audits as clutter | Preserve root audit/remediation files and archive only Phase 8 scratch notes |
| Final form changes deliverables | Medium | Antigravity usage recording requirement changes | Record final form/source status; require usage recording unless source-backed exception exists |
| Broken links weaken submission | Medium | README links to missing evidence | Run link/path review before completion |
| Deadline pressure causes fake evidence temptation | High | Empty screenshots or fabricated trace JSON appears | Stop and document blockers honestly; never fabricate evidence |

## 37. Handoff notes for Phase 9 planner if needed

Phase 9 is not currently planned. If Phase 8 is completed and passes its planned individual verification review, this should be the final planned individual phase before the final cross-phase submission-readiness audit.

After Phase 8 individual verification review, the next gate remains a final cross-phase submission-readiness audit unless the user explicitly changes the workflow. Passing Phase 8's individual review alone does not replace that final system audit.

Create a Phase 9 plan only if a post-Phase-8 audit or final system audit finds blockers that cannot be remediated inside Phase 8 without changing scope. Examples that could justify a Phase 9 remediation plan:

- Final demo recording cannot be produced and fallback assets are insufficient.
- Antigravity evidence is absent and cannot be honestly documented from captured runs.
- Mobile verification evidence is missing or contradicted by implementation.
- README/matrix overclaiming requires broad correction.
- Final submission form introduces a new required artifact that is not covered by Phase 8.

If Phase 9 is needed, it should be a narrow remediation/submission-fix phase. It must not reopen product scope, add features, change the demo story, or modify source planning documents unless the user explicitly approves. A Phase 9 plan must not be created during Phase 8 remediation.

## 38. Handoff notes for Phase 8 implementation agent

You are implementing `planning/phases/phase8.md`, which expands blueprint **Phase 7: Documentation, demo rehearsal, evidence capture, and submission package**.

Before writing any docs:

1. Read every source document listed in Section 4.
2. Review optional coordinator-supplied carry-forward notes only if explicitly provided.
3. Build and record the Phase 7 carry-forward checklist from Section 5.
4. Run starting `git status --short`.
5. Inventory actual apps, packages, scripts, screenshots, traces, and recordings.
6. Decide whether video files will live in the repo or be referenced by exact outside-repo/upload filename.
7. Record final submission form/source status; if no source-backed exception exists, keep Antigravity usage recording required.

While working:

- Keep changes limited to README, docs, evidence, package README updates if needed, and `planning/supporting/verification_matrix.md`.
- Preserve all source planning and audit/remediation files.
- Use actual artifact paths.
- Use blocked/skipped status where evidence is missing.
- Keep behavior/evidence matrix rows blocked unless real artifact evidence exists.
- Keep mobile verification as the demo hinge.
- Keep synthetic/simulated labels visible in docs and evidence.
- Do not edit code.

Before final handoff:

- Run feasible tests/builds only if scripts exist.
- Run final pre-record rehearsal before capture, then play back final recordings or document blocker.
- Check all links and artifact paths.
- Reconcile README, manifest, trace index, screenshot index, recording paths, and matrix statuses.
- Update `planning/supporting/verification_matrix.md` honestly.
- Run final `git status --short`.
- State clearly whether Phase 8 is ready for its one planned audit and that a final cross-phase submission-readiness audit remains the next gate before submission unless the user changes the workflow.

## 39. Handoff notes for Phase 8 auditor

Audit `planning/phases/phase8.md` implementation against:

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
- `planning/phases/phase7.md`
- optional coordinator-supplied carry-forward notes, if explicitly provided
- `planning/phases/phase8.md`

Fatal audit failures:

- README is missing or lacks required evidence sections.
- Final docs or evidence package invent unimplemented behavior.
- Required demo recording is missing without fallback or exact outside-repo path.
- Final demo recording was captured before the final pre-record rehearsal/fallback gate.
- Antigravity trace claims lack trace/export/blocker evidence.
- Mobile verification evidence is missing, decorative, or not causal.
- Baseline comparison is unfair or unsupported.
- Robustness/degraded-mode evidence is README-only without trace/screenshot/blocker notes.
- Privacy/safety docs imply real alerts, real dispatch, real personal data, or production authority.
- Cost/latency/scalability numbers are unlabeled or fabricated.
- Baseline/simulation metrics lack formula, assumption, helper-ref, AgentOutput, or limitation provenance.
- `planning/supporting/verification_matrix.md` overclaims evidence completion.
- Source planning docs, previous phase plans, or audit/remediation files were modified.
- Implementation code was changed.
- `planning/phases/phase9.md` or another phase file was created.

P1 audit concerns:

- README links are broken.
- Demo script drifts from `planning/supporting/demo_plan.md`.
- Rehearsal logs do not prove 3-5 minute timing.
- Screenshots are incomplete without skipped-capture reasons.
- Antigravity usage recording requirement is ignored without final-form exception.
- Final-form exception lacks source/date/status note.
- README, manifest, screenshot index, trace index, recordings, and matrix statuses disagree.
- Evidence manifest does not map artifacts to claims.
- Captured/replayed evidence is not labeled.
- Final package is hard for judges to navigate.

Phase 8 can be accepted only if the final package is honest, navigable, evidence-backed, and ready for submission or has clear blocker notes that the user can act on immediately.
