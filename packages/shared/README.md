# Shared Package

Purpose: future narrow utilities shared by multiple DrainGuard CIRO packages.

Required source documents:

- `context.md`
- `planning/blueprint.md`
- `planning/supporting/architecture.md`
- `planning/supporting/data_contracts.md`
- `planning/supporting/verification_matrix.md`

Allowed future contents:

- Small utilities that are reused by more than one implemented package.
- Formatting or evidence-link helpers only when a future phase has a concrete need.

Disallowed in this Phase 0 batch:

- Source files.
- Contracts.
- Scenario logic.
- Agent logic.
- Simulation or baseline logic.
- Unrelated utility dumping.

Shared-package guardrails:

- Prefer local package ownership first. Add shared utilities only when they reduce real duplication across implemented packages.
- Do not make this folder a catch-all for unfinished product behavior.
- Any helper that affects evidence must preserve scenario step ids, synthetic-data labels, and verification matrix references.

