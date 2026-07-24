/**
 * Maps Steam Intelligence to Boiler Health discipline score entry.
 */

import type { DisciplineScoreEntry } from "@/features/engineering-health/boiler-health/types";
import { getBoilerHealthDisciplineWeight } from "@/features/engineering-health/boiler-health/registry";

import type { SteamIntelligenceResult } from "./types";

export function mapSteamToHealthDiscipline(result: SteamIntelligenceResult): DisciplineScoreEntry {
  return {
    disciplineId: "steam",
    title: "Steam Intelligence",
    score: result.overallScore,
    status: result.overallStatus,
    weight: getBoilerHealthDisciplineWeight("steam"),
    confidence: result.confidence,
  };
}
