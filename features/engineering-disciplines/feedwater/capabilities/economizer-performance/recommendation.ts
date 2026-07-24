import type { EconomizerPerformanceCalculationResult } from "./formula";
import type { EconomizerPerformanceEvidence } from "./evidence";
import { ECONOMIZER_PERFORMANCE_METADATA } from "./metadata";
import { ECONOMIZER_PERFORMANCE_THRESHOLDS, type EconomizerPerformanceStatus } from "./thresholds";

export type EconomizerPerformanceRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: EconomizerPerformanceStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildEconomizerPerformanceRecommendation(calculation: EconomizerPerformanceCalculationResult, evidence: EconomizerPerformanceEvidence): EconomizerPerformanceRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Control setpoint deviation"],
    recommendedInspection: ["Verify sensor calibration", "Check pump and economizer performance"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
