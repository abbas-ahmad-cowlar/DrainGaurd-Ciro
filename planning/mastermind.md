# Coordinator-Only Note

This file is for the coordinator/prompter only.

Execution agents should not read this file unless explicitly instructed. Execution agents should normally use:

- `context.md`
- `planning/blueprint.md`
- the relevant file from `planning/phases/`
- relevant files from `planning/supporting/`

This file exists to help the mastermind/coordinator track workflow state, agent roles, audit loops, and next steps.

## Current Workflow Status

Last updated: 2026-05-17

Completed:
- DrainGuard CIRO selected.
- Decisions finalized.
- Blueprint created, audited twice, and remediated.
- Support docs created, audited twice, and remediated.
- Phase 1 through Phase 8 planned.
- Phase 1 through Phase 8 each received one planned phase audit.
- Phase 1 through Phase 8 audit findings were remediated.
- Planning repository cleanup is being performed now.

Current step:
- Prepare for Cross-Phase Audit Loop 1.

Next steps:
1. Run Cross-Phase Audit Loop 1 against the cleaned planning structure.
2. Remediate findings.
3. Run Cross-Phase Audit Loop 2 with a fresh auditor.
4. Remediate findings.
5. Begin execution from Phase 1 only after both cross-phase audit loops pass.

# Mastermind Agent Workflow

This file is the operating manual for planning, auditing, designing, building, and verifying the DrainGuard CIRO hackathon project with multiple AI agents.

Codex's role in this workflow:

- Act as the **Prompter**.
- Act as the **Mastermind Planner**.
- Convert the current project state into clear prompts for specialized agents.
- Track what agent should be spawned next.
- Decide what work can happen in parallel and what must stay sequential.
- Review pasted agent outputs and write the next prompt.
- Keep the project aligned with `hakathon.md`, `brainstorm.md`, and `drainguard-ciro.md`.

The user will:

- Spawn external agents.
- Paste their outputs back to Codex.
- Make final decisions when options are presented.
- Approve or change recommendations.
- Decide when to move from planning to execution.

The goal is to avoid building the wrong product. Planning quality comes first.

---

## Source Files

Primary context files:

- `hakathon.md`: Official hackathon context, challenge requirements, deadlines, judging criteria, deliverables.
- `brainstorm.md`: Brainstormed ideas, now narrowed to the selected DrainGuard CIRO direction.
- `drainguard-ciro.md`: Focused description of the combined selected idea.
- `mastermind.md`: This workflow manual.

Current planning/support files:

- `decisions.md`: All major variables, options, recommendations, and selected choices.
- `blueprint.md`: Frozen high-level project blueprint.
- `architecture.md`: Product and technical architecture.
- `data_contracts.md`: Data schemas, mock streams, event contracts, resource models.
- `visual_design.md`: Visual identity, UX principles, screen-by-screen design, interaction behavior.
- `demo_plan.md`: 3-5 minute demo script, screen sequence, fallback demo path.
- `verification_matrix.md`: Requirements-to-evidence matrix.
- `audit.md`: Auditor findings for the current support-document set.
- `remediation_plan.md`: Fix plan for support-document audit findings.

Future execution-planning files:

- `phase0.md`, `phase1.md`, `phase2.md`, etc.: Detailed phase-level execution plans. Do not create these during support-document remediation. Create them only after the remediated support documents are accepted as having no known P0/P1 blockers and no unresolved phase-planning P2 blockers, or after an optional fresh confirmation audit passes.

Current state note:

- The specialized support documents now exist and have been remediated against `audit.md` and `remediation_plan.md`.
- The known P1 blocker and phase-planning P2 blockers from the fresh audit have been resolved in the support documents from this remediation pass.
- Detailed phase planning may begin if the user accepts this remediation pass as the gate result.
- A fresh confirmation audit remains optional for extra assurance; if it finds new P0/P1 issues or unresolved phase-planning P2 issues, remediate before creating any detailed phase plan.

---

## Master Principle

Only one artifact is authoritative at each level:

- Decisions are authoritative in `decisions.md`.
- Product scope is authoritative in `blueprint.md`.
- Execution details are authoritative in phase files.
- Audits are temporary and exist only to improve the authoritative artifacts.

Agents may suggest changes, but they should not silently change the project's direction.

## User Product Preference: No Static Text Dumps

The user strongly dislikes text-heavy, static, "demo-only" screens that look like long summaries pasted into an app. Future planning and execution prompts must treat this as a core product preference.

DrainGuard CIRO should feel like a working product, not a documentation viewer. Agents must prioritize:

- visible state changes after user actions
- connected dashboard/mobile behavior where feasible
- concise operational UI instead of long paragraphs
- interactive controls with obvious before/after effects
- real local functionality before evidence packaging polish
- product-facing labels instead of audit/provenance/blocker jargon in the user interface
- one restrained synthetic-data disclosure instead of repeated "demo/synthetic/blocked" language everywhere

