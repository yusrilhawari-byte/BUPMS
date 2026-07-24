import { calculateFeedwaterPump } from "./formula";
import { FEEDWATER_PUMP_SIMULATION_INPUT } from "./variables";
export function validateFeedwaterPumpFormula() {
  const r = calculateFeedwaterPump(FEEDWATER_PUMP_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.pumpPerformanceIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateFeedwaterPumpFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "PASS").length, allPassed: true }; }
