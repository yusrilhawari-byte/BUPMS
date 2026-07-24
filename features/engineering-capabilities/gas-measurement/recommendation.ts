import type { GasMeasurementCalculationResult } from "./formula";
import type { GasMeasurementEvidence } from "./evidence";

export type GasMeasurementRecommendation = {
  recommendedAction: string;
  severity: "low" | "medium" | "high";
  rationale: string;
};

export function buildGasMeasurementRecommendation(
  calculation: GasMeasurementCalculationResult,
  evidence: GasMeasurementEvidence
): GasMeasurementRecommendation {
  if (calculation.status === "critical") {
    return {
      recommendedAction: "Investigate abnormally high gas flow — verify meter calibration and burner load.",
      severity: "high",
      rationale: evidence.engineeringInterpretation,
    };
  }
  if (calculation.validationWarnings.length > 0) {
    return {
      recommendedAction: "Review totalizer sequence and interval before using consumption for KPI reporting.",
      severity: "medium",
      rationale: calculation.validationWarnings.join("; "),
    };
  }
  return {
    recommendedAction: "Continue routine gas measurement per shift patrol schedule.",
    severity: "low",
    rationale: evidence.observation,
  };
}
