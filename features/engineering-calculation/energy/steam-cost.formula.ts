import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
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

export type SteamCostInput = {
  fuelCost: number;
  steamGenerated: number;
};

const STEAM_COST_THRESHOLDS = {
  excellent: 3,
  good: 5,
  warning: 8,
  critical: 12,
};

export const steamCostFormula: FormulaModule<SteamCostInput> = {
  name: "Steam Cost",
  category: "energy",
  reference: "ISO_50001",
  unit: "currency/ton",
  validate: (input) =>
    mergeValidationResults(
      validatePositiveFields(input, ["fuelCost", "steamGenerated"]),
      validateNonZeroDenominator(input.steamGenerated, "steamGenerated")
    ),
  calculate: (input) => input.fuelCost / input.steamGenerated,
  interpret: (value) => {
    const status = evaluateLowerIsBetter(value, STEAM_COST_THRESHOLDS);
    return {
      status,
      rating: statusToRating(status),
      interpretation: buildInterpretation(status, {
        EXCELLENT: "Steam production cost is excellent.",
        GOOD: "Steam cost within target range.",
        WARNING: "Steam cost elevated — review fuel efficiency.",
        CRITICAL: "Steam cost critically high — urgent cost reduction needed.",
      }, "Steam cost could not be classified."),
    };
  },
};

export const calculateSteamCost = createFormulaExecutor(steamCostFormula);
