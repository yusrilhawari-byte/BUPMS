import type { BurnerPerformanceCalculationResult } from "./formula";
import type { BurnerPerformanceEvidence } from "./evidence";
import { BURNER_PERFORMANCE_METADATA } from "./metadata";

import { BURNER_PERFORMANCE_THRESHOLDS, type BurnerPerformanceStatus } from "./thresholds";

export type RecommendationSeverity = "low" | "medium" | "high";
export type BurnerPerformanceRecommendation = {
  severity: RecommendationSeverity; possibleRootCauses: string[]; recommendedInspection: string[];
  recommendedAction: string; estimatedGasSavingPlaceholder: string; estimatedCostSavingPlaceholder: string;
  inspectionPriority: string; estimatedTime: string;
};

function mapSeverity(status: BurnerPerformanceStatus): RecommendationSeverity {
  if (status === "critical") return "high";
  if (status === "warning") return "medium";
  return "low";
}

export function buildBurnerPerformanceRecommendation(calculation: BurnerPerformanceCalculationResult, _evidence: BurnerPerformanceEvidence): BurnerPerformanceRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity,
    possibleRootCauses: ["Excess combustion air", "Burner tuning deviation", "Flame impingement", "Sensor drift"],
    recommendedInspection: ["Verify burner air-fuel ratio", "Check combustion analyzer calibration", "Inspect flame pattern"],
    recommendedAction: `Adjust combustion parameters to move ${BURNER_PERFORMANCE_METADATA.title} toward ${BURNER_PERFORMANCE_THRESHOLDS.normal} ${BURNER_PERFORMANCE_METADATA.unit} target.`,
    estimatedGasSavingPlaceholder: "Estimated gas saving — placeholder.",
    estimatedCostSavingPlaceholder: "Estimated cost saving — placeholder.",
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
