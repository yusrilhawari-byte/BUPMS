import type { GasMeasurementCalculationResult } from "./formula";
import { GAS_MEASUREMENT_METADATA } from "./metadata";
import type { GasMeasurementVariables } from "./variables";

export type GasMeasurementEvidence = {
  observation: string;
  engineeringInterpretation: string;
  calculationSummary: string;
  businessImpact: string;
  engineeringReference: string;
  confidence: number;
  evidenceChainSummary: string;
};

export function buildGasMeasurementEvidence(
  variables: GasMeasurementVariables,
  calculation: GasMeasurementCalculationResult
): GasMeasurementEvidence {
  return {
    observation: [
      `Gas measurement interval consumed ${calculation.gasUsageSm3} Sm³`,
      `at average ${calculation.averageFlowSm3PerH.toFixed(1)} Sm³/h`,
      `(${calculation.equivalentNm3PerH.toFixed(1)} Nm³/h equivalent).`,
      `Status: ${calculation.statusLabel}.`,
    ].join(" "),
    engineeringInterpretation: [
      `Base totalizer rose from ${variables.previousTotalizer.value} to ${variables.currentTotalizer.value} Sm³`,
      `over ${variables.intervalHours.value} h using ${variables.config.converterModel} AGA8-G2 correction.`,
      calculation.validationWarnings.length > 0
        ? `Warnings: ${calculation.validationWarnings.join("; ")}.`
        : "All validation checks passed.",
    ].join(" "),
    calculationSummary: calculation.calculationSummary,
    businessImpact: [
      `Fuel energy: ${calculation.fuelEnergyMMBTU.toFixed(3)} MMBTU per interval.`,
      `Specific fuel consumption: ${calculation.specificFuelConsumptionSm3PerTon.toFixed(1)} Sm³/t`,
      `at ${variables.steamProduction.value} t/h steam.`,
    ].join(" "),
    engineeringReference: GAS_MEASUREMENT_METADATA.engineeringReference,
    confidence: calculation.validationWarnings.length === 0 ? 88 : 62,
    evidenceChainSummary:
      "Raw Meter → Primary Volume (Vm) → Base Volume (Vb) → Gas Usage → Average Flow → Equivalent Nm³/h → MMBTU → SFC",
  };
}