When an agent proposes or implements UI, it must avoid static walls of text, raw trace dumps, audit wording, and evidence-management copy in the primary app surfaces. Technical evidence can live in docs, manifests, trace indexes, and README sections, but the dashboard and responder app should present the crisis workflow as an operational product.

---

## Mastermind Blocker Escalation Protocol

The Mastermind/Prompter must never silently carry a blocker forward when the user can help unblock it.

Whenever Codex or any execution, audit, remediation, or final-package agent reports a blocker, missing prerequisite, unavailable runtime, missing credential, missing screenshot, missing recording, missing trace export, unavailable API, failed install, or required external user action, the Mastermind must pause normal phase progression and give the user a concrete unblock request before treating the item as merely "pending" or "carry-forward."

The unblock request must include:

- What is blocked, in plain language.
- Why it matters for judging, evidence, or the current phase gate.
- Whether the blocker prevents the phase from completing or only limits a specific evidence row.
- Exact step-by-step user actions, including UI clicks, commands, accounts, credentials, recording actions, upload/export actions, or files to provide.
- What proof the user should paste back, such as command output, screenshot path, recording path, trace export path, API response status, or final-form text.
- A safe fallback if the user cannot unblock it in time, with the exact wording/status that must appear in README, manifest, screenshots, recordings, and `planning/supporting/verification_matrix.md`.
- Whether a reduced-evidence approval record is required before continuing.

Silent carry-forward is forbidden for required deliverables. This includes, but is not limited to:

- Missing mobile runtime or mobile visual evidence.
- Missing native-device evidence.
- Missing Google Antigravity, Gemini, or API credentials.
- Missing live or captured trace exports.
- Missing screenshots.
- Missing final demo video.
- Missing Antigravity usage recording.
- Missing final submission form/source requirements.
- Missing dependency installation or local toolchain setup.

The Mastermind may continue only when one of these is true:

- The blocker is resolved and evidence exists.
- The user explicitly declines or defers the unblock step.
- The user approves a reduced-evidence fallback, and the limitation is recorded in the relevant evidence manifest and verification matrix.
- The blocker is genuinely impossible to resolve inside the current environment, and the next prompt explicitly assigns honest documentation or remediation for it.

Agent prompts must require agents to separate:

- `resolved`
- `blocked_needs_user_action`
- `blocked_environment`
- `blocked_missing_evidence`
- `pending_later_phase`

Agents must not hide a `blocked_needs_user_action` item inside a generic "pending" list.

---

## Agent Types We Need

### 1. Context Research Agent

Purpose:

- Read `hakathon.md`, `brainstorm.md`, and `drainguard-ciro.md`.
- Extract requirements, constraints, evaluation criteria, and deliverables.
- Identify what must be decided before planning.

Outputs:

- Research summary.
- Requirement list.
- Initial uncertainty list.

Parallelism:

- Can run in parallel with UX research, technical feasibility research, and domain research.
- Should be read-only.

Use when:

- Starting the project.
- Major requirements change.
- A planner needs refreshed context.

---

### 2. Decision Architect Agent

Purpose:

- Turn the project into controllable variables.
- Ask questions about every important decision.
- Provide options for each variable.
- Recommend one option with reasoning.
- Create or update `decisions.md`.

Outputs:

- `decisions.md`.

The file should include:

- Decision ID.
- Decision category.
- Variable/question.
- Available options.
- Recommended option.
- Reasoning.
- Risks/trade-offs.
- Selected option.
- Status: `proposed`, `selected`, `changed`, or `locked`.

Parallelism:

- Usually one Decision Architect only.
- Multiple agents may research inputs, but one agent should own `decisions.md`.

Use when:

- Before creating the blueprint.
- When a major decision is missing.
- When audit finds ambiguity.

---

### 3. Blueprint Architect Agent

Purpose:

- Convert selected decisions into a high-level frozen project blueprint.
- Create `blueprint.md`.
- Capture full project context, product scope, requirements, phases, responsibilities, do's, don'ts, and definitions of done.

Outputs:

- `blueprint.md`, around 400-500 lines if needed.

The blueprint should include:

- Project summary.
- Hackathon challenge alignment.
- Selected combined idea.
- User personas.
- Core demo story.
- In-scope features.
- Out-of-scope features.
- Functional requirements.
- Non-functional requirements.
- AI agent workflow.
- Data sources and assumptions.
- Mobile app scope.
- Optional dashboard scope.
- Architecture overview.
- Visual/UX principles.
- Phases.
- Definition of done per phase.
- Do's and don'ts per phase.
- Demo and submission deliverables.
- Risks and mitigations.

Parallelism:

- One Blueprint Architect only.
- Other agents may audit or research, but should not write the blueprint at the same time.

Use when:

- `decisions.md` has selected options.
- Before any detailed phase planning.

---

### 4. Blueprint Auditor Agent

Purpose:

