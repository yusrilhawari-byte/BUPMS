import type { SteamQualityCalculationResult } from "./formula";
import type { SteamQualityEvidence } from "./evidence";
import { STEAM_QUALITY_METADATA } from "./metadata";
import { STEAM_QUALITY_THRESHOLDS, type SteamQualityStatus } from "./thresholds";

export type SteamQualityRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: SteamQualityStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildSteamQualityRecommendation(calculation: SteamQualityCalculationResult, evidence: SteamQualityEvidence): SteamQualityRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Control setpoint deviation"],
    recommendedInspection: ["Verify sensor calibration", "Check header and distribution performance"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
