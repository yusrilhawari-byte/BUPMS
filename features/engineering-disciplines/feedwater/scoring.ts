/**
 * Feedwater discipline scoring — weighted average from registry.
 */

import { FEEDWATER_CAPABILITY_WEIGHTS, FEEDWATER_DISCIPLINE_THRESHOLDS, FEEDWATER_GRADE_THRESHOLDS } from "./registry";
import type { FeedwaterDisciplineStatus, FeedwaterGrade, NormalizedFeedwaterCapability } from "./types";

export function calculateFeedwaterDisciplineScore(capabilities: NormalizedFeedwaterCapability[]): number {
  let weightedSum = 0;
  let totalWeight = 0;
  for (const weight of FEEDWATER_CAPABILITY_WEIGHTS) {
    const cap = capabilities.find((c) => c.capabilityId === weight.capabilityId);
    if (!cap) continue;
    weightedSum += cap.performanceScore * weight.weight;
    totalWeight += weight.weight;
  }
  if (totalWeight === 0) return 0;
  return Math.round(weightedSum / totalWeight);
}

export function deriveFeedwaterDisciplineStatus(score: number): FeedwaterDisciplineStatus {
  const { excellent, healthy, attention, warning } = FEEDWATER_DISCIPLINE_THRESHOLDS;
  if (score >= excellent) return "excellent";
  if (score >= healthy) return "healthy";
  if (score >= attention) return "attention";
  if (score >= warning) return "warning";
  return "critical";
}

export function deriveFeedwaterGrade(score: number): FeedwaterGrade {
  const { aPlus, a, b, c, d } = FEEDWATER_GRADE_THRESHOLDS;
  if (score >= aPlus) return "A+";
  if (score >= a) return "A";
  if (score >= b) return "B";
  if (score >= c) return "C";
  if (score >= d) return "D";
  return "Critical";
}

export function deriveFeedwaterConfidence(capabilities: NormalizedFeedwaterCapability[]): number {
  if (capabilities.length === 0) return 0;
  return Math.round(capabilities.reduce((s, c) => s + c.confidence, 0) / capabilities.length);
}
