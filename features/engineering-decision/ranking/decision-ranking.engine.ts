import type {
  DecisionRankingInput,
  DecisionUrgency,
  EngineeringDecision,
} from "@/features/engineering-decision/types/decision.types";
import {
  DECISION_RANK_WEIGHTS,
  DECISION_PRIORITY_WEIGHT,
  DECISION_URGENCY_SCORE,
} from "@/features/engineering-decision/constants/decision-config";
import { clamp } from "@/features/engineering-decision/shared/validation.helper";

/** Computes rank score: Priority × ROI × Confidence × Urgency (weighted). */
export function computeDecisionRankScore(input: DecisionRankingInput): number {
  const priorityScore = DECISION_PRIORITY_WEIGHT[input.priority];
  const roiScore = clamp(input.estimatedROI, 0, 500);
  const confidenceScore = input.confidence;
  const urgencyScore = DECISION_URGENCY_SCORE[input.urgency];

  const score =
    priorityScore * DECISION_RANK_WEIGHTS.priority +
    roiScore * DECISION_RANK_WEIGHTS.roi +
    confidenceScore * DECISION_RANK_WEIGHTS.confidence +
    urgencyScore * DECISION_RANK_WEIGHTS.urgency;

  return Math.round(score * 100) / 100;
}

/** Ranks decisions by decision score descending. */
export function rankDecisions(decisions: EngineeringDecision[]): EngineeringDecision[] {
  return [...decisions]
    .map((decision, index) => ({
      ...decision,
      decisionScore: computeDecisionRankScore({
        priority: decision.priority,
        decisionScore: decision.decisionScore,
        confidence: decision.confidence,
        estimatedROI: decision.estimatedROI,
        urgency: decision.urgency,
      }),
      actionQueuePosition: index + 1,
    }))
    .sort((a, b) => b.decisionScore - a.decisionScore)
    .map((decision, index) => ({
      ...decision,
      actionQueuePosition: index + 1,
    }));
}

/** Filters decisions by urgency category. */
export function filterByUrgency(
  decisions: EngineeringDecision[],
  urgencies: DecisionUrgency[]
): EngineeringDecision[] {
  return decisions.filter((d) => urgencies.includes(d.urgency));
}

/** Filters decisions by priority. */
export function filterByPriority(
  decisions: EngineeringDecision[],
  priority: EngineeringDecision["priority"]
): EngineeringDecision[] {
  return decisions.filter((d) => d.priority === priority);
}

export const decisionRankingEngine = {
  rank: rankDecisions,
  score: computeDecisionRankScore,
  filterByUrgency,
  filterByPriority,
};
