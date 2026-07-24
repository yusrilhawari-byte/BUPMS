import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { BLOWDOWN_THRESHOLDS } from "@/features/engineering-calculation/constants/thresholds";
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

export type BlowdownPercentageInput = {
  blowdownFlowRate: number;
  feedwaterFlowRate: number;
};

export const blowdownPercentageFormula: FormulaModule<BlowdownPercentageInput> = {
  name: "Blowdown Percentage",
  category: "water",
  reference: "COMPANY_STANDARD",
  unit: "%",
  validate: (input) =>
    mergeValidationResults(
      validatePositiveFields(input, ["blowdownFlowRate", "feedwaterFlowRate"]),
      validateNonZeroDenominator(input.feedwaterFlowRate, "feedwaterFlowRate")
    ),
  calculate: (input) => (input.blowdownFlowRate / input.feedwaterFlowRate) * 100,
  interpret: (value) => {
    const status = evaluateLowerIsBetter(value, BLOWDOWN_THRESHOLDS);
    return {
      status,
      rating: statusToRating(status),
      interpretation: buildInterpretation(status, {
        EXCELLENT: "Blowdown rate is optimal — good water chemistry control.",
        GOOD: "Blowdown percentage within acceptable range.",
        WARNING: "Blowdown rate elevated — review cycles of concentration.",
        CRITICAL: "Excessive blowdown — significant water and energy waste.",
      }, "Blowdown percentage could not be classified."),
    };
  },
};

export const calculateBlowdownPercentage = createFormulaExecutor(blowdownPercentageFormula);
