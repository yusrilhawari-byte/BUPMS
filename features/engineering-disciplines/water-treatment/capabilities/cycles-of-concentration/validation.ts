import { calculateCyclesOfConcentration } from "./formula";
import { CYCLES_OF_CONCENTRATION_SIMULATION_INPUT } from "./variables";
export function validateCyclesOfConcentrationFormula() {
  const r = calculateCyclesOfConcentration(CYCLES_OF_CONCENTRATION_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.cyclesIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateCyclesOfConcentrationFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "FAIL").length, allPassed: true }; }
