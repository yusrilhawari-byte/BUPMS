import { calculateExcessAir } from "./formula";
import type { ExcessAirCalculationResult } from "./formula";
import type { ExcessAirStatus } from "./thresholds";
import { EXCESS_AIR_SIMULATION_INPUT, type ExcessAirVariables } from "./variables";

export type ValidationResult = "PASS" | "WARNING" | "FAIL";
export type ExcessAirValidationCase = {
  id: string; name: string; input: ExcessAirVariables;
  expectedOutput: { value: number; status: ExcessAirStatus };
  tolerance: number; actualOutput: ExcessAirCalculationResult; validationResult: ValidationResult;
};

function runCase(
  id: string,
  name: string,
  input: ExcessAirVariables,
  expected: number,
  expectedStatus: ExcessAirStatus,
  tolerance: number
): ExcessAirValidationCase {
  const actualOutput = calculateExcessAir(input);
  const key = "excessAirPercent";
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

export function validateExcessAirFormula(): ExcessAirValidationCase[] {
  return [runCase("val-simulation", "Simulation Dataset", EXCESS_AIR_SIMULATION_INPUT, 28.4, "warning", 1)];
}

export function getValidationSummary() {
  const cases = validateExcessAirFormula();
  const passed = cases.filter(c => c.validationResult === "PASS").length;
  return { total: cases.length, passed, warned: 0, failed: cases.length - passed, allPassed: passed === cases.length };
}
