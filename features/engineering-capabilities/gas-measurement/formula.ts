import { runGasMeasurementPipeline } from "@/features/engineering-gas-measurement/evidence/gas-evidence-chain";
import type { GasMeasurementVariables } from "./variables";

export type GasMeasurementCalculationResult = {
  gasUsageSm3: number;
  averageFlowSm3PerH: number;
  equivalentNm3PerH: number;
  fuelEnergyMMBTU: number;
  specificFuelConsumptionSm3PerTon: number;
  status: "normal" | "warning" | "critical" | "unknown";
  statusLabel: string;
  calculationSummary: string;
  validationWarnings: string[];
};

export function calculateGasMeasurement(
  variables: GasMeasurementVariables
): GasMeasurementCalculationResult {
  const pipeline = runGasMeasurementPipeline({
    config: variables.config,
    fuelInput: {
      currentTotalizer: variables.currentTotalizer.value,
      previousTotalizer: variables.previousTotalizer.value,
      intervalHours: variables.intervalHours.value,
    },
    steamProductionTonPerH: variables.steamProduction.value,
  });

  const { fuelConsumption } = pipeline;
  const warnings = fuelConsumption.validation.warnings;

  let status: GasMeasurementCalculationResult["status"] = "normal";
  let statusLabel = "Normal";
  if (!fuelConsumption.validation.isValid) {
    status = "unknown";
    statusLabel = "Insufficient Data";
  } else if (warnings.length > 0) {
    status = "warning";
    statusLabel = "Engineering Warning";
  }

  return {
    gasUsageSm3: fuelConsumption.gasUsage,
    averageFlowSm3PerH: fuelConsumption.averageFlow,
    equivalentNm3PerH: pipeline.equivalentNm3PerHour ?? 0,
    fuelEnergyMMBTU: pipeline.fuelEnergyMMBTU ?? 0,
    specificFuelConsumptionSm3PerTon: pipeline.specificFuelConsumption ?? 0,
    status,
    statusLabel,
    calculationSummary: [
      `Gas usage: ${fuelConsumption.gasUsage} Sm³ over ${variables.intervalHours.value} h.`,
      `Average flow: ${fuelConsumption.averageFlow.toFixed(1)} Sm³/h.`,
      `Equivalent: ${(pipeline.equivalentNm3PerHour ?? 0).toFixed(1)} Nm³/h.`,
    ].join(" "),
    validationWarnings: warnings,
  };
}
