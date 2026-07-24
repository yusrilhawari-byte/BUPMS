import { calculateCarbonDioxide } from "./formula";
import type { CarbonDioxideCalculationResult } from "./formula";
import type { CarbonDioxideStatus } from "./thresholds";
import { CARBON_DIOXIDE_SIMULATION_INPUT, type CarbonDioxideVariables } from "./variables";

export type ValidationResult = "PASS" | "WARNING" | "FAIL";
export type CarbonDioxideValidationCase = {
  id: string; name: string; input: CarbonDioxideVariables;
  expectedOutput: { value: number; status: CarbonDioxideStatus };
  tolerance: number; actualOutput: CarbonDioxideCalculationResult; validationResult: ValidationResult;
};

function runCase(
  id: string,
  name: string,
  input: CarbonDioxideVariables,
  expected: number,
  expectedStatus: CarbonDioxideStatus,
  tolerance: number
): CarbonDioxideValidationCase {
  const actualOutput = calculateCarbonDioxide(input);
  const key = "co2Percent";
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

export function validateCarbonDioxideFormula(): CarbonDioxideValidationCase[] {
  return [runCase("val-simulation", "Simulation Dataset", CARBON_DIOXIDE_SIMULATION_INPUT, 10.2, "warning", 1)];
}

export function getValidationSummary() {
  const cases = validateCarbonDioxideFormula();
  const passed = cases.filter(c => c.validationResult === "PASS").length;
  return { total: cases.length, passed, warned: 0, failed: cases.length - passed, allPassed: passed === cases.length };
}
