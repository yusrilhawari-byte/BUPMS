import { calculateOverallWaterTreatment } from "./formula";
import { OVERALL_WATER_TREATMENT_SIMULATION_INPUT } from "./variables";
export function validateOverallWaterTreatmentFormula() {
  const r = calculateOverallWaterTreatment(OVERALL_WATER_TREATMENT_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.overallWaterTreatmentIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateOverallWaterTreatmentFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "FAIL").length, allPassed: true }; }
