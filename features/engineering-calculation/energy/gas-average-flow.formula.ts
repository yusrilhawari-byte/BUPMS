import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { createFormulaExecutor } from "@/features/engineering-calculation/shared/formula.factory";
import {
  buildInterpretation,
  statusToRating,
} from "@/features/engineering-calculation/shared/threshold.helper";
import { runGasMeasurementPipeline } from "@/features/engineering-gas-measurement/evidence/gas-evidence-chain";
import { PLANT_A_GAS_MEASUREMENT_CONFIG } from "@/features/engineering-gas-measurement/config/gas-measurement-config";

import { validatePositiveFields } from "@/features/engineering-calculation/shared/validation.helper";

export type GasAverageFlowInput = {
  currentTotalizer: number;
  previousTotalizer: number;
  intervalHours: number;
};

export const gasAverageFlowFormula: FormulaModule<GasAverageFlowInput> = {
  name: "Gas Average Flow",
  category: "energy",
  reference: "ISO_50001",
  unit: "Sm3/h",
  validate: (input) =>
    validatePositiveFields(input, ["currentTotalizer", "previousTotalizer", "intervalHours"]),
  calculate: (input) => {
    const pipeline = runGasMeasurementPipeline({
      config: PLANT_A_GAS_MEASUREMENT_CONFIG,
      fuelInput: {
        currentTotalizer: input.currentTotalizer,
        previousTotalizer: input.previousTotalizer,
        intervalHours: input.intervalHours,
      },
    });
    return pipeline.fuelConsumption.averageFlow;
  },
  interpret: (value) => ({
    status: value > 0 ? "GOOD" : "UNKNOWN",
    rating: statusToRating(value > 0 ? "GOOD" : "UNKNOWN"),
    interpretation: buildInterpretation(
      value > 0 ? "GOOD" : "UNKNOWN",
      { GOOD: `Average gas flow is ${value.toFixed(1)} Sm³/h.` },
      "Average flow could not be calculated."
    ),
  }),
};

export const calculateGasAverageFlow = createFormulaExecutor(gasAverageFlowFormula);
