import type { EngineeringOptimizationReport } from "@/features/engineering-ai-optimization/types/optimization.types";
import { CONFIDENCE_READINESS_THRESHOLDS } from "@/features/engineering-plant-state/constants/plant-state-config";
import { healthToStatus } from "@/features/engineering-plant-state/shared/intelligence-mapper";
import type {
  PlantComponentStatus,
  PlantHealthSummary,
  PlantTemplate,
  UtilityState,
} from "@/features/engineering-plant-state/types/plant-state.types";

/** Derives risk level from optimization report risk data. */
function deriveRiskLevel(report: EngineeringOptimizationReport): PlantComponentStatus {
  if (report.riskOptimization.length === 0) return "NORMAL";

  const avgOptimizedRisk =
    report.riskOptimization.reduce((s, r) => s + r.optimizedRiskScore, 0) /
    report.riskOptimization.length;

  if (avgOptimizedRisk >= 70) return "CRITICAL";
  if (avgOptimizedRisk >= 50) return "WARNING";
  return "NORMAL";
}

/** Derives operational readiness from report confidence and resource data. */
function deriveOperationalReadiness(report: EngineeringOptimizationReport): number {
  const confidenceEntries = report.optimizedConfidence;
  const avgConfidence =
    confidenceEntries.length > 0
      ? confidenceEntries.reduce((s, c) => s + c.optimizedConfidence, 0) /
        confidenceEntries.length
      : CONFIDENCE_READINESS_THRESHOLDS.partial;

  const resourceBoost =
    report.resourceOptimization.length > 0
      ? report.resourceOptimization.reduce((s, r) => s + r.utilizationScore, 0) /
        report.resourceOptimization.length *
        0.1
      : 0;

  return Math.round(Math.min(100, avgConfidence * 0.8 + resourceBoost));
}

/** Assembles plant health summary from optimization report and utility aggregate. */
export function buildPlantHealthSummary(
  report: EngineeringOptimizationReport,
  templates: PlantTemplate[],
  utilities: UtilityState
): PlantHealthSummary {
  const healthTemplates = templates.filter((t) => t.category === "HEALTH");

  const overallTemplate =
    healthTemplates.find((t) => t.componentType === "overall_health") ?? healthTemplates[0];
  const engineeringTemplate =
    healthTemplates.find((t) => t.componentType === "engineering_health") ?? healthTemplates[1];
  const readinessTemplate =
    healthTemplates.find((t) => t.componentType === "operational_readiness") ?? healthTemplates[2];

  const optimizationScore = report.enterpriseOptimizationScore;
  const confidenceScore =
    report.optimizedConfidence.length > 0
      ? Math.round(
          report.optimizedConfidence.reduce((s, c) => s + c.optimizedConfidence, 0) /
            report.optimizedConfidence.length
        )
      : overallTemplate?.defaultConfidence ?? 70;

  const overallHealth = utilities.aggregateHealth || optimizationScore;
  const engineeringHealth = Math.round(
    (optimizationScore + (engineeringTemplate?.defaultHealth ?? 74)) / 2
  );
  const operationalReadiness = deriveOperationalReadiness(report);
  const riskLevel = deriveRiskLevel(report);

  return {
    overallHealth,
    engineeringHealth,
    operationalReadiness,
    optimizationScore,
    confidenceScore,
    riskLevel: healthToStatus(overallHealth) === "NORMAL" ? riskLevel : healthToStatus(overallHealth),
  };
}

export const plantHealthBuilder = {
  build: buildPlantHealthSummary,
};