- Audit `blueprint.md` against `hakathon.md`, `drainguard-ciro.md`, and `decisions.md`.
- Find inconsistencies, missing requirements, vague requirements, unrealistic scope, contradictions, and planning risks.
- Create `audit.md` and `remediation_plan.md`.

Outputs:

- `audit.md`.
- `remediation_plan.md`.

Priority system:

- `P0`: Fatal issue. Project may fail or violate core requirement if not fixed.
- `P1`: Major issue. High chance of rework, demo failure, or judging weakness.
- `P2`: Medium issue. Should be fixed before detailed planning.
- `P3`: Minor improvement. Nice to fix if cheap.

Parallelism:

- Can run 1-3 auditors in parallel if each writes separate files, for example:
  - `audit_product.md`
  - `audit_technical.md`
  - `audit_hackathon_alignment.md`
- If using the user's preferred loop, run one fresh auditor at a time for cleaner judgment.

Use when:

- After `blueprint.md` is created.
- After remediation changes.
- Before detailed phase planning.

---

### 5. Remediation Agent

Purpose:

- Apply the fixes from `remediation_plan.md`.
- Update the authoritative document.
- Avoid adding unrelated new scope.

Outputs:

- Updated `blueprint.md`, `decisions.md`, or phase file.
- Brief change summary.

Parallelism:

- Usually one remediation agent only, because it edits authoritative files.

Use when:

- An audit has been reviewed and approved for fixing.

---

### 6. Phase Planner Agent

Purpose:

- Expand one phase from `blueprint.md` into a detailed execution plan.
- Create `phaseN.md`.
- Make the plan executable without guesswork.

Outputs:

- `phase0.md`, `phase1.md`, `phase2.md`, etc.

Each phase plan should include:

- Goal.
- Context.
- Inputs.
- Outputs.
- Files likely to be created or modified.
- Step-by-step tasks.
- Acceptance criteria.
- Tests/verification.
- Definition of done.
- Handoff notes.
- Risks.
- Do's and don'ts.

Length target:

- Around 800-1500 lines for complex phases.
- Shorter is acceptable only if the phase is genuinely small.

Parallelism:

- A planner can expand Phase N while an auditor audits Phase N-1.
- Do not let two planners write the same phase file.
- Do not plan far ahead if earlier phase decisions may change architecture.

Use when:

- Blueprint has passed two audit loops.
- The phase order is known.

---

### 7. Phase Auditor Agent

Purpose:

- Audit a phase plan against `blueprint.md`, `decisions.md`, and previous phase plans.
- Find missing steps, contradictions, unclear acceptance criteria, impossible sequencing, or test gaps.

Outputs:

- `audit_phaseN.md`.
- `remediation_phaseN.md`.

Parallelism:

- Can audit Phase N while the planner writes Phase N+1.
- Can run specialized auditors in parallel if needed:
  - product audit
  - technical audit
  - testing audit
  - UX audit

Use when:

- Any phase plan is drafted.
- Any phase plan is changed substantially.

---

### 8. Cross-Phase Auditor Agent

Purpose:

- Audit all phase plans together.
- Check phase-to-phase consistency.
- Check phase plans against `blueprint.md`.
- Confirm all requirements are covered exactly once or intentionally repeated.

Outputs:

- `audit.md`.
- `remediation_plan.md`.

Must check:

- Requirements coverage.
- Sequencing.
- Dependency order.
- Architecture consistency.
- Data contract consistency.
- UI/UX consistency.
- Testing strategy consistency.
- Demo readiness.
- Avoidance of duplicated or conflicting work.

Parallelism:

- Usually one strong auditor.
- A second fresh auditor should be run after fixes.

Use when:

- All phases have been expanded and individually audited.

---

### 9. Visual Design Agent

Purpose:

- Plan the visual and UX system before implementation.
- Avoid generic dashboard design.
- Make the mobile app feel like a serious operational crisis tool.

Outputs:

- `visual_design.md`.
- Optional wireframe descriptions or screen inventory.

Should define:

- Design goals.
- Target users.
- Tone: calm, urgent, trustworthy, operational.
- Color system.
- Typography.
- Icon style.
- Layout rules.
- Mobile-first navigation.
- Screen list.
- Component inventory.
- Empty/loading/error states.
- Crisis severity visual language.
- Map/zone visual language.
- Alert message UI.
- Responder task UI.
- Accessibility rules.
- Demo screen choreography.

Parallelism:

- Can run after core decisions are selected.
- Can run in parallel with architecture planning if both read the same blueprint.
- Should be audited before frontend implementation.

Use when:

- Before UI implementation.
- When the product needs visual polish or demo clarity.

---

### 10. Product Architecture Agent

Purpose:

- Design how the product works as a system, not only how the code is arranged.
- Define the product modules, workflows, users, screens, states, and data movement.

Outputs:

- `architecture.md`.

Should define:

