import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { EXCESS_AIR_THRESHOLDS } from "@/features/engineering-calculation/constants/thresholds";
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

export type ExcessAirInput = {
  actualAirFlow: number;
  theoreticalAirFlow: number;
};

export const excessAirFormula: FormulaModule<ExcessAirInput> = {
  name: "Excess Air",
  category: "combustion",
  reference: "ASME",
  unit: "%",
  validate: (input) =>
    mergeValidationResults(
      validatePositiveFields(input, ["actualAirFlow", "theoreticalAirFlow"]),
      validateNonZeroDenominator(input.theoreticalAirFlow, "theoreticalAirFlow")
    ),
  calculate: (input) =>
    ((input.actualAirFlow - input.theoreticalAirFlow) / input.theoreticalAirFlow) * 100,
  interpret: (value) => {
    const status = evaluateLowerIsBetter(value, EXCESS_AIR_THRESHOLDS);
    return {
      status,
      rating: statusToRating(status),
      interpretation: buildInterpretation(status, {
        EXCELLENT: "Excess air is optimal — combustion near stoichiometric.",
        GOOD: "Excess air within acceptable combustion range.",
        WARNING: "Excess air elevated — heat loss through flue gas increasing.",
        CRITICAL: "Excess air critically high — severe efficiency penalty.",
      }, "Excess air could not be classified."),
    };
  },
};

export const calculateExcessAir = createFormulaExecutor(excessAirFormula);
