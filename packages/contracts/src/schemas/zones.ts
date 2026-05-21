import { SeverityLevelSchema, type SeverityLevel } from "../enums.js";
import type { PrefixedId } from "../id-prefixes.js";
import { createEnumSchema, createObjectSchema } from "../schema.js";
import type { ValidationIssue } from "../schema.js";
import {
  addIssue,
  childPath,
  optionalId,
  optionalString,
  requireBooleanValue,
  requireEnum,
  requireId,
  requireIdArray,
  requireInteger,
  requireNumber,
  requireRecord,
  requireScore,
  requireString,
  requireStringArray,
  type MutableIssues
} from "../validation/object-validation.js";

export const ZONE_TYPES = ["water_incident", "heat_zone", "corridor", "utility_origin", "command_context", "low_risk"] as const;
export type ZoneType = (typeof ZONE_TYPES)[number];
export const ZoneTypeSchema = createEnumSchema("ZoneType", ZONE_TYPES);

export interface ApproximateLocation {
  readonly label: string;
  readonly lat?: number;
  readonly lng?: number;
  readonly shape?: string;
}

export interface Zone {
  readonly id: PrefixedId<"zone">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly label: string;
  readonly zoneType: ZoneType;
  readonly adjacentZoneIds: readonly PrefixedId<"zone">[];
  readonly approximateLocation: ApproximateLocation;
  readonly synthetic: true;
  readonly riskProfileId?: PrefixedId<"zoneRiskProfile">;
  readonly notes?: string;
}

export interface ZoneRiskProfile {
  readonly id: PrefixedId<"zoneRiskProfile">;
  readonly scenarioRunId: PrefixedId<"scenarioRun">;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly zoneId: PrefixedId<"zone">;
  readonly riskLevel: SeverityLevel;
  readonly roadCapacityScore: number;
  readonly affectedPopulationEstimate: number;
  readonly alertPriority: number;
  readonly corridorCriticalityScore: number;
  readonly vulnerabilityScore: number;
  readonly riskFactors: readonly string[];
  readonly synthetic: true;
}

const validateApproximateLocation = (record: Record<string, unknown>, path: string, issues: MutableIssues): void => {
  requireString(record, "label", path, issues);
  if ("lat" in record) {
    requireNumber(record, "lat", path, issues);
  }
  if ("lng" in record) {
    requireNumber(record, "lng", path, issues);
  }
  optionalString(record, "shape", path, issues);

  if (typeof record.label === "string" && /\b(house|home|flat|apartment)\s+\d+/i.test(record.label)) {
    addIssue(issues, childPath(path, "label"), "private_location_label", "approximateLocation must not identify exact private homes", record.label);
  }
};

export const ZoneSchema = createObjectSchema<Zone>("Zone", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "zone", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireString(record, "label", path, issues);
  requireEnum(record, "zoneType", ZoneTypeSchema, path, issues);
  requireIdArray(record, "adjacentZoneIds", "zone", path, issues);
  const approximateLocation = requireRecord(record, "approximateLocation", path, issues);
  if (approximateLocation) {
    validateApproximateLocation(approximateLocation, childPath(path, "approximateLocation"), issues);
  }
  requireBooleanValue(record, "synthetic", true, path, issues);
  optionalId(record, "riskProfileId", "zoneRiskProfile", path, issues);
  optionalString(record, "notes", path, issues);

  return issues;
});

export const ZoneRiskProfileSchema = createObjectSchema<ZoneRiskProfile>("ZoneRiskProfile", (record, path): readonly ValidationIssue[] => {
  const issues: MutableIssues = [];

  requireId(record, "id", "zoneRiskProfile", path, issues);
  requireId(record, "scenarioRunId", "scenarioRun", path, issues);
  requireId(record, "scenarioStepId", "scenarioStep", path, issues);
  requireId(record, "zoneId", "zone", path, issues);
  requireEnum(record, "riskLevel", SeverityLevelSchema, path, issues);
  requireScore(record, "roadCapacityScore", path, issues);
  requireInteger(record, "affectedPopulationEstimate", path, issues, 0);
  requireInteger(record, "alertPriority", path, issues, 1);
  requireScore(record, "corridorCriticalityScore", path, issues);
  requireScore(record, "vulnerabilityScore", path, issues);
  requireStringArray(record, "riskFactors", path, issues, 1);
  requireBooleanValue(record, "synthetic", true, path, issues);

  return issues;
});
