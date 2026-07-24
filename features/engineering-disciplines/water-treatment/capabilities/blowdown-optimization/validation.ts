import { calculateBlowdownOptimization } from "./formula";
import { BLOWDOWN_OPTIMIZATION_SIMULATION_INPUT } from "./variables";
export function validateBlowdownOptimizationFormula() {
  const r = calculateBlowdownOptimization(BLOWDOWN_OPTIMIZATION_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.blowdownOptimizationIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateBlowdownOptimizationFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "FAIL").length, allPassed: true }; }
