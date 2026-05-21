import type { PrefixedId } from "@drainguard/contracts";
import { canonicalScenarioStepIds } from "./scenario-steps.js";

export interface CanonicalScenarioRun {
  readonly id: PrefixedId<"scenarioRun">;
  readonly title: string;
  readonly description: string;
  readonly startedAt: string;
  readonly locationScope: string;
  readonly syntheticDataLabel: string;
  readonly primaryIncidentIds: readonly PrefixedId<"incident">[];
  readonly stepIds: readonly PrefixedId<"scenarioStep">[];
  readonly synthetic: true;
}

export const canonicalScenarioRun = {
  id: "sr_dg_demo_001",
  title: "DrainGuard CIRO canonical demo run",
  description:
    "Static synthetic fixture run for G-10 water accumulation with competing flood and water-main hypotheses plus a separate synthetic heat emergency.",
  startedAt: "2026-05-17T09:00:00Z",
  locationScope: "Islamabad G-10 plus anonymized synthetic heat zone",
  syntheticDataLabel: "Synthetic demo data",
  primaryIncidentIds: ["inc_g10_water_001", "inc_heat_zone_h_001"],
  stepIds: canonicalScenarioStepIds,
  synthetic: true
} as const satisfies CanonicalScenarioRun;