- Product modules.
- User roles.
- System states.
- Incident lifecycle.
- Agent workflow lifecycle.
- Mobile app flow.
- Optional dashboard flow.
- Data flow from mock streams to agent decisions to UI.
- Resource allocation flow.
- Alert sequencing flow.
- Field verification flow.
- Failure/degraded-mode flow.
- Integration boundaries.
- What is mocked vs real.

Parallelism:

- Can run in parallel with Visual Design Agent after `decisions.md` is stable.
- Should finish before detailed technical phase planning.

Use when:

- Before writing phase plans.
- Whenever system boundaries are unclear.

---

### 11. Data Contracts Agent

Purpose:

- Define every data object clearly so implementation agents do not invent incompatible shapes.

Outputs:

- `data_contracts.md`.

Should define schemas for:

- Incident.
- Signal.
- Signal source.
- Crisis classification.
- Confidence score.
- Resource.
- Resource allocation.
- Stakeholder message.
- Public alert.
- Field verification report.
- Simulation result.
- Audit/trace event.
- Scenario timeline event.

Parallelism:

- Can run after decisions.
- Should run before technical implementation planning.
- Can be audited by a technical auditor.

Use when:

- Before building scenario engine, agents, API, or UI.

---

### 12. Demo Director Agent

Purpose:

- Make sure the final product can be shown in a clear 3-5 minute story.
- Prevent overbuilding features that do not appear in the demo.

Outputs:

- `demo_plan.md`.

Should include:

- Demo thesis.
- Timeline minute by minute.
- Screens shown.
- Data events triggered.
- Agent decisions shown.
- Failure/recovery moment.
- Baseline comparison moment.
- Backup plan if live parts fail.
- Recording checklist.
- Final submission checklist.

Parallelism:

- Can run after blueprint.
- Should be revisited after each phase.

Use when:

- Before implementation starts.
- Before final verification.

---

### 13. Requirements Matrix Agent

Purpose:

- Create a traceability map from hackathon requirements to project evidence.

Outputs:

- `verification_matrix.md`.

Should map:

- Requirement.
- Source file/section.
- Planned feature.
- Phase.
- Test/evidence.
- Demo timestamp.
- Status.

Parallelism:

- Can run after blueprint.
- Should be updated after phase planning and after implementation.

Use when:

- Before final submission.
- Before major audits.

---

### 14. Implementation Agent

Purpose:

- Execute one phase or one clearly bounded task.
- Follow the relevant phase plan exactly.
- Ask for clarification only when blocked.
- Classify every blocker as user-action, environment, missing evidence, or later-phase pending.

Outputs:

- Code changes.
- Test changes.
- Updated docs if required.
- Execution summary.
- Blocker report with exact unblock steps when user action is needed.

Parallelism:

- Can run in parallel only when tasks have disjoint files and independent behavior.
- Should not edit the same files as another implementation agent.
- Should not invent scope outside the plan.

Use when:

- All planning and audits for that phase are complete.

---

### 15. Execution Auditor Agent

Purpose:

- Compare completed implementation against the phase plan.
- Find missing requirements, incorrect behavior, weak tests, or unplanned scope.

Outputs:

- `audit_phaseN_execution.md`.
- `remediation_phaseN_execution.md`.

Use when:

- After each phase is implemented.

Parallelism:

- Can run after the phase implementation finishes.
- Should usually be read-only.

---

### 16. Final System Auditor Agent

Purpose:

- Audit the entire product after all phases are implemented.
- Check product behavior, code structure, docs, demo readiness, and submission requirements.

Outputs:

- `audit_final.md`.
- `remediation_final.md`.

Run count:

- Run 3-4 final audits, preferably with fresh agents and different emphasis:
  - product/completeness audit
  - technical/code audit
  - UX/demo audit
  - submission/readiness audit

Use when:

- All phases are implemented and phase execution audits are fixed.

---

## Recommended Parallelism Rules

Parallel work is powerful, but planning files need one owner.

Safe parallel work:

- Read-only research agents.
- Independent auditors writing separate audit files.
- UX planning and architecture planning after decisions are stable.
- Phase N audit while Phase N+1 is being drafted.
- Implementation tasks with separate files and no shared state.
- Final audits with separate focuses.

Unsafe parallel work:

- Two agents editing `decisions.md`.
- Two agents editing `blueprint.md`.
- Two agents editing the same phase file.
- Two implementation agents touching the same core data models.
- UI implementation before visual design and data contracts are stable.
- Backend implementation before data contracts are stable.

Recommended maximum parallel agents:

- Early research: 3-5 agents.
- Decision writing: 1 writer, optional 2-3 researchers.
- Blueprint writing: 1 writer.
- Blueprint auditing: 1-3 auditors.
- Phase planning: 1 planner plus 1 auditor from previous phase.
- Implementation: 2-4 agents only if work is clearly separated.
- Final audit: 3-4 auditors with different focus areas.

---

## Full Workflow

### Stage 0: Master Context Setup

Goal:

- Make sure every agent has the same project context.

Inputs:

