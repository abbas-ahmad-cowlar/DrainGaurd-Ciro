import { DASHBOARD_PRIMARY_VIEWS } from "../lib/view-model/dashboard-view-model-adapter.js";
import { assert, assertEqual } from "./dashboard-test-helpers.js";

assertEqual(DASHBOARD_PRIMARY_VIEWS.length, 3, "dashboard view model exposes exactly three primary views");
assertEqual(DASHBOARD_PRIMARY_VIEWS[0]?.label, "Operations", "first view answers operational state");
assertEqual(DASHBOARD_PRIMARY_VIEWS[1]?.label, "Decisions", "second view answers response decisions");
assertEqual(DASHBOARD_PRIMARY_VIEWS[2]?.label, "Evidence", "third view answers concise proof");

for (const view of DASHBOARD_PRIMARY_VIEWS) {
  assert(!view.label.toLowerCase().includes("admin"), `${view.id} does not broaden into admin UI`);
  assert(!view.purpose.toLowerCase().includes("citywide"), `${view.id} stays scenario bounded`);
}
