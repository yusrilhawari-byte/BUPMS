/**
 * Maps Combustion Intelligence to Mission Control IRecommendation contract.
 */

import type { IRecommendation } from "@/shared/interfaces";

import type { CombustionIntelligenceResult } from "./types";

export function mapCombustionToRecommendation(
  result: CombustionIntelligenceResult
): IRecommendation {
  return {
    observation: result.engineeringSummary.overallCondition,
    possibleRootCause: result.engineeringSummary.mostProbableIssue,
    confidenceScore: result.confidence,
    recommendedAction: result.recommendationSummary.primaryAction,
  };
}
