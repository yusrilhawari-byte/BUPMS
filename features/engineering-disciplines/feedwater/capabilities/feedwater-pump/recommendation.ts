import type { FeedwaterPumpCalculationResult } from "./formula";
import type { FeedwaterPumpEvidence } from "./evidence";
import { FEEDWATER_PUMP_METADATA } from "./metadata";
import { FEEDWATER_PUMP_THRESHOLDS, type FeedwaterPumpStatus } from "./thresholds";

export type FeedwaterPumpRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: FeedwaterPumpStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildFeedwaterPumpRecommendation(calculation: FeedwaterPumpCalculationResult, evidence: FeedwaterPumpEvidence): FeedwaterPumpRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Control setpoint deviation"],
    recommendedInspection: ["Verify sensor calibration", "Check pump and economizer performance"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
