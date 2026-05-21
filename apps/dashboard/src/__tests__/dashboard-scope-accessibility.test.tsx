import { renderToStaticMarkup } from "react-dom/server";
import { DashboardProductSurface } from "../components/shell/DashboardShellClient.js";
import {
  advancedApiState,
  assert,
  assertExcludes,
  forbiddenProductStrings,
  initialApiState
} from "./dashboard-test-helpers.js";

const markup = renderToStaticMarkup(
  <DashboardProductSurface
    activeViewId="operations"
    apiBaseUrl="http://127.0.0.1:4100"
    connectionStatus="online"
    currentState={advancedApiState()}
    previousState={initialApiState()}
    isBusy={false}
    lastActionLabel="Next signal"
    onAdvance={() => undefined}
    onAskGemini={() => undefined}
    onReset={() => undefined}
    onSelectView={() => undefined}
  />
);

assert((markup.match(/role="tab"/g) ?? []).length === 3, "dashboard renders exactly three primary tabs");
assert(markup.includes('aria-label="Operations view"'), "operations view has a landmark label");
assert(markup.includes('aria-label="Dashboard primary views"'), "tabs have an accessible label");
assert(markup.includes('aria-label="Scenario controls"'), "scenario controls have an accessible label");

for (const forbiddenScope of ["Citywide", "Create incident", "Admin settings", "All-hazards", "Send alert"]) {
  assertExcludes(markup, forbiddenScope, `dashboard excludes forbidden scope text ${forbiddenScope}`);
}

for (const forbidden of forbiddenProductStrings) {
  assertExcludes(markup, forbidden, `dashboard excludes forbidden product jargon ${forbidden}`);
}
