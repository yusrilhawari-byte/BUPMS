import type { EngineeringExecutionResult } from "@/features/engineering-execution/types/execution-result";
import { clampConfidence } from "@/features/operator-analysis/utils";

export function aggregateConfidenceSummary(result: EngineeringExecutionResult): number {
  const scores: number[] = [];

  if (result.summary?.overallConfidence) {
    scores.push(result.summary.overallConfidence);
  }

  for (const rec of result.recommendationReport?.recommendations ?? []) {
    if (rec.confidence) scores.push(rec.confidence);
  }

  for (const finding of result.findingReport?.findings ?? []) {
    if (finding.confidence) scores.push(finding.confidence);
  }

  if (result.predictionReport?.predictions?.length) {
    const avg =
      result.predictionReport.predictions.reduce((sum, p) => sum + (p.confidence ?? 0), 0) /
      result.predictionReport.predictions.length;
    scores.push(avg);
  }

  if (scores.length === 0) return 0.75;
  return clampConfidence(scores.reduce((a, b) => a + b, 0) / scores.length);
}
