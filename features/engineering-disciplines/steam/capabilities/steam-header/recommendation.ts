import type { SteamHeaderCalculationResult } from "./formula";
import type { SteamHeaderEvidence } from "./evidence";
import { STEAM_HEADER_METADATA } from "./metadata";
import { STEAM_HEADER_THRESHOLDS, type SteamHeaderStatus } from "./thresholds";

export type SteamHeaderRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: SteamHeaderStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildSteamHeaderRecommendation(calculation: SteamHeaderCalculationResult, evidence: SteamHeaderEvidence): SteamHeaderRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Control setpoint deviation"],
    recommendedInspection: ["Verify sensor calibration", "Check header and distribution performance"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
