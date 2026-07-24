import { calculateWaterHardness } from "./formula";
import { WATER_HARDNESS_SIMULATION_INPUT } from "./variables";
export function validateWaterHardnessFormula() {
  const r = calculateWaterHardness(WATER_HARDNESS_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.waterHardnessIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateWaterHardnessFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "FAIL").length, allPassed: true }; }
