import type {
  COPInput,
  COPResult,
  EnPIInput,
  EnPIResult,
  EnergySavingInput,
  EnergySavingResult,
  HeatRecoveryInput,
  HeatRecoveryResult,
  SECInput,
  SECResult,
} from "./types";

/**
 * Calculates Specific Energy Consumption (SEC).
 *
 * @param input - Total energy consumption and production output.
 * @returns SEC value in energy-per-production units.
 *
 * TODO: Implement SEC with normalization for production variability.
 */
export function calculateSEC(input: SECInput): SECResult {
  void input;
  throw new Error("TODO: calculateSEC is not yet implemented.");
}

/**
 * Calculates Energy Performance Indicator (EnPI) per ISO 50006.
 *
 * @param input - Baseline and current energy and production values.
 * @returns EnPI ratio and improvement percentage.
 *
 * TODO: Implement EnPI with relevant variable normalization (ISO 50006).
 */
export function calculateEnPI(input: EnPIInput): EnPIResult {
  void input;
  throw new Error("TODO: calculateEnPI is not yet implemented.");
}

/**
 * Calculates Coefficient of Performance (COP) for heat pump or recovery systems.
 *
 * @param input - Useful heat output and electrical power input.
 * @returns COP ratio (dimensionless).
 *
 * TODO: Implement COP with seasonal performance factor (SPF) extension.
 */
export function calculateCOP(input: COPInput): COPResult {
  void input;
  throw new Error("TODO: calculateCOP is not yet implemented.");
}

/**
 * Calculates heat recovery efficiency from waste heat sources.
 *
 * @param input - Available waste heat and recovered heat values.
 * @returns Heat recovery efficiency as a percentage.
 *
 * TODO: Implement with economizer, condensate, and blowdown recovery models.
 */
export function calculateHeatRecovery(
  input: HeatRecoveryInput
): HeatRecoveryResult {
  void input;
  throw new Error("TODO: calculateHeatRecovery is not yet implemented.");
}

/**
 * Calculates energy saving amount, cost, and percentage vs baseline.
 *
 * @param input - Baseline and current consumption with energy cost.
 * @returns Saving amount, cost savings, and percentage reduction.
 *
 * TODO: Implement with time-period normalization and tariff tiers.
 */
export function calculateEnergySaving(
  input: EnergySavingInput
): EnergySavingResult {
  void input;
  throw new Error("TODO: calculateEnergySaving is not yet implemented.");
}
