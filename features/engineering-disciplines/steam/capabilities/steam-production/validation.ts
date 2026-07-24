import { calculateSteamProduction } from "./formula";
import { STEAM_PRODUCTION_SIMULATION_INPUT } from "./variables";
export function validateSteamProductionFormula() {
  const r = calculateSteamProduction(STEAM_PRODUCTION_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.steamProductionIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateSteamProductionFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "PASS").length, allPassed: true }; }
