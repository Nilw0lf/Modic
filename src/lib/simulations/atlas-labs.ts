export type Dial = readonly [
  label: string,
  min: number,
  max: number,
  initial: number,
  step?: number,
];
export type Metric = readonly [label: string, value: number, unit?: string];
export type LabModel = {
  dials: readonly Dial[];
  evaluate: (a: number, b: number) => readonly Metric[];
  /** Index of the output traced as the first dial varies. */
  trace: number;
};
export const labModel = (
  dials: readonly Dial[],
  evaluate: LabModel["evaluate"],
  trace = 0,
): LabModel => ({ dials, evaluate, trace });

export function labValue(value: number, unit = "") {
  if (Math.abs(value) < 1e-12) value = 0;
  const magnitude = Math.abs(value);
  const text =
    magnitude > 0 && (magnitude < 0.001 || magnitude >= 1e7)
      ? value.toExponential(3)
      : new Intl.NumberFormat("en", { maximumFractionDigits: 3 }).format(value);
  return unit ? `${text} ${unit}` : text;
}

/** Standard normal CDF, using the Abramowitz–Stegun 26.2.17 approximation. */
export function normalCdf(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const coefficients = [
    1.330274429, -1.821255978, 1.781477937, -0.356563782, 0.31938153,
  ];
  const tail =
    (Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI)) *
    coefficients.reduce((acc, coefficient) => (acc + coefficient) * t, 0);
  return z >= 0 ? 1 - tail : tail;
}

export function labResults(model: LabModel, values: number[]) {
  return model.evaluate(values[0], values[1] ?? 0);
}
