import type {
  EngineeringPrediction,
  PredictionReport,
} from "@/features/engineering-prediction/types/prediction.types";
import { MAX_PREDICTION_SUMMARY_LINES } from "@/features/engineering-prediction/constants/prediction-config";
import { countByRiskLevel } from "@/features/engineering-prediction/ranking/prediction-ranking.engine";

function buildSummary(predictions: EngineeringPrediction[]): string[] {
  const summary: string[] = [];

  if (predictions.length === 0) {
    summary.push("No predictions generated — no knowledge articles to analyze.");
    return summary;
  }

  summary.push(`${predictions.length} prediction(s) generated from knowledge articles.`);

  const critical = predictions.filter((p) => p.riskLevel === "CRITICAL");
  if (critical.length > 0) {
    summary.push(`Critical risk: ${critical.map((p) => p.title).join(", ")}`);
  }

  const totalLoss = predictions.reduce((sum, p) => sum + p.estimatedLoss, 0);
  if (totalLoss > 0) {
    summary.push(`Estimated annual loss exposure: ${totalLoss.toLocaleString()}`);
  }

  for (const pred of predictions.slice(0, 2)) {
    if (summary.length >= MAX_PREDICTION_SUMMARY_LINES) break;
    summary.push(`${pred.title}: ${pred.probability}% probability, ${pred.trend} trend`);
  }

  return summary.slice(0, MAX_PREDICTION_SUMMARY_LINES);
}

/** Builds a PredictionReport from ranked predictions. */
export function buildPredictionReport(
  predictions: EngineeringPrediction[]
): PredictionReport {
  const estimatedAnnualLoss = predictions.reduce((sum, p) => sum + p.estimatedLoss, 0);

  return {
    totalPredictions: predictions.length,
    critical: countByRiskLevel(predictions, "CRITICAL"),
    high: countByRiskLevel(predictions, "HIGH"),
    medium: countByRiskLevel(predictions, "MEDIUM"),
    low: countByRiskLevel(predictions, "LOW"),
    estimatedAnnualLoss,
    summary: buildSummary(predictions),
    predictions,
    generatedAt: new Date().toISOString(),
    metadata: {
      avgProbability:
        predictions.length > 0
          ? Math.round(
              (predictions.reduce((acc, p) => acc + p.probability, 0) / predictions.length) * 100
            ) / 100
          : 0,
      avgConfidence:
        predictions.length > 0
          ? Math.round(
              (predictions.reduce((acc, p) => acc + p.confidence, 0) / predictions.length) * 100
            ) / 100
          : 0,
      totalSavingIfPrevented: predictions.reduce(
        (sum, p) => sum + p.estimatedSavingIfPrevented,
        0
      ),
      trendBreakdown: predictions.reduce<Record<string, number>>((acc, p) => {
        acc[p.trend] = (acc[p.trend] ?? 0) + 1;
        return acc;
      }, {}),
    },
  };
}

export const predictionReportBuilder = {
  build: buildPredictionReport,
};
