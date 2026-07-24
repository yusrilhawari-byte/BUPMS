import type { SteamPressureCalculationResult } from "./formula";
import type { SteamPressureEvidence } from "./evidence";
import { STEAM_PRESSURE_METADATA } from "./metadata";
import { STEAM_PRESSURE_THRESHOLDS, type SteamPressureStatus } from "./thresholds";

export type SteamPressureRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: SteamPressureStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildSteamPressureRecommendation(calculation: SteamPressureCalculationResult, evidence: SteamPressureEvidence): SteamPressureRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Control setpoint deviation"],
    recommendedInspection: ["Verify sensor calibration", "Check header and distribution performance"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
