import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { createFormulaExecutor } from "@/features/engineering-calculation/shared/formula.factory";
import {
  buildInterpretation,
  statusToRating,
} from "@/features/engineering-calculation/shared/threshold.helper";
import { validatePositiveFields } from "@/features/engineering-calculation/shared/validation.helper";

export type FuelConsumptionInput = {
  fuelFlowRate: number;
  operatingHours: number;
};

export const fuelConsumptionFormula: FormulaModule<FuelConsumptionInput> = {
  name: "Fuel Consumption",
  category: "energy",
  reference: "ISO_50001",
  unit: "kg",
  validate: (input) => validatePositiveFields(input, ["fuelFlowRate", "operatingHours"]),
  calculate: (input) => input.fuelFlowRate * input.operatingHours,
  interpret: (value) => ({
    status: value > 0 ? "GOOD" : "UNKNOWN",
    rating: statusToRating(value > 0 ? "GOOD" : "UNKNOWN"),
    interpretation: buildInterpretation(
      value > 0 ? "GOOD" : "UNKNOWN",
      { GOOD: `Total fuel consumption is ${value} kg for the period.` },
      "Fuel consumption could not be determined."
    ),
  }),
};

export const calculateFuelConsumption = createFormulaExecutor(fuelConsumptionFormula);
