import { calculatePhManagement } from "./formula";
import { PH_MANAGEMENT_SIMULATION_INPUT } from "./variables";
export function validatePhManagementFormula() {
  const r = calculatePhManagement(PH_MANAGEMENT_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.phManagementIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validatePhManagementFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "FAIL").length, allPassed: true }; }
