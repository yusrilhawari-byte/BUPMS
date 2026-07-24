import { generateId } from "@/lib/core/utils/id";
import type {
  EnterpriseKPI,
  FleetAggregate,
  FleetTemplate,
} from "@/features/fleet-intelligence/types/fleet.types";
import { KPI_TARGETS } from "@/features/fleet-intelligence/constants/fleet-config";

/** Determines KPI status against target. */
function kpiStatus(
  value: number,
  target: number
): EnterpriseKPI["status"] {
  if (value >= target) return "ON_TARGET";
  if (value >= target * 0.85) return "BELOW_TARGET";
  return "BELOW_TARGET";
}

/** Determines KPI trend from fleet averages. */
function kpiTrend(value: number, target: number): EnterpriseKPI["trend"] {
  if (value >= target) return "IMPROVING";
  if (value >= target * 0.9) return "STABLE";
  return "DECLINING";
}

/** Generates enterprise KPIs from fleet aggregate. */
export function calculateEnterpriseKPIs(
  fleet: FleetAggregate,
  templates: FleetTemplate[]
): EnterpriseKPI[] {
  const kpiTemplates = templates.filter((t) => t.category === "KPI");
  const kpis: EnterpriseKPI[] = [];

  const kpiDefinitions: Array<{
    code: string;
    name: string;
    value: number;
    unit: string;
    target: number;
    metricKey: string;
  }> = [
    {
      code: "FLT-KPI-001",
      name: "Fleet Health",
      value: fleet.averageHealth,
      unit: "%",
      target: KPI_TARGETS.fleetHealth,
      metricKey: "fleetHealth",
    },
    {
      code: "FLT-KPI-002",
      name: "Fleet Optimization",
      value: Math.round(
        fleet.plants.reduce((s, p) => s + p.optimizationScore, 0) /
          Math.max(fleet.plantCount, 1)
      ),
      unit: "%",
      target: KPI_TARGETS.fleetOptimization,
      metricKey: "fleetOptimization",
    },
    {
      code: "FLT-KPI-003",
      name: "Fleet Confidence",
      value: fleet.averageConfidence,
      unit: "%",
      target: KPI_TARGETS.fleetConfidence,
      metricKey: "fleetConfidence",
    },
    {
      code: "FLT-KPI-004",
      name: "Sync Rate",
      value: fleet.averageSyncRate,
      unit: "%",
      target: KPI_TARGETS.syncRate,
      metricKey: "syncRate",
    },
    {
      code: "FLT-KPI-005",
      name: "Safety Score",
      value: Math.round(
        fleet.plants.reduce((s, p) => s + p.safetyScore, 0) /
          Math.max(fleet.plantCount, 1)
      ),
      unit: "%",
      target: KPI_TARGETS.safetyScore,
      metricKey: "safetyScore",
    },
    {
      code: "FLT-KPI-006",
      name: "Availability",
      value: Math.round(
        fleet.plants.reduce((s, p) => s + p.availabilityScore, 0) /
          Math.max(fleet.plantCount, 1)
      ),
      unit: "%",
      target: KPI_TARGETS.availability,
      metricKey: "availability",
    },
    {
      code: "FLT-KPI-007",
      name: "Reliability",
      value: Math.round(
        fleet.plants.reduce((s, p) => s + p.reliabilityScore, 0) /
          Math.max(fleet.plantCount, 1)
      ),
      unit: "%",
      target: KPI_TARGETS.reliability,
      metricKey: "reliability",
    },
    {
      code: "FLT-KPI-008",
      name: "Total Equipment",
      value: fleet.totalEquipment,
      unit: "units",
      target: fleet.totalEquipment,
      metricKey: "equipmentCount",
    },
  ];

  for (const def of kpiDefinitions) {
    const template = kpiTemplates.find((t) => t.metricType === def.metricKey);
    kpis.push({
      id: generateId(),
      code: template?.code ?? def.code,
      name: template?.title ?? def.name,
      value: def.value,
      unit: def.unit,
      target: def.target,
      status: kpiStatus(def.value, def.target),
      trend: kpiTrend(def.value, def.target),
    });
  }

  return kpis;
}

export const fleetKpiEngine = {
  calculate: calculateEnterpriseKPIs,
};
