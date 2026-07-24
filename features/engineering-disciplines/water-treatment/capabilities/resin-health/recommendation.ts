import type { ResinHealthCalculationResult } from "./formula";
import type { ResinHealthEvidence } from "./evidence";
import { RESIN_HEALTH_METADATA } from "./metadata";
import { RESIN_HEALTH_THRESHOLDS, type ResinHealthStatus } from "./thresholds";

export type ResinHealthRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: ResinHealthStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildResinHealthRecommendation(calculation: ResinHealthCalculationResult, evidence: ResinHealthEvidence): ResinHealthRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Chemical program deviation"],
    recommendedInspection: ["Verify analyzer calibration", "Inspect water treatment equipment"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–60 minutes",
  };
}
