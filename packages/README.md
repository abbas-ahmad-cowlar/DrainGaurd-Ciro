# Packages

This folder is reserved for shared DrainGuard CIRO implementation packages. Phase 0 contains README guardrails only.

Required source documents for future package work:

- `context.md`
- `planning/blueprint.md`
- `planning/supporting/architecture.md`
- `planning/supporting/data_contracts.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/verification_matrix.md`

Folder ownership:

- `packages/contracts/`: shared TypeScript contracts derived from the active data contracts document.
- `packages/scenario/`: deterministic scenario playback and synthetic mock stream logic.
- `packages/agents/`: Google Antigravity orchestration, agent outputs, and trace-linking helpers.
- `packages/shared/`: narrow utilities reused by more than one package.

Phase 0 guardrail:

- Do not add TypeScript contracts, scenario fixtures, scoring helpers, agents, simulation logic, baseline logic, or shared utilities in this setup batch.
- Do not invent schemas or enum values outside `planning/supporting/data_contracts.md`.
- Do not create fake traces, fake screenshots, or product evidence.

Evidence obligations for future package work:

- Any future behavior that changes scenario state must be traceable to a scenario step id, verification matrix row, and evidence artifact.
- Any future public alert or stakeholder message data must remain simulated.
- Any future scenario data must be synthetic unless optional real weather is explicitly labeled auxiliary.

