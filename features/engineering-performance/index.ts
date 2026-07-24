// Types
export type {
  HealthCategory,
  TrendDirection,
  KpiDomain,
  KpiItem,
  DiagnosisItem,
  OpportunityItem,
  TrendResult,
  SummaryPoint,
  PerformanceSnapshot,
  PerformanceInput,
  PerformanceAnalyzer,
} from "@/features/engineering-performance/types";

// Constants
export {
  FORMULA_NAMES,
  KPI_TARGETS,
  STATUS_SCORE_MAP,
  HEALTH_CATEGORY_BOUNDARIES,
  TREND_SLOPE_THRESHOLD,
  DEFAULT_TREND_WINDOW,
} from "@/features/engineering-performance/constants";

// Shared helpers
export {
  indexByFormulaName,
  findResult,
  isDegraded,
  isCritical,
  statusToScore,
  scoreToHealthCategory,
  computeDeviation,
  scoreToOverallStatus,
  validatePerformanceInput,
  validateCalculationResults,
} from "@/features/engineering-performance/shared";

// Engines — KPI
export {
  evaluateBoilerKpi,
  evaluateCombustionKpi,
  evaluateHeatLossKpi,
  evaluateWaterKpi,
  evaluateEnergyKpi,
  evaluateUtilitiesKpi,
  evaluateAllKpis,
} from "@/features/engineering-performance/engines/kpi";

// Engines — Health
export { computeHealthScore, healthEngine } from "@/features/engineering-performance/engines/health";
export type { HealthScoreResult } from "@/features/engineering-performance/engines/health";

// Engines — Diagnosis
export { runDiagnosis, diagnosisEngine } from "@/features/engineering-performance/engines/diagnosis";

// Engines — Trend
export { analyzeTrends, analyzeSingleTrend, trendEngine } from "@/features/engineering-performance/engines/trend";

// Engines — Opportunity
export { identifyOpportunities, opportunityEngine } from "@/features/engineering-performance/engines/opportunity";

// Analyzers
export { analyzePerformance, performanceAnalyzer } from "@/features/engineering-performance/analyzers/performance.analyzer";

// Builders
export { buildSummary, buildSummaryFromComponents } from "@/features/engineering-performance/builders/summary.builder";

// Snapshot
export {
  buildPerformanceSnapshot,
  buildSnapshotFromResults,
} from "@/features/engineering-performance/snapshot/snapshot.builder";

// Registry
export {
  PerformanceRegistry,
  performanceRegistry,
} from "@/features/engineering-performance/registry/performance-registry";

// Services
export {
  PerformanceService,
  performanceService,
  buildSnapshot,
} from "@/features/engineering-performance/services/performance.service";
