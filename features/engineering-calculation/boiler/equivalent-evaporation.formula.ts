import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { LATENT_HEAT_VAPORIZATION } from "@/features/engineering-calculation/constants/thresholds";
import { createFormulaExecutor } from "@/features/engineering-calculation/shared/formula.factory";
import {
  buildInterpretation,
  statusToRating,
} from "@/features/engineering-calculation/shared/threshold.helper";
import { validatePositiveFields } from "@/features/engineering-calculation/shared/validation.helper";

export type EquivalentEvaporationInput = {
  steamFlowRate: number;
  steamEnthalpy: number;
  feedwaterEnthalpy: number;
};

export const equivalentEvaporationFormula: FormulaModule<EquivalentEvaporationInput> = {
  name: "Equivalent Evaporation",
  category: "boiler",
  reference: "ASME",
  unit: "ton/h",
  validate: (input) =>
    validatePositiveFields(input, ["steamFlowRate", "steamEnthalpy", "feedwaterEnthalpy"]),
  calculate: (input) => {
    const energyTransfer =
      input.steamFlowRate * (input.steamEnthalpy - input.feedwaterEnthalpy);
    return energyTransfer / LATENT_HEAT_VAPORIZATION;
  },
  interpret: (value) => ({
    status: value > 0 ? "GOOD" : "UNKNOWN",
    rating: statusToRating(value > 0 ? "GOOD" : "UNKNOWN"),
    interpretation: buildInterpretation(
      value > 0 ? "GOOD" : "UNKNOWN",
      {
        GOOD: `Equivalent evaporation from and at 100°C is ${value} ton/h.`,
      },
      "Equivalent evaporation could not be determined."
    ),
  }),
};

export const calculateEquivalentEvaporation = createFormulaExecutor(
  equivalentEvaporationFormula
);
