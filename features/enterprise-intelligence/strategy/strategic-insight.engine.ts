import { generateId } from "@/lib/core/utils/id";
import type { FleetIntelligenceReport } from "@/features/fleet-intelligence/types/fleet.types";
import type {
  EnterpriseTemplate,
  StrategicInsight,
} from "@/features/enterprise-intelligence/types/enterprise.types";

/** Generates strategic engineering insights from fleet intelligence. */
export function generateStrategicInsights(
  report: FleetIntelligenceReport,
  templates: EnterpriseTemplate[]
): StrategicInsight[] {
  const strategyTemplates = templates.filter((t) => t.category === "STRATEGY");
  const insights: StrategicInsight[] = [];

  const overallRanking = report.ranking.find((r) => r.category === "OVERALL");
  if (overallRanking && overallRanking.entries.length > 0) {
    const top = overallRanking.entries[0];
    const bottom = overallRanking.entries[overallRanking.entries.length - 1];
    const topTemplate = strategyTemplates.find((t) => t.subType === "TOP_PERFORMER");

    insights.push({
      id: generateId(),
      insightType: "TOP_PERFORMER",
      title: topTemplate?.title ?? "Top Performing Plant",
      description: `${top.plantName} leads the fleet with overall score ${top.score}.`,
      affectedPlants: [top.plantCode],
      confidence: top.score,
      priority: "HIGH",
    });

    const bottomTemplate = strategyTemplates.find((t) => t.subType === "LOWEST_PERFORMER");
    insights.push({
      id: generateId(),
      insightType: "LOWEST_PERFORMER",
      title: bottomTemplate?.title ?? "Lowest Performing Plant",
      description: `${bottom.plantName} requires attention with overall score ${bottom.score}.`,
      affectedPlants: [bottom.plantCode],
      confidence: 100 - bottom.score,
      priority: bottom.score < 50 ? "CRITICAL" : "HIGH",
    });
  }

  const optimizationLeader = [...report.plants].sort(
    (a, b) => b.optimizationScore - a.optimizationScore
  )[0];
  if (optimizationLeader) {
    insights.push({
      id: generateId(),
      insightType: "OPTIMIZATION_LEADER",
      title: "Optimization Leader",
      description: `${optimizationLeader.plantName} leads fleet optimization at ${optimizationLeader.optimizationScore}%.`,
      affectedPlants: [optimizationLeader.plantCode],
      confidence: optimizationLeader.optimizationScore,
      priority: "MEDIUM",
    });
  }

  if (report.risks.length > 0) {
    const highestRisk = [...report.risks].sort((a, b) => b.riskScore - a.riskScore)[0];
    insights.push({
      id: generateId(),
      insightType: "HIGHEST_RISK",
      title: "Highest Risk Area",
      description: highestRisk.description,
      affectedPlants: highestRisk.affectedPlants,
      confidence: highestRisk.riskScore,
      priority: highestRisk.severity === "CRITICAL" ? "CRITICAL" : "HIGH",
    });
  }

  const improvingPlants = report.plants.filter((p) => p.optimizationScore >= 70);
  if (improvingPlants.length > 0) {
    const fastest = improvingPlants.sort(
      (a, b) => b.optimizationScore - a.optimizationScore
    )[0];
    insights.push({
      id: generateId(),
      insightType: "FASTEST_IMPROVEMENT",
      title: "Fastest Improvement",
      description: `${fastest.plantName} shows strongest optimization trajectory at ${fastest.optimizationScore}%.`,
      affectedPlants: [fastest.plantCode],
      confidence: fastest.optimizationScore,
      priority: "MEDIUM",
    });
  }

  if (report.fleetHealth >= 75) {
    insights.push({
      id: generateId(),
      insightType: "FLEET_TREND",
      title: "Positive Fleet Trend",
      description: `Fleet health at ${report.fleetHealth}% — enterprise engineering performance trending positively.`,
      affectedPlants: report.plants.map((p) => p.plantCode),
      confidence: report.fleetHealth,
      priority: "LOW",
    });
  }

  return insights;
}

export const strategicInsightEngine = {
  generate: generateStrategicInsights,
};
