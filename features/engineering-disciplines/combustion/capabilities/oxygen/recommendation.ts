import type { OxygenCalculationResult } from "./formula";
import type { OxygenEvidence } from "./evidence";
import { OXYGEN_METADATA } from "./metadata";

import { OXYGEN_THRESHOLDS, type OxygenStatus } from "./thresholds";

export type RecommendationSeverity = "low" | "medium" | "high";
export type OxygenRecommendation = {
  severity: RecommendationSeverity; possibleRootCauses: string[]; recommendedInspection: string[];
  recommendedAction: string; estimatedGasSavingPlaceholder: string; estimatedCostSavingPlaceholder: string;
  inspectionPriority: string; estimatedTime: string;
};

function mapSeverity(status: OxygenStatus): RecommendationSeverity {
  if (status === "critical") return "high";
  if (status === "warning") return "medium";
  return "low";
}

export function buildOxygenRecommendation(calculation: OxygenCalculationResult, _evidence: OxygenEvidence): OxygenRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity,
    possibleRootCauses: ["Excess combustion air", "Burner tuning deviation", "Flame impingement", "Sensor drift"],
    recommendedInspection: ["Verify burner air-fuel ratio", "Check combustion analyzer calibration", "Inspect flame pattern"],
    recommendedAction: `Adjust combustion parameters to move ${OXYGEN_METADATA.title} toward ${OXYGEN_THRESHOLDS.normal} ${OXYGEN_METADATA.unit} target.`,
    estimatedGasSavingPlaceholder: "Estimated gas saving — placeholder.",
    estimatedCostSavingPlaceholder: "Estimated cost saving — placeholder.",
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
