# DrainGuard CIRO

DrainGuard CIRO is a mobile-first crisis intelligence and response orchestrator for the #AISeekho 2026 Google Antigravity Hackathon, Challenge 3: Crisis Intelligence and Response Orchestrator. It demonstrates one bounded synthetic scenario: Islamabad G-10 water accumulation with competing `urban_flood` and `water_main_burst` hypotheses, a simultaneous synthetic heat emergency, constrained resource allocation, staged public alert drafts, field verification through mobile, recovery, degraded-mode fallback, and evidence-backed outcome comparison.

This README is the judge-facing entry point for the Phase 8 documentation foundation. It links only to artifacts that exist or to rows explicitly marked pending or blocked.

## Current Evidence Status

| Area | Status | Evidence |
| --- | --- | --- |
| Dashboard prototype | Ready for rendered web evidence | `evidence/demo/phase5_dashboard_evidence.md`, `evidence/screenshots/phase5_dashboard_*.png`, `evidence/screenshots/phase6_dashboard_*.png` |
| Mobile Expo web runtime | Verified on web only | `apps/mobile/README.md`, `evidence/screenshots/phase6_mobile_replan_outcome_summary.png` |
| Native mobile / Expo Go / Android / iOS | Pending | No real native-device capture exists yet |
| Gemini provenance for Phase 6 interpretation | Ready as captured provenance | `evidence/traces/phase7_gemini_provenance_capture_20260519T171412Z.json` |
| Final full Antigravity trace export | Pending | `evidence/traces/antigravity_trace_sr_dg_demo_001.json` does not exist |
| Final demo video | Pending | No `.mp4`, `.mov`, `.webm`, `.mkv`, or `.avi` recording exists under `evidence/` or `docs/` |
| Antigravity usage recording | Pending and still treated as required | No source-backed final-form exception exists in the repo or user-provided context |
| Final submission form/source | Not available in repo | No organizer form/link was provided in this workspace |

## Challenge Alignment

DrainGuard CIRO aligns with CIRO by fusing five practical signal streams, classifying uncertain crisis hypotheses, estimating severity and likely evolution, comparing resource plans, drafting stakeholder/public messages, simulating actions, recovering from an initial flood framing after field verification, and handling stale traffic data through degraded-mode fallback.

The judging story is intentionally narrow: it is not a citywide emergency platform. It is a reliable, evidence-rich prototype for one crisis timeline that shows observe, reason, decide, act, evaluate, and adapt behavior.

## Setup And Run Commands

The workspace uses npm workspaces with Node.js `>=20`. Install dependencies with:

```powershell
npm install
```

Available root scripts from `package.json`:

```powershell
npm run agents:test
npm run agents:typecheck
npm run agents:build
npm run api:test
npm run api:typecheck
npm run api:build
npm run api:dev
npm run dashboard:test
npm run dashboard:typecheck
npm run dashboard:build
npm run dashboard:dev
npm run mobile:test
npm run mobile:typecheck
npm run mobile:build
npm run contracts:test
npm run scenario:test
```

Local command API server:

```powershell
$env:DRAINGUARD_API_HOST="127.0.0.1"
$env:DRAINGUARD_API_PORT="4100"
npm run api:dev
```

For a physical Android device on the same Wi-Fi network, bind the API to the laptop LAN interface:

```powershell
$env:DRAINGUARD_API_HOST="0.0.0.0"
npm run api:dev
```

Find the laptop LAN IP on Windows:

```powershell
ipconfig
```

Then enter this in the mobile app connection setting:

```text
http://<laptop-ip>:4100
```

Optional Gemini reasoning for `POST /agent/reason` uses `GOOGLE_API_KEY` from the API server environment only. Do not put the key in dashboard, mobile, committed files, logs, screenshots, or fixtures. Without the key, the endpoint returns a clearly labeled `source: "local_fallback"` result.

Dashboard local server:

```powershell
npm run dev --workspace @drainguard/dashboard -- -H 127.0.0.1 -p 3030
```

Mobile Expo web server:

```powershell
npm run web --workspace @drainguard/mobile -- --host localhost --port 19006
```

Android APK preview build from `apps/mobile`:

