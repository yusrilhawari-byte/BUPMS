/**
 * KPI benchmark band metadata.
 * Descriptive bands only — no calculations.
 */

export type KPIBenchmarkLevel =
  | "excellent"
  | "good"
  | "acceptable"
  | "poor"
  | "critical";

export type KPIBenchmarkBand = {
  level: KPIBenchmarkLevel;
  label: string;
  /** Descriptive guidance — not a computed threshold. */
  description: string;
};

export type KPIBenchmarkBands = {
  excellent: KPIBenchmarkBand;
  good: KPIBenchmarkBand;
  acceptable: KPIBenchmarkBand;
  poor: KPIBenchmarkBand;
  critical: KPIBenchmarkBand;
};

export const KPI_BENCHMARK_LEVEL_ORDER: KPIBenchmarkLevel[] = [
  "excellent",
  "good",
  "acceptable",
  "poor",
  "critical",
];

export const KPI_BENCHMARK_LEVEL_LABELS: Record<KPIBenchmarkLevel, string> = {
  excellent: "Excellent",
  good: "Good",
  acceptable: "Acceptable",
  poor: "Poor",
  critical: "Critical",
};

/** Helper to build consistent benchmark metadata from descriptions. */
export function createBenchmarkBands(descriptions: {
  excellent: string;
  good: string;
  acceptable: string;
  poor: string;
  critical: string;
}): KPIBenchmarkBands {
  return {
    excellent: { level: "excellent", label: "Excellent", description: descriptions.excellent },
    good: { level: "good", label: "Good", description: descriptions.good },
    acceptable: { level: "acceptable", label: "Acceptable", description: descriptions.acceptable },
    poor: { level: "poor", label: "Poor", description: descriptions.poor },
    critical: { level: "critical", label: "Critical", description: descriptions.critical },
  };
}

/** Standard percentage-based benchmark bands for index/score KPIs. */
export const STANDARD_INDEX_BENCHMARK_BANDS = createBenchmarkBands({
  excellent: "≥ 95 — top quartile engineering performance",
  good: "90–94 — within design target band",
  acceptable: "80–89 — minor deviation, monitor trend",
  poor: "70–79 — engineering attention required",
  critical: "< 70 — immediate engineering action",
});

/** Standard efficiency percentage bands (higher is better). */
export const STANDARD_EFFICIENCY_BENCHMARK_BANDS = createBenchmarkBands({
  excellent: "≥ 92% — excellent thermal efficiency",
  good: "88–91% — healthy operating band",
  acceptable: "84–87% — acceptable with optimization opportunity",
  poor: "80–83% — below target, efficiency loss",
  critical: "< 80% — critical efficiency degradation",
});

/** Standard specific consumption bands (lower is better). */
export const STANDARD_CONSUMPTION_BENCHMARK_BANDS = createBenchmarkBands({
  excellent: "At or below design specific consumption",
  good: "Within ±3% of target",
  acceptable: "Within ±5% of target",
  poor: "5–10% above target",
  critical: "> 10% above target — fuel waste risk",
});
