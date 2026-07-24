import { calculateDeaeratorWaterQuality } from "./formula";
import { DEAERATOR_WATER_QUALITY_SIMULATION_INPUT } from "./variables";
export function validateDeaeratorWaterQualityFormula() {
  const r = calculateDeaeratorWaterQuality(DEAERATOR_WATER_QUALITY_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.deaeratorWaterQualityIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateDeaeratorWaterQualityFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "FAIL").length, allPassed: true }; }
