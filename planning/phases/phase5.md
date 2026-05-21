# Phase 4: Mobile responder app

This `planning/phases/phase5.md` artifact is the fifth phase-plan file in the repository, but it expands the blueprint's exact next phase name: **Phase 4: Mobile responder app**.

The phase-file numbering is intentionally one ahead of the blueprint phase numbering. `planning/phases/phase4.md` expands blueprint **Phase 3: Antigravity agent orchestration and trace timeline** and hands off to this file. This phase must keep the mobile responder app central. The dashboard may later show the recovery, but the mobile responder action must remain the causal trigger for replanning.

Active planning paths: use `context.md`, `planning/blueprint.md`, this assigned file under `planning/phases/`, and relevant support docs under `planning/supporting/`. Root-level planning doc names are not active execution targets. Do not create duplicate root-level planning files to satisfy missing-path checks. Do not read `planning/mastermind.md`, archived source files, or archived audit/remediation files during execution; any carry-forward constraints must be present in this active plan or in explicit coordinator notes.

Cleaned-stack phase-file rule: all phase plans already exist in `planning/phases/`. Forbidden next-phase checks in this file are based on starting file inventory and git diff, not file existence. Pre-existing cleaned-stack phase files are allowed; this implementation phase must not create, delete, or modify later phase files unless the user explicitly requests plan remediation.

## 1. Phase title

**Phase 4: Mobile responder app**

## 2. Phase goal

Implement the Expo React Native mobile responder pocket command app for DrainGuard CIRO.

At the end of this phase, the prototype must let a field responder:

- Open a mobile-first assignment feed with synthetic demo context visible.
- Receive the Antigravity-generated `Verify G-10 water source` task after `step_007_utility_clue`.
- Inspect the G-10 water incident with probable flood and competing water-main burst hypotheses.
- Update responder status from assigned to en route or on scene.
- Submit a structured field verification report for shallow localized water, visible pipe leakage, road blockage, location confidence, and responder confidence.
- See that the report was accepted and that the response plan was updated.
- Review responder-relevant resources, simulated stakeholder drafts, public alert draft status, degraded-mode notices, and trace/action evidence links without turning mobile into a dashboard clone.

The mobile app must use shared contracts and view-model selectors. It must write only responder status updates and `FieldVerificationReport` data. It must not directly mutate classifications, resources, alerts, agent traces, simulations, or dashboard state.

## 3. Why this phase matters

The mobile app is a mandatory hackathon deliverable and the product's strongest proof that DrainGuard CIRO adapts because field evidence changes the plan.

The demo hinges on a mobile action: the responder submits verification, then the system reclassifies the G-10 incident toward likely or confirmed water-main burst, narrows or retracts the flood alert draft, notifies the water utility, releases or reassigns rescue capacity, preserves heat emergency support, and records trace/action evidence.

If the mobile app is only a passive incident list, the project becomes dashboard-first and weakens the selected Responder Pocket Command App idea. This phase must make field verification operational, visible, and evidence-linked.

## 4. Source documents to follow

The implementation agent must read these files before executing this phase:

- `context.md`
- `planning/blueprint.md`
- `planning/phases/phase1.md`
- `planning/phases/phase2.md`
- `planning/phases/phase3.md`
- `planning/phases/phase4.md`
- `planning/phases/phase5.md`
- `planning/supporting/architecture.md`
- `planning/supporting/data_contracts.md`
- `planning/supporting/visual_design.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/verification_matrix.md`
- Optional coordinator-supplied carry-forward notes, if explicitly provided.

Authoritative priority for this phase:

1. `planning/supporting/data_contracts.md` for schema fields, enum values, id prefixes, `MobileViewModel`, `FieldVerificationTask`, `FieldVerificationReport`, `ResponderStatusUpdate`, `ActionLedgerEntry`, `PublicAlert`, `StakeholderMessage`, `DegradedModeEvent`, `DataQualityStatus`, `ResourceAssignment`, canonical scenario step ids, validation rules, and relationship rules.
2. `planning/blueprint.md` for the exact phase name, mobile-first evidence gate, mobile requirements, recovery workflow, degraded-mode expectations, synthetic-data safety, and phase definition of done.
3. `planning/phases/phase4.md` for Antigravity agent orchestration handoff, mobile evidence feed selectors, trace refs, action ledger refs, no-fake-evidence constraints, and incorporated prior carry-forward constraints.
4. `planning/supporting/architecture.md` for mobile boundaries, state-update ownership, field verification and replanning workflow, action ledger lifecycle, and dashboard/mobile boundary.
5. `planning/supporting/visual_design.md` for screen inventory, mobile-first UX principles, component hierarchy, accessibility, error states, and calm operational visual direction.
6. `planning/supporting/demo_plan.md` for demo timing, mobile verification choreography, required submitted observations, and the post-submit dashboard handoff.
7. `planning/supporting/verification_matrix.md` for evidence rows VM-001, VM-006, VM-007, VM-009, VM-010, VM-011, VM-012, VM-013, VM-016, VM-018, VM-019, VM-024, VM-030, VM-031, VM-032, VM-034, VM-035, VM-037, VM-039, and VM-040.
8. `context.md` for locked choices and active source authority.
9. Optional coordinator-supplied carry-forward notes only if they are explicitly provided for this task.

If this plan conflicts with `planning/supporting/data_contracts.md`, stop and report the conflict. Do not change contracts in this phase.

## 5. Inputs

Required planning inputs:

- Approved stack: Expo React Native mobile app plus compact React/Next.js dashboard later.
- Approved mobile role: responder pocket command app, not citizen app and not passive dashboard.
- Canonical responder: synthetic responder id such as `resp_field_01`.
- Canonical scenario run id such as `sr_dg_demo_001`.
- Canonical incident ids: `inc_g10_water_001` and `inc_heat_zone_h_001`.
- Canonical task id: `task_verify_g10_water_001`.
- Canonical verification report id: `vr_g10_water_001`.
- Canonical mobile scenario step ids:
  - `not_applicable_opening_context`
  - `step_007_utility_clue`
  - `step_008_mobile_verification`
  - `step_009_traffic_stale`
- Required mobile labels:
  - `Synthetic demo data`
  - `Simulated draft, not sent`
  - `Human approval required`
  - `Traffic feed stale. Using cached traffic plus field reports.`
- Required field verification observations:
  - `waterDepthCm`
  - `waterSource`
  - `visiblePipeLeakage`
  - `roadBlockageLevel`
  - `drainOverflowVisible`
  - `flowDirection`
  - `simulatedPhotoAttached`
  - `locationConfidenceScore`
  - `responderConfidenceScore`

Required implementation inputs from previous implemented phases:

- Phase 1 artifact implementation, expanding blueprint Phase 0, must have created workspace setup, app/package guardrails, evidence folders, README skeleton, `.env.example`, and package-manager baseline.
- Phase 2 artifact implementation, expanding blueprint Phase 1, must have created executable shared contracts, validators, static fixtures, mobile view-model selectors, and planned evidence linkage.
- Phase 3 artifact implementation, expanding blueprint Phase 2, must have created deterministic scenario engine outputs and selector-ready snapshots for opening state, `step_007_utility_clue`, `step_008_mobile_verification`, and `step_009_traffic_stale`.
- Phase 4 artifact implementation, expanding blueprint Phase 3, must have created agent orchestration outputs, trace/action/evidence feed selectors, and Antigravity task/recovery refs for mobile to render.

Blocking input rules:

- If `apps/`, `packages/contracts/`, `packages/scenario/`, or `packages/agents/` are missing at implementation time, stop and report that prior phases have not been implemented. Do not silently recreate prior phase work inside Phase 4 mobile implementation.
- If `MobileViewModel` selectors are missing, stop unless an equivalent selector boundary already exists and is documented.
- If Antigravity evidence is blocked or unavailable from Phase 4, mobile may still render planned/captured evidence labels, but it must not claim live Antigravity trace evidence is complete.
- Blocked Antigravity placeholders may be rendered only for internal preview or blocker communication, not final judging screenshots, recordings, README claims, or completed verification-matrix evidence.
- If accepted verification cannot trigger state updates through the approved state-update/orchestration boundary, stop and report the integration blocker.

## 6. Outputs

Phase outputs:

- Expo mobile app implementation under `apps/mobile/`.
- Mobile app navigation shell with assignment feed as the first screen.
- Assignment feed screen with opening duty context and later Antigravity-generated verification task.
- Incident detail screen for G-10 water incident and compact heat emergency context.
- Field verification task screen with targeted evidence collection.
- Responder status display for assigned, en route, on scene, submitted, unable, delayed, accepted, and needs-follow-up states, with responder-settable controls only for en route, on scene, unable to verify, delayed, save draft, and submit report.
- Structured verification submission flow that creates `ResponderStatusUpdate` and `FieldVerificationReport` data through the approved mobile write boundary.
- Replan confirmation screen showing report acceptance, classification shift, resource changes, corrected/narrowed alert draft, utility message, trace reference, and any selector-provided metric or metric-pending refs for later dashboard/simulation phases.
- Public alert preview and stakeholder message review surfaces with simulated/draft labels.
- Resource assignment display for responder-relevant support units, ETA, constraints, and heat-resource trade-off context.
- Degraded-mode notice display for stale traffic and fallback source.
- Evidence/trace/action visibility for mobile-relevant refs without log-dump UI.
- Mobile unit, component, form validation, selector integration, accessibility, and responsive viewport tests.
- Mobile evidence manifest under `evidence/demo/` after implementation verification.
- Mobile screenshots or recording notes under `evidence/screenshots/` or `evidence/demo/` only after real verification.
- Conservative `planning/supporting/verification_matrix.md` update for real mobile evidence only.
- README and `apps/mobile/README.md` updates that document mobile setup, behavior, safety labels, evidence paths, and current evidence status without overclaiming later phases.

Outputs this phase must not produce:

- Dashboard UI.
- Scenario engine implementation.
- Antigravity agent orchestration implementation.
- Full simulation or baseline algorithm implementation.
- Dashboard metric panels, before/after simulation UI, baseline comparison UI, or metric calculation logic.
- Real public alerts, real dispatch, real social scraping, real personal data, or production authority workflows.
- New crisis modules, citizen app screens, citywide search, arbitrary incident creation, or all-hazards mobile features.
- Fake screenshots, fake traces, fake recordings, or fake verification-matrix completion.
- `planning/phases/phase6.md` or any other phase file.

## 7. Non-goals

This phase must not:

- Modify archived/historical source files or active planning documents except the exact active file this phase explicitly permits for evidence updates.
- Redefine schemas, enum values, ids, scenario step ids, confidence bands, severity bands, data-quality fields, action ledger states, or trace event relationships.
- Reclassify the G-10 water incident directly from mobile.
- Directly mutate `PublicAlert`, `ResourceAllocation`, `StakeholderMessage`, `AgentOutput`, `AgentTraceEvent`, `SimulationResult`, or `BaselineComparison` objects from mobile UI code.
- Build the dashboard or move dashboard implementation into this phase.
- Add screens outside the approved mobile flow.
- Convert the app into a generic task manager or generic emergency dashboard.
- Treat the heat emergency as a separate full mobile product.
- Send or simulate sending real public alerts from the responder app.
- Hide synthetic/demo labels or draft labels.
- Claim final prototype, baseline, full simulation, or final demo evidence complete because mobile screens exist.

## 8. Dependencies from previous phases

This repository's phase-file numbering intentionally differs from blueprint phase numbering:

- `planning/phases/phase1.md` expands blueprint Phase 0: Project setup and evidence discipline.
- `planning/phases/phase2.md` expands blueprint Phase 1: Scenario model and shared contract implementation planning using the approved `planning/supporting/data_contracts.md`.
- `planning/phases/phase3.md` expands blueprint Phase 2: Scenario engine and mock signal streams.
- `planning/phases/phase4.md` expands blueprint Phase 3: Antigravity agent orchestration and trace timeline.
- This file, `planning/phases/phase5.md`, expands blueprint Phase 4: Mobile responder app.

