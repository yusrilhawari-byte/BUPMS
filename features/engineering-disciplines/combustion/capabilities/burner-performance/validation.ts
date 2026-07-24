import { calculateBurnerPerformance } from "./formula";
import type { BurnerPerformanceCalculationResult } from "./formula";
import type { BurnerPerformanceStatus } from "./thresholds";
import { BURNER_PERFORMANCE_SIMULATION_INPUT, type BurnerPerformanceVariables } from "./variables";

export type ValidationResult = "PASS" | "WARNING" | "FAIL";
export type BurnerPerformanceValidationCase = {
  id: string; name: string; input: BurnerPerformanceVariables;
  expectedOutput: { value: number; status: BurnerPerformanceStatus };
  tolerance: number; actualOutput: BurnerPerformanceCalculationResult; validationResult: ValidationResult;
};

function runCase(
  id: string,
  name: string,
  input: BurnerPerformanceVariables,
  expected: number,
  expectedStatus: BurnerPerformanceStatus,
  tolerance: number
): BurnerPerformanceValidationCase {
  const actualOutput = calculateBurnerPerformance(input);
  const key = "burnerPerformanceIndex";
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

export function validateBurnerPerformanceFormula(): BurnerPerformanceValidationCase[] {
  return [runCase("val-simulation", "Simulation Dataset", BURNER_PERFORMANCE_SIMULATION_INPUT, 82, "warning", 1)];
}

export function getValidationSummary() {
  const cases = validateBurnerPerformanceFormula();
  const passed = cases.filter(c => c.validationResult === "PASS").length;
  return { total: cases.length, passed, warned: 0, failed: cases.length - passed, allPassed: passed === cases.length };
}
