import type { FeedwaterPressureCalculationResult } from "./formula";
import type { FeedwaterPressureEvidence } from "./evidence";
import { FEEDWATER_PRESSURE_METADATA } from "./metadata";
import { FEEDWATER_PRESSURE_THRESHOLDS, type FeedwaterPressureStatus } from "./thresholds";

export type FeedwaterPressureRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: FeedwaterPressureStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildFeedwaterPressureRecommendation(calculation: FeedwaterPressureCalculationResult, evidence: FeedwaterPressureEvidence): FeedwaterPressureRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Control setpoint deviation"],
    recommendedInspection: ["Verify sensor calibration", "Check pump and economizer performance"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
