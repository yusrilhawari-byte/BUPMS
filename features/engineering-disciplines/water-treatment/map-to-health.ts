/**
 * Maps Water Treatment Intelligence to Boiler Health discipline score entry.
 */

import type { DisciplineScoreEntry } from "@/features/engineering-health/boiler-health/types";
import { getBoilerHealthDisciplineWeight } from "@/features/engineering-health/boiler-health/registry";

import type { WaterTreatmentIntelligenceResult } from "./types";

export function mapWaterTreatmentToHealthDiscipline(
  result: WaterTreatmentIntelligenceResult
): DisciplineScoreEntry {
  return {
    disciplineId: "water-treatment",
    title: "Water Treatment Intelligence",
    score: result.overallScore,
    status: result.overallStatus,
    weight: getBoilerHealthDisciplineWeight("water-treatment"),
    confidence: result.confidence,
  };
}
