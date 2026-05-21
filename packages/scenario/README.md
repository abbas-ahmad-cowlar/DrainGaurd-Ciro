# Scenario Package

Purpose: static synthetic DrainGuard CIRO scenario fixtures, selector helpers, deterministic engine playback, replay helpers, mock streams, and scenario-engine evidence export for future agent, mobile, dashboard, simulation, baseline, and submission phases.

Required source documents:

- `planning/supporting/data_contracts.md`
- `planning/supporting/demo_plan.md`
- `planning/supporting/architecture.md`
- `planning/supporting/verification_matrix.md`
- `context.md`
- `planning/blueprint.md`

Current contents:

- Canonical scenario run and step registry for `step_001_social_water` through `step_011_baseline_compare` plus secondary robustness ids.
- Contract-valid static fixtures for zones, risks, resources, signals, clusters, incidents, classifications, severity, allocations, assignments, messages, alerts, action ledger entries, verification artifacts, degraded/data-quality records, static simulation/baseline examples, and planned agent-evidence linkage records.
- `validateFullScenarioFixtureSet()` for relationship and synthetic-safety checks through `@drainguard/contracts`.
- `buildMobileViewModel()` and `buildDashboardViewModel()` selector helpers that derive UI-facing read models from canonical fixtures.
- Deterministic scenario controls and `runFullScenarioEngine()` playback from `step_001_social_water` through `step_011_baseline_compare`.
- Fixture-backed mock stream emitters for citizen/social, weather, traffic, field/utility, and vulnerability/resource streams.
- Replay snapshot store helpers that label replayed mobile verification as captured/replayed backup evidence, not a live dashboard action.
- Scenario-engine evidence exporter that labels output as scenario engine evidence, not Antigravity evidence.

Import from future phases:

```ts
import {
  fullScenarioFixtureSet,
  validateFullScenarioFixtureSet,
  buildMobileViewModel,
  buildDashboardViewModel,
  runFullScenarioEngine,
  playScenarioEngineRun,
  createReplaySnapshotStore,
  createScenarioEngineEvidenceExport
} from "@drainguard/scenario";
```

Future mobile and dashboard work should consume selector outputs, engine snapshots, or the canonical fixture ids rather than copying business state into divergent shapes.

Engine usage:

```ts
const run = runFullScenarioEngine();
const playback = playScenarioEngineRun();
const snapshotStore = createReplaySnapshotStore(run);
const evidence = createScenarioEngineEvidenceExport(run);
```

The engine is deterministic and offline. It advances the approved main timeline, emits fixture-backed streams, injects stale-traffic degraded mode at `step_009_traffic_stale`, supports secondary robustness steps explicitly, and projects planned future agent-linkage refs without claiming execution.

Still disallowed in this package:

- Antigravity/Gemini agents or succeeded agent evidence.
- Mobile UI.
- Dashboard UI.
- Real Antigravity trace exports or fake `rawTraceRef` values.
- Simulation or baseline calculation behavior beyond static contract-aligned example data.
- Live APIs, real alerts, screenshots, recordings, or production emergency actions.

Scenario guardrails:

- The primary demo path must not depend on live APIs.
- Optional real weather may be auxiliary only and must be removable without changing the story.
- The canonical step ids come from `planning/supporting/demo_plan.md` and `planning/supporting/data_contracts.md`, including `step_001_social_water` through `step_011_baseline_compare`.
- Secondary robustness evidence ids include `step_r01_duplicate_social_downweight`, `step_r02_low_location_confidence`, and optional `step_r03_rate_limit_fallback`.
- All scenario records must be synthetic unless optional weather is explicitly marked auxiliary real data.
- Planned `AgentRun`, `AgentOutput`, and `AgentTraceEvent` records are future-facing linkage fixtures only. They must not be narrated as live Antigravity work or final trace evidence.
- Scenario-engine evidence belongs in `evidence/demo/phase2_scenario_engine_evidence.md` and must not be confused with final Antigravity traces.

Current verification:

```powershell
npm run scenario:test
npm run scenario:typecheck
npm run scenario:build
```

`npm run scenario:test` recurses into nested engine tests under `src/__tests__/engine/`.
