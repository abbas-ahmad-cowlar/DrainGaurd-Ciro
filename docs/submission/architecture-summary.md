# DrainGuard CIRO Architecture Summary

This is the judge-facing architecture summary for Phase 8 Agent A. The source of truth is `planning/supporting/architecture.md`.

## System Thesis

DrainGuard CIRO is a scenario-bounded crisis intelligence and response prototype. It proves one crisis story: noisy Islamabad G-10 water accumulation signals, flood versus water-main uncertainty, a simultaneous synthetic heat emergency, constrained resources, staged alert drafts, mobile verification, recovery, degraded mode, and baseline comparison.

The mobile responder app is the operational hinge. The dashboard explains the response, but the accepted mobile field verification is what triggers the strongest recovery state.

## Module Responsibilities

| Module | Responsibility | Current evidence status |
| --- | --- | --- |
| Scenario engine | Deterministic synthetic timeline, mock streams, playback, replay, step controls | Implemented in `@drainguard/scenario`; engine evidence manifest exists |
| Shared contracts | Stable schemas, ids, enums, score bands, validation, object refs | Implemented in `@drainguard/contracts` |
| Agent orchestration boundary | Six role ownership maps, trace policy, executor provenance, action-ledger linkage | Implemented in `@drainguard/agents`; final full trace export pending |
| Deterministic helpers | Metric arithmetic and fixture-backed outcome projections | Implemented for Phase 6 outcomes; not LLM reasoning |
| Mobile responder app | Assignment, incident detail, verification, status/report write boundary, replan summary | Expo web verified; native/device evidence pending |
| Operations dashboard | Scenario-bounded Operations, Decisions, Evidence views | Browser screenshots captured |
| Evidence logger/package | Trace, screenshot, demo, and manifest organization | This Phase 8 foundation adds indexes and submission summaries |

## Data Flow

```mermaid
flowchart LR
  A["Synthetic scenario events"] --> B["Normalized signals and fixtures"]
  B --> C["Agent orchestration boundary"]
  C --> D["Canonical scenario state"]
  D --> E["Mobile responder view models"]
  D --> F["Dashboard view models"]
  E --> G["ResponderStatusUpdate and FieldVerificationReport"]
  G --> C
  C --> H["Action ledger, traces, simulation, baseline"]
  H --> F
  H --> I["Evidence package"]
```

## State Ownership

- The scenario state is the canonical source for incidents, hypotheses, resources, alerts, messages, verification reports, data quality, simulation, baseline, traces, and action ledger entries.
- Mobile may write only responder status updates and field verification reports.
- Dashboard may write only demo controls and simulated alert approvals.
- Agent orchestration owns interpretation and decision provenance.
- Deterministic helpers own arithmetic, fixture playback, validation, and rendering inputs.

## Mobile And Dashboard Boundaries

Mobile is a responder pocket command app, not a citizen app or dashboard clone. It must show the assignment, why verification is needed, the structured report, and the concise replan result.

Dashboard is a scenario-bounded command view with exactly three primary surfaces: Operations, Decisions, and Evidence. It must not include citywide search, arbitrary incident creation, real dispatch, real alert sending, user management, or production authority workflows.

## Antigravity Provenance Boundary

Captured Gemini provenance exists for Phase 6 interpretation ownership at `evidence/traces/phase7_gemini_provenance_capture_20260519T171412Z.json`. That file supports simulation, baseline, recovery, and degraded-mode interpretation. It does not replace the missing final full scenario trace export.

Any final Antigravity claim must point to a real live/captured trace artifact or be marked pending/blocked. Test-only orchestration and deterministic helper outputs are not final Antigravity evidence.

## Mocked, Real, Optional, Never Real

| Category | Items |
| --- | --- |
| Mocked/synthetic | Citizen/social reports, traffic, most weather, vulnerability, drain risk, resource inventory, utility report, field responder data, alerts, stakeholder messages |
| Real prototype behavior | Mobile web render flow, dashboard render flow, deterministic scenario playback, tests/typecheck/builds, captured Gemini provenance artifact |
| Optional | Real weather as auxiliary context only |
| Never real | Emergency dispatch, public alert delivery, social scraping, personal data, exact homes, production authority |

## Current Architecture Limitations

- Final full trace export is pending.
- Native-device, Expo Go, Android, and iOS evidence is pending.
- Final demo and usage recordings are pending.
- The prototype is scenario-bounded and not designed or claimed as production infrastructure.
