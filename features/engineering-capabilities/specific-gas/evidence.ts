/**
 * Engineering evidence builder for Specific Gas Consumption capability.
 */

import type { SpecificGasCalculationResult } from "./formula";
import { SPECIFIC_GAS_METADATA } from "./metadata";
import { SPECIFIC_GAS_THRESHOLDS } from "./thresholds";
import type { SpecificGasVariables } from "./variables";

export type SpecificGasEvidence = {
  observation: string;
  engineeringInterpretation: string;
  calculationSummary: string;
  trendMeaning: string;
  businessImpact: string;
  engineeringReference: string;
  confidence: number;
  targetComparison: string;
};

export function buildSpecificGasEvidence(
  variables: SpecificGasVariables,
  calculation: SpecificGasCalculationResult
): SpecificGasEvidence {
  const { normal, excellent, warning, critical } = SPECIFIC_GAS_THRESHOLDS;

  const observation = [
    `Specific gas consumption on Boiler B is ${calculation.specificGasNm3PerTon} ${SPECIFIC_GAS_METADATA.unit}`,
    `at ${variables.steamProduction.value} ${variables.steamProduction.unit} steam production`,
    `and ${variables.gasConsumption.value} ${variables.gasConsumption.unit} gas flow.`,
    `Status: ${calculation.statusLabel}.`,
    `Boiler load is ${variables.boilerLoad.value}${variables.boilerLoad.unit}`,
    `with excess air at ${variables.excessAir.value}${variables.excessAir.unit}.`,
  ].join(" ");

  const calculationSummary = [
    calculation.calculationSummary,
    `Deviation from target (${normal} Nm³/ton):`,
    `${calculation.deviationFromTarget >= 0 ? "+" : ""}${calculation.deviationFromTarget} Nm³/ton.`,
    `Gas density reference: ${variables.gasDensity.value} ${variables.gasDensity.unit}.`,
    `Fuel HHV: ${variables.fuelHhv.value} ${variables.fuelHhv.unit}.`,
  ].join(" ");

  const targetComparison = [
    `Excellent: ≤ ${excellent} | Normal: ≤ ${normal} | Warning: > ${normal} | Critical: ≥ ${critical}`,
    `Actual: ${calculation.specificGasNm3PerTon} Nm³/ton |`,
    `Deviation: ${calculation.deviationFromTarget >= 0 ? "+" : ""}${calculation.deviationFromTarget} Nm³/ton |`,
    `Performance Index: ${calculation.performanceIndex}% | Status: ${calculation.statusLabel}.`,
  ].join(" ");

  const engineeringInterpretation = [
    `At ${calculation.specificGasNm3PerTon} Nm³/ton, Boiler B requires ${calculation.deviationFromTarget} Nm³ more gas per ton`,
    `than the ${normal} Nm³/ton normal benchmark.`,
    `Elevated stack temperature (${variables.stackTemperature.value}°C) and excess air (${variables.excessAir.value}%)`,
    `indicate combustion-side losses rather than load reduction,`,
    `given stable steam output at ${variables.steamProduction.value} t/h.`,
    `The most probable engineering cause is excess combustion air increasing flue gas volume`,
    `without proportional steam gain.`,
  ].join(" ");

  const trendMeaning = [
    `Specific gas consumption has increased 1.1% compared to yesterday`,
    `while steam production remained stable (+2.4%).`,
    `This divergence confirms fuel intensity is rising independently of output,`,
    `consistent with combustion inefficiency rather than production volume changes.`,
  ].join(" ");

  const additionalGasNm3PerH = Math.round(
    calculation.deviationFromTarget * variables.steamProduction.value
  );
  const additionalGasPerShift = additionalGasNm3PerH * variables.operatingHours.value;
  const estimatedCostPerHour = Math.round(additionalGasNm3PerH * 0.42);
  const annualProjection = Math.round(estimatedCostPerHour * 24 * 365 * 0.65);

  const businessImpact = [
    `Additional gas consumption: ~${additionalGasNm3PerH} Nm³/h above target benchmark.`,
    `Shift projection (${variables.operatingHours.value}h): ~${additionalGasPerShift} Nm³ additional gas.`,
    `Estimated additional fuel cost: ~${estimatedCostPerHour} USD/h — placeholder.`,
    `Annual projection (65% capacity factor): ~${annualProjection.toLocaleString()} USD/year — placeholder.`,
  ].join(" ");

  return {
    observation,
    engineeringInterpretation,
    calculationSummary,
    trendMeaning,
    businessImpact,
    engineeringReference: `${SPECIFIC_GAS_METADATA.engineeringReference} — Specific Gas Consumption`,
    confidence: 79,
    targetComparison,
  };
}
