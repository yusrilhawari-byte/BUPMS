import type { SteamDemandCalculationResult } from "./formula";
import type { SteamDemandEvidence } from "./evidence";
import { STEAM_DEMAND_METADATA } from "./metadata";
import { STEAM_DEMAND_THRESHOLDS, type SteamDemandStatus } from "./thresholds";

export type SteamDemandRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: SteamDemandStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildSteamDemandRecommendation(calculation: SteamDemandCalculationResult, evidence: SteamDemandEvidence): SteamDemandRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Control setpoint deviation"],
    recommendedInspection: ["Verify sensor calibration", "Check header and distribution performance"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
