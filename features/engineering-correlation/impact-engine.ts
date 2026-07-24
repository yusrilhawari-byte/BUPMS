/**
 * Business Impact Engine — reusable across all capabilities.
 * Simulation values acceptable. No capability-specific assumptions.
 */

import type { BusinessImpact, ImpactResourceInput } from "./types";

const DEFAULT_GAS_PRICE_PER_NM3 = 0.42;
const DEFAULT_OPERATING_HOURS_PER_DAY = 20;
const DAYS_PER_MONTH = 30;
const CAPACITY_FACTOR = 0.65;

export function calculateBusinessImpact(
  input: ImpactResourceInput,
  severityLabel: string
): BusinessImpact {
  const gasNm3PerH = input.gasNm3PerH ?? 0;
  const gasPrice = input.gasPricePerNm3 ?? DEFAULT_GAS_PRICE_PER_NM3;
  const hoursPerDay =
    input.operatingHoursPerDay ?? DEFAULT_OPERATING_HOURS_PER_DAY;

  const additionalFuelCostPerHour = Math.round(gasNm3PerH * gasPrice);
  const dailyCost = additionalFuelCostPerHour * hoursPerDay;
  const monthlyCost = dailyCost * DAYS_PER_MONTH;
  const annualProjection = Math.round(
    additionalFuelCostPerHour * 24 * 365 * CAPACITY_FACTOR
  );

  const summary = [
    `Additional gas: ~${gasNm3PerH} Nm³/h above engineering target.`,
    `Additional fuel cost: ~${additionalFuelCostPerHour} USD/h.`,
    `Daily projection (${hoursPerDay}h): ~${dailyCost.toLocaleString()} USD/day.`,
    `Monthly projection: ~${monthlyCost.toLocaleString()} USD/month.`,
    `Annual projection (${CAPACITY_FACTOR * 100}% capacity factor): ~${annualProjection.toLocaleString()} USD/year — placeholder.`,
  ].join(" ");

  return {
    dailyCost,
    monthlyCost,
    annualProjection,
    severityLabel,
    summary,
    additionalGasNm3PerH: gasNm3PerH,
    additionalFuelCostPerHour,
  };
}

export function deriveImpactSeverity(
  dailyCost: number
): "Low" | "Moderate" | "High" | "Critical" {
  if (dailyCost >= 2000) return "Critical";
  if (dailyCost >= 1000) return "High";
  if (dailyCost >= 400) return "Moderate";
  return "Low";
}

export function buildImpactInputFromCapabilities(
  additionalGasNm3PerH: number,
  steamTonPerH: number
): ImpactResourceInput {
  return {
    gasNm3PerH: additionalGasNm3PerH,
    steamTonPerH,
    gasPricePerNm3: DEFAULT_GAS_PRICE_PER_NM3,
    operatingHoursPerDay: DEFAULT_OPERATING_HOURS_PER_DAY,
  };
}
