import type { Recommendation } from "@/features/engineering-recommendation/types/recommendation.types";
import type {
  DecisionEvaluationContext,
  DecisionTemplate,
  EngineeringDecision,
} from "@/features/engineering-decision/types/decision.types";
import {
  computeDecisionPriority,
  computeDecisionScore,
  computeDecisionUrgency,
} from "@/features/engineering-decision/priority/priority.engine";
import { evaluateROI } from "@/features/engineering-decision/roi/roi.engine";
import { evaluateRiskAcceptance } from "@/features/engineering-decision/risk-acceptance/risk-acceptance.engine";
import { decisionRegistry } from "@/features/engineering-decision/registry/decision-registry";
import {
  mapActionPlanToUrgency,
  mapRecommendationPriority,
} from "@/features/engineering-decision/shared/validation.helper";
import { generateId } from "@/lib/core/utils/id";

/** Builds evaluation context from a recommendation. */
export function buildEvaluationContext(recommendation: Recommendation): DecisionEvaluationContext {
  return {
    recommendationCode: recommendation.code,
    priority: mapRecommendationPriority(recommendation.priority),
    confidence: recommendation.confidence,
    estimatedSaving: recommendation.estimatedSaving,
    estimatedCost: recommendation.estimatedCost,
    shutdownRequired: recommendation.shutdownRequired,
    difficulty: recommendation.difficulty,
    urgency: mapActionPlanToUrgency(recommendation.actionPlan.category),
    riskIfIgnored: recommendation.riskIfIgnored,
  };
}

/** Evaluates a single recommendation against matching decision templates. */
export function evaluateRecommendation(
  recommendation: Recommendation,
  templates?: DecisionTemplate[]
): EngineeringDecision[] {
  const registry = templates ?? decisionRegistry.list();
  const matched = registry.filter((t) =>
    t.recommendationCodes.includes(recommendation.code)
  );

  if (matched.length === 0) return [];

  const context = buildEvaluationContext(recommendation);

  return matched.map((template) => evaluateTemplate(template, context, recommendation));
}

/** Evaluates a decision template against recommendation context. */
export function evaluateTemplate(
  template: DecisionTemplate,
  context: DecisionEvaluationContext,
  recommendation: Recommendation
): EngineeringDecision {
  const roiResult = evaluateROI(context);
  const priority = computeDecisionPriority(template, context);
  const urgency = computeDecisionUrgency(template, context, roiResult.estimatedROI);
  const riskResult = evaluateRiskAcceptance(template, context, roiResult.estimatedROI);
  const finalUrgency = riskResult.adjustedUrgency;
  const decisionScore = computeDecisionScore(
    priority,
    context.confidence,
    roiResult.estimatedROI,
    finalUrgency
  );

  return {
    id: generateId(),
    code: template.code,
    title: template.title,
    description: template.description,
    priority,
    decisionScore,
    confidence: context.confidence,
    urgency: finalUrgency,
    estimatedSaving: context.estimatedSaving,
    estimatedCost: context.estimatedCost,
    estimatedROI: roiResult.estimatedROI,
    paybackPeriod: roiResult.paybackPeriod,
    shutdownRequired: context.shutdownRequired || template.shutdownPolicy,
    implementationDifficulty: context.difficulty,
    implementationWindow: template.implementationWindow,
    expectedBenefit: template.expectedBenefit,
    riskIfDelayed: context.riskIfIgnored || template.riskIfDelayed,
    recommendationReference: recommendation.code,
    actionQueuePosition: 0,
    metadata: {
      strategy: template.strategy,
      riskAcceptance: riskResult.accepted,
      riskReason: riskResult.reason,
      recommendationTitle: recommendation.title,
      netBenefit: roiResult.netBenefit,
      tags: template.tags,
    },
  };
}

/** Evaluates all recommendations in a report. */
export function evaluateRecommendations(
  recommendations: Recommendation[],
  templates?: DecisionTemplate[]
): EngineeringDecision[] {
  const decisions: EngineeringDecision[] = [];

  for (const recommendation of recommendations) {
    decisions.push(...evaluateRecommendation(recommendation, templates));
  }

  return decisions;
}

export const decisionEvaluator = {
  context: buildEvaluationContext,
  evaluate: evaluateRecommendation,
  evaluateAll: evaluateRecommendations,
  evaluateTemplate,
};