```powershell
npx eas build -p android --profile preview-apk
```

If EAS requires an account, the APK build is `blocked_needs_user_action`: create or log in to an Expo account, run `npx eas login`, then rerun `npx eas build -p android --profile preview-apk`. Expo web has been verified on `localhost:19006`. Native-device, Expo Go, Android, and iOS runs are not verified unless a real build or device capture is reported.

## Tools, APIs, And Local Dependencies

- `@drainguard/mobile`: Expo React Native responder app, verified through Expo web.
- `@drainguard/dashboard`: React/Next.js bounded operations dashboard.
- `@drainguard/api`: local command server on `127.0.0.1:4100` for shared scenario state, mobile verification recovery, and optional Gemini reasoning.
- `@drainguard/contracts`: shared TypeScript contracts and validators.
- `@drainguard/scenario`: deterministic scenario fixtures, selectors, mock streams, and playback helpers.
- `@drainguard/agents`: six-role orchestration boundary, trace policy, outcome builders, simulation/baseline ownership helpers, and evidence-feed selectors.
- Google Gemini / Antigravity evidence: captured Phase 6 interpretation provenance exists for one remediation artifact; final full scenario trace export is pending.
- Live APIs: no live API is required for the primary demo. Optional real weather remains auxiliary only.

## Architecture

The architecture is scenario-run centered:

1. Deterministic scenario engine emits synthetic signals and step events.
2. Shared contracts keep mobile, dashboard, agents, traces, actions, simulation, and baseline objects aligned.
3. Agent orchestration owns interpretation, trade-off explanations, recovery reasoning, degraded-mode interpretation, and trace policy.
4. Deterministic helpers own metric arithmetic and scenario playback, not LLM reasoning.
5. Mobile can write only responder status updates and field verification reports.
6. Dashboard can write only demo controls and simulated alert approvals.
7. All real-world authority is out of scope: no real alerts, dispatch, social scraping, or personal data.

See `docs/submission/architecture-summary.md` for the compact submission summary and `planning/supporting/architecture.md` for the planning source of truth.

## Data Schemas

The shared data model uses stable scenario ids, object refs, and decision-support scores. Key objects include `Signal`, `SignalCluster`, `Incident`, `CrisisClassification`, `SeverityAssessment`, `AllocationPlan`, `FieldVerificationTask`, `FieldVerificationReport`, `SimulationResult`, `BaselineComparison`, `DataQualityStatus`, `AgentRun`, `AgentOutput`, `AgentTraceEvent`, and `ActionLedgerEntry`.

Confidence bands are `possible` 0-49, `probable` 50-74, `likely` 75-89, and `confirmed` 90-100. Severity is separate from confidence. Public alerts are always simulated drafts with human approval.

See `docs/submission/data-schema-summary.md` and `planning/supporting/data_contracts.md`.

## Antigravity And Gemini Evidence

The six locked agent roles are Signal Fusion, Classification and Confidence, Severity and Evolution, Resource Allocation, Communication and Alert Sequencing, and Verification/Recovery/Robustness.

Captured Gemini provenance is available for Phase 6 interpretation ownership at:

- `evidence/traces/phase7_gemini_provenance_capture_20260519T171412Z.json`

That artifact contains four complete, parseable Gemini calls for simulation assumption review, baseline fairness interpretation, recovery interpretation, and degraded-mode interpretation. It is real captured Gemini provenance, but it is not the final full scenario trace export. Older Gemini attempt files are audit-trail-only because they are missing credentials, blocked, quota-limited, or partial/truncated.

Deterministic helpers remain the owners of metric arithmetic. They must not be narrated as LLM reasoning.

See `docs/submission/antigravity-evidence.md` and `evidence/traces/trace_index.md`.

## Demo Flow

Target runtime from the plan is 4:40, acceptable range 3:45 to 4:55:

1. Open on the mobile responder app with `Synthetic demo data`.
2. Show G-10 water reports, rainfall, traffic, and initial probable flood hypothesis.
3. Introduce the synthetic heat emergency as a competing resource demand.
4. Compare candidate allocations and show staged public alert drafts.
5. Use mobile verification as the causal hinge: accepted report `vr_g10_water_001`.
6. Show recovery: water-main confidence rises, flood alert is corrected, utility is escalated, rescue is released/reassigned, heat support is preserved.
7. Show stale traffic fallback.
8. Close with before/after simulation, same-input baseline, and trace evidence.

