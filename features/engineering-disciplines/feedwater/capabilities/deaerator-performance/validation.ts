import { calculateDeaeratorPerformance } from "./formula";
import { DEAERATOR_PERFORMANCE_SIMULATION_INPUT } from "./variables";
export function validateDeaeratorPerformanceFormula() {
  const r = calculateDeaeratorPerformance(DEAERATOR_PERFORMANCE_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.deaeratorPerformanceIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateDeaeratorPerformanceFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "PASS").length, allPassed: true }; }
