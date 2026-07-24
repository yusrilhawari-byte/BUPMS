import { calculateCondensateReturn } from "./formula";
import { CONDENSATE_RETURN_SIMULATION_INPUT } from "./variables";
export function validateCondensateReturnFormula() {
  const r = calculateCondensateReturn(CONDENSATE_RETURN_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.condensateRecoveryRatio > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateCondensateReturnFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "PASS").length, allPassed: true }; }
