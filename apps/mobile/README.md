# Mobile Responder App

Connected mobile responder implementation for DrainGuard CIRO, produced from the active mobile rescue scope.

The mobile app is central to the demo story. It is a responder pocket command app, not a citizen app, dashboard clone, or public alert console. The current implementation is a connected Expo React Native app that reads the local DrainGuard API, submits field verification to `/mobile/verification`, and can be prepared for an Android APK build with EAS. Native-device install/run evidence is still unverified until a real APK build and device check exists.

## Setup

From the repository root:

```powershell
npm run mobile:test
npm run mobile:typecheck
npm run mobile:build
```

Mobile web start command:

```powershell
npm run web --workspace @drainguard/mobile -- --host localhost --port 19006
```

Start the local command API for web development:

```powershell
npm run api:dev
```

For an Android phone on the same Wi-Fi network, the phone cannot use the laptop's `127.0.0.1`. Start the API on the LAN interface:

```powershell
$env:DRAINGUARD_API_HOST="0.0.0.0"
npm run api:dev
```

Find the laptop LAN IP on Windows:

```powershell
ipconfig
```

Then enter this URL in the mobile app connection setting:

```text
http://<laptop-ip>:4100
```

The web/dev default is `http://127.0.0.1:4100`. Native-device, Expo Go, Android, and iOS rendering remain unverified until a real device or APK capture exists.

## Android APK Build

The Expo config uses Android package id `com.drainguard.ciro`, and `eas.json` includes the `preview-apk` profile with Android `buildType: "apk"`.

From `apps/mobile`:

```powershell
$env:EAS_NO_VCS="1"
$env:EAS_PROJECT_ROOT="C:\Users\COWLAR\projects\MYSELF\Hakathon"
npx --yes eas-cli build -p android --profile preview-apk
```

This checkout's Git root may sit one directory above `Hakathon`. The two environment variables above keep EAS from archiving unrelated sibling projects while still uploading the mobile app and local workspace packages.

If EAS requires an account, this is `blocked_needs_user_action`:

1. Create or log in to an Expo account.
2. Run `npx eas login`.
3. Rerun the APK build command above.

Do not claim an APK exists until EAS returns a real build link or local artifact path.

## Mobile Flow

Implemented as connected screens plus testable view models:

- First launch shows a lightweight local responder sign-in if no identity is set.
- Assignment feed reads `/state` and shows connection status, active incident context, and a clear primary action.
- Before the utility clue, the feed shows general monitoring duty.
- After the utility clue, the feed shows `Verify G-10 water source`.
- After submitted verification, the feed and result screen show `Response plan updated`.
- Incident detail shows G-10 water context, primary hypothesis, flood and water-main confidence meters, heat context, and assigned resources.
- Heat emergency appears as compact resource-pressure context, not a separate mobile product.
- Verification form collects water depth, visible pipe leakage, road blockage, location confidence, responder confidence, and short notes.
- Submit calls the local API `POST /mobile/verification`.
- Replan result shows flood confidence down, water-main confidence up, utility repair escalated, rescue released or on standby, and alert corrected.
- Pending, failed, low-confidence, incomplete, contradictory, unable, delayed, and needs-follow-up states do not show accepted recovery.
- Supporting panels cover message review, resource assignments, stale-traffic degraded-mode notice, evidence/action refs, water-main recovery summary, and operational empty/loading/error/sync states.
- The stale-traffic degraded notice shows cached traffic plus field reports, source quality, confidence impact, trace/action refs, and captured Phase 6 Gemini provenance context only when the assignment step is affected by `step_009_traffic_stale`.

## Safety Labels

Required labels are present in render models and accessibility labels:

- `Scenario data. No real alerts sent.`
- `Simulated draft, not sent`
- `Human approval required`
- `Gemini interpretation captured; mobile web screenshot captured; native-device evidence and final trace export remain pending.`

Public alert and stakeholder message screens are previews for responder awareness. They expose no send, approval, or real dispatch controls.

Captured Gemini provenance is available for Phase 6 interpretation at `evidence/traces/phase7_gemini_provenance_capture_20260519T171412Z.json`. The mobile web replan screenshot is visual evidence for the rendered web route only; mobile trace/evidence refs must not be narrated as final live native/device evidence.

## Evidence

Phase 4 mobile closeout manifest:

- `evidence/demo/phase4_mobile_responder_evidence.md`

Screenshot status:

- A real mobile web replan outcome screenshot was captured at `evidence/screenshots/phase6_mobile_replan_outcome_summary.png` from `http://localhost:19006/replan/task_verify_g10_water_001`.
- Capture metadata: `390 x 3200`; SHA-256 `f863975f0c47449755655a932c9bba0bd5e5b8df60ddd68e586b5ea119da1736`.
- Native-device, Expo Go, Android, and iOS screenshots were not captured.

Phase 6 Agent C rendered outcome status:

- `apps/mobile/src/__tests__/post-submit-outcome-summary.test.ts` covers the concise accepted-report summary.
- `apps/mobile/src/__tests__/mobile-degraded-outcome-notice.test.ts` covers stale-traffic fallback copy and confirms non-stale steps do not show the stale fallback as active.
- Mobile web browser/viewport verification is available for the Expo web runtime; native-device verification, final demo video, and final submission package remain later-phase work.

Later phases still own native/device mobile captures, final demo video, final prototype proof, and final submission package.