Hard dependencies from Phase 1 implementation:

- Workspace package setup exists.
- `apps/`, `apps/mobile/`, `packages/`, and `evidence/` directories exist at least as documented guardrail shells.
- README and app README guardrails keep mobile central and dashboard bounded.
- Evidence folders and README files forbid fake product evidence.
- Active package manager is known and must be preserved.

Hard dependencies from Phase 2 implementation:

- `packages/contracts/` exports schemas and validators for mobile-relevant objects.
- `packages/scenario/` exports fixtures for incidents, classifications, severity, resources, resource assignments, messages, alerts, verification task/report, status updates, degraded/data-quality, action ledger, and mobile view-model selectors.
- `getAssignmentFeedItems`, `getMobileHypothesisSummary`, `getVerificationQuestionSet`, `getResponderStatusHistory`, and `getPostSubmitReplanResult` or exact equivalents exist.
- Static fixtures keep water-main burst as a competing hypothesis for the same G-10 incident before accepted verification.
- Static fixtures include the heat emergency, resource assignments, and simulated alerts/messages.

Hard dependencies from Phase 3 implementation:

- Scenario engine exposes deterministic snapshots for:
  - opening mobile context before G-10 task exists
  - `step_007_utility_clue` with verification task created
  - `step_008_mobile_verification` after accepted report
  - `step_009_traffic_stale` with degraded-mode data
- Scenario engine accepts controlled mobile verification input or replay through a labeled boundary.
- Scenario engine does not present dashboard replay as live mobile action.

Hard dependencies from Phase 4 implementation:

- Antigravity orchestration or captured replay creates or links the verification task at `step_007_utility_clue`.
- Adaptation evidence exists or is honestly blocked for `step_008_mobile_verification`.
- Mobile evidence feed selector exposes verification task, status/submission, replan result, degraded notice, action ledger refs, and trace refs.
- Action ledger entries for verification task creation, verification submission, utility escalation, alert correction, resource release/reassignment, and degraded fallback are available for mobile-relevant display.
- Trace refs for task creation, mobile status, report submission, and recovery/adaptation are available or explicitly marked blocked/captured/test-only according to Phase 4 evidence policy.
- Phase 4 carry-forward constraints have been applied or implemented equivalently wherever they affect mobile evidence-feed selectors, trace provenance, action ledger enum coverage, or blocked/captured Antigravity evidence labels. Optional coordinator-supplied carry-forward notes may add constraints only when explicitly provided.

Blocking conditions:

- Stop if prior phase outputs are absent and cannot be distinguished from an unimplemented repository.
- Stop if mobile would need to invent fixtures, schemas, trace ids, or action ids.
- Stop if mobile verification cannot be represented as `source: field_responder` at `step_008_mobile_verification`.
- Stop if public alert previews cannot be shown as simulated drafts.
- Stop if unresolved Phase 4 carry-forward findings make mobile trace refs, action ledger refs, or `postSubmitResult` provenance unsafe to render honestly.

## 9. Files/directories expected to be created

These files are expected during Phase 4 mobile implementation, not during this planning task.

Expected mobile app directories:

- `apps/mobile/`
- `apps/mobile/app/`
- `apps/mobile/app/incident/`
- `apps/mobile/app/verification/`
- `apps/mobile/app/replan/`
- `apps/mobile/src/`
- `apps/mobile/src/components/`
- `apps/mobile/src/components/assignments/`
- `apps/mobile/src/components/incidents/`
- `apps/mobile/src/components/verification/`
- `apps/mobile/src/components/messages/`
- `apps/mobile/src/components/resources/`
- `apps/mobile/src/components/evidence/`
- `apps/mobile/src/components/degraded/`
- `apps/mobile/src/lib/`
- `apps/mobile/src/lib/state/`
- `apps/mobile/src/lib/view-model/`
- `apps/mobile/src/lib/actions/`
- `apps/mobile/src/lib/accessibility/`
- `apps/mobile/src/theme/`
- `apps/mobile/src/__tests__/`
- `apps/mobile/src/__tests__/fixtures/`

Expected mobile app package/config files:

- `apps/mobile/package.json`
- `apps/mobile/app.json`
- `apps/mobile/tsconfig.json`
- `apps/mobile/babel.config.js` or existing Expo-equivalent config only if required by the chosen Expo setup
- `apps/mobile/README.md`

Expected Expo Router files:

- `apps/mobile/app/_layout.tsx`
- `apps/mobile/app/index.tsx`
- `apps/mobile/app/incident/[incidentId].tsx`
- `apps/mobile/app/verification/[taskId].tsx`
- `apps/mobile/app/replan/[taskId].tsx`
- `apps/mobile/app/messages/[incidentId].tsx`

Expected state and integration files:

- `apps/mobile/src/lib/state/mobile-state-provider.tsx`
- `apps/mobile/src/lib/state/mobile-action-client.ts`
- `apps/mobile/src/lib/state/scenario-mobile-adapter.ts`
- `apps/mobile/src/lib/view-model/mobile-view-model-adapter.ts`
- `apps/mobile/src/lib/actions/responder-status-actions.ts`
- `apps/mobile/src/lib/actions/verification-report-actions.ts`
- `apps/mobile/src/lib/actions/local-sync-queue.ts`
- `apps/mobile/src/lib/accessibility/labels.ts`

Expected component files:

- `apps/mobile/src/components/assignments/AssignmentFeedScreen.tsx`
- `apps/mobile/src/components/assignments/AssignmentCard.tsx`
- `apps/mobile/src/components/incidents/IncidentDetailScreen.tsx`
- `apps/mobile/src/components/incidents/HypothesisComparison.tsx`
- `apps/mobile/src/components/incidents/HeatEmergencyContext.tsx`
- `apps/mobile/src/components/incidents/WaterMainRecoverySummary.tsx`
- `apps/mobile/src/components/verification/VerificationTaskScreen.tsx`
- `apps/mobile/src/components/verification/VerificationQuestionList.tsx`
- `apps/mobile/src/components/verification/ResponderStatusControls.tsx`
- `apps/mobile/src/components/verification/VerificationSubmitReview.tsx`
- `apps/mobile/src/components/messages/MessageReviewScreen.tsx`
- `apps/mobile/src/components/messages/PublicAlertPreview.tsx`
- `apps/mobile/src/components/resources/ResourceAssignmentPanel.tsx`
- `apps/mobile/src/components/evidence/MobileTraceReference.tsx`
- `apps/mobile/src/components/evidence/MobileActionLedgerList.tsx`
- `apps/mobile/src/components/degraded/DegradedModeNotice.tsx`
- `apps/mobile/src/components/ReplanConfirmationScreen.tsx`
- `apps/mobile/src/components/SyntheticDataBanner.tsx`
- `apps/mobile/src/components/OperationalStateBanner.tsx`

Expected test files:

- `apps/mobile/src/__tests__/mobile-view-model-adapter.test.ts`
- `apps/mobile/src/__tests__/assignment-feed-screen.test.tsx`
- `apps/mobile/src/__tests__/incident-detail-screen.test.tsx`
- `apps/mobile/src/__tests__/verification-task-screen.test.tsx`
- `apps/mobile/src/__tests__/verification-report-actions.test.ts`
- `apps/mobile/src/__tests__/replan-confirmation-screen.test.tsx`
- `apps/mobile/src/__tests__/public-alert-preview.test.tsx`
- `apps/mobile/src/__tests__/resource-assignment-panel.test.tsx`
- `apps/mobile/src/__tests__/degraded-mode-notice.test.tsx`
- `apps/mobile/src/__tests__/accessibility-labels.test.tsx`
- `apps/mobile/src/__tests__/mobile-navigation-flow.test.tsx`

Expected evidence artifacts after implementation verification:

- `evidence/demo/phase4_mobile_responder_evidence.md`
- `evidence/screenshots/phase4_mobile_assignment_opening.png`
- `evidence/screenshots/phase4_mobile_assignment_task_active.png`
- `evidence/screenshots/phase4_mobile_incident_detail.png`
- `evidence/screenshots/phase4_mobile_verification_task.png`
- `evidence/screenshots/phase4_mobile_replan_confirmation.png`
- `evidence/screenshots/phase4_mobile_degraded_notice.png`

Evidence artifacts must be created only after real implementation verification. Do not create empty placeholder evidence files.

The evidence manifest header must state: `Blueprint Phase 4 mobile responder evidence, produced by implementing phase5.md`.

## 10. Files expected to be modified

Existing files the Phase 4 mobile implementation agent may modify:

- `package.json`
- Active package-manager lockfile, only when dependencies are installed with the active manager
- Workspace config file, only if the repo already uses one and the mobile app must be registered
- `README.md`
- `apps/README.md`
- `apps/mobile/README.md`
- `planning/supporting/verification_matrix.md`

Allowed modifications:

- Register the mobile app package in the existing workspace.
- Add or update scripts for mobile typecheck, tests, Expo web/device start, and mobile evidence capture if aligned with the active package manager.
- Document mobile setup and verification commands.
- Document actual mobile evidence after verification.
- Update `planning/supporting/verification_matrix.md` only for rows genuinely improved by real mobile implementation and evidence.

Forbidden modifications:

- Do not edit source planning documents listed in Section 7.
- Do not create or modify `planning/phases/phase6.md`.
- Do not add dashboard source files.
- Do not add or update Antigravity agent source files except to consume existing exports if an import path needs documented use and is already exposed.
- Do not create a second package-manager lockfile.
- Do not mark final prototype, full dashboard, simulation, baseline, final demo, or final submission evidence complete because of this phase.

## 11. Mobile app architecture requirements

The mobile architecture must preserve the system boundary from `planning/supporting/architecture.md`.

Required architecture:

- Expo React Native app under `apps/mobile/`.
- Assignment-centered app shell, not dashboard-centered app shell.
- Mobile reads `MobileViewModel` or equivalent selector-derived data from the shared scenario/agent state boundary.
- Mobile writes only:
  - `ResponderStatusUpdate`
  - `FieldVerificationReport`
  - local sync status for pending or failed submissions
- Mobile write actions must call an approved scenario/orchestration boundary. They must not edit canonical incident, classification, resource, alert, message, trace, simulation, baseline, or action ledger objects directly.
- All mobile objects must keep canonical ids visible to the data layer:
  - `scenarioRunId`
  - `scenarioStepId`
  - `incidentId`
  - `taskId`
  - `responderId`
  - `traceEventId`
  - `actionLedgerEntryId` where available
- The app must support deterministic demo mode without live APIs.
- The app must preserve synthetic/demo labels on all scenario data.
- The app must expose trace/action links in responder-readable form, not raw log dumps.
- The app must stay usable in browser-based mobile viewport verification and, if available, Expo Go or emulator verification.

Forbidden architecture:

- No independent mobile business-state copy that diverges from canonical contracts.
- No direct dashboard state mutation.
- No real public alert send path.
- No arbitrary incident creation.
- No citywide search or all-hazards task center.
- No hidden reliance on live APIs for the primary demo path.

## 12. Mobile navigation requirements

Navigation must be shallow and operational.

Required route/screen flow:

1. Assignment feed opens first.
2. Incident detail opens from an assignment card.
3. Verification task opens from the assignment card or incident detail primary action.
4. Verification submit review appears before final submission.
5. Replan confirmation appears after accepted report submission.
6. Message/public alert preview opens from incident detail, assignment context, or replan confirmation.

Persistent navigation context:

- Scenario run id.
- Synthetic demo label.
- Current responder id or role.
- Current task status when a task is active.
- Data-quality/degraded notice when it affects the task.

Navigation constraints:

