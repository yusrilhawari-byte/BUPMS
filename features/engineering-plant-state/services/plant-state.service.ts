import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { EngineeringOptimizationReport } from "@/features/engineering-ai-optimization/types/optimization.types";
import type {
  EngineeringPlantState,
  EngineeringPlantStateReport,
  PlantComponentState,
} from "@/features/engineering-plant-state/types/plant-state.types";
import { buildEngineeringPlantState } from "@/features/engineering-plant-state/builders/plant-state.builder";
import { buildPlantStateReport } from "@/features/engineering-plant-state/builders/plant-state-report.builder";
import { buildPlantHealthSummary } from "@/features/engineering-plant-state/health/plant-health.builder";
import { plantRegistry } from "@/features/engineering-plant-state/registry/plant-registry";
import { buildUtilityState } from "@/features/engineering-plant-state/utility/utility-state.builder";
import { buildAllBoilerStates } from "@/features/engineering-plant-state/boiler/boiler-state.builder";
import { buildSteamSystemState } from "@/features/engineering-plant-state/steam/steam-system.builder";
import { buildWaterTreatmentState } from "@/features/engineering-plant-state/water/water-treatment.builder";
import { buildFuelSystemState } from "@/features/engineering-plant-state/fuel/fuel-system.builder";
import { buildAuxiliaryState } from "@/features/engineering-plant-state/auxiliary/auxiliary.builder";
import { validateOptimizationReportInput } from "@/features/engineering-plant-state/shared/intelligence-mapper";

/**
 * Stateless plant state service — consumes EngineeringOptimizationReport only.
 * Converts engineering intelligence into canonical Plant State.
 */
export class PlantStateService {
  buildPlantState(
    report: EngineeringOptimizationReport
  ): Result<EngineeringPlantState> {
    const validation = validateOptimizationReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid engineering optimization report.");
    }

    const state = buildEngineeringPlantState(report);
    return ok(state, "Engineering plant state built.");
  }

  buildPlantStateReport(
    report: EngineeringOptimizationReport
  ): Result<EngineeringPlantStateReport> {
    const validation = validateOptimizationReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid engineering optimization report.");
    }

    const plantStateReport = buildPlantStateReport(report);
    return ok(plantStateReport, "Engineering plant state report built.");
  }

  generatePlantObjects(report: EngineeringOptimizationReport): PlantComponentState[] {
    const registry = plantRegistry.list();
    const boilers = buildAllBoilerStates(report, registry);
    const steam = buildSteamSystemState(report, registry);
    const waterTreatment = buildWaterTreatmentState(report, registry);
    const fuelSystem = buildFuelSystemState(report, registry);
    const auxiliaries = buildAuxiliaryState(report, registry);
    const utilities = buildUtilityState(
      report,
      registry,
      boilers,
      steam,
      waterTreatment,
      fuelSystem,
      auxiliaries
    );

    return [
      ...boilers,
      steam.header,
      steam.distribution,
      steam.demand,
      waterTreatment.softener,
      waterTreatment.deaerator,
      waterTreatment.feedwater,
      waterTreatment.condensate,
      fuelSystem.gasSystem,
      fuelSystem.fuelConsumption,
      fuelSystem.combustion,
      auxiliaries.feedwaterPump,
      ...auxiliaries.valves,
      ...auxiliaries.blowers,
      ...auxiliaries.fans,
      auxiliaries.economizer,
      ...utilities.components,
    ];
  }

  calculatePlantHealth(report: EngineeringOptimizationReport) {
    const registry = plantRegistry.list();
    const boilers = buildAllBoilerStates(report, registry);
    const steam = buildSteamSystemState(report, registry);
    const waterTreatment = buildWaterTreatmentState(report, registry);
    const fuelSystem = buildFuelSystemState(report, registry);
    const auxiliaries = buildAuxiliaryState(report, registry);
    const utilities = buildUtilityState(
      report,
      registry,
      boilers,
      steam,
      waterTreatment,
      fuelSystem,
      auxiliaries
    );
    return buildPlantHealthSummary(report, registry, utilities);
  }

  summarize(report: EngineeringOptimizationReport): string[] {
    const plantStateReport = buildPlantStateReport(report);
    return plantStateReport.summary;
  }
}

export const plantStateService = new PlantStateService();

/** Convenience: build EngineeringPlantStateReport directly from optimization report. */
export function buildPlantStateReportFromOptimization(
  report: EngineeringOptimizationReport
): Result<EngineeringPlantStateReport> {
  return plantStateService.buildPlantStateReport(report);
}
