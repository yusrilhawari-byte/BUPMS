import type { FeedwaterTemperatureCalculationResult } from "./formula";
import type { FeedwaterTemperatureEvidence } from "./evidence";
import { FEEDWATER_TEMPERATURE_METADATA } from "./metadata";
import { FEEDWATER_TEMPERATURE_THRESHOLDS, type FeedwaterTemperatureStatus } from "./thresholds";

export type FeedwaterTemperatureRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: FeedwaterTemperatureStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildFeedwaterTemperatureRecommendation(calculation: FeedwaterTemperatureCalculationResult, evidence: FeedwaterTemperatureEvidence): FeedwaterTemperatureRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Control setpoint deviation"],
    recommendedInspection: ["Verify sensor calibration", "Check pump and economizer performance"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
