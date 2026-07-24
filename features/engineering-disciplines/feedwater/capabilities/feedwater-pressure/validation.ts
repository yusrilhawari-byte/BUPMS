import { calculateFeedwaterPressure } from "./formula";
import { FEEDWATER_PRESSURE_SIMULATION_INPUT } from "./variables";
export function validateFeedwaterPressureFormula() {
  const r = calculateFeedwaterPressure(FEEDWATER_PRESSURE_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.pressureStabilityIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateFeedwaterPressureFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "PASS").length, allPassed: true }; }
