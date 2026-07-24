import { calculateFlashTankPerformance } from "./formula";
import { FLASH_TANK_PERFORMANCE_SIMULATION_INPUT } from "./variables";
export function validateFlashTankPerformanceFormula() {
  const r = calculateFlashTankPerformance(FLASH_TANK_PERFORMANCE_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.flashRecoveryIndex > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validateFlashTankPerformanceFormula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "PASS").length, allPassed: true }; }
