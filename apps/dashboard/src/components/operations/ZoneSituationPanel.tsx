import type { PrefixedId, Zone, ZoneRiskProfile } from "@drainguard/contracts";

export interface ZoneSituationPanelProps {
  readonly zones: readonly Zone[];
  readonly zoneRiskProfiles: readonly ZoneRiskProfile[];
  readonly activeZoneIds: readonly PrefixedId<"zone">[];
  readonly heatActive: boolean;
}

const zoneKindLabels: Record<string, string> = {
  water_incident: "Water incident zone",
  heat_zone: "Heat zone",
  corridor: "Emergency corridor",
  low_risk: "Lower-risk advisory",
  utility_origin: "Utility origin",
  command_context: "Command context"
};

export function ZoneSituationPanel({ zones, zoneRiskProfiles, activeZoneIds, heatActive }: ZoneSituationPanelProps) {
  const visibleZones = zones.filter((zone) => activeZoneIds.includes(zone.id));

  return (
    <section className="dg-panel" aria-label="DrainGuard scenario zone situation">
      <p className="dg-eyebrow">DrainGuard scenario only</p>
      <h2>Zone situation</h2>
      <div style={{ display: "grid", gap: 10 }}>
        {visibleZones.map((zone) => {
          const riskProfile = zoneRiskProfiles.find((profile) => profile.zoneId === zone.id);
          const zoneKind = zoneKindLabels[zone.zoneType] ?? zone.zoneType;
          const activeCopy =
            zone.id === "zone_h_synthetic_heat" && heatActive
              ? "Heat emergency active"
              : zone.id === "zone_h_synthetic_heat"
                ? "Heat signal pending corroboration"
                : "Active in selected DrainGuard scenario";

          return (
            <article key={zone.id} className="dg-state">
              <div className="dg-label-row">
                <span className="dg-status-label">{zoneKind}</span>
                <span className="dg-status-label">{activeCopy}</span>
              </div>
              <strong>{zone.label}</strong>
              <span>{zone.approximateLocation.label}</span>
              {riskProfile ? (
                <span>
                  Risk {riskProfile.riskLevel}; affected population estimate {riskProfile.affectedPopulationEstimate}; alert priority{" "}
                  {riskProfile.alertPriority}
                </span>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
