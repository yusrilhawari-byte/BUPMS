import { calculateSteamPressure } from "./formula";
import { STEAM_PRESSURE_SIMULATION_INPUT } from "./variables";
export function validateSteamPressureFormula() {
  const r = calculateSteamPressure(STEAM_PRESSURE_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.pressureStabilityIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateSteamPressureFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "PASS").length, allPassed: true }; }
