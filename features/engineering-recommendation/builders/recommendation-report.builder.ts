import type {
  Recommendation,
  RecommendationReport,
} from "@/features/engineering-recommendation/types/recommendation.types";
import { estimateTotalAnnualSaving } from "@/features/engineering-recommendation/estimators/benefit.estimator";
import { MAX_RECOMMENDATION_SUMMARY_LINES } from "@/features/engineering-recommendation/constants/recommendation-config";

function countByPriority(
  recommendations: Recommendation[],
  priority: Recommendation["priority"]
): number {
  return recommendations.filter((r) => r.priority === priority).length;
}

function buildSummary(recommendations: Recommendation[]): string[] {
  const summary: string[] = [];

  if (recommendations.length === 0) {
    summary.push("No recommendations — no actionable findings.");
    return summary;
  }

  summary.push(`${recommendations.length} recommendation(s) generated.`);

  const critical = recommendations.filter((r) => r.priority === "CRITICAL");
  if (critical.length > 0) {
    summary.push(`Critical: ${critical.map((r) => r.title).join(", ")}`);
  }

  const totalSaving = estimateTotalAnnualSaving(recommendations.map((r) => r.benefits));
  if (totalSaving > 0) {
    summary.push(`Estimated annual saving: ${totalSaving.toLocaleString()}`);
  }

  for (const rec of recommendations.slice(0, 2)) {
    if (summary.length >= MAX_RECOMMENDATION_SUMMARY_LINES) break;
    summary.push(`${rec.title}: ${rec.estimatedImpact}`);
  }

  return summary.slice(0, MAX_RECOMMENDATION_SUMMARY_LINES);
}

/** Builds a RecommendationReport from ranked recommendations. */
export function buildRecommendationReport(
  recommendations: Recommendation[]
): RecommendationReport {
  const estimatedAnnualSaving = estimateTotalAnnualSaving(
    recommendations.map((r) => r.benefits)
  );

  return {
    totalRecommendations: recommendations.length,
    critical: countByPriority(recommendations, "CRITICAL"),
    high: countByPriority(recommendations, "HIGH"),
    medium: countByPriority(recommendations, "MEDIUM"),
    low: countByPriority(recommendations, "LOW"),
    estimatedAnnualSaving,
    summary: buildSummary(recommendations),
    recommendations,
    generatedAt: new Date().toISOString(),
    metadata: {
      avgConfidence:
        recommendations.length > 0
          ? Math.round(
              (recommendations.reduce((acc, r) => acc + r.confidence, 0) /
                recommendations.length) *
                100
            ) / 100
          : 0,
      shutdownRequiredCount: recommendations.filter((r) => r.shutdownRequired).length,
    },
  };
}
