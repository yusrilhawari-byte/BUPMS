import type { DeaeratorPerformanceCalculationResult } from "./formula";
import type { DeaeratorPerformanceEvidence } from "./evidence";
import { DEAERATOR_PERFORMANCE_METADATA } from "./metadata";
import { DEAERATOR_PERFORMANCE_THRESHOLDS, type DeaeratorPerformanceStatus } from "./thresholds";

export type DeaeratorPerformanceRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: DeaeratorPerformanceStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildDeaeratorPerformanceRecommendation(calculation: DeaeratorPerformanceCalculationResult, evidence: DeaeratorPerformanceEvidence): DeaeratorPerformanceRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Control setpoint deviation"],
    recommendedInspection: ["Verify sensor calibration", "Check pump and economizer performance"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
