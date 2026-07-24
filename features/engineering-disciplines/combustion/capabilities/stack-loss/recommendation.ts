import type { StackLossCalculationResult } from "./formula";
import type { StackLossEvidence } from "./evidence";
import { STACK_LOSS_METADATA } from "./metadata";

import { STACK_LOSS_THRESHOLDS, type StackLossStatus } from "./thresholds";

export type RecommendationSeverity = "low" | "medium" | "high";
export type StackLossRecommendation = {
  severity: RecommendationSeverity; possibleRootCauses: string[]; recommendedInspection: string[];
  recommendedAction: string; estimatedGasSavingPlaceholder: string; estimatedCostSavingPlaceholder: string;
  inspectionPriority: string; estimatedTime: string;
};

function mapSeverity(status: StackLossStatus): RecommendationSeverity {
  if (status === "critical") return "high";
  if (status === "warning") return "medium";
  return "low";
}

export function buildStackLossRecommendation(calculation: StackLossCalculationResult, _evidence: StackLossEvidence): StackLossRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity,
    possibleRootCauses: ["Excess combustion air", "Burner tuning deviation", "Flame impingement", "Sensor drift"],
    recommendedInspection: ["Verify burner air-fuel ratio", "Check combustion analyzer calibration", "Inspect flame pattern"],
    recommendedAction: `Adjust combustion parameters to move ${STACK_LOSS_METADATA.title} toward ${STACK_LOSS_THRESHOLDS.normal} ${STACK_LOSS_METADATA.unit} target.`,
    estimatedGasSavingPlaceholder: "Estimated gas saving — placeholder.",
    estimatedCostSavingPlaceholder: "Estimated cost saving — placeholder.",
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
