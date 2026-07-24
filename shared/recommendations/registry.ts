/**
 * Recommendation merge group registry.
 * Deterministic deduplication rules — no AI.
 */

export type RecommendationMergeGroup = {
  id: string;
  mergedTitle: string;
  mergedDescription: string;
  disciplines: string[];
  /** Keywords matched case-insensitively in action text. */
  matchKeywords: string[];
  /** Dominant discipline when merging cross-discipline duplicates. */
  primaryDiscipline: string;
};

export const RECOMMENDATION_MERGE_REGISTRY: RecommendationMergeGroup[] = [
  {
    id: "optimize-combustion",
    mergedTitle: "Optimize Combustion",
    mergedDescription:
      "Consolidated combustion tuning — excess air, burner performance, and fuel efficiency.",
    disciplines: ["combustion"],
    matchKeywords: [
      "excess air",
      "reduce excess",
      "optimize burner",
      "burner",
      "combustion",
      "specific gas",
      "oxygen",
      "flue gas",
      "stack loss",
    ],
    primaryDiscipline: "combustion",
  },
  {
    id: "improve-feedwater-thermal",
    mergedTitle: "Improve Feedwater Thermal Recovery",
    mergedDescription:
      "Consolidated feedwater thermal optimization — economizer, temperature, and heat recovery.",
    disciplines: ["feedwater"],
    matchKeywords: [
      "feedwater temperature",
      "economizer",
      "heat recovery",
      "thermal",
      "feedwater thermal",
    ],
    primaryDiscipline: "feedwater",
  },
  {
    id: "restore-condensate-system",
    mergedTitle: "Restore Condensate System Integrity",
    mergedDescription:
      "Consolidated condensate and makeup water balance restoration.",
    disciplines: ["feedwater", "steam"],
    matchKeywords: [
      "condensate",
      "makeup water",
      "makeup-water",
      "steam loss",
      "condensate return",
    ],
    primaryDiscipline: "feedwater",
  },
  {
    id: "optimize-steam-delivery",
    mergedTitle: "Optimize Steam Delivery",
    mergedDescription:
      "Consolidated steam distribution, header pressure, and demand matching.",
    disciplines: ["steam"],
    matchKeywords: [
      "steam distribution",
      "header",
      "steam pressure",
      "steam demand",
      "capacity",
      "delivery",
    ],
    primaryDiscipline: "steam",
  },
  {
    id: "improve-energy-recovery",
    mergedTitle: "Improve Energy Recovery",
    mergedDescription:
      "Consolidated flash tank and energy recovery optimization.",
    disciplines: ["steam", "feedwater"],
    matchKeywords: [
      "flash tank",
      "flash steam",
      "energy recovery",
      "heat recovery loss",
    ],
    primaryDiscipline: "steam",
  },
  {
    id: "feedwater-pump-maintenance",
    mergedTitle: "Inspect Feedwater Pump System",
    mergedDescription:
      "Consolidated pump fouling, hydraulic, and delivery recommendations.",
    disciplines: ["feedwater"],
    matchKeywords: ["pump", "hydraulic", "feedwater pressure", "delivery"],
    primaryDiscipline: "feedwater",
  },
];

export function getMergeGroupById(id: string): RecommendationMergeGroup | undefined {
  return RECOMMENDATION_MERGE_REGISTRY.find((g) => g.id === id);
}

export function findMergeGroupForAction(
  action: string,
  disciplineId: string
): RecommendationMergeGroup | undefined {
  const lower = action.toLowerCase();
  return RECOMMENDATION_MERGE_REGISTRY.find(
    (group) =>
      group.disciplines.includes(disciplineId) &&
      group.matchKeywords.some((kw) => lower.includes(kw.toLowerCase()))
  );
}
