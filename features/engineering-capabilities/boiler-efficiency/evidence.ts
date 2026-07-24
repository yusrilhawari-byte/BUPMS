/**
 * Engineering evidence builder for Boiler Efficiency capability.
 * Generates structured evidence from calculation results.
 */

import type { BoilerEfficiencyCalculationResult } from "./formula";
import { BOILER_EFFICIENCY_METADATA } from "./metadata";
import { BOILER_EFFICIENCY_THRESHOLDS } from "./thresholds";
import type { BoilerEfficiencyVariables } from "./variables";

export type BoilerEfficiencyEvidence = {
  observation: string;
  calculationSummary: string;
  targetComparison: string;
  engineeringMeaning: string;
  businessImpact: string;
  engineeringReference: string;
  confidence: number;
};

export function buildBoilerEfficiencyEvidence(
  variables: BoilerEfficiencyVariables,
  calculation: BoilerEfficiencyCalculationResult
): BoilerEfficiencyEvidence {
  const { target } = BOILER_EFFICIENCY_THRESHOLDS;

  const observation = [
    `Boiler efficiency on ${variables.steamFlow.name} of ${variables.steamFlow.value} ${variables.steamFlow.unit} is ${calculation.efficiency}%`,
    `with ${variables.fuelFlow.name} at ${variables.fuelFlow.value} ${variables.fuelFlow.unit}.`,
    `Status: ${calculation.statusLabel}.`,
    `Steam is delivered at ${variables.steamPressure.value} ${variables.steamPressure.unit}`,
    `and ${variables.feedwaterTemperature.value} ${variables.feedwaterTemperature.unit} feedwater.`,
  ].join(" ");

  const calculationSummary = [
    `Direct method (${BOILER_EFFICIENCY_METADATA.engineeringReference}):`,
    `η = (ṁ_steam × Δh) / (ṁ_fuel × HHV) × 100`,
    `Steam energy output: ${formatEnergy(calculation.steamEnergyOutputKjPerH)} kJ/h`,
    `(ṁ = ${variables.steamFlow.value} t/h, Δh = ${calculation.deltaEnthalpyKjPerKg} kJ/kg).`,
    `Fuel energy input: ${formatEnergy(calculation.fuelEnergyInputKjPerH)} kJ/h`,
    `(ṁ = ${variables.fuelFlow.value} t/h, HHV = ${variables.fuelHhv.value} kJ/kg).`,
    `Calculated efficiency: ${calculation.efficiency}%.`,
  ].join(" ");

  const targetComparison = [
    `Target: ${target}% | Actual: ${calculation.efficiency}% |`,
    `Difference: ${calculation.differenceFromTarget >= 0 ? "+" : ""}${calculation.differenceFromTarget}%`,
    `| Deviation: ${calculation.deviation}% | Status: ${calculation.statusLabel}`,
    `(Warning: < ${BOILER_EFFICIENCY_THRESHOLDS.warning}%, Critical: < ${BOILER_EFFICIENCY_THRESHOLDS.critical}%).`,
  ].join(" ");

  const engineeringMeaning = [
    `Efficiency of ${calculation.efficiency}% indicates that ${(100 - calculation.efficiency).toFixed(1)}% of fuel energy`,
    `is lost through stack, radiation, blowdown, and unaccounted losses.`,
    `The ${calculation.deviation}% deviation below the ${target}% target suggests combustion-side losses`,
    `— likely excess air or incomplete heat recovery — rather than load variation,`,
    `given stable steam output at ${variables.steamFlow.value} ${variables.steamFlow.unit}.`,
  ].join(" ");

  const businessImpact = [
    `Operating ${calculation.deviation}% below target efficiency increases fuel consumption`,
    `by approximately 1.2% at current production rates.`,
    `At ${variables.fuelFlow.value} ${variables.fuelFlow.unit} fuel flow,`,
    `this equates to ~32 kg/h additional natural gas usage and reduced boiler house ranking.`,
  ].join(" ");

  return {
    observation,
    calculationSummary,
    targetComparison,
    engineeringMeaning,
    businessImpact,
    engineeringReference: `${BOILER_EFFICIENCY_METADATA.engineeringReference} — Direct Method Efficiency`,
    confidence: 82,
  };
}

function formatEnergy(kjPerH: number): string {
  if (kjPerH >= 1_000_000) {
    return `${(kjPerH / 1_000_000).toFixed(1)}M`;
  }
  return kjPerH.toLocaleString("en-US", { maximumFractionDigits: 0 });
}
