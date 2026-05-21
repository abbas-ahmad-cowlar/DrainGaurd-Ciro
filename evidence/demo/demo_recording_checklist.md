# DrainGuard CIRO Recording Checklist

Phase 8 Agent B artifact for P7-T14.

Status: recordings not captured in this slice.

Reason: P7-T14 depends on P7-T23 final pre-record rehearsal/fallback readiness, which is outside Agent B's assigned task range and has not been completed. No real final demo video path, Antigravity usage recording path, or outside-repo upload path exists yet.

## Main Demo Recording Requirement

| Requirement | Current status |
| --- | --- |
| Runtime 3:45 to 4:55 | Pending final recording |
| Starts on mobile responder app | Scripted and screenshot-backed |
| Shows multi-source signal fusion | Scripted and dashboard-backed |
| Shows heat resource trade-off | Scripted and screenshot-backed |
| Shows candidate allocation | Scripted and screenshot-backed |
| Shows staged alert draft with simulated label | Scripted and screenshot-backed |
| Shows mobile verification as causal hinge | Scripted and mobile-web screenshot-backed |
| Shows recovery/reclassification | Scripted and screenshot-backed |
| Shows degraded traffic fallback | Scripted and screenshot-backed |
| Shows baseline and trace evidence | Scripted and screenshot-backed |
| Recording file | Pending |

Suggested filename once captured: `DrainGuard_CIRO_main_demo_20260520.mp4`.

## Antigravity Usage Recording Requirement

| Requirement | Current status |
| --- | --- |
| Runtime 2:00 to 3:00 | Pending final recording |
| Shows six agent roles | Scripted |
| Shows captured Gemini provenance | Scripted and evidence-backed |
| Shows response ids and trace index | Scripted and evidence-backed |
| Separates deterministic helpers from LLM reasoning | Scripted |
| States final full trace export pending if still missing | Scripted |
| Recording file | Pending |

Suggested filename once captured: `DrainGuard_CIRO_antigravity_usage_20260520.mp4`.

## Blocker Notes

- The Playwright CLI can capture silent browser video, but the final hackathon demo needs a narrated screen recording. Do not mark a silent browser capture as the final demo video unless the user explicitly accepts it as the submission recording.
- No final submission form/source is available, so the separate Antigravity usage recording remains required.
- If recordings are saved outside the repo, update `evidence/demo/submission_package_manifest.md` with exact outside path, filename, duration, byte size, hash if available, and playback result.
- Do not claim final demo video or Antigravity usage recording evidence until a real file/path exists and playback has been checked.
