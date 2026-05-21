# Contracts Package

Purpose: executable shared TypeScript contract implementation for DrainGuard CIRO.

Authoritative planning source:

- `planning/supporting/data_contracts.md`

Additional required references:

- `context.md`
- `planning/blueprint.md`
- `planning/supporting/architecture.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/verification_matrix.md`

Current contents:

- Runtime schemas and TypeScript types for canonical objects such as `Signal`, `SignalCluster`, `Incident`, `CrisisClassification`, `SeverityAssessment`, `ResourceInventorySnapshot`, `AllocationPlan`, `PublicAlert`, `StakeholderMessage`, `FieldVerificationTask`, `FieldVerificationReport`, `ResponderStatusUpdate`, `AgentRun`, `AgentOutput`, `AgentTraceEvent`, `ActionLedgerEntry`, `SimulationResult`, `BaselineComparison`, `DataQualityStatus`, `DashboardViewModel`, and `MobileViewModel`.
- Exact enum exports, id-prefix helpers, object-ref helpers, score-band helpers, and timestamp/synthetic/relationship validation helpers.
- Tests that verify contract names, enum values, score labels, id prefixes, synthetic safety, planned evidence constraints, and schema behavior against `planning/supporting/data_contracts.md`.

Import from future phases:

```ts
import {
  SignalSchema,
  AgentRunSchema,
  validateFixtureSet,
  type FieldVerificationReport
} from "@drainguard/contracts";
```

Future scenario engine, agent, mobile, dashboard, simulation, baseline, and evidence code must import shared shapes from `@drainguard/contracts` instead of redefining local copies. `planning/supporting/data_contracts.md` stays the source of truth; this package is the executable implementation of that planning contract, not a replacement authority.

Still disallowed in this package:

- Scenario engine runtime.
- Antigravity/Gemini agents.
- Mobile UI.
- Dashboard UI.
- Real Antigravity trace exports.
- Simulation or baseline calculation behavior.
- Changes to `planning/supporting/data_contracts.md`.

Contract guardrails:

- Use exact enum values, id prefixes, score bands, and scenario step ids from `planning/supporting/data_contracts.md`.
- Keep `urban_flood` and `water_main_burst` as competing hypotheses for the same G-10 water incident.
- Keep `heat_emergency` as a compact but real second incident.
- Public alerts and stakeholder messages must be simulated drafts only.
- No contract may include real personal identifiers, phone numbers, exact homes, real social handles, or real emergency dispatch authority.

Current verification:

```powershell
npm run contracts:test
npm run contracts:typecheck
npm run contracts:build
```