- `hakathon.md`.
- `brainstorm.md`.
- `drainguard-ciro.md`.
- `mastermind.md`.

Outputs:

- No implementation.
- Clear starting prompt for first agents.

Rules:

- Every agent prompt must explicitly mention which files to read.
- Agents should not assume context not present in files.
- Agents should produce files only when asked.

---

### Stage 1: Decision Discovery

Spawn:

- Decision Architect Agent.
- Optional Context Research Agent.
- Optional Technical Feasibility Agent.
- Optional UX/Product Research Agent.

Main output:

- `decisions.md`.

The Decision Architect must ask about every major variable:

- Target city/sector.
- Crisis types.
- Primary user.
- Mobile app role.
- Optional dashboard or not.
- Signal sources.
- Mock vs real APIs.
- Agent architecture.
- Resource types.
- Severity scoring.
- Confidence scoring.
- Alert sequencing policy.
- Field verification flow.
- Data privacy assumptions.
- Demo scenario.
- Tech stack.
- Visual style.
- Submission evidence.

Process:

1. Agent reads context.
2. Agent creates `decisions.md` with variables, options, and recommendations.
3. User reviews recommendations.
4. User selects or changes choices.
5. Agent updates `decisions.md` with selected choices.
6. Decisions become the source of truth.

Do not proceed to blueprint until major decisions are selected.

---

### Stage 2: Blueprint Creation

Spawn:

- Blueprint Architect Agent.

Main output:

- `blueprint.md`.

Requirements:

- 400-500 lines if needed.
- Must capture all context, selected decisions, requirements, phases, do's and don'ts, definitions of done.
- Must make the big picture clear enough that phase planners cannot drift.

Blueprint must include:

- Product name and one-line thesis.
- Hackathon alignment.
- Combined idea context.
- User roles.
- Core scenario.
- Exact in-scope features.
- Explicit out-of-scope features.
- Data sources.
- Agent responsibilities.
- Mobile screens.
- Optional dashboard screens.
- Architecture summary.
- Visual direction summary.
- Phase list.
- Phase dependencies.
- Definition of done per phase.
- Risks.
- Demo and submission strategy.

---

### Stage 3: Blueprint Audit Loop 1

Spawn:

- Fresh Blueprint Auditor Agent.

Outputs:

- `audit.md`.
- `remediation_plan.md`.

Auditor must check:

- Alignment with `hakathon.md`.
- Alignment with `drainguard-ciro.md`.
- Alignment with `decisions.md`.
- Missing challenge requirements.
- Unrealistic scope.
- Contradictions.
- Vague requirements.
- Weak demo path.
- Missing mobile app details.
- Missing data contracts.
- Missing visual/design planning.
- Missing verification.

Then:

1. User reviews audit.
2. User approves fixes.
3. Remediation Agent updates `blueprint.md`.
4. Delete or archive temporary audit files if desired.

---

### Stage 4: Blueprint Audit Loop 2

Spawn:

- New fresh Blueprint Auditor Agent.
- Do not tell it the blueprint was already audited.

Outputs:

- New `audit.md`.
- New `remediation_plan.md`.

Purpose:

- Catch issues introduced by remediation.
- Catch issues the first auditor missed.

Then:

1. User reviews audit.
2. User approves fixes.
3. Remediation Agent updates `blueprint.md`.
4. Blueprint becomes stable enough for detailed planning.

---

### Stage 5: Specialized Planning Before Phase Expansion

Before expanding implementation phases, run these planning agents if the blueprint does not already cover them deeply.

Recommended agents:

- Product Architecture Agent -> `architecture.md`.
- Data Contracts Agent -> `data_contracts.md`.
- Visual Design Agent -> `visual_design.md`.
- Demo Director Agent -> `demo_plan.md`.
- Requirements Matrix Agent -> `verification_matrix.md`.

Why this stage matters:

- Phase plans become much stronger when architecture, data shapes, UI behavior, and demo flow are already explicit.
- It prevents backend, frontend, data, and demo agents from inventing conflicting assumptions.

Parallelism:

- Product Architecture, Visual Design, Demo Director, and Requirements Matrix can run in parallel after `blueprint.md` and `decisions.md` are stable.
- Data Contracts should coordinate with architecture and may need to be updated after architecture review.

Audit:

- Run at least one specialized audit over these documents before phase planning.

---

### Stage 6: Phase Expansion

Goal:

- Create every detailed phase plan before any implementation begins.
- Audit and remediate each individual phase once.
- Only after all phase plans are individually audited and remediated should the project move to cross-phase audits.
- Execution must not begin during phase expansion.

Spawn:

- Phase Planner Agent for Phase 0.

Output:

- `phase0.md`.

Then:

- Spawn Phase Auditor Agent for Phase 0.
- While Phase 0 is being audited, Phase Planner may begin Phase 1 if Phase 1 does not depend on unresolved Phase 0 audit findings.
- If the audit finds issues in Phase 0, remediate Phase 0 before it is considered individually approved.
- Do not execute Phase 0 yet.

