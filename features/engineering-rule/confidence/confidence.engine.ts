import type {
  RuleConditionGroup,
  RuleSeverity,
} from "@/features/engineering-rule/types/rule.types";
import { SEVERITY_CONFIDENCE_BONUS } from "@/features/engineering-rule/constants/rule-config";

export type ConfidenceInput = {
  confidenceWeight: number;
  conditionsMet: number;
  totalConditions: number;
  severity: RuleSeverity;
};

/** Computes rule confidence score (0–100). */
export function computeConfidence(input: ConfidenceInput): number {
  const { confidenceWeight, conditionsMet, totalConditions, severity } = input;

  const conditionRatio = totalConditions > 0 ? conditionsMet / totalConditions : 0;
  const conditionBonus = conditionRatio * 30;
  const severityBonus = SEVERITY_CONFIDENCE_BONUS[severity];

  const raw = confidenceWeight + conditionBonus + severityBonus;
  return Math.min(100, Math.round(raw * 100) / 100);
}

/** Computes confidence from condition group evaluation. */
export function computeRuleConfidence(
  confidenceWeight: number,
  severity: RuleSeverity,
  group: RuleConditionGroup,
  matchedCount: number
): number {
  return computeConfidence({
    confidenceWeight,
    conditionsMet: matchedCount,
    totalConditions: group.conditions.length,
    severity,
  });
}

export const confidenceEngine = {
  name: "confidence-engine",
  compute: computeRuleConfidence,
};
