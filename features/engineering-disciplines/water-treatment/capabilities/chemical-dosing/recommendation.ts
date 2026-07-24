import type { ChemicalDosingCalculationResult } from "./formula";
import type { ChemicalDosingEvidence } from "./evidence";
import { CHEMICAL_DOSING_METADATA } from "./metadata";
import { CHEMICAL_DOSING_THRESHOLDS, type ChemicalDosingStatus } from "./thresholds";

export type ChemicalDosingRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: ChemicalDosingStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildChemicalDosingRecommendation(calculation: ChemicalDosingCalculationResult, evidence: ChemicalDosingEvidence): ChemicalDosingRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Chemical program deviation"],
    recommendedInspection: ["Verify analyzer calibration", "Inspect water treatment equipment"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–60 minutes",
  };
}
