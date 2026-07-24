import { calculateFuelConsumption } from "@/features/engineering-gas-measurement/engines/FuelConsumptionEngine";
import { PLANT_A_GAS_MEASUREMENT_CONFIG } from "@/features/engineering-gas-measurement/config/gas-measurement-config";
import { calculateGasMeasurement } from "./formula";
import { GAS_MEASUREMENT_SIMULATION_INPUT } from "./variables";

export type GasMeasurementValidationCase = {
  id: string;
  description: string;
  input: typeof GAS_MEASUREMENT_SIMULATION_INPUT;
  expectedGasUsage: number;
  result: "PASS" | "WARNING" | "FAIL";
};

export function validateGasMeasurementFormula(): GasMeasurementValidationCase[] {
  const base = GAS_MEASUREMENT_SIMULATION_INPUT;
  const calc = calculateGasMeasurement(base);
  const expectedUsage = base.currentTotalizer.value - base.previousTotalizer.value;

  const negativeConsumption = calculateFuelConsumption(
    {
      currentTotalizer: 100,
      previousTotalizer: 200,
      intervalHours: 2,
    },
    PLANT_A_GAS_MEASUREMENT_CONFIG
  );

  const zeroInterval = calculateFuelConsumption(
    {
      currentTotalizer: 500,
      previousTotalizer: 400,
      intervalHours: 0,
    },
    PLANT_A_GAS_MEASUREMENT_CONFIG
  );

  const missingPrevious = calculateFuelConsumption(
    {
      currentTotalizer: 500,
      previousTotalizer: null,
      intervalHours: 2,
    },
    PLANT_A_GAS_MEASUREMENT_CONFIG
  );

  return [
    {
      id: "gas-standard-interval",
      description: "Standard 2-hour interval consumption from base totalizer",
      input: base,
      expectedGasUsage: expectedUsage,
      result:
        calc.gasUsageSm3 === expectedUsage && calc.validationWarnings.length === 0
          ? "PASS"
          : "FAIL",
    },
    {
      id: "gas-negative-consumption",
      description: "Negative consumption yields engineering warning, not crash",
      input: base,
      expectedGasUsage: -100,
      result:
        !negativeConsumption.validation.isValid &&
        negativeConsumption.validation.warnings.length > 0
          ? "WARNING"
          : "FAIL",
    },
    {
      id: "gas-zero-interval",
      description: "Interval = 0 yields warning, not crash",
      input: base,
      expectedGasUsage: 0,
      result:
        !zeroInterval.validation.isValid &&
        zeroInterval.validation.warnings.some((w) => w.toLowerCase().includes("interval"))
          ? "WARNING"
          : "FAIL",
    },
    {
      id: "gas-missing-previous",
      description: "Missing previous totalizer yields warning, not crash",
      input: base,
      expectedGasUsage: 0,
      result:
        !missingPrevious.validation.isValid &&
        missingPrevious.validation.warnings.some((w) => w.toLowerCase().includes("previous"))
          ? "WARNING"
          : "FAIL",
    },
  ];
}

export function getValidationSummary() {
  const cases = validateGasMeasurementFormula();
  return {
    total: cases.length,
    pass: cases.filter((c) => c.result === "PASS").length,
    warning: cases.filter((c) => c.result === "WARNING").length,
    fail: cases.filter((c) => c.result === "FAIL").length,
  };
}

export type ValidationResult = "PASS" | "WARNING" | "FAIL";
