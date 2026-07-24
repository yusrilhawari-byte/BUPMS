/**
 * Combustion discipline scoring — weighted average from registry weights.
 */

import { COMBUSTION_CAPABILITY_WEIGHTS, COMBUSTION_DISCIPLINE_HEALTH_THRESHOLDS } from "./registry";
import type { DisciplineHealthCategory, NormalizedCombustionCapability } from "./types";

export function calculateDisciplineScore(
  capabilities: NormalizedCombustionCapability[]
): number {
  let weightedSum = 0;
  let totalWeight = 0;

  for (const weight of COMBUSTION_CAPABILITY_WEIGHTS) {
    const cap = capabilities.find((c) => c.capabilityId === weight.capabilityId);
    if (!cap) continue;
    weightedSum += cap.performanceScore * weight.weight;
    totalWeight += weight.weight;
  }

  if (totalWeight === 0) return 0;
  return Math.round(weightedSum / totalWeight);
}

export function deriveDisciplineHealth(
  score: number
): DisciplineHealthCategory {
  const { excellent, good, warning } = COMBUSTION_DISCIPLINE_HEALTH_THRESHOLDS;
  if (score >= excellent) return "excellent";
  if (score >= good) return "good";
  if (score >= warning) return "warning";
  return "critical";
}

export function deriveDisciplineConfidence(
  capabilities: NormalizedCombustionCapability[]
): number {
  if (capabilities.length === 0) return 0;
  const avg =
    capabilities.reduce((sum, c) => sum + c.confidence, 0) / capabilities.length;
  return Math.round(avg);
}
