import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { COMBUSTION_EFFICIENCY_THRESHOLDS } from "@/features/engineering-calculation/constants/thresholds";
import { createFormulaExecutor } from "@/features/engineering-calculation/shared/formula.factory";
import {
  buildInterpretation,
  evaluateHigherIsBetter,
  statusToRating,
} from "@/features/engineering-calculation/shared/threshold.helper";
import {
  mergeValidationResults,
  validateNonZeroDenominator,
  validatePositiveFields,
} from "@/features/engineering-calculation/shared/validation.helper";

export type CombustionEfficiencyInput = {
  fuelEnergyInput: number;
  stackLoss: number;
  radiationLoss: number;
  blowdownLoss: number;
};

export const combustionEfficiencyFormula: FormulaModule<CombustionEfficiencyInput> = {
  name: "Combustion Efficiency",
  category: "combustion",
  reference: "ASME",
  unit: "%",
  validate: (input) =>
    mergeValidationResults(
      validatePositiveFields(input, [
        "fuelEnergyInput",
        "stackLoss",
        "radiationLoss",
        "blowdownLoss",
      ]),
      validateNonZeroDenominator(input.fuelEnergyInput, "fuelEnergyInput")
    ),
  calculate: (input) => {
    const totalLoss = input.stackLoss + input.radiationLoss + input.blowdownLoss;
    return ((input.fuelEnergyInput - totalLoss) / input.fuelEnergyInput) * 100;
  },
  interpret: (value) => {
    const status = evaluateHigherIsBetter(value, COMBUSTION_EFFICIENCY_THRESHOLDS);
    return {
      status,
      rating: statusToRating(status),
      interpretation: buildInterpretation(status, {
        EXCELLENT: "Combustion efficiency is excellent.",
        GOOD: "Combustion efficiency within target range.",
        WARNING: "Combustion efficiency below target — tune air/fuel ratio.",
        CRITICAL: "Combustion efficiency critically low.",
      }, "Combustion efficiency could not be classified."),
    };
  },
};

export const calculateCombustionEfficiency = createFormulaExecutor(
  combustionEfficiencyFormula
);
