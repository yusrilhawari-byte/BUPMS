import type {
  DecisionEvaluationContext,
  DecisionPriority,
  DecisionTemplate,
  DecisionUrgency,
} from "@/features/engineering-decision/types/decision.types";
import {
  DECISION_PRIORITY_WEIGHT,
  DECISION_URGENCY_SCORE,
} from "@/features/engineering-decision/constants/decision-config";
import { clamp } from "@/features/engineering-decision/shared/validation.helper";

/** Computes decision priority from template and context. */
export function computeDecisionPriority(
  template: DecisionTemplate,
  context: DecisionEvaluationContext
): DecisionPriority {
  const templateScore = DECISION_PRIORITY_WEIGHT[template.basePriority];
  const contextScore = DECISION_PRIORITY_WEIGHT[context.priority];
  const composite = templateScore * 0.4 + contextScore * 0.6;

  if (composite >= 85) return "CRITICAL";
  if (composite >= 65) return "HIGH";
  if (composite >= 40) return "MEDIUM";
  return "LOW";
}

/** Computes decision urgency from template and context. */
export function computeDecisionUrgency(
  template: DecisionTemplate,
  context: DecisionEvaluationContext,
  roi: number
): DecisionUrgency {
  if (template.strategy === "RISK_ACCEPTANCE") return "ACCEPTED_RISK";
  if (template.strategy === "DEFERRED_MAINTENANCE" && roi < 50) return "DEFERRED";
  if (context.urgency === "IMMEDIATE" || template.strategy === "EMERGENCY_SHUTDOWN") {
    return "IMMEDIATE";
  }
  if (context.urgency === "TODAY" || template.strategy === "IMMEDIATE_SAFETY") {
    return "TODAY";
  }
  if (roi >= 150) return "THIS_WEEK";
  if (context.urgency === "THIS_WEEK") return "THIS_WEEK";
  if (roi >= 50) return "PLANNED";
  if (roi < 25 && context.priority === "LOW") return "ACCEPTED_RISK";
  return "DEFERRED";
}

/** Computes raw decision score before ranking. */
export function computeDecisionScore(
  priority: DecisionPriority,
  confidence: number,
  roi: number,
  urgency: DecisionUrgency
): number {
  const priorityScore = DECISION_PRIORITY_WEIGHT[priority];
  const urgencyScore = DECISION_URGENCY_SCORE[urgency];
  const roiScore = clamp(roi, 0, 500);
  const confidenceScore = confidence;

  const score =
    priorityScore * 0.35 +
    urgencyScore * 0.25 +
    roiScore * 0.2 +
    confidenceScore * 0.2;

  return Math.round(score * 100) / 100;
}

export const priorityEngine = {
  priority: computeDecisionPriority,
  urgency: computeDecisionUrgency,
  score: computeDecisionScore,
};
