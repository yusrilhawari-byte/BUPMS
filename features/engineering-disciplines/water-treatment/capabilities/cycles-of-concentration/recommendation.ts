import type { CyclesOfConcentrationCalculationResult } from "./formula";
import type { CyclesOfConcentrationEvidence } from "./evidence";
import { CYCLES_OF_CONCENTRATION_METADATA } from "./metadata";
import { CYCLES_OF_CONCENTRATION_THRESHOLDS, type CyclesOfConcentrationStatus } from "./thresholds";

export type CyclesOfConcentrationRecommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: CyclesOfConcentrationStatus) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function buildCyclesOfConcentrationRecommendation(calculation: CyclesOfConcentrationCalculationResult, evidence: CyclesOfConcentrationEvidence): CyclesOfConcentrationRecommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Chemical program deviation"],
    recommendedInspection: ["Verify analyzer calibration", "Inspect water treatment equipment"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–60 minutes",
  };
}
