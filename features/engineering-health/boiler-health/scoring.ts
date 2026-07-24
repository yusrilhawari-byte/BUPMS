/**
 * Boiler Health Index scoring — weighted average from discipline scores.
 */

import {
  BOILER_HEALTH_GRADE_THRESHOLDS,
  BOILER_HEALTH_STATUS_THRESHOLDS,
} from "./registry";
import { getTotalActiveWeight } from "./weighting";
import type {
  BoilerHealthStatus,
  DisciplineScoreEntry,
  HealthGrade,
} from "./types";

export function calculateOverallHealthScore(
  disciplineScores: DisciplineScoreEntry[]
): number {
  const totalWeight = getTotalActiveWeight(disciplineScores);
  if (totalWeight === 0) return 0;

  const weightedSum = disciplineScores.reduce(
    (sum, entry) => sum + entry.score * entry.weight,
    0
  );

  return Math.round(weightedSum / totalWeight);
}

export function deriveHealthGrade(score: number): HealthGrade {
  const { aPlus, a, b, c, d } = BOILER_HEALTH_GRADE_THRESHOLDS;
  if (score >= aPlus) return "A+";
  if (score >= a) return "A";
  if (score >= b) return "B";
  if (score >= c) return "C";
  if (score >= d) return "D";
  return "Critical";
}

export function deriveHealthStatus(score: number): BoilerHealthStatus {
  const { excellent, healthy, attention, warning } =
    BOILER_HEALTH_STATUS_THRESHOLDS;
  if (score >= excellent) return "excellent";
  if (score >= healthy) return "healthy";
  if (score >= attention) return "attention";
  if (score >= warning) return "warning";
  return "critical";
}

export function mapDisciplineStatusToHealthStatus(
  disciplineStatus: string
): BoilerHealthStatus {
  if (disciplineStatus === "excellent") return "excellent";
  if (disciplineStatus === "good") return "healthy";
  if (disciplineStatus === "warning") return "attention";
  if (disciplineStatus === "critical") return "critical";
  return "healthy";
}
