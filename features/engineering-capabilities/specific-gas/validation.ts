/**
 * Engineering reference dataset for Specific Gas Consumption formula validation.
 */

import { calculateSpecificGasConsumption } from "./formula";
import type { SpecificGasCalculationResult } from "./formula";
import type { SpecificGasStatus } from "./thresholds";
import {
  SPECIFIC_GAS_SIMULATION_INPUT,
  type SpecificGasVariables,
} from "./variables";

export type ValidationResult = "PASS" | "WARNING" | "FAIL";

export type SpecificGasValidationCase = {
  id: string;
  name: string;
  input: SpecificGasVariables;
  expectedOutput: {
    specificGasNm3PerTon: number;
    status: SpecificGasStatus;
  };
  tolerance: number;
  actualOutput: SpecificGasCalculationResult;
  validationResult: ValidationResult;
};

function runValidationCase(
  id: string,
  name: string,
  input: SpecificGasVariables,
  expectedSpecificGas: number,
  expectedStatus: SpecificGasStatus,
  tolerance: number,
  warnTolerance?: number
): SpecificGasValidationCase {
  const actualOutput = calculateSpecificGasConsumption(input);
  const delta = Math.abs(
    actualOutput.specificGasNm3PerTon - expectedSpecificGas
  );
  const statusMatch = actualOutput.status === expectedStatus;

  let validationResult: ValidationResult = "FAIL";
  if (delta <= tolerance && statusMatch) {
    validationResult = "PASS";
  } else if (
    warnTolerance !== undefined &&
    delta <= warnTolerance &&
    statusMatch
  ) {
    validationResult = "WARNING";
  }

  return {
    id,
    name,
    input,
    expectedOutput: {
      specificGasNm3PerTon: expectedSpecificGas,
      status: expectedStatus,
    },
    tolerance,
    actualOutput,
    validationResult,
  };
}

export function validateSpecificGasFormula(): SpecificGasValidationCase[] {
  return [
    runValidationCase(
      "val-simulation-boiler-b",
      "Boiler B — Simulation Dataset",
      SPECIFIC_GAS_SIMULATION_INPUT,
      87.2,
      "warning",
      0.1
    ),
    runValidationCase(
      "val-normal-performance",
      "Normal Performance Reference",
      {
        ...SPECIFIC_GAS_SIMULATION_INPUT,
        gasConsumption: {
          ...SPECIFIC_GAS_SIMULATION_INPUT.gasConsumption,
          value: 3550,
        },
      },
      82.9,
      "normal",
      0.2
    ),
    runValidationCase(
      "val-critical-deviation",
      "Critical Deviation Reference",
      {
        ...SPECIFIC_GAS_SIMULATION_INPUT,
        gasConsumption: {
          ...SPECIFIC_GAS_SIMULATION_INPUT.gasConsumption,
          value: 3870,
        },
      },
      90.4,
      "critical",
      0.2
    ),
    runValidationCase(
      "val-excellent-performance",
      "Excellent Performance Reference",
      {
        ...SPECIFIC_GAS_SIMULATION_INPUT,
        gasConsumption: {
          ...SPECIFIC_GAS_SIMULATION_INPUT.gasConsumption,
          value: 3380,
        },
      },
      79.0,
      "excellent",
      0.2,
      0.5
    ),
  ];
}

export function getValidationSummary(): {
  total: number;
  passed: number;
  warned: number;
  failed: number;
  allPassed: boolean;
} {
  const cases = validateSpecificGasFormula();
  const passed = cases.filter((c) => c.validationResult === "PASS").length;
  const warned = cases.filter((c) => c.validationResult === "WARNING").length;
  const failed = cases.filter((c) => c.validationResult === "FAIL").length;

  return {
    total: cases.length,
    passed,
    warned,
    failed,
    allPassed: failed === 0 && warned === 0,
  };
}
