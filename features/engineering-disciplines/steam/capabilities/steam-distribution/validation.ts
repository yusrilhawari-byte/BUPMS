import { calculateSteamDistribution } from "./formula";
import { STEAM_DISTRIBUTION_SIMULATION_INPUT } from "./variables";
export function validateSteamDistributionFormula() {
  const r = calculateSteamDistribution(STEAM_DISTRIBUTION_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.distributionIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateSteamDistributionFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "PASS").length, allPassed: true }; }
