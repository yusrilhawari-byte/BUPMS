import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { ENPI_THRESHOLDS } from "@/features/engineering-calculation/constants/thresholds";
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

export type EnPIInput = {
  currentEnergyConsumption: number;
  baselineEnergyConsumption: number;
};

export const enpiFormula: FormulaModule<EnPIInput> = {
  name: "EnPI",
  category: "energy",
  reference: "ISO_50001",
  unit: "%",
  validate: (input) =>
    mergeValidationResults(
      validateRequiredNumbers(input, [
        "currentEnergyConsumption",
        "baselineEnergyConsumption",
      ]),
      validateNonZeroDenominator(input.baselineEnergyConsumption, "baselineEnergyConsumption")
    ),
  calculate: (input) =>
    ((input.currentEnergyConsumption - input.baselineEnergyConsumption) /
      input.baselineEnergyConsumption) *
    100,
  interpret: (value) => {
    let status: import("@/features/engineering-calculation/types/calculation.types").CalculationStatus;

    if (value <= ENPI_THRESHOLDS.excellent) status = "EXCELLENT";
    else if (value <= ENPI_THRESHOLDS.good) status = "GOOD";
    else if (value <= ENPI_THRESHOLDS.warning) status = "WARNING";
    else status = "CRITICAL";

    return {
      status,
      rating: statusToRating(status),
      interpretation: buildInterpretation(status, {
        EXCELLENT: "EnPI shows significant energy performance improvement vs baseline.",
        GOOD: "Energy performance improved or stable vs baseline.",
        WARNING: "Energy consumption increased vs baseline — review efficiency measures.",
        CRITICAL: "Energy performance degraded significantly vs baseline.",
      }, "EnPI could not be classified."),
    };
  },
};

export const calculateEnPI = createFormulaExecutor(enpiFormula);
