# Operations Dashboard

DrainGuard CIRO dashboard is a scenario-bounded crisis command surface for the Islamabad G-10 water incident and the nearby synthetic heat-risk zone. It is API-backed and uses the local DrainGuard backend as the product state source.

## Run Locally

Start the API first:

```powershell
npm run api:dev
```

Start the dashboard:

```powershell
npm run dashboard:dev -- -H 127.0.0.1 -p 3030
```

Open `http://127.0.0.1:3030`.

The dashboard defaults to `http://127.0.0.1:4100`. Override with:

```powershell
$env:NEXT_PUBLIC_DRAINGUARD_API_URL="http://127.0.0.1:4100"
```

## Product Surface

- Operations: active signals, incident state, confidence movement, assignments, alert draft status, and latest reasoning.
- Decisions: selected plan, resource trade-off, alert draft, stakeholder drafts, and Gemini recommendation.
- Evidence: same-input baseline comparison, before/after metrics, and a short event timeline.

The visible dashboard safety disclosure is: `Scenario data. No real alerts are sent.`

## Controls

- `Reset scenario` calls `POST /scenario/reset`.
- `Next signal` calls `POST /scenario/advance`.
- `Ask Gemini` calls `POST /agent/reason` and renders the returned structured result.

If the API is offline, the dashboard shows a compact connection panel with `npm run api:dev`.

## Guardrails

- Keep exactly three primary views: Operations, Decisions, Evidence.
- Keep dashboard scope limited to the selected DrainGuard scenario.
- Do not add real dispatch, real public alert sending, real social scraping, citywide search, arbitrary incident creation, or admin settings.
- Public alert content remains a simulated draft for human review.

## Checks

```powershell
npm run dashboard:test
npm run dashboard:typecheck
npm run dashboard:build
```
