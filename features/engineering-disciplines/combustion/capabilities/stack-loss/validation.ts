import { calculateStackLoss } from "./formula";
import type { StackLossCalculationResult } from "./formula";
import type { StackLossStatus } from "./thresholds";
import { STACK_LOSS_SIMULATION_INPUT, type StackLossVariables } from "./variables";

export type ValidationResult = "PASS" | "WARNING" | "FAIL";
export type StackLossValidationCase = {
  id: string; name: string; input: StackLossVariables;
  expectedOutput: { value: number; status: StackLossStatus };
  tolerance: number; actualOutput: StackLossCalculationResult; validationResult: ValidationResult;
};

function runCase(
  id: string,
  name: string,
  input: StackLossVariables,
  expected: number,
  expectedStatus: StackLossStatus,
  tolerance: number
): StackLossValidationCase {
  const actualOutput = calculateStackLoss(input);
  const key = "stackLossPercent";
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

export function validateStackLossFormula(): StackLossValidationCase[] {
  return [runCase("val-simulation", "Simulation Dataset", STACK_LOSS_SIMULATION_INPUT, 4.2, "warning", 1)];
}

export function getValidationSummary() {
  const cases = validateStackLossFormula();
  const passed = cases.filter(c => c.validationResult === "PASS").length;
  return { total: cases.length, passed, warned: 0, failed: cases.length - passed, allPassed: passed === cases.length };
}
