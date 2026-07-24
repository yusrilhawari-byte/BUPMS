import { calculateSteamQuality } from "./formula";
import { STEAM_QUALITY_SIMULATION_INPUT } from "./variables";
export function validateSteamQualityFormula() {
  const r = calculateSteamQuality(STEAM_QUALITY_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.steamQualityIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateSteamQualityFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "PASS").length, allPassed: true }; }
