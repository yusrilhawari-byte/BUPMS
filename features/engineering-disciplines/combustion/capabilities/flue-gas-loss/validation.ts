import { calculateFlueGasLoss } from "./formula";
import type { FlueGasLossCalculationResult } from "./formula";
import type { FlueGasLossStatus } from "./thresholds";
import { FLUE_GAS_LOSS_SIMULATION_INPUT, type FlueGasLossVariables } from "./variables";

export type ValidationResult = "PASS" | "WARNING" | "FAIL";
export type FlueGasLossValidationCase = {
  id: string; name: string; input: FlueGasLossVariables;
  expectedOutput: { value: number; status: FlueGasLossStatus };
  tolerance: number; actualOutput: FlueGasLossCalculationResult; validationResult: ValidationResult;
};

function runCase(
  id: string,
  name: string,
  input: FlueGasLossVariables,
  expected: number,
  expectedStatus: FlueGasLossStatus,
  tolerance: number
): FlueGasLossValidationCase {
  const actualOutput = calculateFlueGasLoss(input);
  const key = "flueGasLossPercent";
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

export function validateFlueGasLossFormula(): FlueGasLossValidationCase[] {
  return [runCase("val-simulation", "Simulation Dataset", FLUE_GAS_LOSS_SIMULATION_INPUT, 5.8, "warning", 1)];
}

export function getValidationSummary() {
  const cases = validateFlueGasLossFormula();
  const passed = cases.filter(c => c.validationResult === "PASS").length;
  return { total: cases.length, passed, warned: 0, failed: cases.length - passed, allPassed: passed === cases.length };
}
