import type { CombustionEfficiencyCalculationResult } from "./formula";
import type { CombustionEfficiencyEvidence } from "./evidence";
import { COMBUSTION_EFFICIENCY_METADATA } from "./metadata";

import { COMBUSTION_EFFICIENCY_THRESHOLDS, type CombustionEfficiencyStatus } from "./thresholds";

export type RecommendationSeverity = "low" | "medium" | "high";
export type CombustionEfficiencyRecommendation = {
  severity: RecommendationSeverity; possibleRootCauses: string[]; recommendedInspection: string[];
  recommendedAction: string; estimatedGasSavingPlaceholder: string; estimatedCostSavingPlaceholder: string;
  inspectionPriority: string; estimatedTime: string;
};

function mapSeverity(status: CombustionEfficiencyStatus): RecommendationSeverity {
  if (status === "critical") return "high";
  if (status === "warning") return "medium";
  return "low";
}

export function buildCombustionEfficiencyRecommendation(calculation: CombustionEfficiencyCalculationResult, _evidence: CombustionEfficiencyEvidence): CombustionEfficiencyRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity,
    possibleRootCauses: ["Excess combustion air", "Burner tuning deviation", "Flame impingement", "Sensor drift"],
    recommendedInspection: ["Verify burner air-fuel ratio", "Check combustion analyzer calibration", "Inspect flame pattern"],
    recommendedAction: `Adjust combustion parameters to move ${COMBUSTION_EFFICIENCY_METADATA.title} toward ${COMBUSTION_EFFICIENCY_THRESHOLDS.normal} ${COMBUSTION_EFFICIENCY_METADATA.unit} target.`,
    estimatedGasSavingPlaceholder: "Estimated gas saving — placeholder.",
    estimatedCostSavingPlaceholder: "Estimated cost saving — placeholder.",
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
