/**
 * Maps Feedwater Intelligence to Boiler Health discipline score entry.
 */

import type { DisciplineScoreEntry } from "@/features/engineering-health/boiler-health/types";
import { getBoilerHealthDisciplineWeight } from "@/features/engineering-health/boiler-health/registry";

import type { FeedwaterIntelligenceResult } from "./types";

export function mapFeedwaterToHealthDiscipline(
  result: FeedwaterIntelligenceResult
): DisciplineScoreEntry {
  return {
    disciplineId: "feedwater",
    title: "Feedwater Intelligence",
    score: result.overallScore,
    status: result.overallStatus,
    weight: getBoilerHealthDisciplineWeight("feedwater"),
    confidence: result.confidence,
  };
}
