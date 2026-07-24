import type { ExcessAirCalculationResult } from "./formula";
import type { ExcessAirEvidence } from "./evidence";
import { EXCESS_AIR_METADATA } from "./metadata";

import { EXCESS_AIR_THRESHOLDS, type ExcessAirStatus } from "./thresholds";

export type RecommendationSeverity = "low" | "medium" | "high";
export type ExcessAirRecommendation = {
  severity: RecommendationSeverity; possibleRootCauses: string[]; recommendedInspection: string[];
  recommendedAction: string; estimatedGasSavingPlaceholder: string; estimatedCostSavingPlaceholder: string;
  inspectionPriority: string; estimatedTime: string;
};

function mapSeverity(status: ExcessAirStatus): RecommendationSeverity {
  if (status === "critical") return "high";
  if (status === "warning") return "medium";
  return "low";
}

export function buildExcessAirRecommendation(calculation: ExcessAirCalculationResult, _evidence: ExcessAirEvidence): ExcessAirRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity,
    possibleRootCauses: ["Excess combustion air", "Burner tuning deviation", "Flame impingement", "Sensor drift"],
    recommendedInspection: ["Verify burner air-fuel ratio", "Check combustion analyzer calibration", "Inspect flame pattern"],
    recommendedAction: `Adjust combustion parameters to move ${EXCESS_AIR_METADATA.title} toward ${EXCESS_AIR_THRESHOLDS.normal} ${EXCESS_AIR_METADATA.unit} target.`,
    estimatedGasSavingPlaceholder: "Estimated gas saving — placeholder.",
    estimatedCostSavingPlaceholder: "Estimated cost saving — placeholder.",
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
