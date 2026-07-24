import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { createFormulaExecutor } from "@/features/engineering-calculation/shared/formula.factory";
import {
  buildInterpretation,
  statusToRating,
} from "@/features/engineering-calculation/shared/threshold.helper";

export type RollingAverageInput = {
  values: number[];
  windowSize: number;
};

export const rollingAverageFormula: FormulaModule<RollingAverageInput> = {
  name: "Rolling Average",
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
    const effectiveWindow = Math.min(input.windowSize, input.values.length);
    const window = input.values.slice(-effectiveWindow);
    return window.reduce((acc, v) => acc + v, 0) / window.length;
  },
  interpret: (value, input) => ({
    status: "GOOD",
    rating: statusToRating("GOOD"),
    interpretation: buildInterpretation(
      "GOOD",
      {
        GOOD: `Rolling average (window=${input.windowSize}) is ${value}.`,
      },
      "Rolling average calculated."
    ),
  }),
};

export const calculateRollingAverage = createFormulaExecutor(rollingAverageFormula);
