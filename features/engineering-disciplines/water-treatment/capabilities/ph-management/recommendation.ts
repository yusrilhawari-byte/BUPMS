import type { PhManagementCalculationResult } from "./formula";
import type { PhManagementEvidence } from "./evidence";
import { PH_MANAGEMENT_METADATA } from "./metadata";
import { PH_MANAGEMENT_THRESHOLDS, type PhManagementStatus } from "./thresholds";

export type PhManagementRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: PhManagementStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildPhManagementRecommendation(calculation: PhManagementCalculationResult, evidence: PhManagementEvidence): PhManagementRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Chemical program deviation"],
    recommendedInspection: ["Verify analyzer calibration", "Inspect water treatment equipment"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–60 minutes",
  };
}
