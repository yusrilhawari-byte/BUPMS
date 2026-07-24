import type { SteamDistributionCalculationResult } from "./formula";
import type { SteamDistributionEvidence } from "./evidence";
import { STEAM_DISTRIBUTION_METADATA } from "./metadata";
import { STEAM_DISTRIBUTION_THRESHOLDS, type SteamDistributionStatus } from "./thresholds";

export type SteamDistributionRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: SteamDistributionStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildSteamDistributionRecommendation(calculation: SteamDistributionCalculationResult, evidence: SteamDistributionEvidence): SteamDistributionRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Control setpoint deviation"],
    recommendedInspection: ["Verify sensor calibration", "Check header and distribution performance"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
