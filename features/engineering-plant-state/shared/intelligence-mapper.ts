import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { EngineeringOptimizationReport } from "@/features/engineering-ai-optimization/types/optimization.types";
import { HEALTH_STATUS_THRESHOLDS } from "@/features/engineering-plant-state/constants/plant-state-config";
import type {
  PlantComponentStatus,
  PlantObjectIntelligence,
  PlantTemplate,
} from "@/features/engineering-plant-state/types/plant-state.types";

export { createValidator, type ValidationResult };

/** Validates EngineeringOptimizationReport input. */
export function validateOptimizationReportInput(
  report: EngineeringOptimizationReport
): ValidationResult {
  if (!report) {
    return {
      valid: false,
      errors: [{ field: "report", message: "Engineering optimization report is required." }],
    };
  }

  const errors: { field: string; message: string }[] = [];

  if (!Array.isArray(report.optimizedRecommendations)) {
    errors.push({
      field: "optimizedRecommendations",
      message: "Optimized recommendations must be an array.",
    });
  }

  if (!report.optimizationMetrics) {
    errors.push({ field: "optimizationMetrics", message: "Optimization metrics are required." });
  }

  return { valid: errors.length === 0, errors };
}

/** Clamps a value between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Maps health score to component status from existing report values. */
export function healthToStatus(health: number): PlantComponentStatus {
  if (health < HEALTH_STATUS_THRESHOLDS.critical) return "CRITICAL";
  if (health < HEALTH_STATUS_THRESHOLDS.warning) return "WARNING";
  return "NORMAL";
}

/** Finds matching recommendation from optimization report by category keyword. */
function findRecommendation(
  report: EngineeringOptimizationReport,
  keyword: string
): string | null {
  const match = report.optimizedRecommendations.find((r) =>
    r.recommendationCode.toLowerCase().includes(keyword.toLowerCase())
  );
  return match?.optimizationReason ?? null;
}

/** Finds matching prediction from optimization report by category keyword. */
function findPrediction(
  report: EngineeringOptimizationReport,
  keyword: string
): string | null {
  const match = report.optimizedPredictions.find((p) =>
    p.predictionCode.toLowerCase().includes(keyword.toLowerCase())
  );
  return match?.optimizationReason ?? null;
}

/** Finds matching decision from optimization report by category keyword. */
function findDecision(
  report: EngineeringOptimizationReport,
  keyword: string
): string | null {
  const match = report.optimizedDecisions.find((d) =>
    d.decisionCode.toLowerCase().includes(keyword.toLowerCase())
  );
  return match?.optimizationReason ?? null;
}

/** Finds matching optimization strategy from report by type keyword. */
function findOptimization(
  report: EngineeringOptimizationReport,
  keyword: string
): string | null {
  const match = report.optimizationStrategies.find(
    (s) =>
      s.strategyType.toLowerCase().includes(keyword.toLowerCase()) ||
      s.title.toLowerCase().includes(keyword.toLowerCase())
  );
  return match?.description ?? null;
}

/** Resolves confidence from optimized confidence entries or template default. */
export function resolveConfidence(
  report: EngineeringOptimizationReport,
  template: PlantTemplate,
  keyword?: string
): number {
  if (keyword) {
    const match = report.optimizedConfidence.find(
      (c) =>
        c.targetCode.toLowerCase().includes(keyword.toLowerCase()) ||
        c.targetType.toLowerCase().includes(keyword.toLowerCase())
    );
    if (match) return match.optimizedConfidence;
  }

  if (report.optimizedConfidence.length > 0) {
    const avg =
      report.optimizedConfidence.reduce((s, c) => s + c.optimizedConfidence, 0) /
      report.optimizedConfidence.length;
    return Math.round(avg);
  }

  return template.defaultConfidence;
}

/** Resolves health from enterprise optimization score and template default. */
export function resolveHealth(
  report: EngineeringOptimizationReport,
  template: PlantTemplate
): number {
  const enterpriseScore = report.enterpriseOptimizationScore;
  if (enterpriseScore > 0) {
    return clamp(Math.round((enterpriseScore + template.defaultHealth) / 2), 0, 100);
  }
  return template.defaultHealth;
}

/** Maps optimization report intelligence to a plant component. */
export function mapIntelligence(
  report: EngineeringOptimizationReport,
  engineeringCategory: string
): PlantObjectIntelligence {
  return {
    recommendation: findRecommendation(report, engineeringCategory),
    prediction: findPrediction(report, engineeringCategory),
    decision: findDecision(report, engineeringCategory),
    optimization: findOptimization(report, engineeringCategory),
  };
}

/** Creates empty intelligence when no report data matches. */
export function emptyIntelligence(): PlantObjectIntelligence {
  return {
    recommendation: null,
    prediction: null,
    decision: null,
    optimization: null,
  };
}
