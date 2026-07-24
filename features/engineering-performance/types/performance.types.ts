import type {
  CalculationRating,
  CalculationResult,
  CalculationStatus,
} from "@/features/engineering-calculation/types/calculation.types";
import type { Timestamp } from "@/lib/core/types/common";

/** Health score category derived from numeric score. */
export type HealthCategory = "Excellent" | "Good" | "Fair" | "Poor" | "Critical";

/** Trend direction for historical analysis. */
export type TrendDirection = "Stable" | "Increasing" | "Decreasing" | "Unknown";

/** KPI domain grouping. */
export type KpiDomain =
  | "boiler"
  | "combustion"
  | "heat-loss"
  | "water"
  | "energy"
  | "utilities";

/** Evaluated KPI item derived from CalculationResult. */
export type KpiItem = {
  name: string;
  domain: KpiDomain;
  value: number;
  unit: string;
  status: CalculationStatus;
  rating: CalculationRating;
  target: number;
  deviation: number;
  formulaName: string;
};

/** Structured diagnosis output. */
export type DiagnosisItem = {
  id: string;
  code: string;
  title: string;
  description: string;
  severity: "low" | "medium" | "high" | "critical";
  relatedFormulas: string[];
  possibleCause: string;
  recommendedAction: string;
};

/** Improvement opportunity derived from performance analysis. */
export type OpportunityItem = {
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  estimatedImpact: string;
  category:
    | "fuel-saving"
    | "steam-saving"
    | "heat-recovery"
    | "water-saving"
    | "emission-reduction";
};

/** Trend analysis result for a formula over time. */
export type TrendResult = {
  formulaName: string;
  direction: TrendDirection;
  rollingTrend: number | null;
  movingTrend: number | null;
  slope: number | null;
  sampleCount: number;
};

/** Summary point in Problem → Cause → Action format. */
export type SummaryPoint = {
  problem: string;
  cause: string;
  action: string;
};

/** Complete performance evaluation snapshot. */
export type PerformanceSnapshot = {
  healthScore: number;
  healthCategory: HealthCategory;
  overallStatus: CalculationStatus;
  overallRating: CalculationRating;
  kpis: KpiItem[];
  diagnosis: DiagnosisItem[];
  warnings: string[];
  opportunities: OpportunityItem[];
  trend: TrendResult[];
  summary: SummaryPoint[];
  timestamp: Timestamp;
  metadata?: Record<string, unknown>;
};

/** Input contract for performance engines. */
export type PerformanceInput = {
  results: CalculationResult[];
  historical?: CalculationResult[][];
};

/** Analyzer contract for performance registry. */
export type PerformanceAnalyzer = {
  readonly name: string;
  analyze(input: PerformanceInput): Partial<PerformanceSnapshot>;
};
