import { generateId } from "@/lib/core/utils/id";
import type { KnowledgeReinjectionReport } from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import type {
  AdaptiveProfile,
  AdaptiveProfileType,
  AdaptiveTemplate,
  PlantProfile,
  RecommendationLearning,
  DecisionLearning,
} from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import { clamp } from "@/features/engineering-adaptive-intelligence/shared/validation.helper";

/** Builds a single adaptive profile. */
function buildProfile(
  template: AdaptiveTemplate,
  profileType: AdaptiveProfileType,
  title: string,
  characteristics: string[],
  maturityScore: number,
  learningScore: number
): AdaptiveProfile {
  return {
    id: generateId(),
    code: template.code,
    profileType,
    title,
    characteristics,
    maturityScore,
    learningScore,
    metadata: { templateId: template.id, category: template.category },
  };
}

/** Generates plant adaptive profile. */
export function buildPlantAdaptiveProfile(
  plantProfile: PlantProfile,
  template: AdaptiveTemplate
): AdaptiveProfile {
  return buildProfile(
    template,
    "PLANT",
    `${template.title} — Adaptive`,
    plantProfile.plantCharacteristics,
    plantProfile.learningMaturity,
    plantProfile.historicalSuccessRate
  );
}

/** Generates operator adaptive profile from behavior and learning data. */
export function buildOperatorAdaptiveProfile(
  report: KnowledgeReinjectionReport,
  template: AdaptiveTemplate
): AdaptiveProfile {
  const promoted = report.promotedKnowledge.length;
  const retired = report.retiredKnowledge.length;
  const learningScore = clamp(Math.round(50 + (promoted - retired) * 5), 0, 100);

  return buildProfile(
    template,
    "OPERATOR",
    "Operator Adaptive Profile",
    [
      `${promoted} knowledge promotions observed`,
      `${retired} knowledge retirements observed`,
      `${report.reinjectionActions.length} total learning events`,
    ],
    learningScore,
    learningScore
  );
}

/** Generates recommendation adaptive profile. */
export function buildRecommendationAdaptiveProfile(
  learnings: RecommendationLearning[],
  template: AdaptiveTemplate
): AdaptiveProfile | null {
  if (learnings.length === 0) return null;

  const avgEffectiveness =
    learnings.reduce((s, l) => s + l.effectivenessScore, 0) / learnings.length;
  const avgDelta =
    learnings.reduce((s, l) => s + l.learningDelta, 0) / learnings.length;

  return buildProfile(
    template,
    "RECOMMENDATION",
    "Recommendation Adaptive Profile",
    learnings.map((l) => `${l.recommendationCode}: rank ${l.adaptiveRank}, confidence ${l.adaptiveConfidence}`),
    Math.round(avgEffectiveness),
    clamp(Math.round(50 + avgDelta * 100), 0, 100)
  );
}

/** Generates decision adaptive profile. */
export function buildDecisionAdaptiveProfile(
  learnings: DecisionLearning[],
  template: AdaptiveTemplate
): AdaptiveProfile | null {
  if (learnings.length === 0) return null;

  const avgEffectiveness =
    learnings.reduce((s, l) => s + l.effectivenessScore, 0) / learnings.length;

  return buildProfile(
    template,
    "DECISION",
    "Decision Adaptive Profile",
    learnings.map((l) => `${l.decisionCode}: ${l.adaptivePriority} priority, confidence ${l.adaptiveConfidence}`),
    Math.round(avgEffectiveness),
    Math.round(avgEffectiveness)
  );
}

/** Generates all adaptive profiles. */
export function generateAllProfiles(
  report: KnowledgeReinjectionReport,
  templates: AdaptiveTemplate[],
  plantProfiles: PlantProfile[],
  recommendationLearnings: RecommendationLearning[],
  decisionLearnings: DecisionLearning[]
): AdaptiveProfile[] {
  const profiles: AdaptiveProfile[] = [];

  const plantTemplate = templates.find((t) => t.category === "PLANT");
  for (const plant of plantProfiles) {
    if (plantTemplate) {
      profiles.push(buildPlantAdaptiveProfile(plant, plantTemplate));
    }
  }

  const behaviorTemplate = templates.find((t) => t.category === "BEHAVIOR");
  if (behaviorTemplate) {
    profiles.push(buildOperatorAdaptiveProfile(report, behaviorTemplate));
  }

  const recTemplate = templates.find((t) => t.category === "RECOMMENDATION");
  if (recTemplate) {
    const recProfile = buildRecommendationAdaptiveProfile(recommendationLearnings, recTemplate);
    if (recProfile) profiles.push(recProfile);
  }

  const decTemplate = templates.find((t) => t.category === "DECISION");
  if (decTemplate) {
    const decProfile = buildDecisionAdaptiveProfile(decisionLearnings, decTemplate);
    if (decProfile) profiles.push(decProfile);
  }

  return profiles;
}

export const adaptiveProfileBuilder = {
  buildPlant: buildPlantAdaptiveProfile,
  buildOperator: buildOperatorAdaptiveProfile,
  buildRecommendation: buildRecommendationAdaptiveProfile,
  buildDecision: buildDecisionAdaptiveProfile,
  generateAll: generateAllProfiles,
};
