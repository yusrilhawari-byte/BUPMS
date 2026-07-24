import type { Recommendation } from "@/features/engineering-recommendation/types/recommendation.types";
import type { EngineeringDecision } from "@/features/engineering-decision/types/decision.types";
import { evaluateRecommendations } from "@/features/engineering-decision/evaluator/decision.evaluator";
import { decisionRegistry } from "@/features/engineering-decision/registry/decision-registry";

/** Builds engineering decisions from recommendations using registry templates. */
export function buildDecisionsFromRecommendations(
  recommendations: Recommendation[]
): EngineeringDecision[] {
  const templates = decisionRegistry.list();
  return evaluateRecommendations(recommendations, templates);
}

export const decisionBuilder = {
  build: buildDecisionsFromRecommendations,
};
