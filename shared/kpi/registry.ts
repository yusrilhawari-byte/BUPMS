/**
 * Engineering KPI Registry — centralized lookup and query API.
 */

import { BUSINESS_KPIS, EXECUTIVE_KPIS, HEALTH_KPIS } from "./business-kpis";
import {
  COMBUSTION_KPIS,
  ENGINEERING_DOMAIN_KPIS,
  FEEDWATER_KPIS,
  STEAM_KPIS,
  WATER_TREATMENT_KPIS,
} from "./engineering-kpis";
import type {
  EngineeringKPI,
  KPIDiscipline,
  KPIVisibilityFilter,
} from "./types";
import type { KPICategory } from "./categories";

/** Complete platform KPI registry — single source of truth. */
export const ENGINEERING_KPI_REGISTRY: EngineeringKPI[] = [
  ...ENGINEERING_DOMAIN_KPIS,
  ...EXECUTIVE_KPIS,
];

export const ENGINEERING_KPI_COUNT = ENGINEERING_KPI_REGISTRY.length;

/** Discipline-grouped views for consumers that filter by domain. */
export const KPI_REGISTRY_BY_DISCIPLINE = {
  combustion: COMBUSTION_KPIS,
  feedwater: FEEDWATER_KPIS,
  steam: STEAM_KPIS,
  waterTreatment: WATER_TREATMENT_KPIS,
  health: HEALTH_KPIS,
  business: BUSINESS_KPIS,
} as const;

export function getKpiById(id: string): EngineeringKPI | undefined {
  return ENGINEERING_KPI_REGISTRY.find(
    (kpi) => kpi.id === id || kpi.aliases?.includes(id)
  );
}

export function getKpisByDiscipline(discipline: KPIDiscipline): EngineeringKPI[] {
  return ENGINEERING_KPI_REGISTRY.filter((kpi) => kpi.discipline === discipline);
}

export function getKpisByCategory(category: KPICategory): EngineeringKPI[] {
  return ENGINEERING_KPI_REGISTRY.filter((kpi) => kpi.category === category);
}

export function getKpisWithBenchmarks(): EngineeringKPI[] {
  return ENGINEERING_KPI_REGISTRY.filter((kpi) => kpi.benchmarkAvailable);
}

export function getDashboardKpis(): EngineeringKPI[] {
  return ENGINEERING_KPI_REGISTRY.filter((kpi) => kpi.dashboardVisible);
}

export function getWorkspaceKpis(): EngineeringKPI[] {
  return ENGINEERING_KPI_REGISTRY.filter((kpi) => kpi.workspaceVisible);
}

export function getReportKpis(): EngineeringKPI[] {
  return ENGINEERING_KPI_REGISTRY.filter((kpi) => kpi.reportVisible);
}

export function getEvidenceKpis(): EngineeringKPI[] {
  return ENGINEERING_KPI_REGISTRY.filter((kpi) => kpi.evidenceVisible);
}

export function getHistorianReadyKpis(): EngineeringKPI[] {
  return ENGINEERING_KPI_REGISTRY.filter((kpi) => kpi.historianReady);
}

export function getAiReadyKpis(): EngineeringKPI[] {
  return ENGINEERING_KPI_REGISTRY.filter((kpi) => kpi.aiReady);
}

export function getRankingKpis(): EngineeringKPI[] {
  return ENGINEERING_KPI_REGISTRY.filter((kpi) => kpi.capabilities.rankingSupported);
}

export function filterKpis(filter: KPIVisibilityFilter): EngineeringKPI[] {
  return ENGINEERING_KPI_REGISTRY.filter((kpi) => {
    if (filter.dashboard !== undefined && kpi.dashboardVisible !== filter.dashboard) return false;
    if (filter.workspace !== undefined && kpi.workspaceVisible !== filter.workspace) return false;
    if (filter.report !== undefined && kpi.reportVisible !== filter.report) return false;
    if (filter.evidence !== undefined && kpi.evidenceVisible !== filter.evidence) return false;
    if (filter.historian !== undefined && kpi.historianReady !== filter.historian) return false;
    if (filter.ai !== undefined && kpi.aiReady !== filter.ai) return false;
    return true;
  });
}

export function getAllKpiIds(): string[] {
  return ENGINEERING_KPI_REGISTRY.map((kpi) => kpi.id);
}

export function hasKpi(id: string): boolean {
  return getKpiById(id) !== undefined;
}
