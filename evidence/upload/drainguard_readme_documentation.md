# DrainGuard CIRO Submission Links And Upload Guide

Project: DrainGuard CIRO

## Project Overview
DrainGuard CIRO is a mobile-first crisis intelligence and response prototype for the AISeekho 2026 challenge. It uses synthetic G-10 water-incident and heat-emergency signals to show how an AI-supported command workflow preserves uncertainty, coordinates constrained resources, drafts safe alerts, and waits for mobile field verification before changing the plan. The responder app is the causal center: accepted field verification changes the incident from likely urban flood to confirmed water-main burst, while the dashboard shows operations, decisions, evidence, simulation, baseline comparison, and degraded-mode fallback.

## Important Demo Honesty
- Synthetic demo data only.
- No real alerts are sent.
- No real dispatch occurs.
- The dashboard and responder share a deterministic scenario model; live backend sync is future production work.
- In the demo, the dashboard control applies the accepted mobile verification step so judges can see the replan.

## Local Run Commands
Dashboard:
```powershell
npm run dev --workspace @drainguard/dashboard -- -H 127.0.0.1 -p 3030
```
Open: http://127.0.0.1:3030/

Mobile responder web:
```powershell
npm run web --workspace @drainguard/mobile -- --host localhost --port 19006
```
Open: http://localhost:19006/

## Architecture Summary
- apps/mobile: Expo web responder app for assignments, verification, and replan outcome.
- apps/dashboard: Next dashboard with Operations, Decisions, and Evidence views.
- packages/contracts: typed scenario contracts.
- packages/scenario: deterministic signals, classifications, resources, alerts, and scenario engine.
- packages/agents: simulation, baseline, recovery, degraded-mode helpers, and Gemini provenance capture artifacts.

## Mock / Real APIs
- Scenario inputs are synthetic/mock fixtures.
- Gemini API was used for captured interpretation provenance in evidence/traces.
- No real public alert, real dispatch, social scraping, or city API is used.

## Files Included For Submission
- drainguard_main_demo.mp4: main workflow demo.
- drainguard_antigravity_usage_OVER_10MB.mp4: Antigravity usage video, but currently over the 10 MB form limit.
- drainguard_antigravity_traces_logs.zip: implementation plans, tasks, and walkthroughs for Antigravity trace/log upload.
- drainguard_readme_documentation.md: this documentation file.
