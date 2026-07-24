import { calculateCarbonMonoxide } from "./formula";
import type { CarbonMonoxideCalculationResult } from "./formula";
import type { CarbonMonoxideStatus } from "./thresholds";
import { CARBON_MONOXIDE_SIMULATION_INPUT, type CarbonMonoxideVariables } from "./variables";

export type ValidationResult = "PASS" | "WARNING" | "FAIL";
export type CarbonMonoxideValidationCase = {
  id: string; name: string; input: CarbonMonoxideVariables;
  expectedOutput: { value: number; status: CarbonMonoxideStatus };
  tolerance: number; actualOutput: CarbonMonoxideCalculationResult; validationResult: ValidationResult;
};

function runCase(
  id: string,
  name: string,
  input: CarbonMonoxideVariables,
  expected: number,
  expectedStatus: CarbonMonoxideStatus,
  tolerance: number
): CarbonMonoxideValidationCase {
  const actualOutput = calculateCarbonMonoxide(input);
  const key = "coPpm";
  const delta = Math.abs(actualOutput[key] - expected);
  const statusMatch = actualOutput.status === expectedStatus;
  const validationResult: ValidationResult =
    delta <= tolerance && statusMatch ? "PASS" : "FAIL";
  return {
    id,
    name,
    input,
    expectedOutput: { value: expected, status: expectedStatus },
    tolerance,
    actualOutput,
    validationResult,
  };
}

export function validateCarbonMonoxideFormula(): CarbonMonoxideValidationCase[] {
  return [runCase("val-simulation", "Simulation Dataset", CARBON_MONOXIDE_SIMULATION_INPUT, 45, "warning", 5)];
}

export function getValidationSummary() {
  const cases = validateCarbonMonoxideFormula();
  const passed = cases.filter(c => c.validationResult === "PASS").length;
  return { total: cases.length, passed, warned: 0, failed: cases.length - passed, allPassed: passed === cases.length };
}
