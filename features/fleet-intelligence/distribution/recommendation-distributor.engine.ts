import { generateId } from "@/lib/core/utils/id";
import type {
  BestPractice,
  FleetBenchmark,
  FleetPlantSummary,
  FleetTemplate,
  RecommendationDistribution,
} from "@/features/fleet-intelligence/types/fleet.types";
import { getMetricValue } from "@/features/fleet-intelligence/shared/twin-extractor";

/** Maps deviation to priority level. */
function deviationToPriority(
  deviation: number
): RecommendationDistribution["priority"] {
  if (deviation <= -20) return "CRITICAL";
  if (deviation <= -10) return "HIGH";
  if (deviation <= -5) return "MEDIUM";
  return "LOW";
}

/** Distributes recommendations to underperforming plants. */
export function distributeRecommendations(
  plants: FleetPlantSummary[],
  benchmarks: FleetBenchmark[],
  bestPractices: BestPractice[],
  templates: FleetTemplate[]
): RecommendationDistribution[] {
  const distributionTemplates = templates.filter((t) => t.category === "DISTRIBUTION");
  const distributions: RecommendationDistribution[] = [];

  for (const benchmark of benchmarks) {
    const template = distributionTemplates.find(
      (t) => t.metricType === benchmark.metricType
    );
    const underperformers = benchmark.entries.filter((e) => e.deviation < 0);

    for (const entry of underperformers) {
      const topPerformer = benchmark.entries[0];
      distributions.push({
        id: generateId(),
        targetPlantCode: entry.plantCode,
        recommendation: `Improve ${benchmark.metricType.replace(/_/g, " ").toLowerCase()} — current ${entry.value}, fleet average ${benchmark.fleetAverage}.`,
        sourcePlantCode: topPerformer?.plantCode ?? entry.plantCode,
        priority: deviationToPriority(entry.deviation),
        category: benchmark.metricType,
        rationale: template?.description ?? `Benchmark deviation: ${entry.deviation}`,
      });
    }
  }

  for (const practice of bestPractices) {
    for (const targetCode of practice.targetPlantCodes) {
      distributions.push({
        id: generateId(),
        targetPlantCode: targetCode,
        recommendation: practice.description,
        sourcePlantCode: practice.sourcePlantCode,
        priority: practice.expectedImprovement >= 10 ? "HIGH" : "MEDIUM",
        category: practice.metricImpact,
        rationale: `Best practice ${practice.code} — expected improvement ${practice.expectedImprovement}%`,
      });
    }
  }

  const seen = new Set<string>();
  return distributions.filter((d) => {
    const key = `${d.targetPlantCode}-${d.category}-${d.recommendation.slice(0, 50)}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export const recommendationDistributor = {
  distribute: distributeRecommendations,
};
