import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { createFormulaExecutor } from "@/features/engineering-calculation/shared/formula.factory";
import {
  buildInterpretation,
  statusToRating,
} from "@/features/engineering-calculation/shared/threshold.helper";

export type MovingAverageInput = {
  values: number[];
  windowSize: number;
};

export const movingAverageFormula: FormulaModule<MovingAverageInput> = {
  name: "Moving Average",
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

    if (typeof input.windowSize !== "number" || input.windowSize <= 0) {
      return {
        valid: false,
        errors: [{ field: "windowSize", message: "Window size must be a positive number." }],
      };
    }

    return { valid: true, errors: [] };
  },
  calculate: (input) => {
    const window = input.values.slice(-input.windowSize);
    const sum = window.reduce((acc, v) => acc + v, 0);
    return sum / window.length;
  },
  interpret: (value, input) => ({
    status: "GOOD",
    rating: statusToRating("GOOD"),
    interpretation: buildInterpretation(
      "GOOD",
      {
        GOOD: `Moving average (window=${input.windowSize}) is ${value}.`,
      },
      "Moving average calculated."
    ),
  }),
};

export const calculateMovingAverage = createFormulaExecutor(movingAverageFormula);