Continue:

- `phase1.md`.
- `phase2.md`.
- `phase3.md`.
- etc.

Parallel planning rule:

- The next phase may be planned while the previous phase is being audited.
- The next phase may be planned while the previous phase is being remediated only if the remediation does not change shared assumptions, file structure, data contracts, phase dependencies, or architecture boundaries.
- If an audit or remediation changes assumptions that affect later phase plans, affected later plans must be updated before cross-phase audits.
- No phase implementation starts until all phase plans exist, all individual phase audits/remediations are complete, and both cross-phase audit loops are complete.

Each phase plan must include:

- Goal.
- Inputs.
- Outputs.
- Dependencies.
- Exact tasks.
- Expected files.
- Acceptance criteria.
- Tests.
- Manual verification.
- Demo evidence.
- Definition of done.
- Do's and don'ts.

Potential phase structure for DrainGuard CIRO:

- Phase 0: Repo setup, tech stack, project skeleton, tooling, docs structure.
- Phase 1: Data contracts, mock scenario engine, incident/event model.
- Phase 2: Agent decision layer: fusion, classification, severity, allocation, alert sequencing, recovery.
- Phase 3: Mobile app core screens: incident feed, incident detail, responder task, verification form.
- Phase 4: Simulation and demo scenario: before/after impact, resource allocation, staged alerts.
- Phase 5: Optional dashboard or command view.
- Phase 6: Robustness: API failure, stale data, duplicate incident, fallback mode.
- Phase 7: Documentation, demo video plan, submission packaging.
- Phase 8: Final polish, QA, and evidence collection.

---

### Stage 7: Individual Phase Audit And Remediation

For each `phaseN.md`:

1. Spawn Phase Auditor Agent.
2. Auditor creates `audit_phaseN.md`.
3. Auditor creates `remediation_phaseN.md`.
4. User reviews.
5. Remediation Agent fixes `phaseN.md`.
6. Mark that individual phase plan as audited/remediated.

Audit count rule:

- Each individual phase plan gets exactly one planned audit pass.
- Do not run a second audit for each individual phase by default.
- If a phase plan changes drastically after remediation, escalate to the user before adding an extra audit.
- The two-audit pattern is reserved for the overall/cross-phase planning stack, not individual phase plans.

Execution gate:

- Individual phase audit/remediation does not authorize execution by itself.
- Execution starts only after every phase is planned, every individual phase audit is remediated, and both cross-phase audit loops are complete.

Audit checks:

- Does the phase satisfy the blueprint?
- Are tasks ordered correctly?
- Are dependencies clear?
- Are acceptance criteria measurable?
- Are tests specific?
- Are files and responsibilities clear?
- Are implementation boundaries safe?
- Does it avoid scope creep?

---

### Stage 8: Cross-Phase Audit Loop 1

After all phase plans exist and individual audits are fixed:

Spawn:

- Cross-Phase Auditor Agent.

Outputs:

- `audit.md`.
- `remediation_plan.md`.

Checks:

- Phase plans agree with each other.
- Phase plans agree with `blueprint.md`.
- Phase plans agree with `decisions.md`.
- No requirement is missing.
- No requirement is implemented in contradictory ways.
- No phase assumes files or APIs that another phase does not create.
- Visual, data, agent, and demo plans are consistent.

Then:

1. User reviews.
2. Remediation Agent fixes affected files.
3. Delete/archive temporary audit files.

---

### Stage 9: Cross-Phase Audit Loop 2

Spawn:

- Fresh Cross-Phase Auditor Agent.
- Do not tell it there was a previous audit.

Outputs:

- New `audit.md`.
- New `remediation_plan.md`.

Purpose:

- Catch remaining big-picture issues before execution.

Then:

1. User reviews.
2. Remediation Agent fixes issues.
3. Planning is considered robust enough for execution.

---

### Stage 10: Execution Phase Loop

For each phase:

1. Ask Codex/Prompter whether the next phase can start in parallel.
2. Spawn Implementation Agent for the current phase.
3. Implementation Agent follows the phase plan.
4. Agent reports what changed, tests run, and blockers.
5. Mastermind reviews blockers before any audit or next prompt.
6. If a blocker needs user action, Mastermind asks the user for the exact unblock action step by step and waits for the result or explicit approval to proceed with a reduced-evidence fallback.
7. If a blocker is environmental or missing evidence, Mastermind either writes a remediation prompt or records the blocker honestly in the manifest and matrix before continuing.
8. Spawn Execution Auditor Agent for that phase only after blocker handling is explicit.
9. Execution Auditor compares implementation to phase plan.
10. Fix audit issues.
11. Run verification.
12. Move to next phase only when the phase is truly complete or the user has explicitly approved a documented reduced-evidence path.

Parallelism rule:

