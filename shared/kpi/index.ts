/**
 * Engineering KPI Registry — public API.
 * Foundation only — no calculations, no UI.
 */

export type {
  EngineeringKPI,
  EngineeringKPIRegistryEntry,
  KPIDirection,
  KPIDiscipline,
  KPIImportance,
  KPIVisibilityFilter,
} from "./types";

export {
  KPI_CATEGORIES,
  KPI_CATEGORY_LABELS,
  isKpiCategory,
} from "./categories";
export type { KPICategory } from "./categories";

export {
  KPI_BENCHMARK_LEVEL_ORDER,
  KPI_BENCHMARK_LEVEL_LABELS,
  STANDARD_INDEX_BENCHMARK_BANDS,
  STANDARD_EFFICIENCY_BENCHMARK_BANDS,
  STANDARD_CONSUMPTION_BENCHMARK_BANDS,
  createBenchmarkBands,
} from "./benchmark";
export type {
  KPIBenchmarkBand,
  KPIBenchmarkBands,
  KPIBenchmarkLevel,
} from "./benchmark";

export {
  KPI_UNIT_REGISTRY,
  getKpiUnit,
  getKpiUnitsByCategory,
} from "./units";
export type { KPIUnit, KPIUnitCategory, KPIUnitSymbol } from "./units";

export {
  FULL_KPI_CAPABILITIES,
  ENGINEERING_KPI_CAPABILITIES,
  EXECUTIVE_KPI_CAPABILITIES,
  BUSINESS_KPI_CAPABILITIES,
  PLANNED_KPI_CAPABILITIES,
} from "./metadata";
export type { EngineeringKpiCapabilityFlags } from "./metadata";

export {
  COMBUSTION_KPIS,
  FEEDWATER_KPIS,
  STEAM_KPIS,
  WATER_TREATMENT_KPIS,
  ENGINEERING_DOMAIN_KPIS,
} from "./engineering-kpis";

export {
  HEALTH_KPIS,
  BUSINESS_KPIS,
  EXECUTIVE_KPIS,
} from "./business-kpis";

export {
  ENGINEERING_KPI_REGISTRY,
  ENGINEERING_KPI_COUNT,
  KPI_REGISTRY_BY_DISCIPLINE,
  getKpiById,
  getKpisByDiscipline,
  getKpisByCategory,
  getKpisWithBenchmarks,
  getDashboardKpis,
  getWorkspaceKpis,
  getReportKpis,
  getEvidenceKpis,
  getHistorianReadyKpis,
  getAiReadyKpis,
  getRankingKpis,
  filterKpis,
  getAllKpiIds,
  hasKpi,
} from "./registry";
