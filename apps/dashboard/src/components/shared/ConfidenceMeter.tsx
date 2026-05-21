import type { CSSProperties } from "react";
import { deltaLabel, metricWidth } from "./operational-format.js";

export type ConfidenceTone = "flood" | "water-main" | "heat" | "recovery";

export interface ConfidenceMeterProps {
  readonly label: string;
  readonly value: number;
  readonly detail?: string;
  readonly delta?: number | null;
  readonly tone: ConfidenceTone;
}

export function ConfidenceMeter({ label, value, detail, delta = null, tone }: ConfidenceMeterProps) {
  return (
    <article className={`dg-confidence-card dg-tone-${tone}`}>
      <div className="dg-confidence-card-top">
        <span>{label}</span>
        <strong>{value}%</strong>
      </div>
      <div className="dg-meter" aria-hidden="true">
        <span style={{ "--dg-meter-value": metricWidth(value) } as CSSProperties} />
      </div>
      <div className="dg-confidence-card-bottom">
        <span>{detail ?? "Decision support estimate"}</span>
        <span className={delta && delta !== 0 ? "dg-delta dg-delta-active" : "dg-delta"}>{deltaLabel(delta)}</span>
      </div>
    </article>
  );
}
