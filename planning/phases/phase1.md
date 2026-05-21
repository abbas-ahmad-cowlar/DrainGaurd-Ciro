# Phase 0: Project setup and evidence discipline

Requested file: `planning/phases/phase1.md`.

Blueprint phase being expanded: `Phase 0: Project setup and evidence discipline`.

This file intentionally preserves the blueprint's exact first phase name even though the requested artifact name is `planning/phases/phase1.md`. Implementation agents must not create `phase0.md` as a compensating artifact unless the user explicitly asks for that file.

Active planning paths: use `context.md`, `planning/blueprint.md`, this assigned file under `planning/phases/`, and relevant support docs under `planning/supporting/`. Root-level planning doc names are not active execution targets. Do not create duplicate root-level planning files to satisfy missing-path checks. Do not read `planning/mastermind.md`, archived source files, or archived audit/remediation files during execution; any carry-forward constraints must be present in this active plan or in explicit coordinator notes.

Cleaned-stack phase-file rule: all phase plans already exist in `planning/phases/`. Forbidden next-phase checks in this file are based on starting file inventory and git diff, not file existence. Pre-existing cleaned-stack phase files are allowed; this implementation phase must not create, delete, or modify later phase files unless the user explicitly requests plan remediation.

## 1. Phase title

**Phase 0: Project setup and evidence discipline**

## 2. Phase goal

Create the repository structure, evidence folders, README skeleton, tooling baseline, documentation guardrails, and trace/evidence discipline needed before any product behavior is implemented.

The phase must leave the project ready for future implementation phases without changing the selected DrainGuard CIRO scope, without redefining data contracts, and without building mobile, dashboard, scenario, agent, or simulation behavior.

## 3. Why this phase matters

DrainGuard CIRO will be judged through working prototype behavior, mobile evidence, Antigravity traces, README documentation, screenshots, recordings, and a clear 3-5 minute story. If evidence discipline is added only at the end, important Antigravity runs, screenshots, assumptions, and trace links can be lost.

This phase prevents that failure by setting up:

- A predictable repo structure for Expo mobile, React/Next.js dashboard, shared contracts, scenario logic, agents, and shared utilities.
- Evidence directories that future agents must use from their first implementation run.
- README sections that match hackathon deliverables before code exists.
- Trace naming and screenshot naming conventions that tie artifacts to scenario step ids.
- Guardrails that keep mobile central and dashboard scope bounded.
- Verification matrix update rules so "done" means evidence-backed, not just implemented.

## 4. Source documents to follow

The implementation agent must read these files before executing this phase:

- `context.md`
- `planning/blueprint.md`
- `planning/phases/phase1.md`
- `planning/supporting/architecture.md`
- `planning/supporting/data_contracts.md`
- `planning/supporting/visual_design.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/verification_matrix.md`

Authoritative priority for this phase:

1. `context.md` for locked decisions, challenge constraints, selected scope, source provenance, and execution reading rules.
2. `planning/blueprint.md` for phase name, phase scope, expected evidence paths, and project boundaries.
3. `planning/supporting/architecture.md` for module boundaries and runtime responsibility.
4. `planning/supporting/data_contracts.md` for schema names, ids, score bands, scenario step ids, and evidence links.
5. `planning/supporting/visual_design.md` for mobile/dashboard boundary and UI evidence expectations.
6. `planning/supporting/demo_plan.md` for demo evidence artifacts and screenshot/recording expectations.
7. `planning/supporting/verification_matrix.md` for requirement-to-evidence rows and status discipline.

## 5. Inputs

Required planning inputs:

- The remediated support planning stack listed above.
- The selected stack decision: Expo React Native mobile app plus compact React/Next.js operations dashboard.
- The selected scope: focused scenario simulator with real agentic decisions, not a production citywide platform.
- The selected scenario: Islamabad G-10 water accumulation, competing water-main burst hypothesis, simultaneous synthetic heat emergency, constrained resource allocation, staged alert drafts, field verification, recovery, degraded mode, and baseline comparison.
- The required evidence paths from `planning/blueprint.md`: `README.md`, `evidence/traces/`, `evidence/screenshots/`, `evidence/demo/`, and `planning/supporting/verification_matrix.md`.

Required execution inputs:

- Local shell access in the repository root.
- Git available for status inspection.
- Node.js and npm available or installable by the user before implementation work proceeds.
- Network access may be available, but this phase must not depend on live APIs for success.

## 6. Outputs

Phase outputs are setup and evidence artifacts only:

- Repository structure for future implementation phases.
- Evidence directory structure and local documentation for trace, screenshot, and demo artifacts.
- Root `README.md` skeleton aligned with hackathon deliverables.
- Project guardrail notes embedded in README and per-folder README files.
- Tooling baseline using Node/npm workspaces unless a compatible package manager already exists at execution time.
- Environment and secret-handling notes through `.env.example` and `.gitignore`.
- Verification matrix update describing Phase 0 setup evidence without marking product requirements complete.
- A Phase 0 setup evidence manifest under `evidence/demo/`.

## 7. Non-goals

This phase must not:

- Create implementation code.
- Build mobile screens.
- Build dashboard screens.
- Implement scenario engine behavior.
- Implement data contracts in TypeScript.
- Implement Antigravity agents.
- Generate mock scenario fixtures.
- Generate traces that claim product behavior occurred.
- Add demo screenshots that imply UI exists.
- Create `planning/phases/phase2.md` or any other phase file.
- Modify `planning/blueprint.md`, `context.md`, `planning/supporting/architecture.md`, `planning/supporting/visual_design.md`, `planning/supporting/demo_plan.md`, or `planning/supporting/data_contracts.md`.
- Reopen selected decisions.
- Add new crisis types, locations, personas, dashboards, APIs, or product modules.

## 8. Dependencies

Hard dependencies:

- `planning/blueprint.md` must contain the first phase definition.
- `planning/supporting/architecture.md`, `planning/supporting/data_contracts.md`, `planning/supporting/visual_design.md`, `planning/supporting/demo_plan.md`, and `planning/supporting/verification_matrix.md` must exist.
- Phase implementation must run from the repository root.

Soft dependencies:

