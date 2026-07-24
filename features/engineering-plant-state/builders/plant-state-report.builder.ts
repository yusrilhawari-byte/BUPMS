import type { EngineeringOptimizationReport } from "@/features/engineering-ai-optimization/types/optimization.types";
import { MAX_PLANT_STATE_SUMMARY_LINES } from "@/features/engineering-plant-state/constants/plant-state-config";
import { buildEngineeringPlantState } from "@/features/engineering-plant-state/builders/plant-state.builder";
import type {
  EngineeringPlantState,
  EngineeringPlantStateReport,
} from "@/features/engineering-plant-state/types/plant-state.types";

function buildSummary(state: EngineeringPlantState): string[] {
  const summary: string[] = [];
  const health = state.health;

  summary.push(
    `Plant state assembled — overall health: ${health.overallHealth}, optimization: ${health.optimizationScore}.`
  );

  summary.push(
    `${state.boilers.length} boiler(s), ${state.utilities.components.length} utility component(s), ${state.plant.componentCount} total objects.`
  );

  const criticalBoilers = state.boilers.filter((b) => b.status === "CRITICAL");
  if (criticalBoilers.length > 0) {
    summary.push(`Critical boiler(s): ${criticalBoilers.map((b) => b.name).join(", ")}`);
  }

  const warningComponents = [
    ...state.boilers,
    state.steam.header,
    state.fuelSystem.combustion,
    state.auxiliaries.economizer,
  ].filter((c) => c.status === "WARNING");

  if (warningComponents.length > 0) {
    summary.push(`${warningComponents.length} component(s) in WARNING status.`);
  }

  summary.push(
    `Engineering health: ${health.engineeringHealth}, operational readiness: ${health.operationalReadiness}%, confidence: ${health.confidenceScore}.`
  );

  if (health.riskLevel !== "NORMAL") {
    summary.push(`Risk level: ${health.riskLevel}.`);
  }

  return summary.slice(0, MAX_PLANT_STATE_SUMMARY_LINES);
}

/** Builds full EngineeringPlantStateReport from optimization report. */
export function buildPlantStateReport(
  report: EngineeringOptimizationReport
): EngineeringPlantStateReport {
  const state = buildEngineeringPlantState(report);

  return {
    plant: state.plant,
    boilers: state.boilers,
    steam: state.steam,
    waterTreatment: state.waterTreatment,
    fuelSystem: state.fuelSystem,
    auxiliaries: state.auxiliaries,
    utilities: state.utilities,
    overallHealth: state.health.overallHealth,
    engineeringHealth: state.health.engineeringHealth,
    operationalReadiness: state.health.operationalReadiness,
    optimization: state.health.optimizationScore,
    confidence: state.health.confidenceScore,
    summary: buildSummary(state),
    timestamp: new Date().toISOString(),
    metadata: {
      componentCount: state.plant.componentCount,
      boilerCount: state.boilers.length,
      utilityComponentCount: state.utilities.components.length,
      aggregateUtilityHealth: state.utilities.aggregateHealth,
      aggregateUtilityConfidence: state.utilities.aggregateConfidence,
      riskLevel: state.health.riskLevel,
      enterpriseOptimizationScore: report.enterpriseOptimizationScore,
      totalOptimizationsApplied: report.optimizationMetrics.totalOptimizationsApplied,
      sourceReportTimestamp: report.timestamp,
    },
  };
}

export const plantStateReportBuilder = {
  build: buildPlantStateReport,
};