- Do not add deep tabs, analytics sections, map editors, admin settings, citizen reporting, or dashboard-style filter panels.
- Do not hide the primary verification action behind nested menus.
- Do not require dashboard interaction to complete mobile verification in the main flow.
- Back navigation must return the responder to the assignment feed or prior incident context without losing local form state.

## 13. Assignment feed screen requirements

The assignment feed is the first screen and the responder's operational inbox.

Opening state requirements:

- Show responder duty context before the G-10 verification task exists.
- Show `Synthetic demo data` visibly.
- Show "No active responder assignments." or equivalent when no task is active.
- Do not show the G-10 verification task before `step_007_utility_clue`.

Task-active state requirements:

- Show `Verify G-10 water source` after `step_007_utility_clue`.
- Mark it as Antigravity-generated or agent-requested using calm operational copy.
- Show incident title, location, lifecycle state, severity, confidence, task status, ETA, and degraded-mode indicator when applicable.
- Show one primary action: start or continue verification.
- Sort verification-required tasks above general context cards.
- Show heat emergency as compact context only if it explains resource constraints or related assignment priority.
- Keep water-main burst as a competing hypothesis inside the G-10 water incident, not as a separate assignment card.

Post-verification state requirements:

- Update the same task card to submitted or accepted.
- Show `Report accepted - response plan updated` or equivalent.
- Link to replan confirmation.
- Do not create a new unrelated incident card for water-main burst.

## 14. Incident detail screen requirements

Incident detail must help a responder understand uncertainty and next action.

Required content:

- Incident title: G-10 water accumulation.
- Location: Islamabad G-10 service road or approved synthetic-safe wording.
- Lifecycle state.
- Current action.
- Primary hypothesis and competing hypothesis.
- Flood confidence and water-main confidence with canonical labels: possible, probable, likely, confirmed.
- Severity separate from confidence.
- Evidence stack grouped by source:
  - citizen/social
  - weather
  - traffic
  - field/utility
  - vulnerability/resource inventory where relevant
- Supporting and contradicting evidence for each hypothesis.
- Assigned resources and current command action.
- Trace/event reference for classification or verification request where available.
- Primary action to start or continue verification when a task exists.

Before verification:

- Urban flood must be probable or otherwise stronger than water-main per the approved scenario state.
- Water-main burst must remain visible as a competing hypothesis.
- The screen must explain why verification is needed.

After verification:

- The screen must preserve previous flood classification in a timeline or change summary.
- Water-main burst must become likely or confirmed according to the approved state.
- The screen must show operational consequences: alert narrowed/corrected, utility notified, rescue released or reassigned, traffic measures retained if still needed.

## 15. Field verification task screen requirements

The verification screen must be a guided operational checklist.

Required task context:

- Task title: `Confirm source of water accumulation near G-10` or equivalent.
- Reason: rainfall and traffic support flooding, while utility evidence suggests pipe leakage.
- Triggering signal ids or responder-readable evidence summary.
- Due time or urgency.
- Assigned responder/resource context.
- Synthetic data label.

Required form fields:

- Water depth in centimeters.
- Water source with allowed choices: rain runoff, drain overflow, pipe leakage, unknown, mixed.
- Visible pipe leakage: yes/no.
- Road blockage level: none, partial, full.
- Drain overflow visible: yes/no.
- Flow direction: toward drain, from pipe, standing, unknown.
- Simulated photo metadata flag: yes/no. This must be metadata only, not real photo upload.
- Location confidence score or field-friendly confidence control that maps to 0-100.
- Responder confidence score or field-friendly confidence control that maps to 0-100.
- Notes, optional, clearly synthetic.

Contract value mapping:

- UI labels may be human-readable, but all emitted payloads must use exact `planning/supporting/data_contracts.md` enum values.
- Required verification mappings include:
  - `rain runoff` -> `rain_runoff`
  - `drain overflow` -> `drain_overflow`
  - `pipe leakage` -> `pipe_leakage`
  - `toward drain` -> `toward_drain`
  - `from pipe` -> `from_pipe`
  - `partial road blockage` -> `partial`
- Required status mappings include:
  - `en route` -> `en_route`
  - `unable to verify` -> `unable_to_verify`
  - `needs follow-up` -> `needs_follow_up`

Responder-settable actions:

- Mark en route.
- Mark on scene.
- Save draft.
- Submit report.
- Mark unable to verify.
- Mark delayed.

Read-only system outcomes:

- `assigned` may be shown from the task selector.
- `submitted` may be shown after the submit action or boundary response.
- `accepted` and `needs_follow_up` must be returned by the approved state/orchestration boundary. Mobile must not provide controls that directly set them.

Validation:

- The app must block final submission when required fields are missing.
- The app must explain the missing field near the field.
- The app must allow unable/delayed status without forcing a full verification report.
- Accepted verification must produce a report with `acceptedAsEvidence: true` only when required evidence and quality thresholds are satisfied by the approved data layer.
- Accepted recovery requires `acceptedAsEvidence: true`, required observation completeness, high enough location confidence, high enough responder confidence, and observations consistent with pipe leakage for the main demo report.
- Low confidence, incomplete, contradictory, unable, delayed, pending-sync, or failed-sync submissions must not trigger likely or confirmed water-main reclassification. They must show limited confidence, a safe next step, and follow-up or escalation guidance.

## 16. Verification report submission requirements

Submission is the causal hinge of the demo.

Required submission behavior:

- Final submission must show a review state before sending.
- The submitted report must correspond to `step_008_mobile_verification`.
- The submitted report must use `source: field_responder` through the approved state/orchestration boundary.
- The submitted observations must represent shallow localized water, visible pipe leakage, partial road blockage, high responder confidence, and high location confidence for the main demo.
- The emitted payload must use exact contract enum values, for example `waterSource: pipe_leakage`, `roadBlockageLevel: partial`, `flowDirection: from_pipe`, and responder-settable task/status values such as `en_route` or `unable_to_verify`. Boundary-returned result states must display exact values such as `needs_follow_up` without mobile directly emitting them.
- Submission must create or trigger:
  - `ResponderStatusUpdate` for submitted status.
  - `FieldVerificationReport` with required observations.
  - High-credibility field signal after acceptance.
  - Trace/action linkage for report submission and adaptation.
- The app must show progress while submitting.
- The app must handle pending sync and sync failure without losing the report.
- After accepted submission, navigate to replan confirmation or show it immediately.

Required non-behavior:

- Do not directly set classification to water-main inside the mobile UI.
- Do not create fake trace events in the mobile app.
- Do not claim the report was accepted if the state boundary returns a pending or failed result.
- Do not let incomplete, low-confidence, contradictory, unable, delayed, pending-sync, or failed-sync reports navigate to the accepted recovery state.
- Do not require real photos, GPS, personal identity, or external network APIs.

## 17. Replan confirmation screen requirements

The replan confirmation screen proves mobile verification changed the plan.

Required content:

- Submitted verification summary.
- Report status: accepted, pending, failed, needs follow-up, or unable/delayed.
- Updated hypothesis confidence:
  - flood confidence decreased
  - water-main confidence increased
- Reclassification result: likely or confirmed water-main burst when accepted by the approved state.
- Resource changes:
  - utility crew becomes primary or escalated
  - at least one rescue resource released or reassigned when life-safety risk drops
  - traffic support remains if road impact persists
  - heat emergency support remains protected
- Corrected, narrowed, or retracted public flood alert draft.
- Utility or command message update.
- Any selector-provided metric impact refs, simulation-pending refs, baseline-pending refs, or metric-evidence-pending state needed by later dashboard/simulation phases.
- Trace event reference for recovery/adaptation.
- Action ledger references for responder-relevant actions.

Required copy posture:

- Frame recovery as adaptation to better field evidence.
- Do not imply careless failure.
- Do not say public alerts were actually sent.
- Keep the result clear enough to read within a few seconds during the demo.
- Do not implement before/after simulation, baseline comparison, dashboard metric panels, or metric algorithms in this screen.
- If selector data includes metric impact refs, the screen may show a compact responder-safe note such as `Outcome metrics queued for command review`. If selector data does not include refs, label metric evidence as pending for the later simulation/dashboard phase rather than inventing metrics.

## 18. Public alert preview screen requirements

Mobile may show public alert and stakeholder drafts for responder awareness only.

Required public alert preview content:

- Draft title.
- Affected zone or audience.
- Message purpose.
- Approval state.
- Sequence or staging note if available.
- Side-effect or road-capacity rationale when relevant.
- Current lifecycle state such as drafted, awaiting approval, corrected, narrowed, retracted, or superseded.
- Clear label: `Simulated draft, not sent`.
- Clear label: `Human approval required` when applicable.

Responder boundaries:

- The responder must not have a real send button.
- The responder must not be able to approve public alert release unless a prior plan explicitly assigns that to mobile, which the current planning stack does not.
- The preview must be shorter than dashboard alert sequencing and show only responder-relevant awareness.

After verification:

- Show that flood wording was corrected or narrowed.
- Show the utility repair escalation as stakeholder draft awareness.
- Preserve the simulated/draft label.

## 19. Resource assignment display requirements

Mobile resource display must show what the responder needs, not the full allocation dashboard.

Required content:

- Assigned responder/resource.
- Support units related to the task:
  - traffic police
  - utility crew
  - rescue team if still relevant
  - medical outreach or water/cooling support as heat context
- ETA or access constraint when available.
- Current status: available, assigned, en route, released, reassigned, blocked, or unavailable.
- Short "why this allocation" note tied to confidence, severity, resource scarcity, heat vulnerability, or degraded data.
- Trace or action ledger reference where available.

Before verification:

- Explain why resources are split rather than all sent to G-10.
- Show that heat resources are protected when relevant.

After verification:

- Show release or reassignment of unnecessary rescue capacity.
- Show utility response becoming primary.
- Show traffic retained if road impact persists.

## 20. Heat emergency display requirements

The heat emergency must be compact but real.

Mobile requirements:

- Show heat emergency context only where it helps the responder understand resource constraints or related safety awareness.
- Use aggregate synthetic language for the heat zone.
- Show heat severity, confidence, affected population estimate, medical outreach need, and water/cooling support need when available.
- Show that heat emergency retains meaningful resource coverage.
- Show health/hospital or heat safety message preview if responder-relevant.

Mobile non-goals:

- Do not create a separate full heatwave management flow.
- Do not add heat-specific verification tasks unless a later approved phase explicitly requires them.
- Do not use dramatic imagery or sensitive population language.
- Do not let heat context bury the G-10 verification task.

## 21. Water-main burst recovery display requirements

Water-main burst is a competing hypothesis for the same G-10 water accumulation incident until accepted verification.

Before verification:

- Show water accumulation is real.
- Show urban flood as probable.
- Show water-main burst as competing and rising after the utility clue.
- Show the verification request as the correct response to contradiction.

During verification:

- Focus on observable pipe leakage, flow direction, drain overflow, water depth, and road blockage.

After verification:

- Show reclassification to likely or confirmed water-main burst through the approved state.
- Show flood confidence drop without deleting the prior classification history.
- Show utility repair escalation.
- Show alert correction or narrowing.
- Show resource release or reassignment.
- Show trace/action evidence for adaptation.

Required language:

- Use "corrected after field verification" or equivalent.
- Use "likely" or "confirmed" only according to approved confidence scores.
- Do not present water-main as a new unrelated incident.

## 22. Degraded-mode display requirements

Mobile must show degraded mode when data quality affects the assignment.

Required stale traffic display:

- Persistent but compact amber notice.
- Text such as `Traffic feed stale. Using cached traffic plus field reports.`
- Last updated or freshness note when available.
- Source-quality or confidence-impact label, not vague incident panic.
- Fallback mode such as cached traffic, field reports, manual escalation, or conservative alerting.
- Trace/action reference for degraded fallback when available.

Required behavior:

