import type { FlashTankPerformanceCalculationResult } from "./formula";
import type { FlashTankPerformanceEvidence } from "./evidence";
import { FLASH_TANK_PERFORMANCE_METADATA } from "./metadata";
import { FLASH_TANK_PERFORMANCE_THRESHOLDS, type FlashTankPerformanceStatus } from "./thresholds";

export type FlashTankPerformanceRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: FlashTankPerformanceStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildFlashTankPerformanceRecommendation(calculation: FlashTankPerformanceCalculationResult, evidence: FlashTankPerformanceEvidence): FlashTankPerformanceRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Control setpoint deviation"],
    recommendedInspection: ["Verify sensor calibration", "Check header and distribution performance"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
