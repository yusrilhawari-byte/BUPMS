import type { FlueGasLossCalculationResult } from "./formula";
import type { FlueGasLossEvidence } from "./evidence";
import { FLUE_GAS_LOSS_METADATA } from "./metadata";

import { FLUE_GAS_LOSS_THRESHOLDS, type FlueGasLossStatus } from "./thresholds";

export type RecommendationSeverity = "low" | "medium" | "high";
export type FlueGasLossRecommendation = {
  severity: RecommendationSeverity; possibleRootCauses: string[]; recommendedInspection: string[];
  recommendedAction: string; estimatedGasSavingPlaceholder: string; estimatedCostSavingPlaceholder: string;
  inspectionPriority: string; estimatedTime: string;
};

function mapSeverity(status: FlueGasLossStatus): RecommendationSeverity {
  if (status === "critical") return "high";
  if (status === "warning") return "medium";
  return "low";
}

export function buildFlueGasLossRecommendation(calculation: FlueGasLossCalculationResult, _evidence: FlueGasLossEvidence): FlueGasLossRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity,
    possibleRootCauses: ["Excess combustion air", "Burner tuning deviation", "Flame impingement", "Sensor drift"],
    recommendedInspection: ["Verify burner air-fuel ratio", "Check combustion analyzer calibration", "Inspect flame pattern"],
    recommendedAction: `Adjust combustion parameters to move ${FLUE_GAS_LOSS_METADATA.title} toward ${FLUE_GAS_LOSS_THRESHOLDS.normal} ${FLUE_GAS_LOSS_METADATA.unit} target.`,
    estimatedGasSavingPlaceholder: "Estimated gas saving — placeholder.",
    estimatedCostSavingPlaceholder: "Estimated cost saving — placeholder.",
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
