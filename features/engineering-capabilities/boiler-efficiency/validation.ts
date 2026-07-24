/**
 * Engineering reference dataset for Boiler Efficiency formula validation.
 * Simulation dataset with expected outputs and tolerance checks.
 */

import { calculateBoilerEfficiency } from "./formula";
import type { BoilerEfficiencyCalculationResult } from "./formula";
import type { EfficiencyStatus } from "./thresholds";
import {
  BOILER_EFFICIENCY_SIMULATION_INPUT,
  type BoilerEfficiencyVariables,
} from "./variables";

export type ValidationResult = "PASS" | "FAIL";

export type BoilerEfficiencyValidationCase = {
  id: string;
  name: string;
  input: BoilerEfficiencyVariables;
  expectedOutput: {
    efficiency: number;
    status: EfficiencyStatus;
  };
  tolerance: number;
  actualOutput: BoilerEfficiencyCalculationResult;
  validationResult: ValidationResult;
};

function runValidationCase(
  id: string,
  name: string,
  input: BoilerEfficiencyVariables,
  expectedEfficiency: number,
  expectedStatus: EfficiencyStatus,
  tolerance: number
): BoilerEfficiencyValidationCase {
  const actualOutput = calculateBoilerEfficiency(input);
  const efficiencyDelta = Math.abs(
    actualOutput.efficiency - expectedEfficiency
  );
  const validationResult: ValidationResult =
    efficiencyDelta <= tolerance && actualOutput.status === expectedStatus
      ? "PASS"
      : "FAIL";

  return {
    id,
    name,
    input,
    expectedOutput: {
      efficiency: expectedEfficiency,
      status: expectedStatus,
    },
    tolerance,
    actualOutput,
    validationResult,
  };
}

/**
 * Runs the engineering reference validation suite.
 * All cases must PASS for formula traceability sign-off.
 */
export function validateBoilerEfficiencyFormula(): BoilerEfficiencyValidationCase[] {
  return [
    runValidationCase(
      "val-simulation-boiler-b",
      "Boiler B — Simulation Dataset",
      BOILER_EFFICIENCY_SIMULATION_INPUT,
      87.2,
      "warning",
      0.1
    ),
    runValidationCase(
      "val-on-target",
      "On-Target Efficiency Reference",
      {
        ...BOILER_EFFICIENCY_SIMULATION_INPUT,
        fuelFlow: {
          ...BOILER_EFFICIENCY_SIMULATION_INPUT.fuelFlow,
          value: 2.55,
        },
      },
      91.6,
      "healthy",
      0.2
    ),
    runValidationCase(
      "val-critical-deviation",
      "Critical Deviation Reference",
      {
        ...BOILER_EFFICIENCY_SIMULATION_INPUT,
        fuelFlow: {
          ...BOILER_EFFICIENCY_SIMULATION_INPUT.fuelFlow,
          value: 2.87,
        },
      },
      81.4,
      "critical",
      0.2
    ),
  ];
}

export function getValidationSummary(): {
  total: number;
  passed: number;
  failed: number;
  allPassed: boolean;
} {
  const cases = validateBoilerEfficiencyFormula();
  const passed = cases.filter((c) => c.validationResult === "PASS").length;
  const failed = cases.length - passed;

  return {
    total: cases.length,
    passed,
    failed,
    allPassed: failed === 0,
  };
}
