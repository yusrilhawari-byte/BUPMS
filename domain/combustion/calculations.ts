import type {
  CombustionEfficiencyInput,
  CombustionEfficiencyResult,
  ExcessAirInput,
  ExcessAirResult,
  FlueGasLossInput,
  FlueGasLossResult,
  OxygenCorrectionInput,
  OxygenCorrectionResult,
} from "./types";

/**
 * Calculates excess air percentage from measured oxygen in flue gas.
 *
 * @param input - Measured O₂ percentage and fuel type identifier.
 * @returns Excess air as a percentage of stoichiometric requirement.
 *
 * TODO: Implement excess air calculation per fuel-specific stoichiometry tables.
 */
export function calculateExcessAir(input: ExcessAirInput): ExcessAirResult {
  void input;
  throw new Error("TODO: calculateExcessAir is not yet implemented.");
}

/**
 * Corrects combustion efficiency based on oxygen deviation from target.
 *
 * @param input - Measured O₂, target O₂, and current efficiency.
 * @returns Corrected efficiency and delta from current value.
 *
 * TODO: Implement O₂ correction curve per burner and fuel configuration.
 */
export function calculateOxygenCorrection(
  input: OxygenCorrectionInput
): OxygenCorrectionResult {
  void input;
  throw new Error("TODO: calculateOxygenCorrection is not yet implemented.");
}

/**
 * Calculates combustion efficiency accounting for flue gas losses.
 *
 * @param input - Fuel input, useful heat output, and flue gas loss.
 * @returns Combustion efficiency percentage.
 *
 * TODO: Implement combustion efficiency per ASME or ISO 50001 methodology.
 */
export function calculateCombustionEfficiency(
  input: CombustionEfficiencyInput
): CombustionEfficiencyResult {
  void input;
  throw new Error("TODO: calculateCombustionEfficiency is not yet implemented.");
}

/**
 * Estimates flue gas heat loss as a percentage of fuel input.
 *
 * @param input - Flue gas temperature, ambient temperature, excess air, and CO₂.
 * @returns Flue gas loss percentage.
 *
 * TODO: Implement Siegert or simplified flue gas loss correlation.
 */
export function calculateFlueGasLoss(
  input: FlueGasLossInput
): FlueGasLossResult {
  void input;
  throw new Error("TODO: calculateFlueGasLoss is not yet implemented.");
}
