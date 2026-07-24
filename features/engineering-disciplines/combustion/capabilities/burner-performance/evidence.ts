import type { BurnerPerformanceCalculationResult } from "./formula";
import { BURNER_PERFORMANCE_METADATA } from "./metadata";
import { BURNER_PERFORMANCE_THRESHOLDS } from "./thresholds";
import type { BurnerPerformanceVariables } from "./variables";

export type BurnerPerformanceEvidence = {
  observation: string; engineeringInterpretation: string; calculationSummary: string;
  trendMeaning: string; businessImpact: string; engineeringReference: string;
  confidence: number; targetComparison: string;
};

export function buildBurnerPerformanceEvidence(variables: BurnerPerformanceVariables, calculation: BurnerPerformanceCalculationResult): BurnerPerformanceEvidence {
  const { normal } = BURNER_PERFORMANCE_THRESHOLDS;
  const key = "burnerPerformanceIndex";
  return {
    observation: `${BURNER_PERFORMANCE_METADATA.title}: ${calculation[key]} ${BURNER_PERFORMANCE_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringInterpretation: "Burner performance below target suggests combustion tuning or mechanical inspection required.",
    calculationSummary: calculation.calculationSummary,
    trendMeaning: "Combustion parameter trending toward warning band over current shift.",
    businessImpact: "Fuel and energy loss associated with combustion deviation — placeholder for cost model.",
    engineeringReference: `${BURNER_PERFORMANCE_METADATA.engineeringReference} — ${BURNER_PERFORMANCE_METADATA.title}`,
    confidence: 78,
    targetComparison: `Target: ${normal} | Actual: ${calculation[key]} | Deviation: ${calculation.deviationFromTarget}`,
  };
}