Final demo video and Antigravity usage recording remain pending.

## Baseline And Robustness

Baseline comparison is same-input and uses the same synthetic signals, resource pool, zones, metric definitions, stale-traffic context, and mobile field verification signal. The 45-minute manual-review correction delay is an assumed synthetic scenario delay, not a measured real-world claim.

Rendered evidence exists for:

- before/after simulation: `evidence/screenshots/phase6_dashboard_simulation_before_after.png`
- baseline comparison: `evidence/screenshots/phase6_dashboard_baseline_comparison.png`
- recovery: `evidence/screenshots/phase6_dashboard_recovery_outcome.png`
- degraded mode: `evidence/screenshots/phase6_dashboard_degraded_mode_proof.png`
- duplicate signal robustness: `evidence/screenshots/phase6_dashboard_duplicate_signal_proof.png`
- low-location-confidence robustness: `evidence/screenshots/phase6_dashboard_low_location_confidence_proof.png`

Rate-limit fallback is represented only as planned/test-only blocked-state evidence and is not final proof of a real API failure.

## Privacy And Safety

All scenario data is synthetic unless optional real weather is explicitly labeled auxiliary. DrainGuard CIRO does not scrape social media, collect personal data, store real names or phone numbers, identify exact homes, send public alerts, dispatch emergency resources, or provide production authority.

Required labels:

- `Synthetic demo data`
- `Scenario estimates`
- `Same synthetic inputs`
- `Simulated draft, not sent`
- `Human approval required`
- `Traffic feed stale. Using cached traffic plus field reports.`

## Cost, Latency, And Scalability

Measured from the captured Gemini provenance artifact only:

| Item | Value | Label |
| --- | ---: | --- |
| Gemini interpretation calls | 4 | measured from `20260519T171412Z` artifact |
| Total Gemini tokens across four calls | 849 | measured from usage metadata |
| Per-call latency range | 1159-2556 ms | measured from artifact |
| Optional live API calls in primary demo | 0 | design assumption for deterministic demo |
| Final full demo cost | Not measured | pending final trace/demo run |
| 10x/100x scaling | Architectural note only | not load-tested |

Known bottlenecks are evidence capture and trace packaging, not production-scale throughput. This prototype is designed for a hackathon demo, not operational deployment.

## Evidence Package Links

- Submission architecture summary: `docs/submission/architecture-summary.md`
- Submission data schema summary: `docs/submission/data-schema-summary.md`
- Antigravity evidence summary: `docs/submission/antigravity-evidence.md`
- Trace index: `evidence/traces/trace_index.md`
- Screenshot index: `evidence/screenshots/screenshot_index.md`
- Submission package manifest foundation: `evidence/demo/submission_package_manifest.md`
- Phase 6 evidence manifest: `evidence/demo/phase6_simulation_baseline_evidence.md`
- Final Phase 7 re-audit: `audit_phase7_execution_final_reaudit.md`
- Re-audit remediation note: `remediation_phase7_execution_final_reaudit.md`

## Limitations

- Final demo video does not exist yet.
- Separate Antigravity usage recording does not exist yet and remains required unless a source-backed final-form exception is provided.
- Final full scenario trace export does not exist yet.
- Native-device, Expo Go, Android, and iOS evidence is unverified.
- The project uses synthetic estimates and deterministic scenario helpers; metric values are not scientific predictions.
- DrainGuard CIRO is scenario-bounded and intentionally excludes citywide operations, authentication, production dispatch, real alert sending, real social scraping, personal data, payments, and extra crisis modules.

## Final Submission Status

This repository now has the Phase 8 Agent A documentation and evidence-package foundation for P7-T01 through P7-T08. It is not a complete final submission package yet.

Carry-forward for the next Phase 8 agent: produce or record the final demo video, Antigravity usage recording, final full trace export if available, final prototype evidence, final checklist, and any final-form/source requirements without changing product scope or fabricating evidence.
