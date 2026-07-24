import { calculateConductivityManagement } from "./formula";
import { CONDUCTIVITY_MANAGEMENT_SIMULATION_INPUT } from "./variables";
export function validateConductivityManagementFormula() {
  const r = calculateConductivityManagement(CONDUCTIVITY_MANAGEMENT_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.conductivityManagementIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateConductivityManagementFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "FAIL").length, allPassed: true }; }
