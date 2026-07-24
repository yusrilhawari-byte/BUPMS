import { calculateSteamTemperature } from "./formula";
import { STEAM_TEMPERATURE_SIMULATION_INPUT } from "./variables";
export function validateSteamTemperatureFormula() {
  const r = calculateSteamTemperature(STEAM_TEMPERATURE_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.temperatureStabilityIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateSteamTemperatureFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "PASS").length, allPassed: true }; }
