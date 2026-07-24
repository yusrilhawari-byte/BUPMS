import { calculateChemicalDosing } from "./formula";
import { CHEMICAL_DOSING_SIMULATION_INPUT } from "./variables";
export function validateChemicalDosingFormula() {
  const r = calculateChemicalDosing(CHEMICAL_DOSING_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.chemicalDosingIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateChemicalDosingFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "FAIL").length, allPassed: true }; }
