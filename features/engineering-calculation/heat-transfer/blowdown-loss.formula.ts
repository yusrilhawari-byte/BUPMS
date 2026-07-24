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

export type BlowdownLossInput = {
  blowdownFlowRate: number;
  blowdownEnthalpy: number;
  feedwaterEnthalpy: number;
  fuelEnergyInput: number;
};

const BLOWDOWN_LOSS_THRESHOLDS = {
  excellent: 1,
  good: 2,
  warning: 4,
  critical: 6,
};

export const blowdownLossFormula: FormulaModule<BlowdownLossInput> = {
  name: "Blowdown Loss",
  category: "heat-transfer",
  reference: "ASME",
  unit: "%",
  validate: (input) =>
    mergeValidationResults(
      validatePositiveFields(input, [
        "blowdownFlowRate",
        "blowdownEnthalpy",
        "feedwaterEnthalpy",
        "fuelEnergyInput",
      ]),
      validateNonZeroDenominator(input.fuelEnergyInput, "fuelEnergyInput")
    ),
  calculate: (input) => {
    const loss =
      input.blowdownFlowRate * (input.blowdownEnthalpy - input.feedwaterEnthalpy);
    return (loss / input.fuelEnergyInput) * 100;
  },
  interpret: (value) => {
    const status = evaluateLowerIsBetter(value, BLOWDOWN_LOSS_THRESHOLDS);
    return {
      status,
      rating: statusToRating(status),
      interpretation: buildInterpretation(status, {
        EXCELLENT: "Blowdown heat loss is minimal.",
        GOOD: "Blowdown loss within acceptable range.",
        WARNING: "Elevated blowdown loss — review water treatment and CoC.",
        CRITICAL: "Blowdown loss critically high — excessive energy waste.",
      }, "Blowdown loss could not be classified."),
    };
  },
};

export const calculateBlowdownLoss = createFormulaExecutor(blowdownLossFormula);
