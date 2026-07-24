import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { createFormulaExecutor } from "@/features/engineering-calculation/shared/formula.factory";
import {
  buildInterpretation,
  statusToRating,
} from "@/features/engineering-calculation/shared/threshold.helper";
import { validatePositiveFields } from "@/features/engineering-calculation/shared/validation.helper";

export type FuelCostInput = {
  fuelConsumption: number;
  unitFuelPrice: number;
};

export const fuelCostFormula: FormulaModule<FuelCostInput> = {
  name: "Fuel Cost",
  category: "energy",
  reference: "ISO_50001",
  unit: "currency",
  validate: (input) => validatePositiveFields(input, ["fuelConsumption", "unitFuelPrice"]),
  calculate: (input) => input.fuelConsumption * input.unitFuelPrice,
  interpret: (value) => ({
    status: value > 0 ? "GOOD" : "UNKNOWN",
    rating: statusToRating(value > 0 ? "GOOD" : "UNKNOWN"),
    interpretation: buildInterpretation(
      value > 0 ? "GOOD" : "UNKNOWN",
      { GOOD: `Total fuel cost is ${value} for the period.` },
      "Fuel cost could not be determined."
    ),
  }),
};

export const calculateFuelCost = createFormulaExecutor(fuelCostFormula);