- Do not make the whole app look broken.
- Do not block verification unless the task truly cannot continue.
- When degraded mode affects routing or alert sequencing, show the practical consequence.
- Make degraded notices readable to screen readers.

## 23. Evidence/trace visibility requirements

Mobile evidence visibility must be useful to responders and judges.

Required mobile evidence:

- Verification task trace reference from `step_007_utility_clue`.
- Status update trace reference when responder marks en route or on scene.
- Submission trace reference for `step_008_mobile_verification`.
- Recovery/adaptation trace reference after accepted verification.
- Action ledger entries relevant to responder:
  - verification task
  - responder dispatch or status
  - public alert draft when tied to responder-visible alert preview
  - traffic reroute when road or traffic support affects the assignment
  - hospital prepare when heat/health context is shown
  - utility ticket
  - alert correction awareness
  - resource release/reassignment
  - degraded fallback if assignment affected

Display rules:

- Show concise labels such as `Trace: recovery adapt event` with ids available in details.
- Do not show raw JSON as the main UI.
- Do not claim live Antigravity evidence unless Phase 4 actually produced live or captured evidence with valid provenance.
- If evidence is captured replay or blocked, label it honestly in the evidence manifest and README.

## 24. Mobile view model integration requirements

The app must consume the shared `MobileViewModel` shape or exact equivalent.

Required read-model fields:

- `scenarioRunId`
- `generatedAt`
- `responderId`
- `syntheticDataLabel`
- `assignmentFeed`
- `activeTask`
- `incidentDetail`
- `messagePreview`
- `degradedNotices`
- `postSubmitResult` when available
- `localSyncStatus` when available

Post-submit result requirements:

- Preserve any metric summary refs, simulation-pending refs, baseline-pending refs, or metric-evidence-pending state returned by shared selectors after mobile submission.
- Do not compute or hard-code metric values in the mobile view-model adapter.

Required selectors or equivalents:

- `getAssignmentFeedItems`
- `getMobileHypothesisSummary`
- `getVerificationQuestionSet`
- `getResponderStatusHistory`
- `getPostSubmitReplanResult`

Integration requirements:

- Do not duplicate business logic inside UI components.
- Keep UI components presentational where practical.
- Keep route params as ids, not embedded incident/task objects.
- All displayed crisis, task, action, trace, alert, and message information must be traceable back to canonical refs.
- All displayed metric refs or pending states must trace back to selector data and remain non-authoritative until later dashboard/simulation phases provide real evidence.
- Selector tests must cover opening state, `step_007_utility_clue`, `step_008_mobile_verification`, and `step_009_traffic_stale`.

## 25. Agent output integration requirements

Mobile must render agent outputs from the approved evidence layer.

Required integrations:

- Verification task creation from Verification, Recovery, and Robustness Agent output.
- Classification confidence summary from Classification and Confidence Agent output.
- Resource rationale from Resource Allocation Agent output.
- Alert/message draft awareness from Communication and Alert Sequencing Agent output.
- Degraded-mode notice from Verification, Recovery, and Robustness Agent output.
- Recovery/adaptation result after accepted mobile verification.

Rules:

- Mobile must not run agents directly.
- Mobile must not construct `AgentOutput` or `AgentTraceEvent` records.
- Mobile may display agent names, trace ids, output ids, and summaries returned by selectors.
- Mobile must gracefully show `evidence pending` or captured replay labels if Phase 4 evidence status is not live complete.

## 26. Action ledger integration requirements

Mobile must show responder-relevant action ledger entries.

Required action types to display when relevant:

- `responder_dispatch`
- `verification_task`
- `public_alert_draft`
- `traffic_reroute`
- `hospital_prepare`
- `utility_ticket`
- `alert_correction`
- `resource_release`
- `resource_reallocation`
- `degraded_mode_fallback`

Required fields to preserve:

- `actionLedgerEntryId`
- `scenarioStepId`
- `incidentId`
- `actionType`
- `status`
- `summary`
- `triggerRef`
- `targetRef`
- `relatedTraceEventIds`
- `relatedResourceAllocationIds`
- `relatedMessageId`
- `relatedAlertId`

Display requirements:

- Show compact action summaries, not full ledger tables.
- Show simulated/synthetic status where action might otherwise look real.
- Link action entries to trace refs where available.
- Do not show command-only approval controls in mobile.
- Show `public_alert_draft`, `traffic_reroute`, and `hospital_prepare` only when returned by selectors and responder-relevant to public alert preview, road/traffic support, or heat/health context.

## 27. Accessibility requirements

Accessibility is part of operational trust.

Required accessibility behavior:

- Meet WCAG AA contrast for all text and critical controls.
- Use text and icons, not color alone, for severity, confidence, status, degraded mode, and action state.
- Use 44px or larger touch targets.
- Use visible focus states for web verification.
- Use accessible labels for icon buttons and controls.
- Keep form errors near the field.
- Keep submit and unable/delayed actions distinct.
- Support reduced motion.
- Make degraded/offline/sync state readable to screen readers.
- Keep critical content understandable in grayscale.
- Use direct verbs: `Start verification`, `Mark on scene`, `Submit report`, `Unable to verify`, `Review update`.

Forbidden accessibility issues:

- Tiny map or badge labels.
- Long text crammed inside badges.
- Color-only confidence bars.
- Error messages only in toast notifications.
- Submit button that is visually primary when required evidence is missing.

## 28. Responsive/mobile viewport requirements

The app must be verified as a mobile-first experience.

Required viewport coverage:

- 360 x 740 narrow Android-like viewport.
- 390 x 844 common iPhone-like viewport.
- 430 x 932 large phone viewport.
- Expo web viewport if Expo web is used for browser verification.
- Optional emulator or physical-device check if available.

Layout requirements:

- Assignment cards must not overflow horizontally.
- Form labels and controls must remain readable.
- Primary actions must be thumb-reachable or sticky at the bottom where appropriate.
- Replan confirmation must fit without hiding core state change details.
- Message previews must wrap cleanly and not imply real sending.
- Degraded notices must remain visible without covering submit controls.
- Text must not overlap, truncate critical words, or require horizontal scrolling.

## 29. Empty/loading/error states

Empty states:

- Assignment feed opening: `No active responder assignments.`
- Message preview empty: `No responder message drafts yet.`
- Trace reference empty: `No agent decision recorded for this task yet.`
- Degraded notices empty: no degraded banner, not an empty warning card.

Loading states:

- Use skeleton rows or compact progress indicators.
- Keep previous known assignment state visible while refreshing.
- Label scenario step loading when demo controls advance.
- Show submission progress after final report submission.

Error states:

- Missing field: show the exact field and expected action.
- Sync failure: `Verification could not sync. Saved locally for retry.`
- Low location confidence: request nearby landmark or mark unable/delayed if appropriate.
- Message unavailable: `Message draft unavailable. Command coordinator review required.`
- Evidence unavailable: show `Trace evidence pending` or `Captured trace unavailable` rather than inventing ids.

## 30. Testing requirements

Required automated tests:

- Mobile view-model adapter maps canonical `MobileViewModel` fields without divergent business state.
- Assignment feed opening state shows no G-10 task before `step_007_utility_clue`.
- Assignment feed task-active state shows `Verify G-10 water source` after `step_007_utility_clue`.
- Incident detail shows flood and water-main as competing hypotheses for the same incident.
- Verification form validates required fields and allowed enum values.
- Verification form maps display labels to exact contract enum values in emitted payloads.
- Status updates create or call the approved `ResponderStatusUpdate` action path and cannot directly emit `accepted` or `needs_follow_up` without a boundary response.
- Report submission creates or calls the approved `FieldVerificationReport` action path.
- Low-confidence, incomplete, contradictory, unable, delayed, pending-sync, and failed-sync reports do not trigger accepted recovery or likely/confirmed water-main reclassification.
- Replan confirmation renders `postSubmitResult`, confidence shift, resource changes, message/alert update, and trace ref after accepted verification.
- Replan confirmation preserves selector-provided metric refs or metric-pending state without implementing dashboard/simulation metrics.
- Public alert preview always shows `Simulated draft, not sent`.
- Resource display shows heat-resource protection and post-verification resource release/reassignment when available.
- Degraded notice shows stale traffic fallback and does not block verification.
- Mobile action ledger can render `public_alert_draft`, `traffic_reroute`, and `hospital_prepare` when selector data marks them responder-relevant.
- Accessibility tests cover labels, roles, touch-target assumptions where feasible, and no color-only critical state.
- Navigation flow test covers assignment feed to incident detail to verification to replan confirmation.

Required manual tests:

- Run mobile app in a mobile viewport.
- Walk the main demo mobile sequence from opening state through accepted report.
- Verify that mobile submission causes visible replan result and that dashboard-only replay is not required for the main mobile evidence.
- Verify synthetic and simulated labels are visible on relevant screens.
- Verify no real public alert or dispatch language appears.
- Verify screenshots or recording notes are captured only from real screens.

## 31. Step-by-step implementation tasks

Implementation priority and MVP cutline:

- Must finish before any secondary polish: assignment feed opening and task-active states, incident detail with competing hypotheses, responder-settable status controls, verification form and review step, approved status/report write boundary, accepted-report replan confirmation, synthetic/draft labels, core contract tests, and real mobile viewport evidence.
- Should finish after the core loop passes: compact public alert preview, resource assignment display, heat context, degraded notice, trace/action refs, documentation, and conservative matrix updates.
- Nice to finish only if time remains: extra visual polish, broader fixture toggles, optional native device verification, and secondary evidence captures beyond the required mobile screens.
- If a non-core surface is blocked by missing selector data, document the blocker and preserve the core mobile causal loop instead of inventing fixtures.
- Do not spend time on dashboard-like mobile panels before assignment-to-verification-to-replan passes.

### Task P4-T01

- Task ID: P4-T01
- Task name: Confirm phase scope and prior dependencies
- Purpose: Ensure the implementation agent is building the mobile phase from `planning/phases/phase5.md`, not recreating setup, contracts, scenario engine, agents, dashboard, simulation, or baseline work.
- Files/directories involved: `planning/phases/phase5.md`, `planning/phases/phase4.md`, optional coordinator-supplied carry-forward notes if explicitly provided, `apps/`, `packages/contracts/`, `packages/scenario/`, `packages/agents/`, `evidence/`, root package metadata.
- Exact action to perform: Read required source documents; run starting `git status --short`; inspect whether prior phase outputs exist; identify active package manager; verify that `planning/phases/phase5.md` expands blueprint **Phase 4: Mobile responder app**; confirm Phase 4 carry-forward constraints were applied or implemented equivalently; record any missing dependencies before editing.
- Acceptance criteria: Prior outputs are present or implementation stops with a clear blocker; active package manager is known; no unresolved Phase 4 carry-forward constraint blocks mobile evidence-feed selectors, trace refs, action ledger refs, Antigravity provenance labels, report submission, or replan result; no mobile implementation begins before dependencies are checked.
- Verification method: File existence checks, package metadata inspection, starting git status, and implementation handoff notes.
- Dependencies: Phase 1 through Phase 4 implementation outputs.
- What not to do: Do not create missing contract, scenario, or agent packages as a workaround; do not create `planning/phases/phase6.md`; do not edit planning docs.

### Task P4-T02

- Task ID: P4-T02
- Task name: Create or complete the Expo mobile app shell
- Purpose: Establish the mobile app workspace using the selected stack while preserving the repository package manager.
- Files/directories involved: `apps/mobile/`, `apps/mobile/package.json`, `apps/mobile/app.json`, `apps/mobile/tsconfig.json`, `apps/mobile/app/_layout.tsx`, root package metadata, active lockfile if dependencies are installed.
- Exact action to perform: Add the minimum Expo React Native app shell under `apps/mobile/`, register it with the existing workspace if required, configure TypeScript to consume shared packages, and add mobile scripts using the active package manager.
- Acceptance criteria: Mobile package resolves shared workspace imports; app starts to an assignment-feed route; no dashboard routes or product screens outside approved mobile flow are created.
- Verification method: Run mobile package script discovery, typecheck or equivalent, and start command if feasible.
- Dependencies: P4-T01.
- What not to do: Do not use a different package manager; do not create a second lockfile; do not scaffold dashboard or landing-page files.

