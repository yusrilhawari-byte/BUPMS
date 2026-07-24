import { calculateCombustionEfficiency } from "./formula";
import type { CombustionEfficiencyCalculationResult } from "./formula";
import type { CombustionEfficiencyStatus } from "./thresholds";
import { COMBUSTION_EFFICIENCY_SIMULATION_INPUT, type CombustionEfficiencyVariables } from "./variables";

export type ValidationResult = "PASS" | "WARNING" | "FAIL";
export type CombustionEfficiencyValidationCase = {
  id: string; name: string; input: CombustionEfficiencyVariables;
  expectedOutput: { value: number; status: CombustionEfficiencyStatus };
  tolerance: number; actualOutput: CombustionEfficiencyCalculationResult; validationResult: ValidationResult;
};

function runCase(
  id: string,
  name: string,
  input: CombustionEfficiencyVariables,
  expected: number,
  expectedStatus: CombustionEfficiencyStatus,
  tolerance: number
): CombustionEfficiencyValidationCase {
  const actualOutput = calculateCombustionEfficiency(input);
  const key = "combustionEfficiency";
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

export function validateCombustionEfficiencyFormula(): CombustionEfficiencyValidationCase[] {
  return [runCase("val-simulation", "Simulation Dataset", COMBUSTION_EFFICIENCY_SIMULATION_INPUT, 94.2, "warning", 1)];
}

export function getValidationSummary() {
  const cases = validateCombustionEfficiencyFormula();
  const passed = cases.filter(c => c.validationResult === "PASS").length;
  return { total: cases.length, passed, warned: 0, failed: cases.length - passed, allPassed: passed === cases.length };
}
