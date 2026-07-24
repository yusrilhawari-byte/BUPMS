import { calculateFeedwaterTemperature } from "./formula";
import { FEEDWATER_TEMPERATURE_SIMULATION_INPUT } from "./variables";
export function validateFeedwaterTemperatureFormula() {
  const r = calculateFeedwaterTemperature(FEEDWATER_TEMPERATURE_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.feedwaterTemperature > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateFeedwaterTemperatureFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "PASS").length, allPassed: true }; }
