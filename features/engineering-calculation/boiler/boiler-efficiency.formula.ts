import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { BOILER_EFFICIENCY_THRESHOLDS } from "@/features/engineering-calculation/constants/thresholds";
import { createFormulaExecutor } from "@/features/engineering-calculation/shared/formula.factory";
import {
  buildInterpretation,
  evaluateHigherIsBetter,
  statusToRating,
} from "@/features/engineering-calculation/shared/threshold.helper";
import { validatePositiveFields } from "@/features/engineering-calculation/shared/validation.helper";

export type BoilerEfficiencyInput = {
  steamFlowRate: number;
  steamEnthalpy: number;
  feedwaterEnthalpy: number;
  fuelConsumptionRate: number;
  fuelCalorificValue: number;
};

export const boilerEfficiencyFormula: FormulaModule<BoilerEfficiencyInput> = {
  name: "Boiler Efficiency",
  category: "boiler",
  reference: "ASME",
  unit: "%",
  validate: (input) =>
    validatePositiveFields(input, [
      "steamFlowRate",
      "steamEnthalpy",
      "feedwaterEnthalpy",
      "fuelConsumptionRate",
      "fuelCalorificValue",
    ]),
  calculate: (input) => {
    const usefulEnergy =
      input.steamFlowRate * (input.steamEnthalpy - input.feedwaterEnthalpy);
    const fuelEnergy = input.fuelConsumptionRate * input.fuelCalorificValue;
    return (usefulEnergy / fuelEnergy) * 100;
  },
  interpret: (value) => {
    const status = evaluateHigherIsBetter(value, BOILER_EFFICIENCY_THRESHOLDS);
    return {
      status,
      rating: statusToRating(status),
      interpretation: buildInterpretation(status, {
        EXCELLENT: "Boiler operates at excellent efficiency — within best-in-class target.",
        GOOD: "Boiler operates within target efficiency range.",
        WARNING: "Boiler efficiency below target — review combustion and heat recovery.",
        CRITICAL: "Boiler efficiency critically low — immediate investigation required.",
      }, "Boiler efficiency could not be classified."),
    };
  },
};

export const calculateBoilerEfficiency = createFormulaExecutor(boilerEfficiencyFormula);
