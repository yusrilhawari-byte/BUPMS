import type {
  BenchmarkEntry,
  BenchmarkMetricType,
  FleetBenchmark,
  FleetPlantSummary,
  FleetTemplate,
} from "@/features/fleet-intelligence/types/fleet.types";
import { BENCHMARK_METRICS } from "@/features/fleet-intelligence/constants/fleet-config";
import { clamp, getMetricValue, roundTo } from "@/features/fleet-intelligence/shared/twin-extractor";

/** Calculates percentile rank for a value within sorted values. */
function calculatePercentile(value: number, sortedValues: number[]): number {
  if (sortedValues.length <= 1) return 100;
  const below = sortedValues.filter((v) => v < value).length;
  return clamp(Math.round((below / sortedValues.length) * 100), 0, 100);
}

/** Benchmarks a single metric across fleet plants. */
export function benchmarkMetric(
  plants: FleetPlantSummary[],
  metricType: BenchmarkMetricType,
  template: FleetTemplate
): FleetBenchmark {
  const values = plants.map((p) => getMetricValue(p, metricType));
  const sortedValues = [...values].sort((a, b) => a - b);
  const fleetAverage =
    values.length > 0
      ? Math.round(values.reduce((s, v) => s + v, 0) / values.length)
      : 0;
  const fleetBest = sortedValues.length > 0 ? sortedValues[sortedValues.length - 1] : 0;
  const fleetWorst = sortedValues.length > 0 ? sortedValues[0] : 0;

  const entries: BenchmarkEntry[] = plants.map((plant) => {
    const value = getMetricValue(plant, metricType);
    const deviation = roundTo(value - fleetAverage);
    return {
      plantCode: plant.plantCode,
      plantName: plant.plantName,
      metricType,
      value,
      fleetAverage,
      deviation,
      percentile: calculatePercentile(value, sortedValues),
    };
  });

  return {
    metricType,
    fleetAverage,
    fleetBest,
    fleetWorst,
    entries: entries.sort((a, b) => b.value - a.value),
  };
}

/** Benchmarks all metrics across fleet plants. */
export function benchmarkFleet(
  plants: FleetPlantSummary[],
  templates: FleetTemplate[]
): FleetBenchmark[] {
  const benchmarkTemplates = templates.filter((t) => t.category === "BENCHMARK");

  return BENCHMARK_METRICS.map((metricType) => {
    const template =
      benchmarkTemplates.find((t) => t.metricType === metricType) ??
      benchmarkTemplates[0];
    return benchmarkMetric(plants, metricType, template);
  });
}

export const fleetBenchmarkEngine = {
  benchmark: benchmarkMetric,
  benchmarkAll: benchmarkFleet,
};
