import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { createFormulaExecutor } from "@/features/engineering-calculation/shared/formula.factory";
import {
  buildInterpretation,
  evaluateLowerIsBetter,
  statusToRating,
} from "@/features/engineering-calculation/shared/threshold.helper";
import { validatePositiveFields } from "@/features/engineering-calculation/shared/validation.helper";

export type TotalHeatLossInput = {
  stackLossPercent: number;
  blowdownLossPercent: number;
  radiationLossPercent: number;
};

const TOTAL_HEAT_LOSS_THRESHOLDS = {
  excellent: 10,
  good: 15,
  warning: 22,
  critical: 30,
};

export const totalHeatLossFormula: FormulaModule<TotalHeatLossInput> = {
  name: "Total Heat Loss",
  category: "heat-transfer",
  reference: "ASME",
  unit: "%",
  validate: (input) =>
    validatePositiveFields(input, [
      "stackLossPercent",
      "blowdownLossPercent",
      "radiationLossPercent",
    ]),
  calculate: (input) =>
    input.stackLossPercent + input.blowdownLossPercent + input.radiationLossPercent,
  interpret: (value) => {
    const status = evaluateLowerIsBetter(value, TOTAL_HEAT_LOSS_THRESHOLDS);
    return {
      status,
      rating: statusToRating(status),
      interpretation: buildInterpretation(status, {
        EXCELLENT: "Total heat losses are well controlled.",
        GOOD: "Combined heat losses within acceptable limits.",
        WARNING: "Total heat losses elevated — review all loss components.",
        CRITICAL: "Total heat losses critically high — major efficiency impact.",
      }, "Total heat loss could not be classified."),
    };
  },
};

export const calculateTotalHeatLoss = createFormulaExecutor(totalHeatLossFormula);