### Task P4-T03

- Task ID: P4-T03
- Task name: Implement mobile view-model adapter boundary
- Purpose: Ensure mobile screens render canonical `MobileViewModel` data rather than inventing state.
- Files/directories involved: `apps/mobile/src/lib/view-model/mobile-view-model-adapter.ts`, `apps/mobile/src/lib/state/scenario-mobile-adapter.ts`, `apps/mobile/src/__tests__/mobile-view-model-adapter.test.ts`.
- Exact action to perform: Create an adapter that consumes exported mobile selectors or equivalent state snapshots for opening state, `step_007_utility_clue`, `step_008_mobile_verification`, and `step_009_traffic_stale`; map only canonical refs, selector-provided metric refs or metric-pending state, and user-facing summaries required by the screens.
- Acceptance criteria: Adapter exposes assignment feed, active task, incident detail, message preview, degraded notices, post-submit result, selector-provided metric refs or metric-pending state, and local sync status without duplicating classification/resource/alert/metric logic.
- Verification method: Run adapter tests against fixture snapshots and inspect returned ids.
- Dependencies: P4-T01, P4-T02.
- What not to do: Do not hard-code new business objects in the mobile app; do not mutate canonical state in a read adapter.

### Task P4-T04

- Task ID: P4-T04
- Task name: Implement mobile action client boundary
- Purpose: Restrict mobile writes to approved responder status and verification report actions.
- Files/directories involved: `apps/mobile/src/lib/state/mobile-action-client.ts`, `apps/mobile/src/lib/actions/responder-status-actions.ts`, `apps/mobile/src/lib/actions/verification-report-actions.ts`, `apps/mobile/src/lib/actions/local-sync-queue.ts`, related tests.
- Exact action to perform: Add action helpers that call the approved scenario/orchestration boundary for `ResponderStatusUpdate`, `FieldVerificationReport`, unable-to-verify, delayed, and local pending-sync behavior, with payloads using exact `planning/supporting/data_contracts.md` enum values.
- Acceptance criteria: Mobile actions cannot directly update classification, resources, alerts, messages, action ledger, simulation, baseline, metrics, or trace records; mobile cannot directly emit `accepted` or `needs_follow_up` without a boundary response; failed submission can be queued locally and displayed as pending or failed.
- Verification method: Unit tests mock the approved boundary and assert only allowed action payloads and exact enum values are emitted.
- Dependencies: P4-T03.
- What not to do: Do not create direct setters for incident classification, `PublicAlert`, `ResourceAllocation`, `AgentTraceEvent`, or `ActionLedgerEntry`.

### Task P4-T05

- Task ID: P4-T05
- Task name: Build operational mobile navigation shell
- Purpose: Make assignment feed the first screen and keep navigation shallow.
- Files/directories involved: `apps/mobile/app/_layout.tsx`, `apps/mobile/app/index.tsx`, `apps/mobile/app/incident/[incidentId].tsx`, `apps/mobile/app/verification/[taskId].tsx`, `apps/mobile/app/replan/[taskId].tsx`, `apps/mobile/app/messages/[incidentId].tsx`.
- Exact action to perform: Wire approved screens into a stack or equivalent mobile navigation flow: feed, incident detail, verification task, replan confirmation, and message/public alert preview.
- Acceptance criteria: App opens to assignment feed; route params use canonical ids; back navigation preserves local verification draft state; no unapproved screens or dashboard-style tabs exist.
- Verification method: Navigation flow test and manual route walkthrough.
- Dependencies: P4-T02, P4-T03.
- What not to do: Do not add analytics tabs, admin settings, citywide incident search, citizen report submission, or dashboard pages.

### Task P4-T06

- Task ID: P4-T06
- Task name: Build assignment feed screen
- Purpose: Make the mobile app's first screen an actionable responder inbox.
- Files/directories involved: `apps/mobile/src/components/assignments/AssignmentFeedScreen.tsx`, `apps/mobile/src/components/assignments/AssignmentCard.tsx`, `apps/mobile/app/index.tsx`, `assignment-feed-screen.test.tsx`.
- Exact action to perform: Render opening duty context, synthetic data banner, empty state, task card after `step_007_utility_clue`, task urgency, severity, confidence, ETA, degraded indicator, and primary action.
- Acceptance criteria: Opening state shows no G-10 task; after utility clue the verification task appears; same card updates to submitted/accepted after verification; heat context does not replace the G-10 task.
- Verification method: Component tests over opening, task-active, and post-submit view models.
- Dependencies: P4-T03, P4-T05.
- What not to do: Do not show water-main as a separate incident assignment; do not make the feed a generic incident dashboard.

### Task P4-T07

- Task ID: P4-T07
- Task name: Build incident detail screen
- Purpose: Show uncertainty, evidence, resources, and next action clearly for the responder.
- Files/directories involved: `apps/mobile/src/components/incidents/IncidentDetailScreen.tsx`, `apps/mobile/src/components/incidents/HypothesisComparison.tsx`, `apps/mobile/app/incident/[incidentId].tsx`, `incident-detail-screen.test.tsx`.
- Exact action to perform: Render incident title, location, lifecycle, current action, severity, confidence, flood vs water-main hypotheses, evidence stack, assigned resources, trace refs, and start/continue verification action.
- Acceptance criteria: Before verification, flood and water-main appear as competing hypotheses for the same G-10 incident; after verification, previous classification remains visible and operational consequences are shown.
- Verification method: Component tests for before and after verification states plus manual visual review.
- Dependencies: P4-T03, P4-T05.
- What not to do: Do not hide the weaker hypothesis; do not split water-main into a separate incident; do not make severity and confidence one vague score.

### Task P4-T08

- Task ID: P4-T08
- Task name: Build responder status controls
- Purpose: Prove the responder workflow is operational before report submission.
- Files/directories involved: `apps/mobile/src/components/verification/ResponderStatusControls.tsx`, `apps/mobile/src/lib/actions/responder-status-actions.ts`, `verification-task-screen.test.tsx`.
- Exact action to perform: Add controls for en route, on scene, unable to verify, delayed, save draft, and submit report using the approved action client; render assigned, submitted, accepted, and needs-follow-up as selector or boundary-returned state history/result states.
- Acceptance criteria: En route and on scene actions create approved status update payloads with exact enum values; unable/delayed states do not require a complete report; status history remains visible; no mobile control directly sets `accepted` or `needs_follow_up`.
- Verification method: Unit tests for status actions and component tests for visible status changes.
- Dependencies: P4-T04.
- What not to do: Do not let a status update reclassify the incident or release resources directly.

### Task P4-T09

- Task ID: P4-T09
- Task name: Build field verification task form
- Purpose: Collect the exact evidence needed to resolve flood vs water-main uncertainty.
- Files/directories involved: `apps/mobile/src/components/verification/VerificationTaskScreen.tsx`, `apps/mobile/src/components/verification/VerificationQuestionList.tsx`, `apps/mobile/app/verification/[taskId].tsx`, `verification-task-screen.test.tsx`.
- Exact action to perform: Render task reason, triggered evidence summary, required fields, form controls, save draft, unable/delayed actions, display-label-to-contract-value mapping, and validation for required observations.
- Acceptance criteria: The form collects water depth, water source, pipe leakage, road blockage, drain overflow, flow direction, simulated photo metadata flag, location confidence, responder confidence, and notes; missing required fields block final submission with local errors; emitted values use contract enums such as `pipe_leakage`, `partial`, `from_pipe`, `en_route`, and `unable_to_verify`; boundary-returned result states may display `needs_follow_up` but mobile must not directly emit it.
- Verification method: Component and form validation tests, including payload enum-value assertions.
- Dependencies: P4-T03, P4-T04, P4-T08.
- What not to do: Do not require real photo upload, real GPS, personal identity, or external API data.

### Task P4-T10

- Task ID: P4-T10
- Task name: Build verification submit review and report action
- Purpose: Make final submission deliberate and contract-valid.
- Files/directories involved: `apps/mobile/src/components/verification/VerificationSubmitReview.tsx`, `apps/mobile/src/lib/actions/verification-report-actions.ts`, `verification-report-actions.test.ts`.
- Exact action to perform: Add a review step that summarizes observations, then submits through the approved mobile action boundary with `step_008_mobile_verification` and `source: field_responder` semantics.
- Acceptance criteria: Accepted report payload includes required observations, confidence scores, `synthetic: true`, task id, incident id, responder id, exact contract enum values, and no direct classification/resource/alert/metric mutation.
- Verification method: Unit tests inspect emitted payload and mocked boundary response, including accepted, pending, failed, low-confidence, incomplete, contradictory, unable, and delayed paths.
- Dependencies: P4-T09.
- What not to do: Do not skip the review step; do not mark evidence accepted when the boundary returns pending, failed, low-quality, contradictory, unable, or delayed.

### Task P4-T11

- Task ID: P4-T11
- Task name: Build replan confirmation screen
- Purpose: Show that mobile verification visibly triggered replanning.
- Files/directories involved: `apps/mobile/src/components/ReplanConfirmationScreen.tsx`, `apps/mobile/app/replan/[taskId].tsx`, `replan-confirmation-screen.test.tsx`.
- Exact action to perform: Render report acceptance, confidence movement, reclassification result, resource changes, corrected/narrowed alert, utility message, heat support preserved, selector-provided metric refs or metric-pending state, trace ref, and action ledger refs from `postSubmitResult`.
- Acceptance criteria: The confirmation screen clearly shows the plan updated because of accepted mobile verification; if report is pending, failed, low-quality, contradictory, unable, delayed, or needs follow-up, it shows honest status and safe next step without likely/confirmed reclassification.
- Verification method: Component tests for accepted, pending, failed, low-confidence, contradictory, unable, delayed, and needs-follow-up states.
- Dependencies: P4-T03, P4-T10.
- What not to do: Do not invent post-submit changes or metrics in the UI; do not hide pending/failed sync states.

### Task P4-T12

- Task ID: P4-T12
- Task name: Build public alert and stakeholder message preview
- Purpose: Give responders relevant message awareness while keeping alerts simulated and command-owned.
- Files/directories involved: `apps/mobile/src/components/messages/MessageReviewScreen.tsx`, `apps/mobile/src/components/messages/PublicAlertPreview.tsx`, `apps/mobile/app/messages/[incidentId].tsx`, `public-alert-preview.test.tsx`.
- Exact action to perform: Render responder-relevant message drafts, public alert draft status, sequence/staging rationale where available, utility note, traffic note, health/hospital note, and simulated/human-approval labels.
- Acceptance criteria: Every public alert preview shows `Simulated draft, not sent`; no real send or approval action appears; corrected/narrowed alert after verification is visible.
- Verification method: Component tests search for required labels and absence of send controls.
- Dependencies: P4-T03, P4-T05.
- What not to do: Do not add public alert approval or sending controls to mobile.

### Task P4-T13

- Task ID: P4-T13
- Task name: Build resource assignment panel
- Purpose: Show responder-relevant resource support and trade-offs.
- Files/directories involved: `apps/mobile/src/components/resources/ResourceAssignmentPanel.tsx`, `resource-assignment-panel.test.tsx`.
- Exact action to perform: Render assigned resource, support units, ETA, constraints, status, why-this-allocation note, heat resource protection, and post-verification release/reassignment where available.
- Acceptance criteria: Mobile shows utility crew primary after verification, rescue release/reassignment when available, traffic retained if road impact persists, and heat support protected.
- Verification method: Component tests for before-verification allocation and after-verification recovery allocation.
- Dependencies: P4-T03, P4-T07, P4-T11.
- What not to do: Do not render full dashboard candidate-plan comparison on mobile.

