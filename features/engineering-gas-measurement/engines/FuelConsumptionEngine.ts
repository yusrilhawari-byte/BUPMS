import { buildEngineeringMetadata } from "@/features/engineering-gas-measurement/metadata/engineering-metadata.builder";
import { validateFuelConsumptionInput } from "@/features/engineering-gas-measurement/validation/gas-measurement.validation";
import type {
  FuelConsumptionInput,
  FuelConsumptionResult,
  GasMeasurementConfig,
} from "@/features/engineering-gas-measurement/types/gas-measurement.types";

const FUEL_CONSUMPTION_FORMULA = "GasUsage = CurrentTotalizer − PreviousTotalizer";
const AVERAGE_FLOW_FORMULA = "AverageFlow = GasUsage / IntervalHours";

/**
 * Computes interval gas usage and average flow from totalizer readings.
 * Returns engineering warnings instead of throwing on invalid inputs.
 */
export function calculateFuelConsumption(
  input: FuelConsumptionInput,
  config: GasMeasurementConfig
): FuelConsumptionResult {
  const validation = validateFuelConsumptionInput(input);
  const unit = config.engineeringUnit;
  const flowUnit = `${unit}/h`;
  const formula = `${FUEL_CONSUMPTION_FORMULA}; ${AVERAGE_FLOW_FORMULA}`;

  const canComputeDelta =
    Number.isFinite(input.currentTotalizer) &&
    input.previousTotalizer !== null &&
    Number.isFinite(input.previousTotalizer);

  const gasUsage = canComputeDelta
    ? input.currentTotalizer - (input.previousTotalizer as number)
    : 0;

  const canComputeFlow =
    canComputeDelta && Number.isFinite(input.intervalHours) && input.intervalHours > 0;
  const averageFlow = canComputeFlow ? gasUsage / input.intervalHours : 0;

  const resultValidation = { ...validation };
  if (canComputeDelta && gasUsage < 0 && resultValidation.isValid) {
    resultValidation.warnings.push(
      "Negative consumption detected — verify totalizer rollover or reading sequence."
    );
    resultValidation.isValid = false;
  }

  const previous = input.previousTotalizer;
  const confidence =
    resultValidation.warnings.length === 0 && resultValidation.isValid ? "high" : "medium";

  return {
    gasUsage,
    averageFlow,
    gasUsagePerHour: averageFlow,
    unit,
    flowUnit,
    validation: resultValidation,
    formula,
    metadata: buildEngineeringMetadata({
      formula,
      variables: {
        CurrentTotalizer: input.currentTotalizer,
        PreviousTotalizer: previous,
        IntervalHours: input.intervalHours,
        GasUsage: gasUsage,
        AverageFlow: averageFlow,
      },
      units: {
        GasUsage: unit,
        AverageFlow: flowUnit,
        IntervalHours: "h",
      },
      source: resultValidation.isValid
        ? `${config.meterModel ?? "Gas Meter"} → ${config.converterModel ?? "Volume Converter"}`
        : (config.meterModel ?? "Gas Meter Totalizer"),
      confidence: resultValidation.isValid ? confidence : "low",
      engineeringNotes: resultValidation.isValid
        ? "Fuel consumption derived from cumulative base totalizer (Vb) per configured measurement basis."
        : resultValidation.warnings.join(" "),
      evidenceReference: resultValidation.isValid
        ? "fuel-consumption-engine"
        : "fuel-consumption-engine-validation",
      config,
    }),
  };
}

export const fuelConsumptionEngine = {
  calculate: calculateFuelConsumption,
};
