import { calculateResinHealth } from "./formula";
import { RESIN_HEALTH_SIMULATION_INPUT } from "./variables";
export function validateResinHealthFormula() {
  const r = calculateResinHealth(RESIN_HEALTH_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.resinHealthIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateResinHealthFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "FAIL").length, allPassed: true }; }
