/**
 * Steam discipline scoring — weighted average from registry.
 */

import { STEAM_CAPABILITY_WEIGHTS, STEAM_DISCIPLINE_THRESHOLDS, STEAM_GRADE_THRESHOLDS } from "./registry";
import type { NormalizedSteamCapability, SteamDisciplineStatus, SteamGrade } from "./types";

export function calculateSteamDisciplineScore(capabilities: NormalizedSteamCapability[]): number {
  let weightedSum = 0;
  let totalWeight = 0;
  for (const weight of STEAM_CAPABILITY_WEIGHTS) {
    const cap = capabilities.find((c) => c.capabilityId === weight.capabilityId);
    if (!cap) continue;
    weightedSum += cap.performanceScore * weight.weight;
    totalWeight += weight.weight;
  }
  if (totalWeight === 0) return 0;
  return Math.round(weightedSum / totalWeight);
}

export function deriveSteamDisciplineStatus(score: number): SteamDisciplineStatus {
  const { excellent, healthy, attention, warning } = STEAM_DISCIPLINE_THRESHOLDS;
  if (score >= excellent) return "excellent";
  if (score >= healthy) return "healthy";
  if (score >= attention) return "attention";
  if (score >= warning) return "warning";
  return "critical";
}

export function deriveSteamGrade(score: number): SteamGrade {
  const { aPlus, a, b, c, d } = STEAM_GRADE_THRESHOLDS;
  if (score >= aPlus) return "A+";
  if (score >= a) return "A";
  if (score >= b) return "B";
  if (score >= c) return "C";
  if (score >= d) return "D";
  return "Critical";
}