### Task P4-T14

- Task ID: P4-T14
- Task name: Build heat emergency context display
- Purpose: Keep the heat emergency compact but visibly consequential.
- Files/directories involved: `apps/mobile/src/components/incidents/HeatEmergencyContext.tsx`, `incident-detail-screen.test.tsx`.
- Exact action to perform: Render synthetic heat-zone context, severity, confidence, affected population estimate, medical/water need, protected resource note, and relevant message preview only where the mobile flow needs it.
- Acceptance criteria: Heat appears as a real resource constraint without becoming a separate full mobile workflow.
- Verification method: Component tests and manual visual review.
- Dependencies: P4-T03, P4-T07, P4-T13.
- What not to do: Do not add a heatwave module, heat verification task, or sensitive population imagery.

### Task P4-T15

- Task ID: P4-T15
- Task name: Build water-main recovery display
- Purpose: Make the signature adaptation moment visible on mobile.
- Files/directories involved: `apps/mobile/src/components/incidents/WaterMainRecoverySummary.tsx`, `incident-detail-screen.test.tsx`, `replan-confirmation-screen.test.tsx`.
- Exact action to perform: Render pre-verification uncertainty, post-verification reclassification, flood confidence drop, water-main confidence rise, preserved history, utility escalation, alert correction, resource release, and trace/action refs.
- Acceptance criteria: Recovery is shown as adaptation to better evidence and not as a silent label swap.
- Verification method: Component tests compare before and after verification states.
- Dependencies: P4-T07, P4-T11.
- What not to do: Do not erase previous flood hypothesis history; do not make water-main a separate unrelated incident.

### Task P4-T16

- Task ID: P4-T16
- Task name: Build degraded-mode notice
- Purpose: Show stale traffic fallback when data quality affects the assignment.
- Files/directories involved: `apps/mobile/src/components/degraded/DegradedModeNotice.tsx`, `degraded-mode-notice.test.tsx`.
- Exact action to perform: Render stale traffic notice, fallback source, confidence/source-quality impact, last updated/freshness where available, and trace/action reference.
- Acceptance criteria: Degraded mode is visible but does not make the app look broken or block verification unnecessarily.
- Verification method: Component tests for `step_009_traffic_stale` view model and manual screen review.
- Dependencies: P4-T03.
- What not to do: Do not hide degraded state in fine print; do not label source-quality impact as incident certainty.

### Task P4-T17

- Task ID: P4-T17
- Task name: Build mobile evidence and action reference components
- Purpose: Make trace and action linkage explicit without raw log clutter.
- Files/directories involved: `apps/mobile/src/components/evidence/MobileTraceReference.tsx`, `apps/mobile/src/components/evidence/MobileActionLedgerList.tsx`, related tests.
- Exact action to perform: Render concise trace refs, agent/output labels when available, evidence provenance status, and responder-relevant action ledger entries including `public_alert_draft`, `traffic_reroute`, and `hospital_prepare` when returned by selectors and relevant to mobile context.
- Acceptance criteria: Mobile displays task creation, status, submission, recovery, degraded, public-alert-draft, traffic-reroute, and hospital-prepare refs where available and responder-relevant; captured/blocked evidence states are labeled honestly.
- Verification method: Component tests and manual review of action/trace ids.
- Dependencies: P4-T03, P4-T11, P4-T12, P4-T13.
- What not to do: Do not show raw JSON as the main UI; do not fake trace ids; do not render a full command ledger or approval table on mobile.

### Task P4-T18

- Task ID: P4-T18
- Task name: Apply mobile operational visual system
- Purpose: Make the app calm, readable, and mobile-first.
- Files/directories involved: `apps/mobile/src/theme/`, all mobile screen/component files.
- Exact action to perform: Apply visual tokens, spacing, typography, severity/confidence/degraded/recovery treatments, accessible contrast, large touch targets, and stable card/form dimensions according to `planning/supporting/visual_design.md`; verify no confidence label contradicts its numeric score.
- Acceptance criteria: Screens are dense but readable; no marketing layout appears; text fits in mobile viewports; critical states are not color-only.
- Verification method: Manual visual QA and accessibility/component tests where feasible.
- Dependencies: P4-T06 through P4-T17.
- What not to do: Do not create a landing page, decorative disaster visuals, gradient theatrics, nested cards, or tiny unreadable labels.

### Task P4-T19

- Task ID: P4-T19
- Task name: Implement empty, loading, error, and sync states
- Purpose: Keep the app usable in demo and degraded conditions.
- Files/directories involved: `apps/mobile/src/components/`, `apps/mobile/src/lib/actions/local-sync-queue.ts`, related tests.
- Exact action to perform: Add operational empty states, skeleton/loading states, submission progress, sync pending, sync failed, missing-field errors, low-location-confidence guidance, and trace/evidence unavailable states.
- Acceptance criteria: All required states in Section 29 are visible and tested; failed or pending verification submission is saved for retry and does not claim acceptance or trigger reclassification.
- Verification method: Component/action tests and manual state toggles using fixture view models.
- Dependencies: P4-T04, P4-T06 through P4-T17.
- What not to do: Do not replace errors with generic toasts only; do not lose form data on sync failure.

### Task P4-T20

- Task ID: P4-T20
- Task name: Add automated mobile test suite
- Purpose: Prove the mobile flow and boundaries before manual device verification.
- Files/directories involved: `apps/mobile/src/__tests__/`, root/package test scripts.
- Exact action to perform: Add tests for adapters, actions, screens, navigation, form validation, enum-value mapping, accessibility labels, simulated alert labels, degraded notices, action ledger entries, metric-ref handoff, and post-submit replan state.
- Acceptance criteria: Tests cover opening, `step_007_utility_clue`, `step_008_mobile_verification`, and `step_009_traffic_stale`; negative tests prove low-confidence, incomplete, contradictory, unable, delayed, pending-sync, and failed-sync reports do not trigger accepted recovery; all mobile tests pass with the active package-manager command.
- Verification method: Run the mobile test command and record results in the evidence manifest.
- Dependencies: P4-T03 through P4-T19.
- What not to do: Do not mark tests passing without running them; do not skip boundary tests that prevent direct classification mutation.

### Task P4-T21

- Task ID: P4-T21
- Task name: Verify browser/mobile viewport behavior
- Purpose: Confirm the mobile app is usable and demo-ready on mobile-sized screens.
- Files/directories involved: `apps/mobile/`, `evidence/screenshots/`, `evidence/demo/phase4_mobile_responder_evidence.md`.
- Exact action to perform: Start the mobile app in Expo web or available device/emulator mode; inspect 360 x 740, 390 x 844, and 430 x 932 viewports; capture real screenshots only after screens render correctly for assignment opening, assignment task-active, incident detail with competing hypotheses, verification task/review, replan confirmation, and degraded notice when reachable.
- Acceptance criteria: Assignment opening, assignment task-active, incident detail, verification task/review, replan confirmation, and degraded notice render without overlap, clipping, horizontal scroll, or hidden primary actions.
- Verification method: Browser/device screenshot review and recorded commands in evidence manifest.
- Dependencies: P4-T18, P4-T19, P4-T20.
- What not to do: Do not create screenshot files from unimplemented or placeholder screens.

### Task P4-T22

- Task ID: P4-T22
- Task name: Update mobile documentation and evidence manifest
- Purpose: Make implementation evidence inspectable and honest.
- Files/directories involved: `README.md`, `apps/mobile/README.md`, `evidence/demo/phase4_mobile_responder_evidence.md`, screenshots created in P4-T21.
- Exact action to perform: Document mobile setup, scripts, primary flow, safety labels, data contracts used, artifact-numbering convention, evidence generated, commands run, screenshots captured, skipped checks, and known blockers.
- Acceptance criteria: Documentation describes only actual mobile behavior; synthetic/simulated labels and no-real-alert boundary are explicit; evidence manifest header states `Blueprint Phase 4 mobile responder evidence, produced by implementing phase5.md`; evidence manifest contains real command results or clear skipped/failure notes.
- Verification method: Manual doc review and search for overclaiming.
- Dependencies: P4-T20, P4-T21.
- What not to do: Do not claim dashboard, full simulation, baseline, final demo, or final prototype completion.

### Task P4-T23

- Task ID: P4-T23
- Task name: Update verification matrix conservatively
- Purpose: Keep evidence tracking honest after mobile implementation.
- Files/directories involved: `planning/supporting/verification_matrix.md`, `evidence/demo/phase4_mobile_responder_evidence.md`, `evidence/screenshots/`.
- Exact action to perform: Update only rows genuinely improved by mobile evidence, especially VM-001, VM-007, VM-009, VM-010, VM-016, VM-018, VM-024, VM-030, VM-031, VM-032, VM-034, VM-035, VM-037, and VM-039; add notes to VM-006, VM-011, VM-012, VM-013, VM-019, and VM-040 only when mobile evidence actually proves the mobile-facing portion.
- Acceptance criteria: Matrix does not mark dashboard, full resource optimization, full multi-crisis dashboard evidence, full action simulation, full simulation, baseline, final demo, final prototype, or final submission complete because of mobile work alone.
- Verification method: Review `git diff -- planning/supporting/verification_matrix.md` against evidence artifacts.
- Dependencies: P4-T22.
- What not to do: Do not overclaim VM-038 or final Phase 7 rows; do not mark full resource optimization, full multi-crisis dashboard evidence, full action simulation, or Antigravity evidence complete unless the required non-mobile evidence exists.

### Task P4-T24

- Task ID: P4-T24
- Task name: Final mobile scope and safety audit
- Purpose: Confirm the phase stayed inside mobile responder scope and is ready for one planned audit.
- Files/directories involved: `apps/mobile/`, `README.md`, `apps/mobile/README.md`, `planning/supporting/verification_matrix.md`, `evidence/demo/phase4_mobile_responder_evidence.md`, `evidence/screenshots/`, git status.
- Exact action to perform: Run all feasible mobile tests, typecheck, viewport checks, evidence review, matrix diff review, no-forbidden-files check, and final `git status --short`.
- Acceptance criteria: Mobile flow works or blockers are documented; no dashboard/agent/scenario/simulation/baseline scope slipped in; no source planning docs were modified; no fake evidence exists.
- Verification method: Command results, manual file diff review, and evidence manifest summary.
- Dependencies: P4-T20 through P4-T23.
- What not to do: Do not end the phase while the mobile app fails its core verification flow without reporting a blocker.

## 32. Step-by-step verification tasks

### Task P4-V01

- Task ID: P4-V01
- Task name: Verify source documents and dependencies
- Purpose: Confirm implementation followed the approved planning stack and prior phase outputs.
- Files/directories involved: active source documents, optional coordinator-supplied carry-forward notes if explicitly provided, `apps/`, `packages/`, `evidence/`, root package metadata.
- Exact action to perform: Check that required documents exist; inspect prior phase package outputs; confirm active package manager; verify `planning/phases/phase5.md` is the active implementation plan; confirm Phase 4 carry-forward findings are resolved or implemented equivalently where they affect mobile.
- Acceptance criteria: Missing dependencies are reported or all required packages/shells exist; no unresolved Phase 4 carry-forward constraint blocks mobile selectors, report submission, replan result, action ledger refs, trace refs, or evidence display.
- Verification method: File existence checks and package metadata inspection.
- Dependencies: None.
- What not to do: Do not continue verification as if prior phases exist when they do not.

### Task P4-V02

- Task ID: P4-V02
- Task name: Verify mobile app startup and workspace integration
- Purpose: Confirm the mobile app can run in the selected stack.
- Files/directories involved: `apps/mobile/`, root package metadata, active lockfile.
- Exact action to perform: Run active package-manager install if dependencies changed, then run mobile typecheck and Expo start or equivalent local startup command.
- Acceptance criteria: App starts to assignment feed or startup blocker is documented; no second package manager appears.
- Verification method: Command output and browser/device load check.
- Dependencies: P4-T02.
- What not to do: Do not use npm if Phase 0 selected another package manager.

