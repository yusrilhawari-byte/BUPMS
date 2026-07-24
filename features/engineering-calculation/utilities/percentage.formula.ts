import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { createFormulaExecutor } from "@/features/engineering-calculation/shared/formula.factory";
import {
  buildInterpretation,
  statusToRating,
} from "@/features/engineering-calculation/shared/threshold.helper";
import {
  mergeValidationResults,
  validateNonZeroDenominator,
  validateRequiredNumbers,
} from "@/features/engineering-calculation/shared/validation.helper";

export type PercentageInput = {
  part: number;
  whole: number;
};

export const percentageFormula: FormulaModule<PercentageInput> = {
  name: "Percentage",
  category: "utilities",
  reference: "GENERIC_ENGINEERING",
  unit: "%",
  validate: (input) =>
    mergeValidationResults(
      validateRequiredNumbers(input, ["part", "whole"]),
      validateNonZeroDenominator(input.whole, "whole")
    ),
  calculate: (input) => (input.part / input.whole) * 100,
  interpret: (value) => ({
    status: "GOOD",
    rating: statusToRating("GOOD"),
    interpretation: buildInterpretation(
      "GOOD",
      { GOOD: `Percentage is ${value}%.` },
      "Percentage calculated."
    ),
  }),
};

export const calculatePercentage = createFormulaExecutor(percentageFormula);
