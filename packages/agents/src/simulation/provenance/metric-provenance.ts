import type { ObjectRef, PrefixedId } from "@drainguard/contracts";

export type Phase6MetricPhase = "before" | "after" | "baseline" | "drainguard";
export type Phase6MetricValue = number | null;
export type DeterministicMetricOperation = "sum" | "difference" | "ratio_percent" | "constant" | "not_applicable";

export interface DeterministicMetricInput {
  readonly label: string;
  readonly value: number;
}

export interface DeterministicMetricRecomputeSpec {
  readonly operation: DeterministicMetricOperation;
  readonly inputs: readonly DeterministicMetricInput[];
  readonly constantValue?: number;
}

export interface DeterministicMetricPoint<TMetricName extends string = string> {
  readonly helperMetricRef: string;
  readonly metricName: TMetricName;
  readonly phase: Phase6MetricPhase;
  readonly value: Phase6MetricValue;
  readonly unit: string;
  readonly formulaLabel: string;
  readonly formulaSummary: string;
  readonly scenarioStepId: PrefixedId<"scenarioStep">;
  readonly inputRefs: readonly ObjectRef[];
  readonly assumptionRefs: readonly ObjectRef[];
  readonly assumptionValues: Readonly<Record<string, string | number | boolean>>;
  readonly limitationNotes: readonly string[];
  readonly provenance: "deterministic_helper";
  readonly recompute: DeterministicMetricRecomputeSpec;
  readonly notApplicableReason?: string;
}

export const ref = <TType extends ObjectRef["type"]>(type: TType, id: ObjectRef<TType>["id"]): ObjectRef<TType> =>
  Object.freeze({ type, id });

const sum = (inputs: readonly DeterministicMetricInput[]): number =>
  inputs.reduce((total, input) => total + input.value, 0);

export const recomputeDeterministicMetricValue = (point: DeterministicMetricPoint): Phase6MetricValue => {
  switch (point.recompute.operation) {
    case "sum":
      return sum(point.recompute.inputs);
    case "difference": {
      const [first, ...rest] = point.recompute.inputs;
      return (first?.value ?? 0) - sum(rest);
    }
    case "ratio_percent": {
      const numerator = point.recompute.inputs[0]?.value ?? 0;
      const denominator = point.recompute.inputs[1]?.value ?? 0;
      return denominator === 0 ? 0 : Math.round((numerator / denominator) * 100);
    }
    case "constant":
      return point.recompute.constantValue ?? point.value;
    case "not_applicable":
      return null;
  }
};

export const createDeterministicMetricPoint = <TMetricName extends string>(
  input: Omit<DeterministicMetricPoint<TMetricName>, "provenance">
): DeterministicMetricPoint<TMetricName> => {
  const point: DeterministicMetricPoint<TMetricName> = Object.freeze({
    ...input,
    inputRefs: Object.freeze([...input.inputRefs]),
    assumptionRefs: Object.freeze([...input.assumptionRefs]),
    assumptionValues: Object.freeze({ ...input.assumptionValues }),
    limitationNotes: Object.freeze([...input.limitationNotes]),
    recompute: Object.freeze({
      ...input.recompute,
      inputs: Object.freeze([...input.recompute.inputs])
    }),
    provenance: "deterministic_helper" as const
  });

  const recomputed = recomputeDeterministicMetricValue(point);
  if (recomputed !== point.value) {
    throw new Error(
      `Deterministic metric ${point.helperMetricRef} does not recompute to its declared value. Expected ${String(point.value)}, received ${String(recomputed)}.`
    );
  }

  return point;
};