### Task P4-V03

- Task ID: P4-V03
- Task name: Verify assignment feed opening and task appearance
- Purpose: Confirm mobile opens centered on responder assignments.
- Files/directories involved: assignment feed screen, mobile view-model fixtures.
- Exact action to perform: Test opening state and `step_007_utility_clue` state.
- Acceptance criteria: Opening state shows synthetic data and no G-10 task; after utility clue the verification task appears with primary action.
- Verification method: Automated component tests and manual mobile walkthrough.
- Dependencies: P4-T06.
- What not to do: Do not accept a feed that starts with generic analytics or dashboard cards.

### Task P4-V04

- Task ID: P4-V04
- Task name: Verify incident detail uncertainty display
- Purpose: Confirm flood and water-main are shown correctly.
- Files/directories involved: incident detail screen, hypothesis component.
- Exact action to perform: Inspect before and after verification states for G-10 water incident.
- Acceptance criteria: Both hypotheses remain visible before verification; after verification, prior classification remains in history and operational consequences are visible.
- Verification method: Component tests and manual review.
- Dependencies: P4-T07, P4-T15.
- What not to do: Do not accept a screen that silently swaps labels or creates a separate water-main incident.

### Task P4-V05

- Task ID: P4-V05
- Task name: Verify status update actions
- Purpose: Confirm responder workflow produces approved status updates.
- Files/directories involved: responder status controls and action client.
- Exact action to perform: Trigger en route, on scene, unable, delayed, submitted, and accepted/needs-follow-up fixture states.
- Acceptance criteria: Only approved `ResponderStatusUpdate` action payloads are emitted for responder-settable controls; unable/delayed do not require complete report; `accepted` and `needs_follow_up` are rendered only as boundary/selector-returned states and no mobile control directly emits them.
- Verification method: Unit tests and manual interaction.
- Dependencies: P4-T08.
- What not to do: Do not accept status controls that directly mutate classification or resources.

### Task P4-V06

- Task ID: P4-V06
- Task name: Verify field verification form validation
- Purpose: Confirm report quality fields match `planning/supporting/data_contracts.md`.
- Files/directories involved: verification task screen, question list, submit review.
- Exact action to perform: Attempt missing-field submission, invalid enum submission, display-label mapping, low location confidence, low responder confidence, contradictory `waterSource = rain_runoff` with `visiblePipeLeakage = false`, unable-to-verify path, delayed path, pending-sync path, failed-sync path, and complete report path.
- Acceptance criteria: Required fields are enforced; errors appear near fields; complete report path produces contract-valid observation payload with exact enum values; weak, contradictory, unable, delayed, pending, and failed paths do not produce accepted recovery.
- Verification method: Automated validation tests and manual flow.
- Dependencies: P4-T09, P4-T10.
- What not to do: Do not accept generic free-text verification as the main path.

### Task P4-V07

- Task ID: P4-V07
- Task name: Verify mobile submission triggers replan result
- Purpose: Prove the core mobile causal loop.
- Files/directories involved: verification report actions, replan confirmation, post-submit view model.
- Exact action to perform: Submit the approved main-demo report and inspect the returned post-submit result; also submit or simulate weak/contradictory reports to confirm they do not return accepted recovery.
- Acceptance criteria: Replan confirmation shows report accepted, classification shift, resource changes, corrected/narrowed alert, utility message, heat support preserved, selector-provided metric refs or metric-pending state, and trace/action refs for the approved main-demo report only; weak/contradictory reports show limited confidence or follow-up guidance.
- Verification method: Integration test or manual scenario run through `step_008_mobile_verification`.
- Dependencies: P4-T10, P4-T11.
- What not to do: Do not accept a submit button that only changes local UI state without approved replan result.

### Task P4-V08

- Task ID: P4-V08
- Task name: Verify public alert preview safety
- Purpose: Ensure all alert awareness remains simulated and draft-only.
- Files/directories involved: message review screen, public alert preview.
- Exact action to perform: Inspect initial alert draft and corrected/narrowed post-verification alert preview.
- Acceptance criteria: Every public alert preview says `Simulated draft, not sent`; no send or approval control exists in mobile.
- Verification method: Component tests and manual screen review.
- Dependencies: P4-T12.
- What not to do: Do not accept language implying real public alert delivery.

### Task P4-V09

- Task ID: P4-V09
- Task name: Verify resource, heat, and water-main displays
- Purpose: Confirm responder-relevant operational consequences are visible.
- Files/directories involved: resource assignment panel, heat emergency context, water-main recovery summary.
- Exact action to perform: Inspect pre-verification allocation, heat context, and post-verification recovery state.
- Acceptance criteria: Heat support is protected, utility crew becomes primary after verification, rescue release/reassignment appears when available, and traffic support remains if road impact persists.
- Verification method: Component tests and manual visual review.
- Dependencies: P4-T13, P4-T14, P4-T15.
- What not to do: Do not accept resource display that hides the heat trade-off or turns mobile into full allocation dashboard.

### Task P4-V10

- Task ID: P4-V10
- Task name: Verify degraded-mode display
- Purpose: Confirm stale traffic fallback is visible on mobile.
- Files/directories involved: degraded-mode notice, mobile view-model adapter.
- Exact action to perform: Load `step_009_traffic_stale` fixture/view model and inspect degraded notice.
- Acceptance criteria: Notice shows traffic stale, cached traffic plus field reports, confidence/source-quality impact, and trace/action ref where available; verification remains usable.
- Verification method: Component test and manual viewport review.
- Dependencies: P4-T16.
- What not to do: Do not accept a generic error banner with no fallback source.

### Task P4-V11

- Task ID: P4-V11
- Task name: Verify evidence and action linkage
- Purpose: Confirm mobile evidence linkage is explicit and honest.
- Files/directories involved: mobile trace reference, mobile action ledger list, evidence selectors.
- Exact action to perform: Inspect mobile evidence refs for task creation, status, submission, recovery, public alert draft, traffic reroute, hospital prepare when responder-relevant, and degraded fallback.
- Acceptance criteria: Trace/action ids are canonical where available; `public_alert_draft`, `traffic_reroute`, and `hospital_prepare` render only when selector data marks them responder-relevant; missing/captured/blocked evidence is labeled honestly; raw JSON is not the main UI.
- Verification method: Component tests and manual evidence review.
- Dependencies: P4-T17.
- What not to do: Do not accept fake ids or decorative evidence rows.

### Task P4-V12

- Task ID: P4-V12
- Task name: Verify accessibility and responsive mobile layouts
- Purpose: Confirm screens are readable, touch-friendly, and mobile-first.
- Files/directories involved: all mobile screens, theme files, screenshot artifacts.
- Exact action to perform: Inspect 360 x 740, 390 x 844, and 430 x 932 viewports; run available accessibility tests; check focus labels and contrast.
- Acceptance criteria: No horizontal overflow; primary actions visible; text fits; critical state is not color-only; touch targets are large enough.
- Verification method: Browser/device visual QA, automated accessibility checks where feasible, screenshots.
- Dependencies: P4-T18, P4-T21.
- What not to do: Do not accept screenshots with clipped submit controls, overlapped text, or unreadable badges.

### Task P4-V13

- Task ID: P4-V13
- Task name: Verify empty, loading, error, and sync states
- Purpose: Confirm mobile is robust under demo and field-like conditions.
- Files/directories involved: local sync queue, screen components, tests.
- Exact action to perform: Trigger empty feed, loading state, missing-field error, sync failure, pending sync, low location confidence, message unavailable, and evidence unavailable states.
- Acceptance criteria: Each state gives safe next action and does not overclaim success.
- Verification method: Automated tests and manual fixture toggles.
- Dependencies: P4-T19.
- What not to do: Do not accept generic failures that lose report data or imply accepted evidence.

### Task P4-V14

- Task ID: P4-V14
- Task name: Verify documentation, evidence, and matrix honesty
- Purpose: Confirm mobile evidence is documented without overclaiming.
- Files/directories involved: `README.md`, `apps/mobile/README.md`, `planning/supporting/verification_matrix.md`, `evidence/demo/phase4_mobile_responder_evidence.md`, screenshots.
- Exact action to perform: Review docs and matrix changes against actual command results and screenshots.
- Acceptance criteria: Docs explain mobile setup and evidence; evidence manifest names `planning/phases/phase5.md` as the artifact that produced blueprint Phase 4 mobile evidence; matrix updates are limited to mobile-proven rows, including mobile-facing partial evidence only for VM-009, VM-010, VM-034, and VM-035; final prototype/dashboard/simulation/baseline/demo rows remain planned unless real evidence exists elsewhere.
- Verification method: Manual diff review and source-to-evidence comparison.
- Dependencies: P4-T22, P4-T23.
- What not to do: Do not mark VM-038 or final submission complete because mobile app exists.

### Task P4-V15

- Task ID: P4-V15
- Task name: Verify forbidden scope and final git state
- Purpose: Ensure the phase stayed inside mobile implementation boundaries.
- Files/directories involved: full workspace git status and changed files.
- Exact action to perform: Run final `git status --short`; inspect changed paths; search for forbidden dashboard, scenario engine, agent orchestration, full simulation, baseline, extra phase, real alert, or citywide feature additions.
- Acceptance criteria: Changed files match Sections 9 and 10; no forbidden planning docs were modified; `planning/phases/phase6.md` was not created, deleted, or modified by this phase; no fake evidence exists.
- Verification method: Git status, path review, and targeted search.
- Dependencies: P4-T24.
- What not to do: Do not hide unrelated dirty files; report pre-existing dirty planning docs separately from implementation changes.

## 33. Browser/device verification requirements

The implementation agent must visually verify the mobile app after it can run.

Required checks:

- Start the mobile app with the active package-manager command.
- Open the app in Expo web, browser simulator, emulator, or physical device.
- Verify 360 x 740, 390 x 844, and 430 x 932 viewports.
- Capture real evidence for:
  - assignment feed opening state
  - assignment feed task-active state after `step_007_utility_clue`
  - incident detail with flood and water-main competing hypotheses
  - verification task form and submit review
  - replan confirmation
  - degraded-mode notice if implemented and reachable
- Check browser/device console logs for errors if using Expo web.
- Confirm no text overlap, no horizontal scrolling, no clipped primary action, no unlabeled icon buttons, and no alert wording that implies real sending.

If a native device/emulator is unavailable, Expo web mobile viewport verification is acceptable for the hackathon plan, but the evidence manifest must state that native device verification was skipped and why. If any required screenshot is skipped, record the reason, command/device used, and whether a recording note substitutes for it.

## 34. Manual review checklist

An auditor can use this checklist to judge Phase 4 mobile implementation:

