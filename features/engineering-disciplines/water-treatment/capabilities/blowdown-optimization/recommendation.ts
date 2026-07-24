import type { BlowdownOptimizationCalculationResult } from "./formula";
import type { BlowdownOptimizationEvidence } from "./evidence";
import { BLOWDOWN_OPTIMIZATION_METADATA } from "./metadata";
import { BLOWDOWN_OPTIMIZATION_THRESHOLDS, type BlowdownOptimizationStatus } from "./thresholds";

export type BlowdownOptimizationRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: BlowdownOptimizationStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildBlowdownOptimizationRecommendation(calculation: BlowdownOptimizationCalculationResult, evidence: BlowdownOptimizationEvidence): BlowdownOptimizationRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Chemical program deviation"],
    recommendedInspection: ["Verify analyzer calibration", "Inspect water treatment equipment"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–60 minutes",
  };
}
