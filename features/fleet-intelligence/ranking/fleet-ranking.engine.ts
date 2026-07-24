import type {
  FleetPlantSummary,
  FleetRanking,
  FleetTemplate,
  RankingCategory,
  RankingEntry,
} from "@/features/fleet-intelligence/types/fleet.types";
import { RANKING_CATEGORIES } from "@/features/fleet-intelligence/constants/fleet-config";
import { getRankingScore } from "@/features/fleet-intelligence/shared/twin-extractor";

/** Generates ranking for a single category. */
export function rankCategory(
  plants: FleetPlantSummary[],
  category: RankingCategory,
  template: FleetTemplate
): FleetRanking {
  const scored = plants
    .map((plant) => ({
      plantCode: plant.plantCode,
      plantName: plant.plantName,
      score: getRankingScore(plant, category),
      category,
    }))
    .sort((a, b) => b.score - a.score);

  const entries: RankingEntry[] = scored.map((item, index) => ({
    rank: index + 1,
    plantCode: item.plantCode,
    plantName: item.plantName,
    score: item.score,
    category,
  }));

  return {
    category,
    entries,
    topPerformer: entries[0]?.plantCode ?? "",
    bottomPerformer: entries[entries.length - 1]?.plantCode ?? "",
  };
}

/** Generates all fleet rankings. */
export function rankFleet(
  plants: FleetPlantSummary[],
  templates: FleetTemplate[]
): FleetRanking[] {
  const rankingTemplates = templates.filter((t) => t.category === "RANKING");

  return RANKING_CATEGORIES.map((category) => {
    const template =
      rankingTemplates.find((t) => t.metricType === category) ??
      rankingTemplates[0];
    return rankCategory(plants, category, template);
  });
}

export const fleetRankingEngine = {
  rank: rankCategory,
  rankAll: rankFleet,
};
