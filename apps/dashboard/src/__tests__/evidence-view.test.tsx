import { renderToStaticMarkup } from "react-dom/server";
import { EvidenceView } from "../components/evidence/EvidenceView.js";
import {
  advancedApiState,
  assertExcludes,
  assertIncludes,
  forbiddenProductStrings,
  initialApiState,
  recoveryApiState
} from "./dashboard-test-helpers.js";

const evidenceMarkup = renderToStaticMarkup(
  <EvidenceView currentState={recoveryApiState()} previousState={advancedApiState()} />
);

assertIncludes(evidenceMarkup, "Same-input baseline comparison", "evidence shows same-input baseline");
assertIncludes(evidenceMarkup, "Before/after metrics", "evidence shows before-after metrics");
assertIncludes(evidenceMarkup, "Short event timeline", "evidence shows concise timeline");
assertIncludes(evidenceMarkup, "Rule baseline", "evidence compares the baseline");
assertIncludes(evidenceMarkup, "DrainGuard CIRO", "evidence compares the agentic response");
assertIncludes(evidenceMarkup, "Flood confidence", "evidence includes before-after confidence metrics");
assertIncludes(evidenceMarkup, "24%", "evidence shows current flood confidence after recovery");
assertIncludes(evidenceMarkup, "88%", "evidence shows current water-main confidence after recovery");

const initialEvidenceMarkup = renderToStaticMarkup(
  <EvidenceView currentState={initialApiState()} previousState={null} />
);
assertIncludes(initialEvidenceMarkup, "same synthetic signals", "baseline copy is short and fair");
assertExcludes(initialEvidenceMarkup, "raw trace", "evidence does not render raw trace dumps");

for (const forbidden of forbiddenProductStrings) {
  assertExcludes(evidenceMarkup, forbidden, `evidence excludes forbidden visible text ${forbidden}`);
}
