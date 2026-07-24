import { generateId } from "@/lib/core/utils/id";
import type { AdaptiveIntelligenceReport } from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import type {
  OptimizationTemplate,
  OptimizedDecision,
} from "@/features/engineering-ai-optimization/types/optimization.types";
import { clamp } from "@/features/engineering-ai-optimization/shared/validation.helper";

/** Optimizes a single decision from adaptive learning. */
export function optimizeDecision(
  template: OptimizationTemplate,
  report: AdaptiveIntelligenceReport,
  learning: AdaptiveIntelligenceReport["decisionLearning"][0]
): OptimizedDecision {
  const readinessBoost = report.learningMetrics.adaptiveReadiness / 100;
  const optimizationFactor = template.optimizationFactor * (1 + readinessBoost);

  const optimizedConfidence = clamp(
    Math.round(learning.adaptiveConfidence + learning.effectivenessScore * optimizationFactor),
    0,
    100
  );

  const priorityOrder = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];
  const currentIdx = priorityOrder.indexOf(learning.adaptivePriority);
  const boostIdx = learning.effectivenessScore >= 70 && currentIdx < priorityOrder.length - 1
    ? currentIdx + 1
    : currentIdx;
  const optimizedPriority = priorityOrder[boostIdx] ?? learning.adaptivePriority;

  const strategyAdjustment =
    learning.effectivenessScore >= 70
      ? `Elevated strategy via ${template.title}`
      : learning.strategyAdjustment;

  return {
    id: generateId(),
    decisionCode: learning.decisionCode,
    previousConfidence: learning.adaptiveConfidence,
    optimizedConfidence,
    previousPriority: learning.adaptivePriority,
    optimizedPriority,
    strategyAdjustment,
    effectivenessScore: learning.effectivenessScore,
    optimizationReason: `${template.title}: effectiveness ${learning.effectivenessScore}`,
  };
}

/** Optimizes all decisions from adaptive intelligence report. */
export function optimizeAllDecisions(
  report: AdaptiveIntelligenceReport,
  templates: OptimizationTemplate[]
): OptimizedDecision[] {
  const decTemplates = templates.filter((t) => t.category === "DECISION");
  const defaultTemplate = decTemplates[0];

  return report.decisionLearning.map((learning) =>
    optimizeDecision(defaultTemplate ?? templates[0], report, learning)
  );
}

export const decisionOptimizer = {
  optimize: optimizeDecision,
  optimizeAll: optimizeAllDecisions,
};
