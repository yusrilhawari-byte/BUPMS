// Types
export type {
  FleetTemplateCategory,
  BenchmarkMetricType,
  RankingCategory,
  FleetTemplate,
  FleetPlantSummary,
  FleetAggregate,
  BenchmarkEntry,
  FleetBenchmark,
  RankingEntry,
  FleetRanking,
  LearningInsight,
  FleetLearning,
  BestPractice,
  FleetRisk,
  EnterpriseKPI,
  RecommendationDistribution,
  FleetIntelligenceSnapshot,
  FleetIntelligenceReport,
} from "@/features/fleet-intelligence/types";

// Constants
export {
  MAX_FLEET_SUMMARY_LINES,
  MIN_FLEET_PLANT_COUNT,
  BENCHMARK_WEIGHTS,
  RANKING_CATEGORIES,
  BENCHMARK_METRICS,
  KPI_TARGETS,
  RISK_SEVERITY_THRESHOLDS,
  BEST_PRACTICE_MIN_IMPROVEMENT,
} from "@/features/fleet-intelligence/constants";

// Shared
export {
  validateDigitalTwinReportsInput,
  clamp,
  roundTo,
  extractPlantSummary,
  extractAllPlantSummaries,
  getMetricValue,
  getRankingScore,
  createValidator,
  type ValidationResult,
} from "@/features/fleet-intelligence/shared";

// Aggregation
export {
  aggregateFleet,
  fleetAggregator,
} from "@/features/fleet-intelligence/aggregation/fleet-aggregator.engine";

// Benchmark
export {
  benchmarkMetric,
  benchmarkFleet,
  fleetBenchmarkEngine,
} from "@/features/fleet-intelligence/benchmark/fleet-benchmark.engine";

// Ranking
export {
  rankCategory,
  rankFleet,
  fleetRankingEngine,
} from "@/features/fleet-intelligence/ranking/fleet-ranking.engine";

// Learning
export {
  learnFromFleet,
  fleetLearningEngine,
} from "@/features/fleet-intelligence/learning/fleet-learning.engine";

// Best Practice
export {
  generateBestPractices,
  bestPracticeEngine,
} from "@/features/fleet-intelligence/best-practice/best-practice.engine";

// Risk
export {
  identifyFleetRisks,
  fleetRiskEngine,
} from "@/features/fleet-intelligence/risk/fleet-risk.engine";

// KPI
export {
  calculateEnterpriseKPIs,
  fleetKpiEngine,
} from "@/features/fleet-intelligence/kpi/fleet-kpi.engine";

// Distribution
export {
  distributeRecommendations,
  recommendationDistributor,
} from "@/features/fleet-intelligence/distribution/recommendation-distributor.engine";

// Builders
export {
  buildFleetSnapshot,
  fleetBuilder,
} from "@/features/fleet-intelligence/builders/fleet.builder";

export {
  buildFleetReport,
  fleetReportBuilder,
} from "@/features/fleet-intelligence/builders/fleet-report.builder";

// Registry
export {
  FleetRegistry,
  fleetRegistry,
} from "@/features/fleet-intelligence/registry/fleet-registry";

export { SEED_FLEET_TEMPLATES } from "@/features/fleet-intelligence/registry/seed-fleet";

// Services
export {
  FleetIntelligenceService,
  fleetIntelligenceService,
  buildFleetReportFromTwins,
} from "@/features/fleet-intelligence/services/fleet-intelligence.service";
