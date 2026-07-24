import { generateId } from "@/lib/core/utils/id";
import type { FleetIntelligenceReport } from "@/features/fleet-intelligence/types/fleet.types";
import {
  EXECUTIVE_KPI_TARGETS,
  EXECUTIVE_KPI_TYPES,
} from "@/features/enterprise-intelligence/constants/enterprise-config";
import type {
  EnterpriseTemplate,
  ExecutiveKPI,
  ExecutiveKPIType,
} from "@/features/enterprise-intelligence/types/enterprise.types";
import {
  fleetAverage,
  getBenchmarkAverage,
  valueToStatus,
  valueToTrend,
} from "@/features/enterprise-intelligence/shared/fleet-extractor";

/** Resolves KPI value from fleet report by type. */
function resolveKPIValue(
  report: FleetIntelligenceReport,
  kpiType: ExecutiveKPIType
): { value: number; unit: string } {
  switch (kpiType) {
    case "ENERGY_COST":
      return { value: getBenchmarkAverage(report, "FUEL_EFFICIENCY"), unit: "%" };
    case "FUEL_CONSUMPTION":
      return { value: fleetAverage(report, (p) => p.fuelEfficiency), unit: "%" };
    case "STEAM_PRODUCTION":
      return { value: getBenchmarkAverage(report, "STEAM_PRODUCTION"), unit: "%" };
    case "RELIABILITY":
      return { value: fleetAverage(report, (p) => p.reliabilityScore), unit: "%" };
    case "AVAILABILITY":
      return { value: fleetAverage(report, (p) => p.availabilityScore), unit: "%" };
    case "SAFETY":
      return { value: fleetAverage(report, (p) => p.safetyScore), unit: "%" };
    case "MAINTENANCE_COST":
      return {
        value: Math.round(100 - fleetAverage(report, (p) => p.boilerHealth) * 0.3),
        unit: "index",
      };
    case "OPTIMIZATION_INDEX":
      return { value: report.fleetOptimization, unit: "%" };
    default:
      return { value: report.fleetHealth, unit: "%" };
  }
}

/** Generates executive KPIs from fleet intelligence report. */
export function generateExecutiveKPIs(
  report: FleetIntelligenceReport,
  templates: EnterpriseTemplate[]
): ExecutiveKPI[] {
  const kpiTemplates = templates.filter((t) => t.category === "KPI");

  return EXECUTIVE_KPI_TYPES.map((kpiType) => {
    const template = kpiTemplates.find((t) => t.subType === kpiType) ?? kpiTemplates[0];
    const target = EXECUTIVE_KPI_TARGETS[kpiType];
    const { value, unit } = resolveKPIValue(report, kpiType);

    return {
      id: generateId(),
      code: template?.code ?? `ENT-KPI-${kpiType}`,
      name: template?.title ?? kpiType.replace(/_/g, " "),
      kpiType,
      value,
      unit,
      target,
      status: valueToStatus(value, target),
      trend: valueToTrend(value, target),
    };
  });
}

export const executiveKpiEngine = {
  generate: generateExecutiveKPIs,
};