- The file being executed is `planning/phases/phase5.md`, and it expands blueprint **Phase 4: Mobile responder app**.
- The mobile app opens to responder assignments, not dashboard analytics.
- `Synthetic demo data` is visible where scenario data appears.
- No G-10 verification task appears before `step_007_utility_clue`.
- `Verify G-10 water source` appears after `step_007_utility_clue`.
- Incident detail shows flood and water-main as competing hypotheses for the same G-10 incident.
- Heat emergency appears as compact resource-pressure context and not a separate full mobile module.
- Verification form collects all required field evidence.
- Status updates are visible and create approved mobile status actions only for responder-settable states.
- `accepted` and `needs_follow_up` appear only as boundary/selector-returned outcomes, not direct responder controls.
- Report submission uses `step_008_mobile_verification` and approved mobile action boundary.
- Only accepted, contract-valid verification visibly triggers replan confirmation.
- Weak, incomplete, contradictory, unable, delayed, pending, and failed reports do not trigger likely/confirmed water-main reclassification.
- Replan confirmation shows classification shift, resource changes, message/alert correction, trace refs, and action refs.
- Public alert preview says `Simulated draft, not sent`.
- No real alert send, real dispatch, citizen reporting, citywide search, or production authority workflow exists.
- Degraded-mode notice appears when stale traffic affects assignment.
- Mobile action ledger display is responder-relevant and compact.
- Mobile action ledger can show `public_alert_draft`, `traffic_reroute`, and `hospital_prepare` only where selector data makes those action refs responder-relevant.
- Trace/evidence refs are canonical and honestly labeled.
- Evidence manifest header maps `planning/phases/phase5.md` to blueprint Phase 4 mobile responder evidence.
- Accessibility and mobile viewport checks passed or blockers are documented.
- README, mobile README, evidence manifest, screenshots, and verification matrix updates match actual evidence.
- No source planning docs were modified.
- `planning/phases/phase6.md` was not created, deleted, or modified by this phase; pre-existing cleaned-stack phase files are allowed.

## 35. Definition of done

Phase 4 mobile implementation is done when:

- Expo mobile app exists under `apps/mobile/` and starts successfully, or startup blocker is documented.
- Assignment feed opens first and keeps mobile central.
- Mobile flow supports assignment feed, incident detail, verification task, status update, report submission, replan confirmation, message/public alert preview, resource assignment display, degraded notice, and evidence/action refs.
- Mobile reads canonical `MobileViewModel` or equivalent selectors.
- Mobile writes only approved status/report actions.
- Field verification visibly triggers replanning through the approved boundary only when the report is accepted as valid evidence.
- Accepted report causes mobile-visible confidence shift, water-main recovery, resource release/reassignment, alert correction, utility message, heat support preservation, and trace/action refs.
- Weak, incomplete, contradictory, unable, delayed, pending, or failed reports keep confidence limited and show safe next steps without likely/confirmed water-main reclassification.
- Mobile preserves selector-provided metric refs or metric-pending state for later dashboard/simulation phases without implementing metric calculations.
- Public alerts remain simulated drafts with no mobile send authority.
- Synthetic data labels are visible.
- Automated tests and feasible typechecks pass, or failures are documented with blockers.
- Browser/device mobile viewport verification is completed and screenshots/manifest record real results.
- Screenshots or recording notes cover assignment opening, assignment task-active, incident detail, verification, replan confirmation, and degraded notice where reachable.
- `README.md`, `apps/mobile/README.md`, `evidence/demo/phase4_mobile_responder_evidence.md`, and `planning/supporting/verification_matrix.md` are updated honestly if implementation evidence exists.
- No dashboard, scenario engine, agent orchestration, full simulation, baseline, final demo, fake evidence, or new phase file was created in this phase.

## 36. Do's

- Do keep the mobile app as the operational heart of the product.
- Do open with assignments, not analytics.
- Do use shared contracts and selectors.
- Do make valid accepted field verification visibly cause replanning.
- Do preserve flood and water-main as competing hypotheses for the same G-10 incident before verification.
- Do show heat emergency as compact but real resource context.
- Do label all scenario data synthetic.
- Do label public alerts as simulated drafts, not sent.
- Do show responder-relevant trace and action links.
- Do handle pending, failed, unable, and delayed verification states honestly.
- Do keep `accepted` and `needs_follow_up` as system-owned outcomes returned by the approved boundary.
- Do verify narrow mobile viewports before claiming UI completion.
- Do update the verification matrix conservatively.

## 37. Don'ts

- Do not create `planning/phases/phase6.md`.
- Do not modify existing planning/support source documents.
- Do not build dashboard screens.
- Do not move scenario engine, agent orchestration, full simulation, or baseline work into this phase.
- Do not create a marketing landing page.
- Do not add unapproved mobile screens outside the approved responder flow.
- Do not make mobile a passive dashboard.
- Do not add mobile controls that directly set `accepted` or `needs_follow_up`.
- Do not let dashboard replay replace mobile verification in the main story.
- Do not send or imply real public alerts.
- Do not collect real personal data, real photos, or real location data.
- Do not invent new crisis types, signal sources, ids, schemas, or confidence labels.
- Do not compute or display invented before/after metrics, baseline values, or dashboard metric panels in Phase 5.
- Do not create fake trace, screenshot, recording, or matrix evidence.
- Do not over-polish dashboard-adjacent displays at the expense of verification flow.

## 38. Risks and mitigations

| Risk | Impact | Warning sign | Mitigation |
| --- | --- | --- | --- |
| Prior phases are unimplemented | Mobile has no contracts/selectors to consume | `apps/` or `packages/` missing | Stop and report dependency instead of recreating prior phases |
| Mobile becomes passive | Mandatory deliverable looks decorative | Feed only shows incident cards, no status/report action | Make assignment, status, verification, and replan confirmation the core flow |
| Replan is only local UI | Judges see scripted behavior | Submit changes screen text but not state/trace/action refs | Submit through approved state/orchestration boundary and verify post-submit refs |
| Dashboard steals the moment | Mobile action is not visibly causal | Demo uses dashboard replay for main verification | Keep main path mobile submission; label replay backup only |
| Alert safety is unclear | Prototype appears unsafe | Mobile has send/approve button or missing simulated labels | Preview only; always show `Simulated draft, not sent` |
| Heat feels cosmetic | Multi-crisis trade-off weak | Mobile never mentions why heat resources are protected | Include compact heat context in resource display |
| Form is too long for mobile | Responder workflow feels unrealistic | Required questions require excessive scrolling or unclear controls | Use guided sections, sticky submit, and only required evidence |
| Degraded mode looks like app failure | Responder loses trust | Big error banner blocks work | Show controlled stale-traffic notice and fallback source |
| Trace refs are fake or too raw | Evidence loses credibility | UI shows decorative ids or raw JSON | Use canonical refs from selectors and concise summaries |
| Matrix overclaims | Later audit fails | VM-038 or final rows marked complete | Update only mobile-proven rows and cite evidence manifest |
| Core loop slips behind secondary polish | Mandatory mobile proof is weak | Message/resource/degraded screens advance while assignment-to-verification-to-replan is incomplete | Use the MVP cutline: finish the core mobile causal loop before secondary mobile surfaces |
| Status ownership is blurred | Mobile appears to accept its own evidence | `accepted` or `needs_follow_up` exists as a responder button | Render acceptance/follow-up only from boundary or selector results |
| Weak report triggers recovery | Replanning looks scripted | Low-confidence or contradictory report shows likely/confirmed water-main recovery | Negative tests must prove weak reports keep confidence limited and show follow-up guidance |

## 39. Handoff notes for Phase 6 planner

The next phase-plan artifact should likely be `planning/phases/phase6.md`, expanding blueprint **Phase 5: Full operations dashboard bounded to DrainGuard scenario** unless `planning/blueprint.md` changes by explicit user instruction.

Phase 6 planner should assume this phase provides:

- Running Expo mobile responder app.
- Mobile-first assignment feed and verification flow.
- Verified mobile write boundary for `ResponderStatusUpdate` and `FieldVerificationReport`.
- Mobile evidence that `step_008_mobile_verification` triggers replan result.
- Selector-provided metric refs or metric-pending state from the mobile-triggered `postSubmitResult`, so later dashboard/simulation phases can consume the mobile-triggered recovery without changing mobile contracts.
- Mobile screenshots or manifest entries for assignment opening, assignment task-active, incident detail, verification, replan confirmation, and degraded notice where verified.
- Mobile-readable trace/action refs for task creation, status, submission, recovery, responder-relevant public alert draft, traffic reroute, hospital prepare, and degraded fallback.

Phase 6 planner should focus on:

- Bounded operations dashboard with Operations, Decisions, and Evidence views for the selected DrainGuard scenario.
- Dashboard visualization of mobile-triggered recovery without taking causal ownership from mobile.
- Alert approval controls, action ledger, trace timeline, resource pool, dashboard degraded-mode display, and evidence views.
- Maintaining the mobile-first opening and mobile verification hinge in the demo.

Phase 6 planner must not:

- Replace live mobile verification with dashboard replay in the main story.
- Turn the dashboard into a citywide production platform.
- Rebuild mobile screens.
- Reclassify or recover without valid accepted mobile verification in the main path.

## 40. Handoff notes for Phase 5 implementation agent

You are implementing `planning/phases/phase5.md`, which expands blueprint **Phase 4: Mobile responder app**.

Before writing code:

1. Read all source documents listed in Section 4.
2. Confirm Phase 1 through Phase 4 implementation outputs exist.
3. Confirm Phase 4 carry-forward constraints were applied or implemented equivalently wherever they affect mobile selectors, trace/action refs, or evidence provenance.
4. Confirm the active package manager.
5. Run starting `git status --short`.
6. Stop if required contract/scenario/agent selectors or app shells are missing.

While implementing:

- Keep changes limited to Sections 9 and 10.
- Use shared selectors and contracts.
- Keep route params id-based.
- Use approved write boundaries only.
- Prioritize the MVP cutline: assignment-to-verification-to-accepted-replan must pass before secondary mobile polish.
- Keep public alert previews simulated and draft-only.
- Keep mobile UI calm, operational, and readable.
- Preserve synthetic data labels.
- Capture real evidence only after screens work.

Before final handoff:

- Run all feasible verification tasks in Section 32.
- Record commands and results in `evidence/demo/phase4_mobile_responder_evidence.md`.
- Ensure the evidence manifest header states `Blueprint Phase 4 mobile responder evidence, produced by implementing phase5.md`.
- Update `planning/supporting/verification_matrix.md` only for real mobile evidence.
- Report any skipped checks, blocked Antigravity evidence, missing native-device verification, or prior phase dependency gaps.
- State clearly that dashboard, full simulation, baseline, final demo, and final submission are not completed by this phase.

## 41. Handoff notes for Phase 5 auditor

Audit `planning/phases/phase5.md` implementation against:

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
- optional coordinator-supplied carry-forward notes, if explicitly provided
- `planning/phases/phase4.md`
- `planning/phases/phase5.md`

Fatal audit failures:

- Mobile app does not exist or cannot show the core assignment-to-verification flow.
- Mobile verification submission does not use the approved status/report boundary.
- Water-main reclassification occurs before accepted mobile verification in the main path.
- Low-quality, incomplete, contradictory, unable, delayed, pending, or failed verification triggers likely/confirmed water-main reclassification.
- Public alert preview implies real sending or includes mobile send authority.
- Mobile app is dashboard-centered or generic rather than responder-centered.
- Dashboard, scenario engine, agent orchestration, full simulation, baseline, or `planning/phases/phase6.md` was created, deleted, or modified by this phase. Pre-existing cleaned-stack phase files are allowed.
- Planning/support source docs were modified without explicit user instruction.
- Evidence artifacts are fake, empty, or not tied to real screens/commands.
- `planning/supporting/verification_matrix.md` overclaims final prototype, full dashboard, full simulation, baseline, demo video, or final submission completion.

P1 audit concerns:

- Assignment feed does not open first.
- Synthetic/demo labels are missing or hard to see.
- Verification form misses required `FieldVerificationReport` observation fields.
- Responder controls can directly set `accepted` or `needs_follow_up`.
- Replan confirmation does not show resource, message, alert, and trace consequences.
- Replan confirmation drops selector-provided metric refs or pending-state handoff needed by later dashboard/simulation phases.
- Heat emergency resource trade-off is invisible.
- Degraded-mode notice is missing or too vague.
- Accessibility or mobile viewport checks reveal overlap, unreadable text, or hidden primary actions.
- Trace/action refs are absent or too raw to be useful.

Phase 4 can be accepted only if future dashboard and simulation phases can consume a mobile-driven verification/replan loop without changing the mobile contracts, scenario timeline, or Antigravity trace boundaries.
