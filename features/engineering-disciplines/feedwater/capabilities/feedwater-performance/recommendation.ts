import type { FeedwaterPerformanceCalculationResult } from "./formula";
import type { FeedwaterPerformanceEvidence } from "./evidence";
import { FEEDWATER_PERFORMANCE_METADATA } from "./metadata";
import { FEEDWATER_PERFORMANCE_THRESHOLDS, type FeedwaterPerformanceStatus } from "./thresholds";

export type FeedwaterPerformanceRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: FeedwaterPerformanceStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildFeedwaterPerformanceRecommendation(calculation: FeedwaterPerformanceCalculationResult, evidence: FeedwaterPerformanceEvidence): FeedwaterPerformanceRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Control setpoint deviation"],
    recommendedInspection: ["Verify sensor calibration", "Check pump and economizer performance"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
