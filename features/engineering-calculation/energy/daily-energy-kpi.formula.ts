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

export type DailyEnergyKpiInput = {
  totalEnergyOutput: number;
  totalEnergyInput: number;
};

const DAILY_ENERGY_KPI_THRESHOLDS = {
  excellent: 90,
  good: 85,
  warning: 78,
  critical: 70,
};

export const dailyEnergyKpiFormula: FormulaModule<DailyEnergyKpiInput> = {
  name: "Daily Energy KPI",
  category: "energy",
  reference: "ISO_50001",
  unit: "%",
  validate: (input) =>
    mergeValidationResults(
      validatePositiveFields(input, ["totalEnergyOutput", "totalEnergyInput"]),
      validateNonZeroDenominator(input.totalEnergyInput, "totalEnergyInput")
    ),
  calculate: (input) => (input.totalEnergyOutput / input.totalEnergyInput) * 100,
  interpret: (value) => {
    const status = evaluateHigherIsBetter(value, DAILY_ENERGY_KPI_THRESHOLDS);
    return {
      status,
      rating: statusToRating(status),
      interpretation: buildInterpretation(status, {
        EXCELLENT: "Daily energy KPI exceeds target — excellent plant performance.",
        GOOD: "Daily energy KPI within target range.",
        WARNING: "Daily energy KPI below target — review operational efficiency.",
        CRITICAL: "Daily energy KPI critically low.",
      }, "Daily energy KPI could not be classified."),
    };
  },
};

export const calculateDailyEnergyKpi = createFormulaExecutor(dailyEnergyKpiFormula);
