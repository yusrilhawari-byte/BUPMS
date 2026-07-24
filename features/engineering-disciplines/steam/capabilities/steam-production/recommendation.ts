import type { SteamProductionCalculationResult } from "./formula";
import type { SteamProductionEvidence } from "./evidence";
import { STEAM_PRODUCTION_METADATA } from "./metadata";
import { STEAM_PRODUCTION_THRESHOLDS, type SteamProductionStatus } from "./thresholds";

export type SteamProductionRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: SteamProductionStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildSteamProductionRecommendation(calculation: SteamProductionCalculationResult, evidence: SteamProductionEvidence): SteamProductionRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Control setpoint deviation"],
    recommendedInspection: ["Verify sensor calibration", "Check header and distribution performance"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
