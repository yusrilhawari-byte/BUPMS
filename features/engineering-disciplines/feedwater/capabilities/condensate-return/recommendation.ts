import type { CondensateReturnCalculationResult } from "./formula";
import type { CondensateReturnEvidence } from "./evidence";
import { CONDENSATE_RETURN_METADATA } from "./metadata";
import { CONDENSATE_RETURN_THRESHOLDS, type CondensateReturnStatus } from "./thresholds";

export type CondensateReturnRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: CondensateReturnStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildCondensateReturnRecommendation(calculation: CondensateReturnCalculationResult, evidence: CondensateReturnEvidence): CondensateReturnRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Control setpoint deviation"],
    recommendedInspection: ["Verify sensor calibration", "Check pump and economizer performance"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
