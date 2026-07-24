import type { SteamTemperatureCalculationResult } from "./formula";
import type { SteamTemperatureEvidence } from "./evidence";
import { STEAM_TEMPERATURE_METADATA } from "./metadata";
import { STEAM_TEMPERATURE_THRESHOLDS, type SteamTemperatureStatus } from "./thresholds";

export type SteamTemperatureRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: SteamTemperatureStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildSteamTemperatureRecommendation(calculation: SteamTemperatureCalculationResult, evidence: SteamTemperatureEvidence): SteamTemperatureRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Control setpoint deviation"],
    recommendedInspection: ["Verify sensor calibration", "Check header and distribution performance"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
