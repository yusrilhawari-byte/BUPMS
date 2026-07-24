import type { DeaeratorWaterQualityCalculationResult } from "./formula";
import type { DeaeratorWaterQualityEvidence } from "./evidence";
import { DEAERATOR_WATER_QUALITY_METADATA } from "./metadata";
import { DEAERATOR_WATER_QUALITY_THRESHOLDS, type DeaeratorWaterQualityStatus } from "./thresholds";

export type DeaeratorWaterQualityRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: DeaeratorWaterQualityStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildDeaeratorWaterQualityRecommendation(calculation: DeaeratorWaterQualityCalculationResult, evidence: DeaeratorWaterQualityEvidence): DeaeratorWaterQualityRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Chemical program deviation"],
    recommendedInspection: ["Verify analyzer calibration", "Inspect water treatment equipment"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–60 minutes",
  };
}
