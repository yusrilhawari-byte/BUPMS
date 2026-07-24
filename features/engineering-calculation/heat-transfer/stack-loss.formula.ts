import type { FormulaModule } from "@/features/engineering-calculation/types/calculation.types";
import { STACK_LOSS_THRESHOLDS } from "@/features/engineering-calculation/constants/thresholds";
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

export type StackLossInput = {
  flueGasMassFlow: number;
  flueGasEnthalpy: number;
  ambientEnthalpy: number;
  fuelEnergyInput: number;
};

export const stackLossFormula: FormulaModule<StackLossInput> = {
  name: "Stack Loss",
  category: "heat-transfer",
  reference: "ASME",
  unit: "%",
  validate: (input) =>
    mergeValidationResults(
      validatePositiveFields(input, [
        "flueGasMassFlow",
        "flueGasEnthalpy",
        "ambientEnthalpy",
        "fuelEnergyInput",
      ]),
      validateNonZeroDenominator(input.fuelEnergyInput, "fuelEnergyInput")
    ),
  calculate: (input) => {
    const loss =
      input.flueGasMassFlow * (input.flueGasEnthalpy - input.ambientEnthalpy);
    return (loss / input.fuelEnergyInput) * 100;
  },
  interpret: (value) => {
    const status = evaluateLowerIsBetter(value, STACK_LOSS_THRESHOLDS);
    return {
      status,
      rating: statusToRating(status),
      interpretation: buildInterpretation(status, {
        EXCELLENT: "Stack heat loss is minimal — good heat recovery.",
        GOOD: "Stack loss within acceptable limits.",
        WARNING: "Elevated stack loss — consider economizer or air preheater.",
        CRITICAL: "Stack loss critically high — significant energy waste.",
      }, "Stack loss could not be classified."),
    };
  },
};

export const calculateStackLoss = createFormulaExecutor(stackLossFormula);
