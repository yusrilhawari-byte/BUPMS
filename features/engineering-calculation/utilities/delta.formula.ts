import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { createFormulaExecutor } from "@/features/engineering-calculation/shared/formula.factory";
import {
  buildInterpretation,
  statusToRating,
} from "@/features/engineering-calculation/shared/threshold.helper";
import { validateRequiredNumbers } from "@/features/engineering-calculation/shared/validation.helper";

export type DeltaInput = {
  currentValue: number;
  previousValue: number;
};

export const deltaFormula: FormulaModule<DeltaInput> = {
  name: "Delta",
  category: "utilities",
  reference: "GENERIC_ENGINEERING",
  unit: "unitless",
  validate: (input) => validateRequiredNumbers(input, ["currentValue", "previousValue"]),
  calculate: (input) => input.currentValue - input.previousValue,
  interpret: (value) => ({
    status: "GOOD",
    rating: statusToRating("GOOD"),
    interpretation: buildInterpretation(
      "GOOD",
      { GOOD: `Delta change is ${value > 0 ? "+" : ""}${value}.` },
      "Delta calculated."
    ),
  }),
};

export const calculateDelta = createFormulaExecutor(deltaFormula);
