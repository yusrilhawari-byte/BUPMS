import type { CarbonDioxideCalculationResult } from "./formula";
import type { CarbonDioxideEvidence } from "./evidence";
import { CARBON_DIOXIDE_METADATA } from "./metadata";

import { CARBON_DIOXIDE_THRESHOLDS, type CarbonDioxideStatus } from "./thresholds";

export type RecommendationSeverity = "low" | "medium" | "high";
export type CarbonDioxideRecommendation = {
  severity: RecommendationSeverity; possibleRootCauses: string[]; recommendedInspection: string[];
  recommendedAction: string; estimatedGasSavingPlaceholder: string; estimatedCostSavingPlaceholder: string;
  inspectionPriority: string; estimatedTime: string;
};

function mapSeverity(status: CarbonDioxideStatus): RecommendationSeverity {
  if (status === "critical") return "high";
  if (status === "warning") return "medium";
  return "low";
}

export function buildCarbonDioxideRecommendation(calculation: CarbonDioxideCalculationResult, _evidence: CarbonDioxideEvidence): CarbonDioxideRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity,
    possibleRootCauses: ["Excess combustion air", "Burner tuning deviation", "Flame impingement", "Sensor drift"],
    recommendedInspection: ["Verify burner air-fuel ratio", "Check combustion analyzer calibration", "Inspect flame pattern"],
    recommendedAction: `Adjust combustion parameters to move ${CARBON_DIOXIDE_METADATA.title} toward ${CARBON_DIOXIDE_THRESHOLDS.normal} ${CARBON_DIOXIDE_METADATA.unit} target.`,
    estimatedGasSavingPlaceholder: "Estimated gas saving — placeholder.",
    estimatedCostSavingPlaceholder: "Estimated cost saving — placeholder.",
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
