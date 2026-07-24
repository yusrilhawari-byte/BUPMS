/**
 * Boiler Efficiency engineering calculation.
 * Pure TypeScript — no React, no formatting.
 *
 * Direct method per ASME PTC 4:
 * η = (ṁ_steam × (h_steam − h_fw)) / (ṁ_fuel × HHV) × 100
 */

import type { BoilerEfficiencyVariables } from "./variables";
import {
  BOILER_EFFICIENCY_THRESHOLDS,
  type EfficiencyStatus,
} from "./thresholds";

export type BoilerEfficiencyCalculationResult = {
  efficiency: number;
  deviation: number;
  differenceFromTarget: number;
  status: EfficiencyStatus;
  statusLabel: string;
  fuelEnergyInputKjPerH: number;
  steamEnergyOutputKjPerH: number;
  deltaEnthalpyKjPerKg: number;
};

function evaluateEfficiencyStatus(efficiency: number): EfficiencyStatus {
  const { critical, target } = BOILER_EFFICIENCY_THRESHOLDS;

  if (efficiency < critical) return "critical";
  if (efficiency < target) return "warning";
  return "healthy";
}

export function calculateBoilerEfficiency(
  variables: BoilerEfficiencyVariables
): BoilerEfficiencyCalculationResult {
  const steamMassKgPerH = variables.steamFlow.value * 1000;
  const fuelMassKgPerH = variables.fuelFlow.value * 1000;
  const deltaEnthalpy =
    variables.steamEnthalpy.value - variables.feedwaterEnthalpy.value;

  const steamEnergyOutputKjPerH = steamMassKgPerH * deltaEnthalpy;
  const fuelEnergyInputKjPerH = fuelMassKgPerH * variables.fuelHhv.value;

  const efficiency =
    fuelEnergyInputKjPerH > 0
      ? (steamEnergyOutputKjPerH / fuelEnergyInputKjPerH) * 100
      : 0;

  const { target, statusLabels } = BOILER_EFFICIENCY_THRESHOLDS;
  const differenceFromTarget = efficiency - target;
  const deviation = Math.abs(differenceFromTarget);
  const status = evaluateEfficiencyStatus(efficiency);

  return {
    efficiency: roundToOneDecimal(efficiency),
    deviation: roundToOneDecimal(deviation),
    differenceFromTarget: roundToOneDecimal(differenceFromTarget),
    status,
    statusLabel: statusLabels[status],
    fuelEnergyInputKjPerH,
    steamEnergyOutputKjPerH,
    deltaEnthalpyKjPerKg: deltaEnthalpy,
  };
}

function roundToOneDecimal(value: number): number {
  return Math.round(value * 10) / 10;
}
