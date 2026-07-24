import type { WaterHardnessCalculationResult } from "./formula";
import type { WaterHardnessEvidence } from "./evidence";
import { WATER_HARDNESS_METADATA } from "./metadata";
import { WATER_HARDNESS_THRESHOLDS, type WaterHardnessStatus } from "./thresholds";

export type WaterHardnessRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: WaterHardnessStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildWaterHardnessRecommendation(calculation: WaterHardnessCalculationResult, evidence: WaterHardnessEvidence): WaterHardnessRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Chemical program deviation"],
    recommendedInspection: ["Verify analyzer calibration", "Inspect water treatment equipment"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–60 minutes",
  };
}
