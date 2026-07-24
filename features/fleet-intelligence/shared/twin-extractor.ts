import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { DigitalTwinReport } from "@/features/digital-twin/types/twin.types";
import type { FleetPlantSummary } from "@/features/fleet-intelligence/types/fleet.types";

export { createValidator, type ValidationResult };

/** Validates DigitalTwinReport array input. */
export function validateDigitalTwinReportsInput(
  reports: DigitalTwinReport[]
): ValidationResult {
  if (!reports || !Array.isArray(reports)) {
    return {
      valid: false,
      errors: [{ field: "reports", message: "Digital twin reports array is required." }],
    };
  }

  if (reports.length === 0) {
    return {
      valid: false,
      errors: [{ field: "reports", message: "At least one digital twin report is required." }],
    };
  }

  const errors: { field: string; message: string }[] = [];

  reports.forEach((report, index) => {
    if (!report.digitalPlant) {
      errors.push({ field: `reports[${index}].digitalPlant`, message: "Digital plant is required." });
    }
  });

  return { valid: errors.length === 0, errors };
}

/** Clamps a value between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Rounds to specified decimal places. */
export function roundTo(value: number, decimals: number = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

/** Computes average health for equipment of a given type. */
function averageEquipmentHealth(
  report: DigitalTwinReport,
  equipmentTypes: string[]
): number {
  const matching = report.equipment.filter((e) =>
    equipmentTypes.includes(e.equipmentType)
  );
  if (matching.length === 0) return report.digitalPlant.health;
  return Math.round(
    matching.reduce((s, e) => s + e.state.health, 0) / matching.length
  );
}

/** Extracts fleet plant summary from a digital twin report. */
export function extractPlantSummary(report: DigitalTwinReport): FleetPlantSummary {
  const boilers = report.equipment.filter((e) => e.equipmentType === "BOILER");
  const boilerHealth =
    boilers.length > 0
      ? Math.round(boilers.reduce((s, b) => s + b.state.health, 0) / boilers.length)
      : report.digitalPlant.health;

  const fuelHealth = averageEquipmentHealth(report, [
    "FUEL_CONSUMPTION",
    "COMBUSTION",
    "GAS_SYSTEM",
  ]);
  const steamHealth = averageEquipmentHealth(report, [
    "STEAM_HEADER",
    "STEAM_DISTRIBUTION",
    "STEAM_DEMAND",
  ]);

  const criticalCount = report.equipment.filter(
    (e) => e.state.status === "CRITICAL"
  ).length;
  const warningCount = report.equipment.filter(
    (e) => e.state.status === "WARNING"
  ).length;

  const optimizationSignals = report.equipment.filter(
    (e) => e.state.optimization !== null
  ).length;
  const optimizationScore = clamp(
    Math.round(
      report.integrity * 0.4 +
        report.freshness * 0.3 +
        (optimizationSignals / Math.max(report.equipment.length, 1)) * 30
    ),
    0,
    100
  );

  return {
    plantId: report.digitalPlant.id,
    plantCode: report.digitalPlant.code,
    plantName: report.digitalPlant.name,
    health: report.digitalPlant.health,
    confidence: report.digitalPlant.confidence,
    integrity: report.integrity,
    freshness: report.freshness,
    syncRate: Math.round(report.synchronization.syncRate * 100),
    boilerHealth,
    fuelEfficiency: fuelHealth,
    steamProduction: steamHealth,
    optimizationScore,
    safetyScore: clamp(100 - criticalCount * 15 - warningCount * 5, 0, 100),
    availabilityScore: clamp(
      Math.round(report.health.completeness * 0.5 + report.freshness * 0.5),
      0,
      100
    ),
    reliabilityScore: clamp(
      Math.round(report.health.integrity * 0.6 + report.health.synchronizationHealth * 0.4),
      0,
      100
    ),
    criticalEquipmentCount: criticalCount,
    equipmentCount: report.equipment.length,
    sourceTimestamp: report.timestamp,
  };
}

/** Extracts all plant summaries from digital twin reports. */
export function extractAllPlantSummaries(
  reports: DigitalTwinReport[]
): FleetPlantSummary[] {
  return reports.map(extractPlantSummary);
}

/** Gets metric value from plant summary by benchmark type. */
export function getMetricValue(
  plant: FleetPlantSummary,
  metricType: string
): number {
  switch (metricType) {
    case "FUEL_EFFICIENCY":
      return plant.fuelEfficiency;
    case "STEAM_PRODUCTION":
      return plant.steamProduction;
    case "BOILER_HEALTH":
      return plant.boilerHealth;
    case "OPTIMIZATION_SCORE":
      return plant.optimizationScore;
    case "SAFETY":
      return plant.safetyScore;
    case "AVAILABILITY":
      return plant.availabilityScore;
    case "RELIABILITY":
      return plant.reliabilityScore;
    case "OVERALL":
      return plant.health;
    default:
      return plant.health;
  }
}

/** Gets ranking score from plant summary by category. */
export function getRankingScore(
  plant: FleetPlantSummary,
  category: string
): number {
  switch (category) {
    case "FUEL":
      return plant.fuelEfficiency;
    case "HEALTH":
      return plant.health;
    case "RELIABILITY":
      return plant.reliabilityScore;
    case "SAFETY":
      return plant.safetyScore;
    case "OVERALL":
    default:
      return Math.round(
        plant.health * 0.25 +
          plant.fuelEfficiency * 0.15 +
          plant.boilerHealth * 0.15 +
          plant.safetyScore * 0.2 +
          plant.reliabilityScore * 0.15 +
          plant.optimizationScore * 0.1
      );
  }
}
