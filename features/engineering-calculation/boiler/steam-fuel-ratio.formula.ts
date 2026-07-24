import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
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

export type SteamFuelRatioInput = {
  steamFlowRate: number;
  fuelConsumptionRate: number;
};

const STEAM_FUEL_RATIO_THRESHOLDS = {
  excellent: 8,
  good: 6,
  warning: 4,
  critical: 2,
};

export const steamFuelRatioFormula: FormulaModule<SteamFuelRatioInput> = {
  name: "Steam Fuel Ratio",
  category: "boiler",
  reference: "ASME",
  unit: "kg steam/kg fuel",
  validate: (input) =>
    mergeValidationResults(
      validatePositiveFields(input, ["steamFlowRate", "fuelConsumptionRate"]),
      validateNonZeroDenominator(input.fuelConsumptionRate, "fuelConsumptionRate")
    ),
  calculate: (input) => input.steamFlowRate / input.fuelConsumptionRate,
  interpret: (value) => {
    const status = evaluateHigherIsBetter(value, STEAM_FUEL_RATIO_THRESHOLDS);
    return {
      status,
      rating: statusToRating(status),
      interpretation: buildInterpretation(status, {
        EXCELLENT: "Excellent steam-to-fuel ratio — high thermal productivity.",
        GOOD: "Steam-to-fuel ratio within acceptable operating range.",
        WARNING: "Low steam-to-fuel ratio — check combustion and load.",
        CRITICAL: "Critically low steam-to-fuel ratio — fuel waste likely.",
      }, "Steam-to-fuel ratio could not be classified."),
    };
  },
};

export const calculateSteamFuelRatio = createFormulaExecutor(steamFuelRatioFormula);
