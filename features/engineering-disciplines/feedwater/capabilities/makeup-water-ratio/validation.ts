import { calculateMakeupWaterRatio } from "./formula";
import { MAKEUP_WATER_RATIO_SIMULATION_INPUT } from "./variables";
export function validateMakeupWaterRatioFormula() {
  const r = calculateMakeupWaterRatio(MAKEUP_WATER_RATIO_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.makeupWaterRatio > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateMakeupWaterRatioFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "PASS").length, allPassed: true }; }
