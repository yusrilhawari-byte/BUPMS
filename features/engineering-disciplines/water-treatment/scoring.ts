/**
 * Water Treatment discipline weighted scoring.
 */

import { WATER_TREATMENT_CAPABILITY_WEIGHTS, WATER_TREATMENT_DISCIPLINE_THRESHOLDS, WATER_TREATMENT_GRADE_THRESHOLDS } from "./registry";
import type {
  NormalizedWaterTreatmentCapability,
  WaterTreatmentDisciplineStatus,
  WaterTreatmentGrade,
} from "./types";

export function calculateWaterTreatmentDisciplineScore(
  capabilities: NormalizedWaterTreatmentCapability[]
): number {
  let weightedSum = 0;
  let totalWeight = 0;

  for (const weight of WATER_TREATMENT_CAPABILITY_WEIGHTS) {
    const cap = capabilities.find((c) => c.capabilityId === weight.capabilityId);
    if (!cap) continue;
    weightedSum += cap.performanceScore * weight.weight;
    totalWeight += weight.weight;
  }

  if (totalWeight === 0) return 0;
  return Math.round(weightedSum / totalWeight);
}

export function deriveWaterTreatmentDisciplineStatus(
  score: number
): WaterTreatmentDisciplineStatus {
  const t = WATER_TREATMENT_DISCIPLINE_THRESHOLDS;
  if (score >= t.excellent) return "excellent";
  if (score >= t.healthy) return "healthy";
  if (score >= t.attention) return "attention";
  if (score >= t.warning) return "warning";
  return "critical";
}

export function deriveWaterTreatmentGrade(score: number): WaterTreatmentGrade {
  const t = WATER_TREATMENT_GRADE_THRESHOLDS;
  if (score >= t.aPlus) return "A+";
  if (score >= t.a) return "A";
  if (score >= t.b) return "B";
  if (score >= t.c) return "C";
  if (score >= t.d) return "D";
  return "Critical";
}
