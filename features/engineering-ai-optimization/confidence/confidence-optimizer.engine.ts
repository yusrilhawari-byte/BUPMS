import { generateId } from "@/lib/core/utils/id";
import type { AdaptiveIntelligenceReport } from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import { CONFIDENCE_OPTIMIZATION_FACTOR } from "@/features/engineering-ai-optimization/constants/optimization-config";
import type {
  OptimizationTemplate,
  OptimizedConfidence,
} from "@/features/engineering-ai-optimization/types/optimization.types";
import { clamp } from "@/features/engineering-ai-optimization/shared/validation.helper";

/** Optimizes confidence for a single adaptive confidence entry. */
export function optimizeConfidence(
  template: OptimizationTemplate,
  report: AdaptiveIntelligenceReport,
  confidence: AdaptiveIntelligenceReport["adaptiveConfidence"][0]
): OptimizedConfidence {
  const factors: string[] = [...confidence.factors];

  const readinessBoost = report.learningMetrics.adaptiveReadiness >= 70 ? 5 : 0;
  if (readinessBoost > 0) {
    factors.push(`Adaptive readiness boost: +${readinessBoost}`);
  }

  const effectivenessBoost =
    report.learningMetrics.confidenceImprovement > 0
      ? Math.round(report.learningMetrics.confidenceImprovement * CONFIDENCE_OPTIMIZATION_FACTOR)
      : 0;
  if (effectivenessBoost > 0) {
    factors.push(`Effectiveness boost: +${effectivenessBoost}`);
  }

  const optimizationFactor =
    template.optimizationFactor * (report.learningMetrics.adaptiveReadiness / 100);
  const optimizedConfidence = clamp(
    Math.round(
      confidence.adaptiveConfidence +
        optimizationFactor * 10 +
        readinessBoost +
        effectivenessBoost
    ),
    0,
    100
  );

  return {
    id: generateId(),
    targetType: confidence.targetType,
    targetCode: confidence.targetCode,
    baseConfidence: confidence.adaptiveConfidence,
    optimizedConfidence,
    factors,
  };
}

/** Optimizes all confidence scores from adaptive intelligence report. */
export function optimizeAllConfidence(
  report: AdaptiveIntelligenceReport,
  templates: OptimizationTemplate[]
): OptimizedConfidence[] {
  const confTemplate = templates.find((t) => t.category === "CONFIDENCE") ?? templates[0];

  return report.adaptiveConfidence.map((confidence) =>
    optimizeConfidence(confTemplate, report, confidence)
  );
}

export const confidenceOptimizer = {
  optimize: optimizeConfidence,
  optimizeAll: optimizeAllConfidence,
};
