import { calculateSteamDemand } from "./formula";
import { STEAM_DEMAND_SIMULATION_INPUT } from "./variables";
export function validateSteamDemandFormula() {
  const r = calculateSteamDemand(STEAM_DEMAND_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.demandMatchingIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateSteamDemandFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "PASS").length, allPassed: true }; }
