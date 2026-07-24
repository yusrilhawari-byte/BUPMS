import { generateId } from "@/lib/core/utils/id";
import type {
  FleetLearning,
  FleetPlantSummary,
  FleetTemplate,
  LearningInsight,
} from "@/features/fleet-intelligence/types/fleet.types";

/** Identifies fleet-wide learning insights from plant summaries. */
export function learnFromFleet(
  plants: FleetPlantSummary[],
  templates: FleetTemplate[]
): FleetLearning {
  const learningTemplates = templates.filter((t) => t.category === "LEARNING");
  const insights: LearningInsight[] = [];

  const lowHealthPlants = plants.filter((p) => p.health < 70);
  if (lowHealthPlants.length >= 2) {
    insights.push({
      id: generateId(),
      insightType: "PATTERN",
      title: "Multi-Plant Health Degradation Pattern",
      description: `${lowHealthPlants.length} plants below health threshold — common degradation pattern detected.`,
      affectedPlants: lowHealthPlants.map((p) => p.plantCode),
      confidence: Math.min(90, 60 + lowHealthPlants.length * 10),
    });
  }

  const criticalPlants = plants.filter((p) => p.criticalEquipmentCount > 0);
  if (criticalPlants.length >= 2) {
    insights.push({
      id: generateId(),
      insightType: "FAILURE",
      title: "Common Critical Equipment Failures",
      description: `${criticalPlants.length} plants with critical equipment — shared failure pattern.`,
      affectedPlants: criticalPlants.map((p) => p.plantCode),
      confidence: Math.min(95, 65 + criticalPlants.length * 8),
    });
  }

  const topOptimizer = [...plants].sort(
    (a, b) => b.optimizationScore - a.optimizationScore
  )[0];
  if (topOptimizer && plants.length > 1) {
    insights.push({
      id: generateId(),
      insightType: "STRATEGY",
      title: "Successful Optimization Strategy",
      description: `${topOptimizer.plantName} leads fleet optimization at ${topOptimizer.optimizationScore} — strategy transferable.`,
      affectedPlants: [topOptimizer.plantCode],
      confidence: topOptimizer.optimizationScore,
    });
  }

  const avgSyncRate =
    plants.length > 0
      ? plants.reduce((s, p) => s + p.syncRate, 0) / plants.length
      : 0;
  if (avgSyncRate >= 90 && plants.length > 1) {
    insights.push({
      id: generateId(),
      insightType: "SHARED_LEARNING",
      title: "Fleet-Wide Synchronization Excellence",
      description: `Fleet average sync rate ${Math.round(avgSyncRate)}% — shared synchronization practices effective.`,
      affectedPlants: plants.map((p) => p.plantCode),
      confidence: Math.round(avgSyncRate),
    });
  }

  const lowSafetyPlants = plants.filter((p) => p.safetyScore < 75);
  if (lowSafetyPlants.length >= 2) {
    insights.push({
      id: generateId(),
      insightType: "PATTERN",
      title: "Safety Score Correlation",
      description: `${lowSafetyPlants.length} plants with safety scores below 75 — correlated safety improvement needed.`,
      affectedPlants: lowSafetyPlants.map((p) => p.plantCode),
      confidence: 75,
    });
  }

  return {
    insights,
    patternsIdentified: insights.filter((i) => i.insightType === "PATTERN").length,
    commonFailures: insights.filter((i) => i.insightType === "FAILURE").length,
    successfulStrategies: insights.filter((i) => i.insightType === "STRATEGY").length,
    sharedLearningCount: insights.filter((i) => i.insightType === "SHARED_LEARNING").length,
  };
}

export const fleetLearningEngine = {
  learn: learnFromFleet,
};