- Node.js 20 or newer is preferred for Expo and Next.js compatibility.
- npm workspaces are the default because no package manager file exists in the current workspace.
- Before creating or updating package metadata, the implementation agent must inspect root package manager files: `package.json`, `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, `bun.lock`, `bun.lockb`, and `.npmrc`.
- If a future agent finds existing package manager metadata at execution time, it must preserve that package manager instead of introducing a second one.
- If Node.js or npm is unavailable, the implementation agent must not install global tools without user approval. It may still create documentation, folder structure, `.gitignore`, `.env.example`, and safe package metadata if existing metadata does not block that work, but it must record tooling validation as blocked rather than passed.

Blocking conditions:

- If any required source document is missing, stop and report the missing file.
- If `planning/phases/phase1.md` is missing or has been renamed before implementation, stop and ask for the correct phase plan.
- If `planning/supporting/verification_matrix.md` cannot be edited safely, record the issue in final handoff and do not fake the matrix update.
- If package manager metadata exists and safe preservation is unclear, stop and ask for user approval before overwriting package fields, replacing the manager, or creating a conflicting lockfile.

## 9. Files/directories expected to be created

Expected directories:

- `apps/`
- `apps/mobile/`
- `apps/dashboard/`
- `packages/`
- `packages/contracts/`
- `packages/scenario/`
- `packages/agents/`
- `packages/shared/`
- `evidence/`
- `evidence/traces/`
- `evidence/screenshots/`
- `evidence/demo/`

Expected files:

- `README.md`
- `.gitignore`
- `.env.example`
- `package.json` if no existing package metadata blocks creating or preserving it safely
- `apps/README.md`
- `apps/mobile/README.md`
- `apps/dashboard/README.md`
- `packages/README.md`
- `packages/contracts/README.md`
- `packages/scenario/README.md`
- `packages/agents/README.md`
- `packages/shared/README.md`
- `evidence/README.md`
- `evidence/traces/README.md`
- `evidence/screenshots/README.md`
- `evidence/demo/README.md`
- `evidence/demo/phase0_setup_evidence.md`

Allowed generated files if npm creates them during setup:

- `package-lock.json`

Only allow `package-lock.json` when npm is the active package manager. If a non-npm lockfile already exists, do not create `package-lock.json` or introduce a second package manager.

Do not create product behavior files such as mobile screens, dashboard pages, route handlers, agents, fixtures, scenario engines, or TypeScript data contracts in this phase.

## 10. Files expected to be modified

Existing files that may be modified by the Phase 0 implementation agent:

- `planning/supporting/verification_matrix.md`

Rules for modifying `planning/supporting/verification_matrix.md`:

- Add only Phase 0 setup evidence notes or narrowly update setup/documentation rows.
- Do not mark prototype, mobile, dashboard, Antigravity, scenario, simulation, baseline, or robustness rows as complete.
- Do not alter requirement text.
- Do not change source references.
- Do not remove risks.
- Do not rewrite the matrix format.

Existing files that must not be modified:

- `context.md`
- `planning/blueprint.md`
- `planning/supporting/architecture.md`
- `planning/supporting/visual_design.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/data_contracts.md`
- `planning/phases/phase1.md`

## 11. Evidence discipline requirements

Evidence is a first-class output of this phase.

Required evidence folder responsibilities:

- `evidence/traces/`: exported Antigravity trace timelines, agent run summaries, raw or captured trace references, and trace README guidance.
- `evidence/screenshots/`: screenshots proving mobile, dashboard, baseline, degraded mode, trace, and robustness evidence in future phases.
- `evidence/demo/`: demo script, recording checklist, backup recording notes, Antigravity usage recording notes, and phase setup evidence.

Required evidence naming conventions:

- Trace export: `trace_<scenarioStepId>_<agent-or-event>_<runId>.json`
- Agent run summary: `run_summary_<scenarioRunId>.md`
- Screenshot: `<screen-or-view>_<scenarioStepId>_<evidence-purpose>.png`
- Demo note: `demo_<artifact-purpose>_<date>.md`
- Phase setup evidence: `phase0_setup_evidence.md`

Required metadata for future evidence artifacts:

- Scenario run id.
- Scenario step id or explicit `not_applicable_*` anchor.
- Requirement id from `planning/supporting/verification_matrix.md` where applicable.
- Source document reference.
- Date captured.
- Whether the artifact is live, captured, replayed, simulated, or documentation-only.
- Synthetic-data label status.
- Related `AgentRun`, `AgentOutput`, `AgentTraceEvent`, `ActionLedgerEntry`, screenshot, demo note, or run summary reference where applicable.

Required metadata convention:

- Each evidence README must include a future artifact metadata checklist.
- Future evidence artifacts should use either `<artifact>.metadata.md` sidecars or a folder-level manifest table.
- Metadata entries must include artifact path, scenario run id, scenario step id or `not_applicable_*` anchor, verification matrix requirement id, source document reference, capture date, provenance label, synthetic-data label status, and related agent/action/evidence references where applicable.
- Phase 0 does not create metadata sidecars for non-existent product evidence.

Phase 0 must create the folders and README guidance, but it must not fabricate product evidence.

## 12. Antigravity/agent trace evidence requirements

Phase 0 does not run Antigravity product agents.

Phase 0 must prepare trace discipline for future phases:

- `evidence/traces/README.md` must state that Antigravity traces must be real or clearly labeled captured replay evidence.
- Trace exports must link to `AgentRun`, `AgentOutput`, `AgentTraceEvent`, scenario step ids, action ledger entries where relevant, and `planning/supporting/verification_matrix.md` rows.
- Trace rows must cover observe, reason, decide, act, evaluate, and adapt events when product behavior is implemented.
- Every trace-changing product state must include either tool/action references or an explicit no-tool-call reason.
- Simulation and baseline evidence must link Antigravity assumption review or fairness interpretation to deterministic helper metrics.
- Captured replay traces may be used in backup demo only when README and demo narration identify them as captured evidence from a previous scenario run.

Phase 0 acceptance does not require trace files. It requires trace folder readiness and clear instructions that prevent decorative or fake traces.

## 13. Demo evidence folder requirements

`evidence/demo/README.md` must describe:

- The 3-5 minute main demo target.
- The 2-3 minute Antigravity usage recording treated as required until final submission form says otherwise.
- The opening mobile-first requirement.
- The required mobile verification hinge.
- The deterministic scenario control requirement.
- The backup demo path labels for captured or replayed evidence.
- The screenshot list source: `planning/supporting/demo_plan.md`.

`evidence/demo/phase0_setup_evidence.md` must record:

- Phase executed.
- Date.
- Implementing agent.
- Source documents read.
- Starting `git status --short`.
- Starting package manager metadata inventory.
- Starting `apps/` and `packages/` file inventory if those folders already existed.
- Files and directories created.
- Tool versions observed.
- Verification commands run.
- Verification matrix changes made.
- Final `git status --short` summary.
- Known setup risks remaining.

The manifest has two lifecycle states:

- P0-T14 creates a skeleton with facts known at that point and marks later fields as `pending verification`.
- P0-T25 finalizes it after setup and verification tasks have produced real facts.

The manifest must not claim that prototype behavior exists, and it must not contain invented command output.

## 14. README/documentation setup requirements

`README.md` must be created as a living evidence package skeleton.

Required README sections:

- Project summary.
- Hackathon challenge alignment.
- Selected DrainGuard CIRO scenario.
- Mobile-first product thesis.
- Repository structure.
- Setup and local development.
- Environment variables and secrets safety.
- Synthetic data and privacy safety.
- Architecture references.
- Data contract references.
- Tools, APIs, and local dependencies.
- Antigravity orchestration and trace evidence.
- Scenario and demo evidence plan.
- Evidence folder map.
- Verification matrix and requirement evidence.
- Baseline comparison evidence.
- Robustness evidence.
- Cost, latency, and scalability evidence.
- Current implementation status.
- Limitations and out-of-scope boundaries.

README rules:

- It may describe intended future sections as "evidence status: not produced in Phase 0" when no artifact exists.
- It must not imply that mobile, dashboard, scenario engine, agents, or simulation have been implemented.
- It must link or refer to the planning documents by filename.
- It must keep mobile responder app central.
- It must describe dashboard scope as full operations visibility for the selected scenario only.
- It must clearly state that alerts and stakeholder messages are simulated drafts.
- It must describe Node/npm workspace baseline, planned Expo React Native and React/Next.js targets, Google Antigravity's future orchestration role, deterministic mock streams as the primary demo backbone, optional real weather as auxiliary only, and that no live API is required for Phase 0 success.
- The evidence folder map or current implementation status section must link to `evidence/demo/phase0_setup_evidence.md` and label it as setup evidence only, not product behavior evidence.

## 15. Environment/tooling setup requirements

Default tooling baseline:

- Node.js plus npm.
- npm workspaces at the repo root.
- Expo React Native planned under `apps/mobile/`.
- React/Next.js dashboard planned under `apps/dashboard/`.
- Shared TypeScript-oriented packages planned under `packages/`.

Phase 0 does not need to run framework scaffolding commands that generate UI implementation files. It may create the workspace root and documentation directories.

Package manager rules:

- Inspect root package manager metadata before creating or changing `package.json`.
- If no package manager metadata exists, create a private npm workspace root with `apps/*` and `packages/*`.
- If `package.json` already exists, inspect it and preserve existing fields. Add or adjust workspaces only if doing so does not overwrite user-owned project metadata.
- If a non-npm lockfile exists, preserve the existing package manager and do not create `package-lock.json`.
- Ask for user approval before replacing package-manager strategy, overwriting existing workspace definitions, or deleting lockfiles.

Tooling failure policy:

- If Node.js or npm is unavailable, do not install global tools without user approval.
- Still create documentation, folder structure, `.env.example`, `.gitignore`, and safe package metadata if no existing package metadata blocks it.
- Skip npm-dependent commands only after recording the exact failure in `evidence/demo/phase0_setup_evidence.md`.
- Do not claim workspace metadata verification passed when npm commands could not run.
- If VM-037 is updated while Node/npm validation is blocked, use setup-only wording such as `setup_docs_created_tool_validation_blocked`, or append a note that final runnable stack evidence remains planned.

Required environment files:

- `.gitignore` must exclude dependency folders, local env files, build outputs, cache folders, and generated recordings if they are too large for git.
- `.env.example` must list only safe, non-secret variable names and comments.

Required environment documentation:

- Use `.env.local` for local secrets and keep it ignored.
- Do not commit API keys, Antigravity credentials, weather API keys, private tokens, or real user data.
- Optional real weather is auxiliary and may be disabled without affecting demo flow.
- The deterministic mock scenario must remain the primary demo backbone.

Required command verification:

- `git status --short`
- `node --version`
- `npm --version`
- If `package.json` is created, run `npm install --package-lock-only` only if it does not generate product files or unexpectedly scaffold apps.
- If npm is unavailable or a non-npm package manager is preserved, do not run `npm install --package-lock-only`; record the reason in the setup manifest.

## 16. Project structure setup requirements

The repository structure must prepare future work without implementing features.

Required structure and purpose:

- `apps/mobile/`: future Expo React Native responder pocket command app.
- `apps/dashboard/`: future bounded React/Next.js operations dashboard.
- `packages/contracts/`: future shared TypeScript implementation of approved `planning/supporting/data_contracts.md`.
- `packages/scenario/`: future deterministic scenario engine and mock stream implementation.
- `packages/agents/`: future Antigravity orchestration boundary and trace export helpers.
- `packages/shared/`: future shared utilities that do not belong to a narrower package.
- `evidence/traces/`: future trace exports and run summaries.
- `evidence/screenshots/`: future screenshot evidence.
- `evidence/demo/`: future demo script, recording notes, setup evidence, and usage recording references.

Per-folder README files must include:

- Purpose.
- Source documents to follow.
- Allowed contents for future phases.
- Disallowed contents for Phase 0.
- Evidence obligations if the folder produces demo-visible behavior in future phases.

Each per-folder README must include a short "Source documents" list naming the exact controlling files for that folder. Examples:

- `apps/mobile/README.md`: `planning/supporting/architecture.md`, `planning/supporting/visual_design.md`, `planning/supporting/data_contracts.md`, `planning/supporting/demo_plan.md`, and `planning/supporting/verification_matrix.md`.
- `apps/dashboard/README.md`: `planning/supporting/architecture.md`, `planning/supporting/visual_design.md`, `planning/supporting/demo_plan.md`, and `planning/supporting/verification_matrix.md`.
- `packages/contracts/README.md`: `planning/supporting/data_contracts.md` as the source of truth.
- `packages/scenario/README.md`: `planning/supporting/data_contracts.md`, `planning/supporting/demo_plan.md`, and `planning/supporting/verification_matrix.md`.
- `packages/agents/README.md`: `planning/supporting/architecture.md`, `planning/supporting/data_contracts.md`, and `planning/supporting/verification_matrix.md`.
- Evidence READMEs: `planning/supporting/demo_plan.md`, `planning/supporting/verification_matrix.md`, `planning/supporting/data_contracts.md`, and the evidence requirements in this phase plan.

## 17. Verification matrix update requirements

Phase 0 implementation must update `planning/supporting/verification_matrix.md` conservatively.

Required update behavior:

- Record that Phase 0 created setup/evidence structure.
- Link setup evidence to `evidence/demo/phase0_setup_evidence.md`.
- Keep prototype behavior rows in `planned` status.
- Keep rows for mobile, dashboard, Antigravity traces, scenario engine, simulation, baseline, and robustness as planned unless real product evidence exists in a future phase.
- If status changes are made, use precise setup-only status labels such as `phase0_setup_ready` or `documentation_skeleton_created`.

Allowed rows for Phase 0 setup notes:

- VM-026 README/documentation deliverable: append a setup-only note that README skeleton exists and final evidence remains planned.
- VM-028 Antigravity usage recording: append a setup-only note that `evidence/demo/` folder and recording-plan guidance exist; actual recording remains planned.
- VM-037 stack setup: append a setup-only note that workspace structure/tooling baseline exists, or document why tooling validation is blocked; runnable app targets remain planned.
- VM-040 end-to-end evidence package: append a setup-only note that evidence folders and setup manifest exist; final prototype evidence remains planned.

Do not edit VM-036 status during Phase 0. If a note is absolutely needed for VM-036, request user approval first.

Do not create new requirement rows during Phase 0 without user approval.

## 18. Data-contract alignment requirements

Phase 0 must align with `planning/supporting/data_contracts.md` without implementing it.

Required alignment:

- Use schema names from `planning/supporting/data_contracts.md` in README and evidence guidance.
- Use canonical scenario step ids when naming future evidence examples.
- Use confidence labels exactly as defined: `possible`, `probable`, `likely`, `confirmed`.
- Use crisis type values only from the selected enum: `urban_flood`, `water_main_burst`, `heat_emergency`, `unknown`.
- Use evidence ids and prefixes as documented in `planning/supporting/data_contracts.md`.
- Do not invent new TypeScript types, fields, enums, or validation rules.

Phase 0 must not create contract implementation files. `packages/contracts/README.md` should point future agents to `planning/supporting/data_contracts.md` as the source of truth.

## 19. Mobile/dashboard boundary guardrails

Mobile boundary:

- The mobile app is the mandatory central deliverable.
- The mobile app user is the field responder.
- The key mobile action is receiving an Antigravity-generated verification task and submitting structured field verification.
- Future recovery evidence must be caused by mobile verification in the main demo path.

Dashboard boundary:

- The dashboard gives full operations visibility for the selected DrainGuard scenario only.
- The dashboard is grouped into Operations, Decisions, and Evidence views.
- The dashboard may provide scenario step controls and simulated alert approval controls in future phases.
- The dashboard must not replace the mobile verification loop.

Phase 0 must document these boundaries in README and per-folder README files.

## 20. Dashboard scope guardrails

The selected dashboard scope is DG-D006 Option C: full operations dashboard.

For this project, that means:

- Full operations visibility for the selected DrainGuard scenario.
- Compact implementation footprint.
- No citywide platform.
- No arbitrary incident creation.
- No production dispatch controls.
- No real public alert sending.
- No user management, authentication expansion, settings product, or all-hazards module.
- No extra crisis incidents beyond the G-10 water incident and synthetic heat emergency.

Phase 0 must make these constraints visible to future dashboard implementation agents.

## 21. Synthetic-data safety guardrails

Phase 0 must establish the safety posture:

- All scenario data is synthetic unless optional real weather is explicitly marked.
- No real social media scraping.
- No personal names, phone numbers, exact homes, real handles, patient data, or private location details.
- Vulnerability data is aggregate and synthetic at zone level.
- Public alerts and stakeholder notifications are simulated drafts only.
- Field verification photo fields are metadata flags only, not real photos.
- Optional real weather must not drive the primary demo path.
- UI and README must use "Synthetic demo data" and "Simulated draft, not sent" labels where future behavior could be mistaken for real emergency authority.

## 22. Step-by-step implementation tasks

### Task P0-T01

- Task ID: P0-T01
- Task name: Confirm phase scope and workspace state
- Purpose: Ensure the implementation agent is executing the requested setup phase in the correct repository without silently changing source documents.
- Files/directories involved: repository root, `planning/phases/phase1.md`, required planning documents.
- Exact action to perform: Read `planning/phases/phase1.md`, confirm all source documents in Section 4 exist, run `git status --short`, inspect root package manager files (`package.json`, `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, `bun.lock`, `bun.lockb`, `.npmrc`), and if `apps/` or `packages/` already exist, run `rg --files apps packages` to inventory pre-existing files.
- Acceptance criteria: All required planning files are present; the implementation agent states that `planning/phases/phase1.md` expands blueprint `Phase 0: Project setup and evidence discipline`; starting git status, package manager inventory, and any pre-existing app/package files are captured for later insertion into the setup manifest; no files are edited during this check.
- Verification method: Run `Test-Path` for each required file or inspect with `Get-ChildItem`; run `git status --short`; inspect package manager metadata; run `rg --files apps packages` only if those folders already exist.
- Dependencies: None.
- What not to do: Do not create `phase0.md`; do not modify planning docs during this task.

### Task P0-T02

- Task ID: P0-T02
- Task name: Create top-level implementation directory skeleton
- Purpose: Prepare future app and package locations without adding product behavior.
- Files/directories involved: `apps/`, `apps/mobile/`, `apps/dashboard/`, `packages/`, `packages/contracts/`, `packages/scenario/`, `packages/agents/`, `packages/shared/`.
- Exact action to perform: Create the listed directories if they do not already exist.
- Acceptance criteria: Each directory exists at the repository root and contains no implementation code from this task.
- Verification method: Run `Get-ChildItem -Directory apps, packages` and confirm all required child directories exist.
- Dependencies: P0-T01.
- What not to do: Do not scaffold Expo, Next.js, TypeScript source, route files, screens, pages, API handlers, agents, fixtures, or compiled artifacts.

### Task P0-T03

- Task ID: P0-T03
- Task name: Create evidence directory skeleton
- Purpose: Make evidence capture unavoidable for future phases.
- Files/directories involved: `evidence/`, `evidence/traces/`, `evidence/screenshots/`, `evidence/demo/`.
- Exact action to perform: Create the listed evidence directories.
- Acceptance criteria: All evidence directories exist and are ready to receive README files and future artifacts.
- Verification method: Run `Get-ChildItem -Directory evidence` and confirm `traces`, `screenshots`, and `demo` are present.
- Dependencies: P0-T01.
- What not to do: Do not create fake trace exports, fake screenshots, demo recordings, or product evidence.

### Task P0-T04

- Task ID: P0-T04
- Task name: Create root README evidence skeleton
- Purpose: Establish the final documentation package structure before implementation begins.
- Files/directories involved: `README.md`.
- Exact action to perform: Create `README.md` with the required sections from Section 14, concise current-status notes, links to source planning documents, and explicit evidence status statements for artifacts not produced in Phase 0.
- Acceptance criteria: README includes all required sections, states that product implementation has not started in Phase 0, and preserves mobile-first and scenario-bounded dashboard guardrails.
- Verification method: Search README for required section names and inspect that no section claims implemented mobile, dashboard, agents, scenario engine, simulation, or baseline behavior.
- Dependencies: P0-T01.
- What not to do: Do not paste large portions of support docs; do not claim final evidence exists; do not add new product scope.

### Task P0-T05

- Task ID: P0-T05
- Task name: Create root package metadata for workspace setup
- Purpose: Establish or preserve lightweight workspace metadata without generating app behavior or package-manager conflicts.
- Files/directories involved: `package.json`, optional `package-lock.json`.
- Exact action to perform: If no package manager metadata exists, create a private root `package.json` using npm workspaces for `apps/*` and `packages/*`, with project name `drainguard-ciro`, and no scripts that imply runnable app behavior exists. If `package.json` already exists, inspect and preserve existing fields; add or adjust workspaces only if doing so does not overwrite user-owned metadata. If a non-npm lockfile exists, preserve that package manager and do not create `package-lock.json`.
- Acceptance criteria: Workspace metadata exists or is preserved; npm workspaces list `apps/*` and `packages/*` when npm is the active package manager; no product scripts claim runnable app behavior; no second package manager or conflicting lockfile is introduced.
- Verification method: If npm is available and npm is the active manager, run `npm pkg get name`, `npm pkg get private`, and `npm pkg get workspaces` from repo root. If npm is unavailable or a non-npm manager is preserved, record the exact reason validation was skipped or adapted in the setup manifest.
- Dependencies: P0-T02.
- What not to do: Do not install UI libraries, create app source, define fake tests, add scripts that claim feature readiness, overwrite existing package metadata without user approval, or create a second lockfile.

### Task P0-T06

- Task ID: P0-T06
- Task name: Create gitignore and secret safety baseline
- Purpose: Prevent secrets, local dependencies, build artifacts, and bulky generated evidence from being committed accidentally.
- Files/directories involved: `.gitignore`.
- Exact action to perform: Create `.gitignore` with ignores for `node_modules/`, Expo/Next build outputs, cache folders, `.env`, `.env.local`, logs, OS files, and large raw video exports while keeping evidence README files, markdown manifests, and small intentional artifacts trackable. Use narrow recording patterns such as `*.mp4`, `*.mov`, `*.webm`, and raw capture directories rather than ignoring `evidence/demo/` wholesale.
- Acceptance criteria: `.gitignore` exists and does not ignore the whole `evidence/` directory, `evidence/**/*.md`, evidence README files, or setup manifests; local env files are ignored.
- Verification method: Inspect `.gitignore`; run `git check-ignore .env.local` and confirm it is ignored.
- Dependencies: P0-T01.
- What not to do: Do not ignore `README.md`, planning docs, evidence README files, evidence markdown manifests, or `planning/supporting/verification_matrix.md`.

### Task P0-T07

- Task ID: P0-T07
- Task name: Create environment example
- Purpose: Document safe configuration names without storing secrets.
- Files/directories involved: `.env.example`.
- Exact action to perform: Create `.env.example` with safe variable names for synthetic demo mode, evidence trace export path, optional real weather key, and Antigravity trace reference configuration, leaving secret values blank.
- Acceptance criteria: `.env.example` exists, contains no real keys, and clearly states optional real weather cannot drive the primary demo path.
- Verification method: Inspect `.env.example` and search for non-empty key-looking secrets.
- Dependencies: P0-T06.
- What not to do: Do not create `.env.local`; do not commit credentials; do not require live APIs for demo success.

### Task P0-T08

- Task ID: P0-T08
- Task name: Create app folder guardrail READMEs
- Purpose: Give future mobile and dashboard agents local boundaries before they build.
- Files/directories involved: `apps/README.md`, `apps/mobile/README.md`, `apps/dashboard/README.md`.
- Exact action to perform: Create concise README files explaining each folder purpose, exact source documents to follow, allowed future contents, disallowed Phase 0 contents, and evidence obligations.
- Acceptance criteria: Mobile README says responder pocket command app is central and lists `planning/supporting/architecture.md`, `planning/supporting/visual_design.md`, `planning/supporting/data_contracts.md`, `planning/supporting/demo_plan.md`, and `planning/supporting/verification_matrix.md`; dashboard README says full operations visibility is bounded to the selected DrainGuard scenario only and lists `planning/supporting/architecture.md`, `planning/supporting/visual_design.md`, `planning/supporting/demo_plan.md`, and `planning/supporting/verification_matrix.md`.
- Verification method: Inspect all three README files and search for mobile/dashboard guardrail phrases plus the required source document filenames.
- Dependencies: P0-T02.
- What not to do: Do not add mobile screens, dashboard pages, screenshots, app config, or generated framework source.

### Task P0-T09

- Task ID: P0-T09
- Task name: Create package folder guardrail READMEs
- Purpose: Keep future contract, scenario, agent, and shared work aligned with support docs.
- Files/directories involved: `packages/README.md`, `packages/contracts/README.md`, `packages/scenario/README.md`, `packages/agents/README.md`, `packages/shared/README.md`.
- Exact action to perform: Create concise README files describing folder ownership, exact source documents, allowed future contents, and disallowed Phase 0 contents.
- Acceptance criteria: Contracts README points to `planning/supporting/data_contracts.md` as authoritative; scenario README points to deterministic scenario step ids and cites `planning/supporting/data_contracts.md`, `planning/supporting/demo_plan.md`, and `planning/supporting/verification_matrix.md`; agents README requires real Antigravity or clearly labeled captured trace evidence and cites `planning/supporting/architecture.md`, `planning/supporting/data_contracts.md`, and `planning/supporting/verification_matrix.md`; shared README discourages dumping unrelated utilities.
- Verification method: Inspect README files and confirm each folder has a narrow purpose and source document list.
- Dependencies: P0-T02.
- What not to do: Do not implement TypeScript contracts, mock streams, scoring helpers, agents, or shared utilities.

### Task P0-T10

- Task ID: P0-T10
- Task name: Create evidence root README
- Purpose: Define the evidence package structure for future agents and auditors.
- Files/directories involved: `evidence/README.md`.
- Exact action to perform: Create `evidence/README.md` explaining evidence folder responsibilities, artifact naming, metadata requirements, the future metadata sidecar or folder-manifest convention, synthetic-data labels, and that Phase 0 contains setup evidence only.
- Acceptance criteria: The README maps `traces`, `screenshots`, and `demo` to their purposes, warns against fake product evidence, and includes the future artifact metadata checklist from Section 11.
- Verification method: Inspect `evidence/README.md` and confirm it references `planning/supporting/verification_matrix.md`, scenario step ids, source document links, and sidecar or manifest metadata convention.
- Dependencies: P0-T03.
- What not to do: Do not create product traces, screenshots, or video files.

### Task P0-T11

- Task ID: P0-T11
- Task name: Create trace evidence README
- Purpose: Establish Antigravity trace capture discipline before agents exist.
- Files/directories involved: `evidence/traces/README.md`.
- Exact action to perform: Create guidance for trace file naming, required trace metadata, allowed captured replay evidence labels, metadata sidecar or folder-manifest convention, and links to `AgentRun`, `AgentOutput`, and `AgentTraceEvent` contracts.
- Acceptance criteria: The README requires real or explicitly captured replay traces, requires future trace artifacts to carry metadata from Section 11, and forbids decorative trace rows.
- Verification method: Inspect `evidence/traces/README.md` for trace metadata list, sidecar or manifest convention, and anti-fake-trace guardrail.
- Dependencies: P0-T03, P0-T10.
- What not to do: Do not create `.json` trace files unless a real setup-only tool output needs recording; product trace files are out of scope.

### Task P0-T12

- Task ID: P0-T12
- Task name: Create screenshot evidence README
- Purpose: Prepare screenshot capture rules tied to demo and verification evidence.
- Files/directories involved: `evidence/screenshots/README.md`.
- Exact action to perform: Create screenshot naming rules, required metadata, metadata sidecar or folder-manifest convention, expected future screenshot list source, and labels for synthetic/simulated UI.
- Acceptance criteria: The README cites `planning/supporting/demo_plan.md` as the source of screenshot expectations, requires scenario step ids in filenames when applicable, and requires future screenshots to carry metadata from Section 11.
- Verification method: Inspect `evidence/screenshots/README.md`.
- Dependencies: P0-T03, P0-T10.
- What not to do: Do not add screenshots in Phase 0 unless they prove setup-only folder structure and the user approves that artifact type.

### Task P0-T13

- Task ID: P0-T13
- Task name: Create demo evidence README
- Purpose: Prepare demo and recording artifacts before the product is built.
- Files/directories involved: `evidence/demo/README.md`.
- Exact action to perform: Create demo evidence guidance including main demo target length, Antigravity usage recording expectation, mobile-first opening, backup path, deterministic scenario control rule, and metadata requirements for future demo notes or recordings.
- Acceptance criteria: The README states the main demo must show mobile verification causing replanning, replayed evidence must be labeled captured or replayed, and future demo artifacts must carry metadata from Section 11.
- Verification method: Inspect `evidence/demo/README.md` and confirm it references `planning/supporting/demo_plan.md`.
- Dependencies: P0-T03, P0-T10.
- What not to do: Do not create a final script that overrides `planning/supporting/demo_plan.md`; do not record demo artifacts in this phase.

### Task P0-T14

- Task ID: P0-T14
- Task name: Create Phase 0 setup evidence manifest skeleton
- Purpose: Start the setup evidence record without inventing facts that later tasks have not produced yet.
- Files/directories involved: `evidence/demo/phase0_setup_evidence.md`.
- Exact action to perform: Create `evidence/demo/phase0_setup_evidence.md` with the required fields from Section 13. Fill only facts known so far: phase name, date, implementing agent if known, source documents read, starting git status captured in P0-T01, package manager inventory captured in P0-T01, any pre-existing `apps/` or `packages/` inventory captured in P0-T01, and planned evidence paths. Mark later fields as `pending verification`, not complete.
- Acceptance criteria: Manifest skeleton exists, contains no invented command output, contains no product evidence claims, and clearly states that tool versions, matrix changes, verification results, final git status, and remaining risks must be completed at the end of the phase.
- Verification method: Inspect manifest skeleton and confirm unknown facts are labeled `pending verification`.
- Dependencies: P0-T02 through P0-T13.
- What not to do: Do not record invented traces, screenshots, or unrun commands.

### Task P0-T15

- Task ID: P0-T15
- Task name: Document source document map in README
- Purpose: Make future agents read the right source of truth for each type of work.
- Files/directories involved: `README.md`.
- Exact action to perform: Add a concise source map explaining which planning document controls challenge context, decisions, blueprint scope, architecture, data contracts, visual design, demo, and verification.
- Acceptance criteria: README names all required source documents and states that selected decisions must not be reopened without user approval.
- Verification method: Search README for each source document filename.
- Dependencies: P0-T04.
- What not to do: Do not duplicate full document contents; do not weaken document authority.

### Task P0-T16

- Task ID: P0-T16
- Task name: Document mobile and dashboard guardrails in README
- Purpose: Keep future implementation aligned with mandatory mobile and bounded dashboard decisions.
- Files/directories involved: `README.md`.
- Exact action to perform: Add guardrail text stating mobile responder verification is the causal recovery loop and dashboard scope is full scenario operations only.
- Acceptance criteria: README explicitly says dashboard evidence cannot replace mobile-triggered recovery in the main demo.
- Verification method: Inspect README for "mobile responder", "verification", "full operations visibility", and "selected scenario only".
- Dependencies: P0-T04, P0-T08.
- What not to do: Do not frame the dashboard as production command authority.

### Task P0-T17

- Task ID: P0-T17
- Task name: Document synthetic-data and alert safety in README
- Purpose: Prevent privacy and public safety drift from the first setup artifact.
- Files/directories involved: `README.md`.
- Exact action to perform: Add safety notes for synthetic data, simulated alerts, aggregate vulnerability, optional real weather, and no personal data.
- Acceptance criteria: README states "Synthetic demo data" and "Simulated draft, not sent" as required labels for future UI evidence.
- Verification method: Inspect README safety section.
- Dependencies: P0-T04.
- What not to do: Do not suggest real public alert sending, real social scraping, or private data collection.

### Task P0-T18

- Task ID: P0-T18
- Task name: Document environment and setup commands in README
- Purpose: Give future agents and judges a stable setup entry point.
- Files/directories involved: `README.md`, `.env.example`, `package.json`.
- Exact action to perform: Add setup steps for installing dependencies at the root when the active package manager supports it, using `.env.example`, understanding that app-specific commands will become available in future implementation phases, and reading `evidence/demo/phase0_setup_evidence.md` for setup proof. Include the `Tools, APIs, and local dependencies` content required by Section 14.
- Acceptance criteria: README setup section matches actual files created in Phase 0, does not list commands for apps that do not exist yet, and links `evidence/demo/phase0_setup_evidence.md` as setup evidence only.
- Verification method: Run or inspect the documented root-level commands that are valid in Phase 0.
- Dependencies: P0-T05, P0-T07.
- What not to do: Do not document non-existent mobile or dashboard run commands as available.

### Task P0-T19

- Task ID: P0-T19
- Task name: Add verification matrix setup evidence note
- Purpose: Tie setup outputs to the requirement evidence system without overstating product readiness.
- Files/directories involved: `planning/supporting/verification_matrix.md`, `evidence/demo/phase0_setup_evidence.md`.
- Exact action to perform: Add setup-only notes only to the allowed rows in Section 17: VM-026, VM-028, VM-037, and VM-040. Do not edit VM-036 status. Do not create new matrix rows without user approval.
- Acceptance criteria: Matrix references `evidence/demo/phase0_setup_evidence.md`; prototype rows remain planned; no requirement text is rewritten; VM-036 status is unchanged unless user approval was obtained for a narrow note.
- Verification method: Inspect the diff for `planning/supporting/verification_matrix.md` and confirm only the allowed setup/documentation evidence rows changed.
- Dependencies: P0-T14.
- What not to do: Do not mark VM-001 through VM-025, VM-027, VM-029 through VM-035, VM-038, or VM-039 complete based on setup alone.

### Task P0-T20

- Task ID: P0-T20
- Task name: Record tool versions
- Purpose: Make setup reproducible and expose environment mismatch early.
- Files/directories involved: `evidence/demo/phase0_setup_evidence.md`, `README.md` if useful.
- Exact action to perform: Run `node --version`, `npm --version`, and `git --version`; record outputs in the Phase 0 setup evidence manifest skeleton. If Node.js or npm is unavailable, record the exact failure and do not install global tools without user approval.
- Acceptance criteria: Manifest includes exact tool versions or a clear note if a tool is unavailable; unavailable tooling is marked as validation blocked, not passed.
- Verification method: Re-run the commands and compare outputs.
- Dependencies: P0-T14.
- What not to do: Do not install global tools without user approval; do not hide missing Node/npm.

### Task P0-T21

- Task ID: P0-T21
- Task name: Validate workspace metadata
- Purpose: Confirm root package metadata is syntactically usable.
- Files/directories involved: `package.json`.
- Exact action to perform: If npm is available and npm is the active package manager, run `npm pkg get name`, `npm pkg get private`, and `npm pkg get workspaces`. If npm is unavailable or a non-npm package manager is preserved, document the adapted validation or skipped npm commands in the setup manifest.
- Acceptance criteria: Commands return the expected project name, private flag, and workspace globs when npm validation is applicable; otherwise the manifest clearly records why npm metadata validation was blocked or adapted.
- Verification method: Compare command output or documented skip reason to P0-T05 acceptance criteria.
- Dependencies: P0-T05.
- What not to do: Do not add dependency installs to make this pass unless the package file itself is invalid.

### Task P0-T22

- Task ID: P0-T22
- Task name: Confirm no product files were created
- Purpose: Enforce that Phase 0 remains setup-only.
- Files/directories involved: `apps/`, `packages/`.
- Exact action to perform: Inspect created app and package folders and compare current files to the pre-edit inventory captured in P0-T01.
- Acceptance criteria: Phase 0 created only README guardrail files under `apps/` and `packages/`. If `.ts`, `.tsx`, `.js`, `.jsx`, route, screen, page, agent, fixture, or source implementation files existed before Phase 0, list them as pre-existing and do not delete or modify them unless the user explicitly asks.
- Verification method: Run `rg --files apps packages` and compare returned paths to the P0-T01 inventory.
- Dependencies: P0-T08, P0-T09.
- What not to do: Do not delete user-created files if they existed before this phase; if unexpected pre-existing files are present, document them separately.

### Task P0-T23

- Task ID: P0-T23
- Task name: Confirm evidence folders contain guidance only
- Purpose: Prevent fake evidence from entering the repo.
- Files/directories involved: `evidence/`.
- Exact action to perform: Inspect `evidence/` and confirm Phase 0 added README guidance plus setup manifest only.
- Acceptance criteria: No product trace exports, screenshots, recordings, or simulated proof artifacts are present from Phase 0.
- Verification method: Run `rg --files evidence` and inspect returned paths.
- Dependencies: P0-T10 through P0-T14.
- What not to do: Do not create empty fake `.json` traces or image files.

### Task P0-T24

- Task ID: P0-T24
- Task name: Run final setup diff review
- Purpose: Ensure only allowed files changed.
- Files/directories involved: entire repository.
- Exact action to perform: Run `git status --short` and review changed paths against Sections 9 and 10 and the starting status captured in P0-T01.
- Acceptance criteria: All newly changed files are allowed by this plan; unexpected changes are explained as pre-existing or user-owned where applicable.
- Verification method: `git status --short` plus targeted file inspection.
- Dependencies: P0-T01 through P0-T23.
- What not to do: Do not revert user changes; do not hide unrelated dirty files.

### Task P0-T25

- Task ID: P0-T25
- Task name: Finalize Phase 0 setup evidence manifest
- Purpose: Complete the setup evidence record after the phase has produced real setup, tooling, matrix, and verification facts.
- Files/directories involved: `evidence/demo/phase0_setup_evidence.md`.
- Exact action to perform: Update `evidence/demo/phase0_setup_evidence.md` with actual created files/directories, tool versions, commands run, command failures or skipped checks, verification matrix changes, final git status summary, comparison to starting status, and known remaining setup risks. Include results from P0-V01 through P0-V04 and P0-V06 through P0-V10 when those checks have run; P0-V05 verifies this final manifest afterward.
- Acceptance criteria: No `pending verification` placeholders remain except checks that explicitly failed or were skipped with a reason; the manifest contains no product behavior claims and no invented evidence.
- Verification method: Inspect manifest and compare entries with file tree, tool outputs, matrix diff, and final git status.
- Dependencies: P0-T19 through P0-T24, P0-V01 through P0-V04, and P0-V06 through P0-V10.
- What not to do: Do not invent command output; do not claim product traces, screenshots, recordings, mobile behavior, dashboard behavior, agents, scenario engine, simulation, or baseline evidence exists.

### Task P0-T26

- Task ID: P0-T26
- Task name: Prepare Phase 1 handoff summary
- Purpose: Give the next planner/implementation agent an accurate setup state.
- Files/directories involved: final implementation response, `evidence/demo/phase0_setup_evidence.md`.
- Exact action to perform: Summarize created structure, evidence paths, README status, tooling status, verification matrix update, commands run, skipped checks, final manifest status, and blockers.
- Acceptance criteria: Summary states clearly that product implementation has not started and Phase 1 scenario/shared-contract implementation planning can use the setup.
- Verification method: Compare summary against manifest and git status.
- Dependencies: P0-T25, P0-V05.
- What not to do: Do not promise that future phases are implemented; do not omit failed or skipped verification.

## 23. Step-by-step verification tasks

Verification order is dependency-driven. Run P0-V01 through P0-V04 and P0-V06 through P0-V10 before finalizing the setup manifest in P0-T25. Then run P0-V05 to verify the finalized manifest.

### Task P0-V01

- Task ID: P0-V01
- Task name: Verify required source documents remain unchanged
- Purpose: Confirm this setup phase did not rewrite authoritative planning inputs.
- Files/directories involved: required planning documents.
- Exact action to perform: Review final `git status --short` against the starting status captured in P0-T01 and confirm Phase 0 did not newly modify source planning documents other than the permitted `planning/supporting/verification_matrix.md` setup-only update.
- Acceptance criteria: No source document other than the permitted matrix update is newly modified by Phase 0. If a forbidden source document was already dirty at the start, report it as pre-existing rather than a Phase 0 change.
- Verification method: Compare final `git status --short` to starting `git status --short` recorded in the manifest.
- Dependencies: P0-T24.
- What not to do: Do not revert user edits; report unrelated dirty files separately.

### Task P0-V02

- Task ID: P0-V02
- Task name: Verify repository structure
- Purpose: Confirm future phase folders exist.
- Files/directories involved: `apps/`, `packages/`, `evidence/`.
- Exact action to perform: List all required directories and compare them with Section 9.
- Acceptance criteria: Every required directory exists.
- Verification method: `Get-ChildItem -Directory apps, packages, evidence`.
- Dependencies: P0-T02, P0-T03.
- What not to do: Do not create extra feature folders to satisfy imagined future needs.

### Task P0-V03

- Task ID: P0-V03
- Task name: Verify README section coverage
- Purpose: Confirm README is useful as an evidence package skeleton.
- Files/directories involved: `README.md`.
- Exact action to perform: Check that all Section 14 README headings or equivalent exact sections exist, including `Tools, APIs, and local dependencies`, and that the evidence folder map or implementation status links to `evidence/demo/phase0_setup_evidence.md`.
- Acceptance criteria: README contains every required topic, links the setup evidence manifest as setup-only evidence, and does not claim product behavior.
- Verification method: Use `rg -n` for key headings and inspect current-status wording.
- Dependencies: P0-T04, P0-T15 through P0-T18.
- What not to do: Do not add unsupported claims to fill sections.

### Task P0-V04

- Task ID: P0-V04
- Task name: Verify evidence documentation coverage
- Purpose: Confirm evidence folders are self-explanatory.
- Files/directories involved: `evidence/README.md`, `evidence/traces/README.md`, `evidence/screenshots/README.md`, `evidence/demo/README.md`.
- Exact action to perform: Inspect each evidence README for purpose, naming, metadata checklist, sidecar or folder-manifest convention, source document links, and fake-evidence guardrails.
- Acceptance criteria: Each README states what belongs in the folder, what must not be faked, and how future artifacts carry required metadata.
- Verification method: `rg -n "scenarioStepId|Synthetic|Simulated|verification_matrix|captured|replayed|not sent|metadata|sidecar|manifest" evidence`.
- Dependencies: P0-T10 through P0-T13.
- What not to do: Do not accept generic folder descriptions without scenario or evidence links.

### Task P0-V05

- Task ID: P0-V05
- Task name: Verify setup evidence manifest
- Purpose: Confirm Phase 0 execution proof exists.
- Files/directories involved: `evidence/demo/phase0_setup_evidence.md`.
- Exact action to perform: Inspect the manifest for actual files created, tool versions, commands run, and matrix change note.
- Acceptance criteria: Manifest is filled with real setup facts and contains no product evidence claims.
- Verification method: Compare manifest entries with `git status --short`, tool version outputs, and file tree.
- Dependencies: P0-T25.
- What not to do: Do not leave generic or unfilled fields.

### Task P0-V06

- Task ID: P0-V06
- Task name: Verify secret safety
- Purpose: Confirm no secrets or private data were introduced.
- Files/directories involved: `.gitignore`, `.env.example`, repository text files.
- Exact action to perform: Run `git check-ignore .env.local`; inspect `.env.example` manually and confirm values are blank or safe placeholders; run a scoped secret-like search only over Phase 0-created or modified files, excluding large binary artifacts and unchanged planning docs.
- Acceptance criteria: `.env.example` contains no real secrets; `.env.local` is ignored; no personal data is introduced; any suspicious value is recorded only as a sanitized filename or count, not printed in the final response.
- Verification method: `git check-ignore .env.local`; inspect `.env.example`; run scoped `rg -n "api[_-]?key|secret|token|password"` only against files created or modified by Phase 0.
- Dependencies: P0-T06, P0-T07.
- What not to do: Do not print or preserve any accidental secret in final response.

### Task P0-V07

- Task ID: P0-V07
- Task name: Verify workspace package metadata
- Purpose: Confirm the root workspace setup is valid.
- Files/directories involved: `package.json`.
- Exact action to perform: Run npm metadata commands from P0-T21 when npm is available and npm is the active package manager. If npm is unavailable or a non-npm manager is preserved, inspect the preserved metadata and confirm the manifest records the adapted validation.
- Acceptance criteria: Project name, private flag, and workspace globs match the plan when npm validation applies; otherwise the setup manifest clearly records why npm validation was blocked or adapted and no conflicting package manager was introduced.
- Verification method: `npm pkg get name`, `npm pkg get private`, and `npm pkg get workspaces` when applicable; otherwise inspect package manager metadata and manifest notes.
- Dependencies: P0-T05, P0-T21.
- What not to do: Do not add app scripts to make workspace feel more complete.

### Task P0-V08

- Task ID: P0-V08
- Task name: Verify no implementation code exists from Phase 0
- Purpose: Confirm setup did not drift into implementation.
- Files/directories involved: `apps/`, `packages/`.
- Exact action to perform: List all files under `apps/` and `packages/`, compare them with the starting inventory from P0-T01, and confirm Phase 0-created files are README guardrails only.
- Acceptance criteria: No source implementation files were created by this phase; any pre-existing implementation files are listed separately and left untouched.
- Verification method: `rg --files apps packages`.
- Dependencies: P0-T22.
- What not to do: Do not remove user-owned pre-existing implementation files; document them if present.

### Task P0-V09

- Task ID: P0-V09
- Task name: Verify matrix update scope
- Purpose: Confirm verification matrix remains honest.
- Files/directories involved: `planning/supporting/verification_matrix.md`.
- Exact action to perform: Inspect the matrix diff and confirm changes are limited to setup-only notes on VM-026, VM-028, VM-037, and VM-040 unless user approval explicitly allowed a narrow VM-036 note or new row.
- Acceptance criteria: No product row is marked complete; final evidence remains planned where behavior does not exist; VM-036 status remains unchanged unless user approval was obtained.
- Verification method: `git diff -- planning/supporting/verification_matrix.md` and manual review.
- Dependencies: P0-T19.
- What not to do: Do not rewrite the matrix to make Phase 0 appear larger.

### Task P0-V10

- Task ID: P0-V10
- Task name: Verify final allowed file set
- Purpose: Confirm the implementation phase touched only allowed setup artifacts.
- Files/directories involved: entire repository.
- Exact action to perform: Run `git status --short`, compare every changed path with Sections 9 and 10, and compare final status against the starting status captured in P0-T01.
- Acceptance criteria: Newly changed paths from Phase 0 are limited to created setup artifacts and permitted `planning/supporting/verification_matrix.md` update; pre-existing unrelated dirty files are explained separately.
- Verification method: `git status --short`.
- Dependencies: P0-V01 through P0-V04 and P0-V06 through P0-V09.
- What not to do: Do not conceal unexpected changes; explain them if they are pre-existing or user-owned.

## 24. Manual review checklist

An auditor can use this checklist to judge Phase 0:

- The file created for this plan is `planning/phases/phase1.md`, and it expands blueprint `Phase 0: Project setup and evidence discipline`.
- No `phase0.md` was created, and `planning/phases/phase2.md` or other later phase files were not created, deleted, or modified by this phase. Pre-existing cleaned-stack phase files are allowed.
- All required source documents were read before the plan was written.
- Phase 0 implementation tasks are setup-only.
- Repository directories exist for mobile, dashboard, contracts, scenario, agents, shared utilities, and evidence.
- README skeleton covers all required hackathon evidence sections.
- Evidence folders have clear rules for traces, screenshots, and demo artifacts.
- Evidence README files include future artifact metadata checklist and sidecar or manifest convention.
- Trace evidence guidance requires real or clearly labeled captured replay evidence.
- README and guardrail docs keep mobile responder workflow central.
- Dashboard is bounded to the selected DrainGuard scenario only.
- Synthetic data and simulated alert safety are documented.
- `.gitignore` protects secrets and dependency/build outputs.
- `.env.example` contains no secret values.
- Root package metadata does not claim runnable app behavior before app scaffolding exists.
- Existing package manager metadata is preserved or user approval was obtained before changing strategy.
- `planning/supporting/verification_matrix.md` is updated only for setup/documentation evidence.
- No product behavior files were created in `apps/` or `packages/`.
- Phase setup evidence manifest exists and contains actual verification outputs.
- Final implementation summary includes commands run and any skipped verification.

## 25. Definition of done

Phase 0 is done when:

- Required directories from Section 9 exist.
- Required setup and evidence README files exist.
- Root `README.md` exists and includes the required evidence package sections.
- Root `README.md` links `evidence/demo/phase0_setup_evidence.md` as setup-only evidence.
- `.gitignore` and `.env.example` exist and support secret safety.
- Root `package.json` establishes npm workspace structure, preserves existing package metadata, or the implementation summary explains why package manager validation was blocked.
- `evidence/demo/phase0_setup_evidence.md` was created as a skeleton and then finalized with real setup facts after setup and verification checks.
- `planning/supporting/verification_matrix.md` has setup-only notes limited to the allowed rows or any exception has explicit user approval.
- Commands for git status, Node version, npm version, workspace metadata, file listing, and verification were run, adapted, or any failure was reported.
- No implementation code was created by this phase.
- No selected decision was changed.
- No product evidence was fabricated.
- An auditor can inspect the file tree and understand where future traces, screenshots, demo notes, and README evidence belong.

## 26. Do's

- Do create lightweight setup artifacts only.
- Do keep README evidence-first.
- Do make trace and screenshot paths explicit.
- Do include metadata checklist and sidecar or manifest conventions in evidence README files.
- Do keep mobile responder workflow central.
- Do keep dashboard scope limited to the selected scenario.
- Do label synthetic and simulated evidence requirements clearly.
- Do use `planning/supporting/data_contracts.md` schema names instead of inventing new names.
- Do update `planning/supporting/verification_matrix.md` conservatively.
- Do record verification commands and outputs in the setup manifest.
- Do preserve existing package manager metadata unless user approval allows a change.
- Do report missing tools or skipped checks honestly.
- Do preserve existing user changes.

## 27. Don'ts

- Do not write implementation code.
- Do not scaffold UI screens, routes, pages, agents, fixtures, or contracts.
- Do not create `planning/phases/phase2.md` or any other phase file.
- Do not modify source planning documents other than the permitted matrix update.
- Do not change selected decisions.
- Do not broaden the dashboard into a citywide product.
- Do not make mobile secondary to dashboard.
- Do not add new crisis types, signal sources, or personas.
- Do not depend on live APIs for setup success.
- Do not introduce a second package manager or conflicting lockfile.
- Do not commit secrets or real personal data.
- Do not create fake Antigravity traces.
- Do not create fake screenshots.
- Do not mark product requirements complete because folders exist.

## 28. Risks and mitigations

| Risk | Impact | Detection signal | Mitigation |
| --- | --- | --- | --- |
| Phase numbering confusion | Agent creates `phase0.md` or plans wrong phase | New phase file appears or title does not match blueprint | Keep this file named `planning/phases/phase1.md` but title it with the blueprint exact phase name and state no extra phase file should be created |
| Setup drifts into product implementation | Future phases inherit unplanned code | Source files under `apps/` or `packages/` | Restrict Phase 0 app/package contents to README guardrails only |
| README overclaims readiness | Judges or agents believe product exists | README says mobile/dashboard/agents are implemented | Use current-status wording and evidence status labels |
| Evidence folders become decorative | Future phases skip real trace/screenshot capture | Empty folders with no rules | Add README guidance and setup evidence manifest |
| Verification matrix becomes dishonest | Product rows marked complete without evidence | Matrix status changes unrelated to setup | Only update setup/documentation rows and keep behavior rows planned |
| Dashboard scope expands | Phase 5 becomes too large | Dashboard README mentions citywide platform or arbitrary incidents | Embed scenario-bounded dashboard guardrails now |
| Mobile centrality weakens | Mandatory deliverable looks secondary | README or app README describes mobile as a companion view only | State mobile verification is causal trigger for recovery |
| Synthetic safety gets missed | Prototype implies real emergency authority | README lacks safety labels | Add synthetic-data and simulated-alert safety section in Phase 0 |
| Package manager conflict | Multiple lockfiles and install flows | More than one package manager file appears | Inventory package metadata first; preserve existing manager if present; otherwise use npm workspaces |
| Secret leakage | Keys committed accidentally | `.env.local` not ignored or `.env.example` has real values | Add `.gitignore`, inspect env example, and run scoped secret-like search over Phase 0-created or modified files |

## 29. Handoff notes for the next phase planner

The next detailed planner should account for the blueprint's numbering:

- This requested `planning/phases/phase1.md` expands blueprint `Phase 0`.
- The blueprint's next phase is `Phase 1: Scenario model and shared contract implementation planning using the approved data_contracts.md`.
- Do not create `planning/phases/phase2.md` or any other new phase file unless the user explicitly requests that artifact.
- Do not assume scenario models or TypeScript contracts exist after Phase 0.
- Use `packages/contracts/README.md` and `planning/supporting/data_contracts.md` as the handoff into shared contract implementation.
- Use `evidence/traces/README.md`, `evidence/screenshots/README.md`, and `evidence/demo/README.md` as evidence rules for future behavior.
- Preserve the setup-only nature of Phase 0 when planning the next phase.

The next phase planner should not:

- Reopen selected decisions.
- Redefine schema names already in `planning/supporting/data_contracts.md`.
- Add new crisis types.
- Turn the dashboard into a product broader than the selected scenario.
- Treat README skeleton sections as completed final submission evidence.

## 30. Handoff notes for Phase 1 implementation agent

You are implementing setup only.

Execution order is dependency-driven:

1. Execute setup tasks P0-T01 through P0-T24.
2. Run verification tasks P0-V01 through P0-V04 and P0-V06 through P0-V10.
3. Execute P0-T25 to finalize `evidence/demo/phase0_setup_evidence.md` with real setup and verification facts.
4. Run P0-V05 to verify the finalized manifest.
5. Execute P0-T26 to prepare the final handoff summary.

Before editing:

- Read all source documents listed in Section 4.
- Confirm `planning/phases/phase1.md` is the active phase file.
- Record starting git status.
- Inventory package manager metadata.
- Inventory pre-existing `apps/` and `packages/` files if those folders exist.

While editing:

- Create only allowed setup artifacts.
- Use apply-patch or safe editor operations.
- Preserve user changes.
- Keep existing planning documents unchanged except the narrow `planning/supporting/verification_matrix.md` update.
- Create `evidence/demo/phase0_setup_evidence.md` as a skeleton first, then finalize it after setup and verification facts exist.

Before final response:

- Run all feasible verification tasks.
- Report commands run.
- Report files created and modified.
- Report any skipped checks and why.
- State clearly that no product behavior was implemented.

## 31. Handoff notes for Phase 1 auditor

Audit this phase against:

- `planning/phases/phase1.md`
- `planning/blueprint.md`
- `context.md`
- `planning/supporting/architecture.md`
- `planning/supporting/data_contracts.md`
- `planning/supporting/visual_design.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/verification_matrix.md`
- Actual file tree after implementation
- `evidence/demo/phase0_setup_evidence.md`
- Git diff

Audit priorities:

- Phase naming and filename mismatch handled correctly.
- Setup artifacts exist.
- Evidence discipline is concrete.
- README skeleton is complete and honest.
- Mobile centrality is preserved.
- Dashboard scope is bounded.
- Synthetic-data safety is documented.
- Matrix update is conservative.
- No implementation code was created.
- No fake product evidence exists.
- No source planning documents were modified outside permitted matrix updates.

Auditor pass condition:

- Phase 0 can be accepted only if future implementation agents can start scenario/shared-contract work with clear structure, evidence paths, and guardrails, and no product behavior has been claimed without evidence.
