import { generateId } from "@/lib/core/utils/id";
import type { AdaptiveIntelligenceReport } from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import type {
  OptimizationTemplate,
  RiskOptimization,
} from "@/features/engineering-ai-optimization/types/optimization.types";
import { clamp } from "@/features/engineering-ai-optimization/shared/validation.helper";

/** Base risk scores per risk category. */
const BASE_RISK: Record<RiskOptimization["riskCategory"], number> = {
  ACCEPTANCE: 50,
  MAINTENANCE_TIMING: 45,
  OPERATIONAL: 55,
  FAILURE_PREVENTION: 60,
};

/** Mitigation strategies per risk category. */
const MITIGATION_STRATEGIES: Record<RiskOptimization["riskCategory"], string> = {
  ACCEPTANCE: "Adjust risk tolerance based on adaptive learning maturity",
  MAINTENANCE_TIMING: "Optimize maintenance windows using behavior patterns",
  OPERATIONAL: "Refine operational strategy from plant profiles",
  FAILURE_PREVENTION: "Strengthen failure prevention from recurrence patterns",
};

/** Optimizes risk for a single risk category. */
export function optimizeRisk(
  riskCategory: RiskOptimization["riskCategory"],
  report: AdaptiveIntelligenceReport,
  template: OptimizationTemplate
): RiskOptimization {
  const previousRiskScore = BASE_RISK[riskCategory];

  const avgPriorityRisk =
    report.adaptivePriorities.length > 0
      ? report.adaptivePriorities.reduce((s, p) => s + p.riskScore, 0) /
        report.adaptivePriorities.length
      : 50;

  const failurePatterns = report.behaviorPatterns.filter(
    (b) => b.patternType === "FAILURE_RECURRENCE"
  ).length;

  const reductionFactor = template.optimizationFactor * (report.learningMetrics.adaptiveReadiness / 100);
  const riskReduction = Math.round(avgPriorityRisk * reductionFactor * 0.3 + failurePatterns * 3);
  const optimizedRiskScore = clamp(previousRiskScore - riskReduction, 0, 100);

  return {
    id: generateId(),
    riskCategory,
    previousRiskScore,
    optimizedRiskScore,
    mitigationStrategy: MITIGATION_STRATEGIES[riskCategory],
    optimizationReason: `${template.title}: risk reduction ${riskReduction}, failure patterns ${failurePatterns}`,
  };
}

/** Optimizes all risk categories. */
export function optimizeAllRisks(
  report: AdaptiveIntelligenceReport,
  templates: OptimizationTemplate[]
): RiskOptimization[] {
  const riskTemplates = templates.filter((t) => t.category === "RISK");
  const riskCategories: RiskOptimization["riskCategory"][] = [
    "ACCEPTANCE",
    "MAINTENANCE_TIMING",
    "OPERATIONAL",
    "FAILURE_PREVENTION",
  ];

  return riskCategories.map((category, idx) =>
    optimizeRisk(category, report, riskTemplates[idx] ?? riskTemplates[0] ?? templates[0])
  );
}

export const riskOptimizer = {
  optimize: optimizeRisk,
  optimizeAll: optimizeAllRisks,
};
