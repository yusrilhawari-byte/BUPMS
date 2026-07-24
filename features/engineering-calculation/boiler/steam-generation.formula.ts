import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { createFormulaExecutor } from "@/features/engineering-calculation/shared/formula.factory";
import {
  buildInterpretation,
  statusToRating,
} from "@/features/engineering-calculation/shared/threshold.helper";
import { validatePositiveFields } from "@/features/engineering-calculation/shared/validation.helper";

export type SteamGenerationInput = {
  steamFlowRate: number;
};

export const steamGenerationFormula: FormulaModule<SteamGenerationInput> = {
  name: "Steam Generation",
  category: "boiler",
  reference: "ASME",
  unit: "ton/h",
  validate: (input) => validatePositiveFields(input, ["steamFlowRate"]),
  calculate: (input) => input.steamFlowRate,
  interpret: (value) => ({
    status: value > 0 ? "GOOD" : "UNKNOWN",
    rating: statusToRating(value > 0 ? "GOOD" : "UNKNOWN"),
    interpretation: buildInterpretation(
      value > 0 ? "GOOD" : "UNKNOWN",
      { GOOD: `Steam generation rate is ${value} ton/h.` },
      "Steam generation rate is zero or unknown."
    ),
  }),
};

export const calculateSteamGeneration = createFormulaExecutor(steamGenerationFormula);
