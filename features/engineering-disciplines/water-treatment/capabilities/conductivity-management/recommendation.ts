import type { ConductivityManagementCalculationResult } from "./formula";
import type { ConductivityManagementEvidence } from "./evidence";
import { CONDUCTIVITY_MANAGEMENT_METADATA } from "./metadata";
import { CONDUCTIVITY_MANAGEMENT_THRESHOLDS, type ConductivityManagementStatus } from "./thresholds";

export type ConductivityManagementRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: ConductivityManagementStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildConductivityManagementRecommendation(calculation: ConductivityManagementCalculationResult, evidence: ConductivityManagementEvidence): ConductivityManagementRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Chemical program deviation"],
    recommendedInspection: ["Verify analyzer calibration", "Inspect water treatment equipment"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–60 minutes",
  };
}
