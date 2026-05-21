import { renderToStaticMarkup } from "react-dom/server";
import { OperationsView } from "../components/operations/OperationsView.js";
import {
  advancedApiState,
  assertExcludes,
  assertIncludes,
  forbiddenProductStrings,
  initialApiState,
  recoveryApiState
} from "./dashboard-test-helpers.js";

const initialMarkup = renderToStaticMarkup(<OperationsView currentState={initialApiState()} previousState={null} />);
assertIncludes(initialMarkup, "Current incident state", "operations shows current incident state card");
assertIncludes(initialMarkup, "Signals arrived", "operations shows incoming signal card");
assertIncludes(initialMarkup, "38%", "operations renders large flood confidence");
assertIncludes(initialMarkup, "No resource assignments yet", "operations explains pending resources before allocation");

const advancedMarkup = renderToStaticMarkup(
  <OperationsView currentState={advancedApiState()} previousState={initialApiState()} />
);
assertIncludes(advancedMarkup, "Heat emergency in Zone H", "operations shows the active heat incident");
assertIncludes(advancedMarkup, "72%", "operations shows changed flood confidence");
assertIncludes(advancedMarkup, "+34", "operations shows a visible confidence delta");
assertIncludes(advancedMarkup, "water/cooling support", "operations shows resource assignments in plain language");

const recoveryMarkup = renderToStaticMarkup(
  <OperationsView currentState={recoveryApiState()} previousState={advancedApiState()} />
);
assertIncludes(recoveryMarkup, "Water-main", "recovery state makes water-main crisis active");
assertIncludes(recoveryMarkup, "88%", "recovery state makes water-main confidence visually prominent");
assertIncludes(recoveryMarkup, "-48", "recovery state shows flood confidence falling");
assertIncludes(recoveryMarkup, "+56", "recovery state shows water-main confidence rising");
assertIncludes(recoveryMarkup, "Latest Gemini reasoning", "operations shows the latest reasoning card");

for (const forbidden of forbiddenProductStrings) {
  assertExcludes(recoveryMarkup, forbidden, `operations excludes forbidden visible text ${forbidden}`);
}
