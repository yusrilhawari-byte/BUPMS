/**
 * Boiler Health Index weighting — applies registry weights to discipline scores.
 */

import { getBoilerHealthDisciplineWeight } from "./registry";
import type { DisciplineScoreEntry } from "./types";

export function applyDisciplineWeights(
  scores: DisciplineScoreEntry[]
): DisciplineScoreEntry[] {
  return scores.map((entry) => ({
    ...entry,
    weight: getBoilerHealthDisciplineWeight(
      entry.disciplineId as Parameters<typeof getBoilerHealthDisciplineWeight>[0]
    ),
  }));
}

export function getTotalActiveWeight(scores: DisciplineScoreEntry[]): number {
  return scores.reduce((sum, entry) => sum + entry.weight, 0);
}