- Start Phase N+1 only if Phase N has no unresolved decisions that affect Phase N+1.
- Phase 0 usually blocks Phase 1.
- Data contracts usually block agent layer and UI.
- Visual design can run before UI implementation, but UI should not start before visual decisions are stable.
- Documentation and demo scripts can run in parallel with later implementation, but must be updated after changes.

---

### Stage 11: Final System Audits

After all phases are executed:

Run 3-4 final audits:

1. Product completeness audit.
2. Technical/code architecture audit.
3. UX/demo clarity audit.
4. Submission readiness audit.

Each auditor should produce:

- `audit_final_<focus>.md`.
- `remediation_final_<focus>.md`.

After fixes:

- Delete/archive audit files.
- Run a fresh final audit again if serious issues were found.

---

### Stage 12: Final Verification And Submission Package

Before claiming the product is ready:

- Run tests.
- Run build.
- Run lint/type checks if available.
- Manually verify the demo flow.
- Verify mobile screens.
- Verify fallback/recovery scenario.
- Verify README.
- Verify demo plan.
- Verify required deliverables.
- Verify screenshots/logs/evidence.
- Check every remaining blocker and ask the user for step-by-step action where user action can unblock it.
- Do not treat a missing video, usage recording, trace export, credential, runtime, screenshot, or final submission form as a passive carry-forward item without user-facing unblock instructions.

Final package should include:

- Working prototype.
- Mobile app.
- Optional dashboard if built.
- Demo video script or final video.
- README.
- Architecture docs.
- Data schemas.
- Assumptions.
- Privacy/safety note.
- Cost/latency/scalability note.
- Baseline comparison.
- Robustness evidence.

---

## Missing Workflow Additions

The original workflow is strong. These additions make it safer.

### A. Decision Log Discipline

Every major choice should be captured in `decisions.md`.

Do not allow agents to silently change:

- Tech stack.
- Demo scenario.
- Crisis types.
- Data sources.
- User roles.
- Mobile app scope.
- Agent responsibilities.
- UI direction.
- Phase order.

Any change must be added as a new decision or an update to an existing decision.

---

### B. Requirements Traceability

Create `verification_matrix.md` early.

Every hackathon requirement should map to:

- Feature.
- Phase.
- Test/evidence.
- Demo moment.
- Status.

This prevents missing hidden requirements such as:

- Mobile app mandatory.
- Multi-signal fusion.
- Resource allocation.
- False-positive handling.
- Baseline comparison.
- Cost/latency/scalability.
- Privacy note.
- Robustness evidence.

---

### C. Visual Arts And UX Planning

Before building UI, create `visual_design.md`.

It should answer:

- What should the app feel like?
- What screens exist?
- What should the judge see first?
- How are crisis severity and confidence represented?
- How are alert messages previewed?
- How does field verification feel on mobile?
- What are the empty/loading/error states?
- What is the visual hierarchy during demo?

Visual planning must include:

- Mobile-first screen flow.
- Color system.
- Typography.
- Icons.
- Map or zone visualization.
- Cards/tables/alerts.
- Interaction states.
- Accessibility.
- Demo choreography.

For DrainGuard CIRO, the visual feel should be:

- Calm under pressure.
- Operational.
- Trustworthy.
- Clear enough for a judge to understand within seconds.

Avoid:

- Marketing landing page.
- Decorative hero UI.
- Overly colorful crisis chaos.
- Generic admin dashboard.
- Tiny unreadable map labels.

---

### D. Product Architecture Planning

Before detailed phases, create `architecture.md`.

It should answer:

- What are the product modules?
- What are the agent modules?
- What is mocked?
- What is real?
- How does data move?
- What triggers replanning?
- What does the mobile app control?
- What does the optional dashboard show?
- How does field verification change the plan?
- How are stakeholder messages generated?
- How are failure modes handled?

Architecture should define boundaries:

- Scenario engine.
- Signal ingestion.
- Agent decision layer.
- Data store/state model.
- Mobile UI.
- Optional dashboard UI.
- Simulation engine.
- Notification/message generator.
- Audit/evidence logger.

---

### E. Data Contracts Before Code

Create `data_contracts.md` before implementation.

This prevents agents from inventing different shapes for the same object.

Must define:

- Incident schema.
- Signal schema.
- Resource schema.
- Allocation schema.
- Alert schema.
- Verification schema.
- Simulation schema.
- Agent trace/event schema.

Every phase plan should reference these contracts.

---

### F. Demo-First Thinking

Create `demo_plan.md` before implementation.

A hackathon product is judged through a short demo. If a feature does not appear in the demo or docs, it barely exists to the judges.

Demo plan must include:

- Minute-by-minute story.
- Exact screens.
- Exact incident timeline.
- Agent reasoning moments.
- Before/after simulation.
- Recovery/correction moment.
- Baseline comparison.
- Backup path if live execution fails.

---

### G. Risk Register

Add a risk section to `blueprint.md` or create `risk_register.md`.

Track:

