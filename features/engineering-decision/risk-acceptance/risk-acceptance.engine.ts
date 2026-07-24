import type {
  DecisionEvaluationContext,
  DecisionTemplate,
  DecisionUrgency,
  EngineeringDecision,
} from "@/features/engineering-decision/types/decision.types";
import { ROI_RISK_ACCEPTANCE_THRESHOLD } from "@/features/engineering-decision/constants/decision-config";
import { classifyROITier } from "@/features/engineering-decision/roi/roi.engine";

export type RiskAcceptanceResult = {
  accepted: boolean;
  reason: string;
  adjustedUrgency: DecisionUrgency;
};

/** Evaluates whether a decision risk can be accepted. */
export function evaluateRiskAcceptance(
  template: DecisionTemplate,
  context: DecisionEvaluationContext,
  roi: number
): RiskAcceptanceResult {
  if (template.strategy === "RISK_ACCEPTANCE") {
    return {
      accepted: true,
      reason: "Low-impact item within acceptable operational risk tolerance.",
      adjustedUrgency: "ACCEPTED_RISK",
    };
  }

  if (context.priority === "CRITICAL" || context.shutdownRequired) {
    return {
      accepted: false,
      reason: "Critical priority or shutdown requirement — risk cannot be accepted.",
      adjustedUrgency: context.urgency,
    };
  }

  if (roi < ROI_RISK_ACCEPTANCE_THRESHOLD && context.priority === "LOW") {
    return {
      accepted: true,
      reason: `ROI ${roi}% below acceptance threshold with low priority.`,
      adjustedUrgency: "ACCEPTED_RISK",
    };
  }

  if (template.strategy === "DEFERRED_MAINTENANCE" && roi < 50) {
    return {
      accepted: false,
      reason: "Deferred maintenance scheduled for next planned outage.",
      adjustedUrgency: "DEFERRED",
    };
  }

  return {
    accepted: false,
    reason: "Action required within standard implementation window.",
    adjustedUrgency: context.urgency,
  };
}

/** Filters decisions into accepted risk queue. */
export function filterAcceptedRisks(decisions: EngineeringDecision[]): EngineeringDecision[] {
  return decisions.filter((d) => d.urgency === "ACCEPTED_RISK");
}

/** Determines if decision should be deferred based on ROI tier. */
export function shouldDefer(decision: EngineeringDecision): boolean {
  const tier = classifyROITier(decision.estimatedROI);
  return tier === "deferred" || tier === "risk" || decision.urgency === "DEFERRED";
}

export const riskAcceptanceEngine = {
  evaluate: evaluateRiskAcceptance,
  filterAccepted: filterAcceptedRisks,
  shouldDefer,
};
