import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { createFormulaExecutor } from "@/features/engineering-calculation/shared/formula.factory";
import {
  buildInterpretation,
  statusToRating,
} from "@/features/engineering-calculation/shared/threshold.helper";
import { validateRequiredNumbers } from "@/features/engineering-calculation/shared/validation.helper";

export type AverageInput = {
  values: number[];
};

export const averageFormula: FormulaModule<AverageInput> = {
  name: "Average",
  category: "utilities",
  reference: "GENERIC_ENGINEERING",
  unit: "unitless",
  validate: (input) => {
    if (!Array.isArray(input.values) || input.values.length === 0) {
      return {
        valid: false,
        errors: [{ field: "values", message: "At least one value is required." }],
      };
    }

    return validateRequiredNumbers({ values: input.values.length }, ["values"]);
  },
  calculate: (input) => {
    const sum = input.values.reduce((acc, v) => acc + v, 0);
    return sum / input.values.length;
  },
  interpret: (value) => ({
    status: "GOOD",
    rating: statusToRating("GOOD"),
    interpretation: buildInterpretation(
      "GOOD",
      { GOOD: `Average value is ${value}.` },
      "Average calculated."
    ),
  }),
};

export const calculateAverage = createFormulaExecutor(averageFormula);
