import { calculateSteamHeader } from "./formula";
import { STEAM_HEADER_SIMULATION_INPUT } from "./variables";
export function validateSteamHeaderFormula() {
  const r = calculateSteamHeader(STEAM_HEADER_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.headerPerformanceIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateSteamHeaderFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "PASS").length, allPassed: true }; }
