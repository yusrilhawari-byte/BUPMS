import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { createFormulaExecutor } from "@/features/engineering-calculation/shared/formula.factory";
import {
  buildInterpretation,
  statusToRating,
} from "@/features/engineering-calculation/shared/threshold.helper";
import { calculateFuelConsumption } from "@/features/engineering-gas-measurement/engines/FuelConsumptionEngine";
import { PLANT_A_GAS_MEASUREMENT_CONFIG } from "@/features/engineering-gas-measurement/config/gas-measurement-config";

import {
  validatePositiveFields,
} from "@/features/engineering-calculation/shared/validation.helper";

export type GasTotalizerConsumptionInput = {
  currentTotalizer: number;
  previousTotalizer: number;
  intervalHours: number;
};

export const gasTotalizerConsumptionFormula: FormulaModule<GasTotalizerConsumptionInput> = {
  name: "Gas Totalizer Consumption",
  category: "energy",
  reference: "ISO_50001",
  unit: "Sm3",
  validate: (input) =>
    validatePositiveFields(input, ["currentTotalizer", "previousTotalizer", "intervalHours"]),
  calculate: (input) => {
    const result = calculateFuelConsumption(
      {
        currentTotalizer: input.currentTotalizer,
        previousTotalizer: input.previousTotalizer,
        intervalHours: input.intervalHours,
      },
      PLANT_A_GAS_MEASUREMENT_CONFIG
    );
    return result.gasUsage;
  },
  interpret: (value, input) => {
    const result = calculateFuelConsumption(
      {
        currentTotalizer: input.currentTotalizer,
        previousTotalizer: input.previousTotalizer,
        intervalHours: input.intervalHours,
      },
      PLANT_A_GAS_MEASUREMENT_CONFIG
    );
    const status = result.validation.isValid
      ? result.validation.warnings.length > 0
        ? "WARNING"
        : "GOOD"
      : "UNKNOWN";
    return {
      status,
      rating: statusToRating(status),
      interpretation: buildInterpretation(
        status,
        { GOOD: `Interval gas usage is ${value} Sm³.`, WARNING: result.validation.warnings.join(" ") },
        "Gas usage could not be determined from totalizer readings."
      ),
    };
  },
};

export const calculateGasTotalizerConsumption = createFormulaExecutor(
  gasTotalizerConsumptionFormula
);
