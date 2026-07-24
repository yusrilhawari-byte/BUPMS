import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { COC_THRESHOLDS } from "@/features/engineering-calculation/constants/thresholds";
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

export type CyclesOfConcentrationInput = {
  boilerWaterConductivity: number;
  feedwaterConductivity: number;
};

export const cyclesOfConcentrationFormula: FormulaModule<CyclesOfConcentrationInput> = {
  name: "Cycles Of Concentration",
  category: "water",
  reference: "COMPANY_STANDARD",
  unit: "cycles",
  validate: (input) =>
    mergeValidationResults(
      validatePositiveFields(input, ["boilerWaterConductivity", "feedwaterConductivity"]),
      validateNonZeroDenominator(input.feedwaterConductivity, "feedwaterConductivity")
    ),
  calculate: (input) => input.boilerWaterConductivity / input.feedwaterConductivity,
  interpret: (value) => {
    const status = evaluateHigherIsBetter(value, COC_THRESHOLDS);
    return {
      status,
      rating: statusToRating(status),
      interpretation: buildInterpretation(status, {
        EXCELLENT: "Cycles of concentration are optimal — minimal blowdown waste.",
        GOOD: "CoC within acceptable water treatment range.",
        WARNING: "Low cycles of concentration — excessive blowdown likely.",
        CRITICAL: "CoC critically low — water and energy waste, check treatment program.",
      }, "Cycles of concentration could not be classified."),
    };
  },
};

export const calculateCyclesOfConcentration = createFormulaExecutor(
  cyclesOfConcentrationFormula
);
