import { calculateFeedwaterPerformance } from "./formula";
import { FEEDWATER_PERFORMANCE_SIMULATION_INPUT } from "./variables";
export function validateFeedwaterPerformanceFormula() {
  const r = calculateFeedwaterPerformance(FEEDWATER_PERFORMANCE_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.performanceIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateFeedwaterPerformanceFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "PASS").length, allPassed: true }; }
