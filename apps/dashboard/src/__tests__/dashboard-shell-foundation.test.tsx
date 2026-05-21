import { renderToStaticMarkup } from "react-dom/server";
import {
  ConnectionPanel,
  DashboardProductSurface
} from "../components/shell/DashboardShellClient.js";
import { DashboardViewTabs } from "../components/shell/DashboardViewTabs.js";
import { ScenarioControlBar } from "../components/shell/ScenarioControlBar.js";
import { DASHBOARD_PRIMARY_VIEWS } from "../lib/view-model/dashboard-view-model-adapter.js";
import {
  assert,
  assertEqual,
  assertExcludes,
  assertIncludes,
  forbiddenProductStrings,
  initialApiState,
  recoveryApiState
} from "./dashboard-test-helpers.js";

const surfaceMarkup = renderToStaticMarkup(
  <DashboardProductSurface
    activeViewId="operations"
    apiBaseUrl="http://127.0.0.1:4100"
    connectionStatus="online"
    currentState={recoveryApiState()}
    previousState={initialApiState()}
    isBusy={false}
    lastActionLabel="Next signal"
    onAdvance={() => undefined}
    onAskGemini={() => undefined}
    onReset={() => undefined}
    onSelectView={() => undefined}
  />
);

for (const label of ["Operations", "Decisions", "Evidence"]) {
  assertIncludes(surfaceMarkup, label, `dashboard shell renders ${label} tab`);
}
assertIncludes(surfaceMarkup, "Scenario data. No real alerts are sent.", "dashboard renders the single safety disclosure");
assertIncludes(surfaceMarkup, "Reset scenario", "dashboard exposes reset control");
assertIncludes(surfaceMarkup, "Next signal", "dashboard exposes next-signal control");
assertIncludes(surfaceMarkup, "Ask Gemini", "dashboard exposes Gemini control");
assertIncludes(surfaceMarkup, "G-10 water accumulation", "dashboard renders backend incident state");
assertIncludes(surfaceMarkup, "88%", "dashboard renders large backend confidence percentages");
assertIncludes(surfaceMarkup, "Water-main", "dashboard renders water-main state");
assertIncludes(surfaceMarkup, "Local fallback used because GOOGLE_API_KEY is not set.", "dashboard renders honest Gemini fallback");

for (const forbidden of forbiddenProductStrings) {
  assertExcludes(surfaceMarkup, forbidden, `product surface excludes forbidden visible text ${forbidden}`);
}

const tabsMarkup = renderToStaticMarkup(
  <DashboardViewTabs activeViewId="operations" views={DASHBOARD_PRIMARY_VIEWS} onSelectView={() => undefined} />
);
assert(tabsMarkup.includes('role="tablist"'), "view tabs expose tablist role");
assertEqual((tabsMarkup.match(/role="tab"/g) ?? []).length, 3, "view tabs expose exactly three tab controls");

const controlsMarkup = renderToStaticMarkup(
  <ScenarioControlBar
    apiBaseUrl="http://127.0.0.1:4100"
    connectionStatus="online"
    currentState={initialApiState()}
    isBusy={false}
    onAdvance={() => undefined}
    onAskGemini={() => undefined}
    onReset={() => undefined}
  />
);
assertIncludes(controlsMarkup, "Next signal", "control bar uses a simple next-signal action");
assertIncludes(controlsMarkup, "Ask Gemini", "control bar uses a single Gemini action");
assertExcludes(controlsMarkup, "Trigger heat escalation", "control bar does not expose old static demo buttons");
assertExcludes(controlsMarkup, "Apply mobile verification", "control bar does not expose replay controls");

const offlineMarkup = renderToStaticMarkup(
  <ConnectionPanel
    apiBaseUrl="http://127.0.0.1:4100"
    connectionStatus="offline"
    errorMessage="fetch failed"
    onRetry={() => undefined}
  />
);
assertIncludes(offlineMarkup, "npm run api:dev", "offline panel shows exact API startup command");
assertIncludes(offlineMarkup, "http://127.0.0.1:4100", "offline panel shows target API URL");
