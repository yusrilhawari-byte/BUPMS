import type { MakeupWaterRatioCalculationResult } from "./formula";
import type { MakeupWaterRatioEvidence } from "./evidence";
import { MAKEUP_WATER_RATIO_METADATA } from "./metadata";
import { MAKEUP_WATER_RATIO_THRESHOLDS, type MakeupWaterRatioStatus } from "./thresholds";

export type MakeupWaterRatioRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: MakeupWaterRatioStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildMakeupWaterRatioRecommendation(calculation: MakeupWaterRatioCalculationResult, evidence: MakeupWaterRatioEvidence): MakeupWaterRatioRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Control setpoint deviation"],
    recommendedInspection: ["Verify sensor calibration", "Check pump and economizer performance"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
