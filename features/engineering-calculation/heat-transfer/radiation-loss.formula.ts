import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { createFormulaExecutor } from "@/features/engineering-calculation/shared/formula.factory";
import {
  buildInterpretation,
  evaluateLowerIsBetter,
  statusToRating,
} from "@/features/engineering-calculation/shared/threshold.helper";
import {
  mergeValidationResults,
  validateNonZeroDenominator,
  validatePositiveFields,
} from "@/features/engineering-calculation/shared/validation.helper";

export type RadiationLossInput = {
  radiationLossEnergy: number;
  fuelEnergyInput: number;
};

const RADIATION_LOSS_THRESHOLDS = {
  excellent: 0.5,
  good: 1,
  warning: 2,
  critical: 3,
};

export const radiationLossFormula: FormulaModule<RadiationLossInput> = {
  name: "Radiation Loss",
  category: "heat-transfer",
  reference: "ASME",
  unit: "%",
  validate: (input) =>
    mergeValidationResults(
      validatePositiveFields(input, ["radiationLossEnergy", "fuelEnergyInput"]),
      validateNonZeroDenominator(input.fuelEnergyInput, "fuelEnergyInput")
    ),
  calculate: (input) => (input.radiationLossEnergy / input.fuelEnergyInput) * 100,
  interpret: (value) => {
    const status = evaluateLowerIsBetter(value, RADIATION_LOSS_THRESHOLDS);
    return {
      status,
      rating: statusToRating(status),
      interpretation: buildInterpretation(status, {
        EXCELLENT: "Radiation and convection losses are minimal.",
        GOOD: "Surface heat losses within normal range.",
        WARNING: "Elevated surface losses — check insulation condition.",
        CRITICAL: "Surface losses critically high — insulation failure likely.",
      }, "Radiation loss could not be classified."),
    };
  },
};

export const calculateRadiationLoss = createFormulaExecutor(radiationLossFormula);
