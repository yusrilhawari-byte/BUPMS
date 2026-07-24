import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { createFormulaExecutor } from "@/features/engineering-calculation/shared/formula.factory";
import {
  buildInterpretation,
  statusToRating,
} from "@/features/engineering-calculation/shared/threshold.helper";

export type TrendInput = {
  values: number[];
};

export const trendFormula: FormulaModule<TrendInput> = {
  name: "Trend",
  category: "utilities",
  reference: "GENERIC_ENGINEERING",
  unit: "slope",
  validate: (input) => {
    if (!Array.isArray(input.values) || input.values.length < 2) {
      return {
        valid: false,
        errors: [{ field: "values", message: "At least two values are required for trend." }],
      };
    }

    return { valid: true, errors: [] };
  },
  calculate: (input) => {
    const n = input.values.length;
    let sumX = 0;
    let sumY = 0;
    let sumXY = 0;
    let sumX2 = 0;

    for (let i = 0; i < n; i++) {
      sumX += i;
      sumY += input.values[i];
      sumXY += i * input.values[i];
      sumX2 += i * i;
    }

    const denominator = n * sumX2 - sumX * sumX;
    if (denominator === 0) return 0;

    return (n * sumXY - sumX * sumY) / denominator;
  },
  interpret: (value) => {
    const direction = value > 0.01 ? "increasing" : value < -0.01 ? "decreasing" : "stable";
    return {
      status: "GOOD",
      rating: statusToRating("GOOD"),
      interpretation: buildInterpretation(
        "GOOD",
        { GOOD: `Trend slope is ${value.toFixed(4)} — series is ${direction}.` },
        "Trend calculated."
      ),
    };
  },
};

export const calculateTrend = createFormulaExecutor(trendFormula);
