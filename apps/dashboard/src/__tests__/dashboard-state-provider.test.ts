import {
  DASHBOARD_PRIMARY_VIEW_IDS,
  createInitialDashboardUiState,
  dashboardUiReducer,
  isDashboardPrimaryViewId
} from "../lib/state/dashboard-state-provider.js";
import { assert, assertEqual } from "./dashboard-test-helpers.js";

const initial = createInitialDashboardUiState();

assertEqual(initial.activeViewId, "operations", "dashboard UI starts on Operations");
assertEqual(initial.connectionStatus, "loading", "dashboard fetches API state on load");
assertEqual(initial.currentState, null, "dashboard does not seed product state from local fixtures");

const decisions = dashboardUiReducer(initial, { type: "select_view", viewId: "decisions" });
assertEqual(decisions.activeViewId, "decisions", "dashboard can switch to Decisions");

const evidence = dashboardUiReducer(decisions, { type: "select_view", viewId: "evidence" });
assertEqual(evidence.activeViewId, "evidence", "dashboard can switch to Evidence");

assertEqual(DASHBOARD_PRIMARY_VIEW_IDS.length, 3, "dashboard keeps exactly three primary views");
for (const id of ["operations", "decisions", "evidence"]) {
  assert(isDashboardPrimaryViewId(id), `${id} is a primary view id`);
}

for (const id of ["admin", "citywide", "settings", "dispatch"]) {
  assert(!isDashboardPrimaryViewId(id), `${id} is outside the dashboard primary view boundary`);
}
