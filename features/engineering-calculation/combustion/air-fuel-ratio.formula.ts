import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { createFormulaExecutor } from "@/features/engineering-calculation/shared/formula.factory";
import {
  buildInterpretation,
  evaluateInRange,
  statusToRating,
} from "@/features/engineering-calculation/shared/threshold.helper";
import {
  mergeValidationResults,
  validateNonZeroDenominator,
  validatePositiveFields,
} from "@/features/engineering-calculation/shared/validation.helper";

export type AirFuelRatioInput = {
  airFlowRate: number;
  fuelFlowRate: number;
};

const AIR_FUEL_RATIO_THRESHOLDS = {
  excellent: { min: 15, max: 20 },
  good: { min: 12, max: 25 },
  warning: { min: 10, max: 30 },
};

export const airFuelRatioFormula: FormulaModule<AirFuelRatioInput> = {
  name: "Air Fuel Ratio",
  category: "combustion",
  reference: "ASME",
  unit: "kg air/kg fuel",
  validate: (input) =>
    mergeValidationResults(
      validatePositiveFields(input, ["airFlowRate", "fuelFlowRate"]),
      validateNonZeroDenominator(input.fuelFlowRate, "fuelFlowRate")
    ),
  calculate: (input) => input.airFlowRate / input.fuelFlowRate,
  interpret: (value) => {
    const status = evaluateInRange(
      value,
      AIR_FUEL_RATIO_THRESHOLDS.excellent,
      AIR_FUEL_RATIO_THRESHOLDS.good,
      AIR_FUEL_RATIO_THRESHOLDS.warning
    );
    return {
      status,
      rating: statusToRating(status),
      interpretation: buildInterpretation(status, {
        EXCELLENT: "Air-to-fuel ratio is optimal for complete combustion.",
        GOOD: "Air-to-fuel ratio within acceptable range.",
        WARNING: "Air-to-fuel ratio deviating — risk of incomplete combustion or excess air.",
        CRITICAL: "Air-to-fuel ratio critically out of range.",
      }, "Air-to-fuel ratio could not be classified."),
    };
  },
};

export const calculateAirFuelRatio = createFormulaExecutor(airFuelRatioFormula);
