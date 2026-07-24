import type { SoftenerPerformanceCalculationResult } from "./formula";
import type { SoftenerPerformanceEvidence } from "./evidence";
import { SOFTENER_PERFORMANCE_METADATA } from "./metadata";
import { SOFTENER_PERFORMANCE_THRESHOLDS, type SoftenerPerformanceStatus } from "./thresholds";

export type SoftenerPerformanceRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: SoftenerPerformanceStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildSoftenerPerformanceRecommendation(calculation: SoftenerPerformanceCalculationResult, evidence: SoftenerPerformanceEvidence): SoftenerPerformanceRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Chemical program deviation"],
    recommendedInspection: ["Verify analyzer calibration", "Inspect water treatment equipment"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–60 minutes",
  };
}
