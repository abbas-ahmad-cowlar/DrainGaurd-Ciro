import { renderToStaticMarkup } from "react-dom/server";
import { DecisionsView } from "../components/decisions/DecisionsView.js";
import {
  advancedApiState,
  assertExcludes,
  assertIncludes,
  forbiddenProductStrings,
  recoveryApiState
} from "./dashboard-test-helpers.js";

const advancedMarkup = renderToStaticMarkup(<DecisionsView currentState={advancedApiState()} />);
assertIncludes(advancedMarkup, "Selected response plan", "decisions shows the selected response plan");
assertIncludes(advancedMarkup, "Balanced split response", "decisions names the active plan");
assertIncludes(advancedMarkup, "Resource trade-off", "decisions shows resource trade-off");
assertIncludes(advancedMarkup, "G-10 staged water advisory", "decisions shows the alert draft");
assertIncludes(advancedMarkup, "Simulated draft, not sent", "decisions keeps alert draft safe");

const recoveryMarkup = renderToStaticMarkup(<DecisionsView currentState={recoveryApiState()} />);
assertIncludes(recoveryMarkup, "Recovery plan", "decisions switches to recovery plan after API state changes");
assertIncludes(recoveryMarkup, "Utility repair primary", "decisions shows utility trade-off after recovery");
assertIncludes(recoveryMarkup, "Gemini recommends", "decisions shows Gemini recommendation section");
assertIncludes(recoveryMarkup, "Local fallback used because GOOGLE_API_KEY is not set.", "decisions is honest when Gemini falls back");

for (const forbidden of forbiddenProductStrings) {
  assertExcludes(recoveryMarkup, forbidden, `decisions excludes forbidden visible text ${forbidden}`);
}
