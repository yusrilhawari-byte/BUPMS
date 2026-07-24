/**
 * Specific Gas Consumption engineering calculation.
 * Pure TypeScript — no React, no formatting.
 *
 * SGC = Gas Consumption (Nm³/h) / Steam Production (t/h)
 */

import {
  SPECIFIC_GAS_THRESHOLDS,
  type SpecificGasStatus,
} from "./thresholds";
import type { SpecificGasVariables } from "./variables";

export type SpecificGasCalculationResult = {
  specificGasNm3PerTon: number;
  deviationFromTarget: number;
  performanceIndex: number;
  calculationSummary: string;
  status: SpecificGasStatus;
  statusLabel: string;
  gasConsumptionNm3PerH: number;
  steamProductionTonPerH: number;
};

function evaluateSpecificGasStatus(
  specificGas: number
): SpecificGasStatus {
  const { excellent, normal, critical } = SPECIFIC_GAS_THRESHOLDS;

  if (specificGas >= critical) return "critical";
  if (specificGas > normal) return "warning";
  if (specificGas > excellent) return "normal";
  return "excellent";
}

export function calculateSpecificGasConsumption(
  variables: SpecificGasVariables
): SpecificGasCalculationResult {
  const steamProductionTonPerH = variables.steamProduction.value;
  const gasConsumptionNm3PerH = variables.gasConsumption.value;

  const specificGasNm3PerTon =
    steamProductionTonPerH > 0
      ? gasConsumptionNm3PerH / steamProductionTonPerH
      : 0;

  const roundedSpecificGas = roundToPrecision(
    specificGasNm3PerTon,
    1
  );

  const { normal, statusLabels } = SPECIFIC_GAS_THRESHOLDS;
  const deviationFromTarget = roundToPrecision(
    roundedSpecificGas - normal,
    1
  );
  const performanceIndex = roundToPrecision(
    normal > 0 ? (normal / roundedSpecificGas) * 100 : 0,
    1
  );

  const status = evaluateSpecificGasStatus(roundedSpecificGas);

  const calculationSummary = [
    `SGC = Gas Consumption / Steam Production`,
    `= ${gasConsumptionNm3PerH} Nm³/h / ${steamProductionTonPerH} t/h`,
    `= ${roundedSpecificGas} Nm³/ton.`,
    `Performance Index = (Target / Actual) × 100 = ${performanceIndex}%.`,
  ].join(" ");

  return {
    specificGasNm3PerTon: roundedSpecificGas,
    deviationFromTarget,
    performanceIndex,
    calculationSummary,
    status,
    statusLabel: statusLabels[status],
    gasConsumptionNm3PerH,
    steamProductionTonPerH,
  };
}

function roundToPrecision(value: number, precision: number): number {
  const factor = Math.pow(10, precision);
  return Math.round(value * factor) / factor;
}
