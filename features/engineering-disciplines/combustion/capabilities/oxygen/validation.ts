import { calculateOxygen } from "./formula";
import type { OxygenCalculationResult } from "./formula";
import type { OxygenStatus } from "./thresholds";
import { OXYGEN_SIMULATION_INPUT, type OxygenVariables } from "./variables";

export type ValidationResult = "PASS" | "WARNING" | "FAIL";
export type OxygenValidationCase = {
  id: string; name: string; input: OxygenVariables;
  expectedOutput: { value: number; status: OxygenStatus };
  tolerance: number; actualOutput: OxygenCalculationResult; validationResult: ValidationResult;
};

function runCase(
  id: string,
  name: string,
  input: OxygenVariables,
  expected: number,
  expectedStatus: OxygenStatus,
  tolerance: number
): OxygenValidationCase {
  const actualOutput = calculateOxygen(input);
  const key = "o2Percent";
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

export function validateOxygenFormula(): OxygenValidationCase[] {
  return [runCase("val-simulation", "Simulation Dataset", OXYGEN_SIMULATION_INPUT, 4.2, "warning", 1)];
}

export function getValidationSummary() {
  const cases = validateOxygenFormula();
  const passed = cases.filter(c => c.validationResult === "PASS").length;
  return { total: cases.length, passed, warned: 0, failed: cases.length - passed, allPassed: passed === cases.length };
}
