import { generateId } from "@/lib/core/utils/id";
import type {
  BestPractice,
  BenchmarkMetricType,
  FleetBenchmark,
  FleetPlantSummary,
  FleetTemplate,
} from "@/features/fleet-intelligence/types/fleet.types";
import { BEST_PRACTICE_MIN_IMPROVEMENT } from "@/features/fleet-intelligence/constants/fleet-config";
import { getMetricValue } from "@/features/fleet-intelligence/shared/twin-extractor";

/** Generates transferable best practices from benchmark results. */
export function generateBestPractices(
  plants: FleetPlantSummary[],
  benchmarks: FleetBenchmark[],
  templates: FleetTemplate[]
): BestPractice[] {
  const bestPracticeTemplates = templates.filter((t) => t.category === "BEST_PRACTICE");
  const practices: BestPractice[] = [];

  for (const benchmark of benchmarks) {
    if (benchmark.entries.length < 2) continue;

    const template = bestPracticeTemplates.find(
      (t) => t.metricType === benchmark.metricType
    );
    if (!template) continue;

    const topEntry = benchmark.entries[0];
    const improvement = topEntry.value - benchmark.fleetAverage;
    if (improvement < BEST_PRACTICE_MIN_IMPROVEMENT) continue;

    const targetPlants = benchmark.entries
      .filter((e) => e.value < benchmark.fleetAverage)
      .map((e) => e.plantCode);

    if (targetPlants.length === 0) continue;

    practices.push({
      id: generateId(),
      code: template.code,
      title: template.title,
      description: `${topEntry.plantName} exceeds fleet average by ${Math.round(improvement)} points in ${benchmark.metricType.replace(/_/g, " ").toLowerCase()}.`,
      sourcePlantCode: topEntry.plantCode,
      targetPlantCodes: targetPlants,
      metricImpact: benchmark.metricType,
      expectedImprovement: Math.round(improvement * 0.6),
      confidence: Math.min(95, topEntry.percentile),
    });
  }

  return practices;
}

export const bestPracticeEngine = {
  generate: generateBestPractices,
};
