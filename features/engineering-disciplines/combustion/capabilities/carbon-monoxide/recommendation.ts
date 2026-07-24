import type { CarbonMonoxideCalculationResult } from "./formula";
import type { CarbonMonoxideEvidence } from "./evidence";
import { CARBON_MONOXIDE_METADATA } from "./metadata";

import { CARBON_MONOXIDE_THRESHOLDS, type CarbonMonoxideStatus } from "./thresholds";

export type RecommendationSeverity = "low" | "medium" | "high";
export type CarbonMonoxideRecommendation = {
  severity: RecommendationSeverity; possibleRootCauses: string[]; recommendedInspection: string[];
  recommendedAction: string; estimatedGasSavingPlaceholder: string; estimatedCostSavingPlaceholder: string;
  inspectionPriority: string; estimatedTime: string;
};

function mapSeverity(status: CarbonMonoxideStatus): RecommendationSeverity {
  if (status === "critical") return "high";
  if (status === "warning") return "medium";
  return "low";
}

export function buildCarbonMonoxideRecommendation(calculation: CarbonMonoxideCalculationResult, _evidence: CarbonMonoxideEvidence): CarbonMonoxideRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity,
    possibleRootCauses: ["Excess combustion air", "Burner tuning deviation", "Flame impingement", "Sensor drift"],
    recommendedInspection: ["Verify burner air-fuel ratio", "Check combustion analyzer calibration", "Inspect flame pattern"],
    recommendedAction: `Adjust combustion parameters to move ${CARBON_MONOXIDE_METADATA.title} toward ${CARBON_MONOXIDE_THRESHOLDS.normal} ${CARBON_MONOXIDE_METADATA.unit} target.`,
    estimatedGasSavingPlaceholder: "Estimated gas saving — placeholder.",
    estimatedCostSavingPlaceholder: "Estimated cost saving — placeholder.",
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
