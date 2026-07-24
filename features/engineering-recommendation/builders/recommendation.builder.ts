import { generateId } from "@/lib/core/utils/id";
import type { EngineeringFinding } from "@/features/engineering-finding/types/finding.types";
import type {
  Recommendation,
  RecommendationTemplate,
} from "@/features/engineering-recommendation/types/recommendation.types";
import { estimateBenefits, estimateCostSaving } from "@/features/engineering-recommendation/estimators/benefit.estimator";
import { buildActionPlan } from "@/features/engineering-recommendation/planner/action-plan.builder";
import {
  SEVERITY_TO_PRIORITY,
} from "@/features/engineering-recommendation/constants/recommendation-config";
import { highestPriority } from "@/features/engineering-recommendation/shared/validation.helper";

/** Builds a Recommendation from template and finding. */
export function buildRecommendation(
  template: RecommendationTemplate,
  finding: EngineeringFinding
): Recommendation {
  const benefits = estimateBenefits(template, finding);
  const priority = resolvePriority(template, finding);
  const confidence = Math.min(
    100,
    Math.round((template.confidenceWeight * 0.6 + finding.confidence * 0.4) * 100) / 100
  );

  const highestImpact = finding.impact.reduce(
    (best, curr) => {
      const order = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
      return (order[curr.level] ?? 0) > (order[best.level] ?? 0) ? curr : best;
    },
    finding.impact[0] ?? { area: "production" as const, level: "MEDIUM" as const }
  );

  return {
    id: generateId("recommendation"),
    code: template.code,
    title: template.title,
    description: template.description,
    category: template.category,
    priority,
    confidence,
    estimatedImpact: template.estimatedImpact,
    estimatedSaving: benefits.costSaving ?? estimateCostSaving(template.estimatedSavingPercent),
    estimatedCost: template.estimatedCost,
    estimatedTime: template.estimatedTime,
    difficulty: template.difficulty,
    requiredSkill: template.requiredSkill,
    shutdownRequired: template.shutdownRequired,
    riskIfIgnored: template.riskIfIgnored,
    benefits,
    references: [...template.references],
    knowledgeReference: template.knowledgeReference,
    findingReference: finding.code,
    actionPlan: buildActionPlan(template, finding),
    metadata: {
      findingId: finding.id,
      findingTitle: finding.title,
      findingSeverity: finding.severity,
      impactLevel: highestImpact.level,
      templateId: template.id,
    },
  };
}

function resolvePriority(
  template: RecommendationTemplate,
  finding: EngineeringFinding
): Recommendation["priority"] {
  const fromSeverity = SEVERITY_TO_PRIORITY[finding.severity];
  return highestPriority([template.defaultPriority, fromSeverity]);
}

/** Builds recommendations for all matching templates across findings. */
export function buildRecommendationsFromFindings(
  findings: EngineeringFinding[],
  templates: RecommendationTemplate[]
): Recommendation[] {
  const recommendations: Recommendation[] = [];
  const seen = new Set<string>();

  for (const finding of findings) {
    const matched = templates.filter((t) => t.findingCodes.includes(finding.code));

    for (const template of matched) {
      const key = `${template.code}:${finding.code}`;
      if (seen.has(key)) continue;
      seen.add(key);

      recommendations.push(buildRecommendation(template, finding));
    }
  }

  return recommendations;
}

export const recommendationBuilder = {
  build: buildRecommendation,
  buildFromFindings: buildRecommendationsFromFindings,
};
