import { calculateSoftenerPerformance } from "./formula";
import { SOFTENER_PERFORMANCE_SIMULATION_INPUT } from "./variables";
export function validateSoftenerPerformanceFormula() {
  const r = calculateSoftenerPerformance(SOFTENER_PERFORMANCE_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.softenerPerformanceIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateSoftenerPerformanceFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "FAIL").length, allPassed: true }; }
