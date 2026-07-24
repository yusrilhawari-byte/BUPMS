import { generateId } from "@/lib/core/utils/id";
import type { KnowledgeReinjectionReport } from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import { PLANT_MATURITY_WEIGHTS } from "@/features/engineering-adaptive-intelligence/constants/adaptive-config";
import type {
  AdaptiveTemplate,
  PlantProfile,
} from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import { clamp, roundTo } from "@/features/engineering-adaptive-intelligence/shared/validation.helper";

/** Builds plant profile from template and reinjection report. */
export function learnPlantProfile(
  template: AdaptiveTemplate,
  report: KnowledgeReinjectionReport
): PlantProfile {
  const categoryPromotions = report.promotedKnowledge.filter(
    (p) => p.engineeringCategory === template.engineeringCategory
  );
  const categoryRetirements = report.retiredKnowledge.filter(
    (r) => r.engineeringCategory === template.engineeringCategory
  );
  const categoryEvolution = report.evolutionHistory.filter((e) =>
    e.knowledgeCode.toLowerCase().includes(template.engineeringCategory)
  );

  const promotionRate =
    report.promotedKnowledge.length > 0
      ? categoryPromotions.length / report.promotedKnowledge.length
      : 0;
  const avgMaturity =
    categoryEvolution.length > 0
      ? categoryEvolution.reduce((s, e) => s + e.maturityScore, 0) / categoryEvolution.length
      : 50;
  const avgStability =
    categoryEvolution.length > 0
      ? categoryEvolution.reduce((s, e) => s + e.stabilityScore, 0) / categoryEvolution.length
      : 50;

  const historicalSuccessRate = clamp(
    Math.round(
      promotionRate * 100 * PLANT_MATURITY_WEIGHTS.promotion +
        avgMaturity * PLANT_MATURITY_WEIGHTS.evolution +
        avgStability * PLANT_MATURITY_WEIGHTS.stability
    ),
    0,
    100
  );

  const learningMaturity = clamp(
    Math.round(avgMaturity * 0.6 + historicalSuccessRate * 0.4),
    0,
    100
  );

  const dominantStage = categoryEvolution.sort(
    (a, b) => b.maturityScore - a.maturityScore
  )[0]?.stage ?? "ACTIVE";

  return {
    id: generateId(),
    code: template.code,
    plantCharacteristics: [
      `${template.engineeringCategory} operations profile`,
      `${categoryPromotions.length} promoted knowledge areas`,
      `${categoryRetirements.length} retired knowledge areas`,
    ],
    operationalBehavior: report.reinjectionActions
      .filter((a) => a.success)
      .slice(0, 3)
      .map((a) => a.description),
    historicalSuccessRate,
    learningMaturity,
    lifecycleStage: dominantStage,
    dominantCategories: [template.engineeringCategory],
  };
}

/** Builds plant profiles for all plant templates. */
export function learnAllPlantProfiles(
  report: KnowledgeReinjectionReport,
  templates: AdaptiveTemplate[]
): PlantProfile[] {
  return templates
    .filter((t) => t.category === "PLANT")
    .map((template) => learnPlantProfile(template, report));
}

export const plantLearningEngine = {
  learn: learnPlantProfile,
  learnAll: learnAllPlantProfiles,
};
