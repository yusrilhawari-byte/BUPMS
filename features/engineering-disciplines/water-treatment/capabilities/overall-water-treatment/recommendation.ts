import type { OverallWaterTreatmentCalculationResult } from "./formula";
import type { OverallWaterTreatmentEvidence } from "./evidence";
import { OVERALL_WATER_TREATMENT_METADATA } from "./metadata";
import { OVERALL_WATER_TREATMENT_THRESHOLDS, type OverallWaterTreatmentStatus } from "./thresholds";

export type OverallWaterTreatmentRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: OverallWaterTreatmentStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildOverallWaterTreatmentRecommendation(calculation: OverallWaterTreatmentCalculationResult, evidence: OverallWaterTreatmentEvidence): OverallWaterTreatmentRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Chemical program deviation"],
    recommendedInspection: ["Verify analyzer calibration", "Inspect water treatment equipment"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–60 minutes",
  };
}
