import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { BOILER_LOAD_THRESHOLDS } from "@/features/engineering-calculation/constants/thresholds";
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

export type BoilerLoadPercentageInput = {
  actualSteamOutput: number;
  ratedCapacity: number;
};

export const boilerLoadPercentageFormula: FormulaModule<BoilerLoadPercentageInput> = {
  name: "Boiler Load Percentage",
  category: "boiler",
  reference: "ASME",
  unit: "%",
  validate: (input) =>
    mergeValidationResults(
      validatePositiveFields(input, ["actualSteamOutput", "ratedCapacity"]),
      validateNonZeroDenominator(input.ratedCapacity, "ratedCapacity")
    ),
  calculate: (input) => (input.actualSteamOutput / input.ratedCapacity) * 100,
  interpret: (value) => {
    const status = evaluateInRange(
      value,
      BOILER_LOAD_THRESHOLDS.excellent,
      BOILER_LOAD_THRESHOLDS.good,
      BOILER_LOAD_THRESHOLDS.warning
    );
    return {
      status,
      rating: statusToRating(status),
      interpretation: buildInterpretation(status, {
        EXCELLENT: "Boiler load is in the optimal operating range (70–95%).",
        GOOD: "Boiler load is within acceptable operating range.",
        WARNING: "Boiler load outside optimal range — review turndown or capacity.",
        CRITICAL: "Boiler load critically low or overloaded — risk of inefficiency or damage.",
      }, "Boiler load could not be classified."),
    };
  },
};

export const calculateBoilerLoadPercentage = createFormulaExecutor(
  boilerLoadPercentageFormula
);
