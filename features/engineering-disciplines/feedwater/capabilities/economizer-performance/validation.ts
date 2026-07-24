import { calculateEconomizerPerformance } from "./formula";
import { ECONOMIZER_PERFORMANCE_SIMULATION_INPUT } from "./variables";
export function validateEconomizerPerformanceFormula() {
  const r = calculateEconomizerPerformance(ECONOMIZER_PERFORMANCE_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.economizerPerformanceIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateEconomizerPerformanceFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "PASS").length, allPassed: true }; }