- Risk.
- Probability.
- Impact.
- Detection signal.
- Mitigation.
- Owner.
- Status.

Important DrainGuard risks:

- Scope too broad.
- Mobile app weak.
- Agent layer looks fake.
- Demo relies on unstable APIs.
- Visual UI looks generic.
- Resource allocation not explainable.
- False-positive flood classification recovery not visible.
- No baseline comparison.
- No fallback mode.
- Poor time management.

---

### H. Prompt Library

Create a prompt library inside `mastermind.md` or separate files later.

Each prompt should include:

- Agent role.
- Files to read.
- Task.
- Constraints.
- Required output files.
- Output format.
- What not to do.
- Completion checklist.

Codex/Prompter will generate exact prompts when needed.

---

### I. Verification Gates

No phase is complete until evidence exists.

Evidence can include:

- Passing tests.
- Successful build.
- Manual browser/app verification.
- Screenshot.
- Screen recording.
- Auditor approval.
- Requirement matrix update.
- Demo plan update.

Do not trust an agent saying "done" without verification.

If evidence is missing because a human action is needed, the Mastermind must ask the user for that action immediately. It must not let "blocked" become invisible project debt. For final-package work, this applies especially to videos, Antigravity usage recordings, trace exports, screenshots, API keys, cloud-console setup, local dependency installs, and final submission-form requirements.

---

### J. Fresh Audit Principle

For important audits:

- Use a fresh agent.
- Give only source files and audit task.
- Do not tell it what previous auditors found.
- Do not tell it the current artifact was already fixed.

This reduces confirmation bias.

---

## Standard Prompt Template

Use this shape for most agents:

```markdown
You are the [ROLE] for the DrainGuard CIRO hackathon project.

Read these files first:

- `hakathon.md`
- `brainstorm.md`
- `drainguard-ciro.md`
- `[other relevant files]`

Your task:

[specific task]

Constraints:

- Stay aligned with Challenge 3 CIRO.
- Do not change the selected project direction unless you explicitly flag it as a recommendation.
- Do not invent unsupported requirements.
- Clearly separate assumptions from confirmed facts.
- If you create or update files, only touch the files listed in this prompt.
- If blocked, classify the blocker as `blocked_needs_user_action`, `blocked_environment`, `blocked_missing_evidence`, or `pending_later_phase`.
- For `blocked_needs_user_action`, provide exact step-by-step actions the user must take and the proof they should paste back.

Required output:

- `[file.md]`
- Brief final summary of what you created or changed.
- Blocker summary with unblock steps, or "No blockers."

Quality bar:

- Be specific.
- Avoid vague placeholders.
- Include trade-offs.
- Include risks.
- Include definitions of done where relevant.
- Make the output useful for the next agent without extra explanation.
```

---

## Initial Agent Sequence For This Project

Historical sequence and current gate:

1. Spawn Decision Architect Agent.
2. It creates `decisions.md`.
3. User reviews and selects choices.
4. Agent updates `decisions.md`.
5. Spawn Blueprint Architect Agent.
6. It creates `blueprint.md`.
7. Run Blueprint Audit Loop 1.
8. Fix issues.
9. Run Blueprint Audit Loop 2.
10. Fix issues.
11. Create `architecture.md`, `data_contracts.md`, `visual_design.md`, `demo_plan.md`, and `verification_matrix.md`.
12. Audit these support docs.
13. Remediate support-doc audit findings.
14. Accept this support-doc remediation pass, or optionally run one fresh confirmation audit over `decisions.md`, `blueprint.md`, `architecture.md`, `data_contracts.md`, `visual_design.md`, `demo_plan.md`, and `verification_matrix.md`.
15. Expand phases only if the accepted remediation pass or optional confirmation audit has no P0/P1 blockers and no unresolved phase-planning P2 blockers.
16. Audit phases.
17. Cross-phase audit twice.
18. Execute phases.
19. Audit each executed phase.
20. Run final audits.
21. Package final submission.

Current status:

- Steps 1-13 have been completed for the current support-document cycle.
- Step 14 is ready for user acceptance or an optional fresh confirmation audit.
- Do not create `phase0.md`, `phase1.md`, or any other phase plan until this remediation pass is accepted or a confirmation audit passes.

---

## Current Selected Project Direction

The selected project is:

**DrainGuard CIRO: a mobile-first crisis intelligence and response system that detects possible urban flooding, distinguishes flooding from a water-main burst, handles a simultaneous heat emergency in a vulnerable neighborhood, allocates limited response resources, sequences public alerts to avoid congestion or panic, and uses a responder mobile app for field verification and replanning.**

Combined ideas:

- Idea 1: DrainGuard CIRO - Urban Flood Vs Water-Main Burst.
- Idea 2: Flood + Heat Dual-Crisis Orchestrator.
- Idea 3: Public Alert Sequencer.
- Idea 24: Responder Pocket Command App.

This selected direction should not be changed unless the user explicitly asks to revisit it.
