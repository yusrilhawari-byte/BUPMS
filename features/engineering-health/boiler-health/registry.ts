/**
 * Boiler Health Index registry — discipline weights for health scoring.
 * Weights live here only — no hardcoded values in scoring calculations.
 */

import type { EngineeringDisciplineId } from "@/features/engineering-disciplines/registry";

export type BoilerHealthDisciplineWeight = {
  disciplineId: EngineeringDisciplineId;
  title: string;
  weight: number;
};

/** Active discipline weights — must sum to 1.0 among active entries. */
export const BOILER_HEALTH_DISCIPLINE_WEIGHTS: BoilerHealthDisciplineWeight[] = [
  { disciplineId: "combustion", title: "Combustion Intelligence", weight: 0.35 },
  { disciplineId: "feedwater", title: "Feedwater Intelligence", weight: 0.25 },
  { disciplineId: "steam", title: "Steam Intelligence", weight: 0.2 },
  {
    disciplineId: "water-treatment",
    title: "Water Treatment Intelligence",
    weight: 0.2,
  },
];

export const BOILER_HEALTH_GRADE_THRESHOLDS = {
  aPlus: 95,
  a: 90,
  b: 80,
  c: 70,
  d: 60,
  critical: 0,
} as const;

export const BOILER_HEALTH_STATUS_THRESHOLDS = {
  excellent: 90,
  healthy: 80,
  attention: 70,
  warning: 60,
  critical: 0,
} as const;

export function getBoilerHealthDisciplineWeight(
  disciplineId: EngineeringDisciplineId
): number {
  return (
    BOILER_HEALTH_DISCIPLINE_WEIGHTS.find((w) => w.disciplineId === disciplineId)
      ?.weight ?? 0
  );
}
