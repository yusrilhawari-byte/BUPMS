import type { Timestamp } from "@/lib/core/types/common";
import type { DigitalTwinReport } from "@/features/digital-twin/types/twin.types";

/** Fleet template category. */
export type FleetTemplateCategory =
  | "BENCHMARK"
  | "RANKING"
  | "KPI"
  | "RISK"
  | "BEST_PRACTICE"
  | "LEARNING"
  | "DISTRIBUTION"
  | "AGGREGATION";

/** Benchmark metric type. */
export type BenchmarkMetricType =
  | "FUEL_EFFICIENCY"
  | "STEAM_PRODUCTION"
  | "BOILER_HEALTH"
  | "OPTIMIZATION_SCORE"
  | "SAFETY"
  | "AVAILABILITY"
  | "RELIABILITY"
  | "OVERALL";

/** Ranking category. */
export type RankingCategory =
  | "OVERALL"
  | "FUEL"
  | "HEALTH"
  | "RELIABILITY"
  | "SAFETY";

/** Fleet template in registry. */
export type FleetTemplate = {
  id: string;
  code: string;
  title: string;
  description: string;
  category: FleetTemplateCategory;
  metricType: BenchmarkMetricType | RankingCategory | string;
  weight: number;
  tags: string[];
};

/** Per-plant summary extracted from digital twin. */
export type FleetPlantSummary = {
  plantId: string;
  plantCode: string;
  plantName: string;
  health: number;
  confidence: number;
  integrity: number;
  freshness: number;
  syncRate: number;
  boilerHealth: number;
  fuelEfficiency: number;
  steamProduction: number;
  optimizationScore: number;
  safetyScore: number;
  availabilityScore: number;
  reliabilityScore: number;
  criticalEquipmentCount: number;
  equipmentCount: number;
  sourceTimestamp: Timestamp;
};

/** Fleet aggregate summary. */
export type FleetAggregate = {
  plantCount: number;
  totalEquipment: number;
  averageHealth: number;
  averageConfidence: number;
  averageIntegrity: number;
  averageFreshness: number;
  averageSyncRate: number;
  plants: FleetPlantSummary[];
};

/** Single benchmark comparison entry. */
export type BenchmarkEntry = {
  plantCode: string;
  plantName: string;
  metricType: BenchmarkMetricType;
  value: number;
  fleetAverage: number;
  deviation: number;
  percentile: number;
};

/** Fleet benchmark result. */
export type FleetBenchmark = {
  metricType: BenchmarkMetricType;
  fleetAverage: number;
  fleetBest: number;
  fleetWorst: number;
  entries: BenchmarkEntry[];
};

/** Ranking entry for a plant. */
export type RankingEntry = {
  rank: number;
  plantCode: string;
  plantName: string;
  score: number;
  category: RankingCategory;
};

/** Fleet ranking result. */
export type FleetRanking = {
  category: RankingCategory;
  entries: RankingEntry[];
  topPerformer: string;
  bottomPerformer: string;
};

/** Learning insight from fleet analysis. */
export type LearningInsight = {
  id: string;
  insightType: "PATTERN" | "FAILURE" | "STRATEGY" | "SHARED_LEARNING";
  title: string;
  description: string;
  affectedPlants: string[];
  confidence: number;
};

/** Fleet learning result. */
export type FleetLearning = {
  insights: LearningInsight[];
  patternsIdentified: number;
  commonFailures: number;
  successfulStrategies: number;
  sharedLearningCount: number;
};

/** Transferable best practice. */
export type BestPractice = {
  id: string;
  code: string;
  title: string;
  description: string;
  sourcePlantCode: string;
  targetPlantCodes: string[];
  metricImpact: BenchmarkMetricType;
  expectedImprovement: number;
  confidence: number;
};

/** Fleet risk identification. */
export type FleetRisk = {
  id: string;
  riskType: "SYSTEMIC" | "SUPPLIER" | "DEGRADATION" | "COMMON_FAILURE";
  title: string;
  description: string;
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  affectedPlants: string[];
  riskScore: number;
};

/** Enterprise KPI. */
export type EnterpriseKPI = {
  id: string;
  code: string;
  name: string;
  value: number;
  unit: string;
  target: number;
  status: "ON_TARGET" | "BELOW_TARGET" | "ABOVE_TARGET";
  trend: "IMPROVING" | "STABLE" | "DECLINING";
};

/** Recommendation distribution to a plant. */
export type RecommendationDistribution = {
  id: string;
  targetPlantCode: string;
  recommendation: string;
  sourcePlantCode: string;
  priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  category: BenchmarkMetricType | RankingCategory;
  rationale: string;
};

/** Fleet intelligence snapshot. */
export type FleetIntelligenceSnapshot = {
  fleet: FleetAggregate;
  plants: FleetPlantSummary[];
  benchmark: FleetBenchmark[];
  ranking: FleetRanking[];
  enterpriseKPIs: EnterpriseKPI[];
  bestPractices: BestPractice[];
  learning: FleetLearning;
  risks: FleetRisk[];
  recommendationDistribution: RecommendationDistribution[];
  fleetHealth: number;
  fleetOptimization: number;
  fleetConfidence: number;
};

/** Fleet intelligence report output. */
export type FleetIntelligenceReport = {
  fleet: FleetAggregate;
  plants: FleetPlantSummary[];
  benchmark: FleetBenchmark[];
  ranking: FleetRanking[];
  enterpriseKPIs: EnterpriseKPI[];
  bestPractices: BestPractice[];
  learning: FleetLearning;
  risks: FleetRisk[];
  recommendationDistribution: RecommendationDistribution[];
  fleetHealth: number;
  fleetOptimization: number;
  fleetConfidence: number;
  summary: string[];
  timestamp: Timestamp;
  metadata?: Record<string, unknown>;
};
