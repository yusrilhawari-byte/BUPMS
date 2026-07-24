import { generateId } from "@/lib/core/utils/id";
import type { AdaptiveIntelligenceReport } from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import { PRIORITY_LEVEL_SCORE } from "@/features/engineering-ai-optimization/constants/optimization-config";
import type {
  OptimizationPriorityLevel,
  OptimizationTemplate,
  OptimizedPriority,
} from "@/features/engineering-ai-optimization/types/optimization.types";
import { clamp } from "@/features/engineering-ai-optimization/shared/validation.helper";

/** Maps numeric score to priority level. */
function scoreToPriority(score: number): OptimizationPriorityLevel {
  if (score >= 85) return "CRITICAL";
  if (score >= 65) return "HIGH";
  if (score >= 40) return "MEDIUM";
  return "LOW";
}

/** Optimizes priority for a single adaptive priority entry. */
export function optimizePriority(
  template: OptimizationTemplate,
  report: AdaptiveIntelligenceReport,
  priority: AdaptiveIntelligenceReport["adaptivePriorities"][0]
): OptimizedPriority {
  const plantMaturity =
    report.plantProfiles.length > 0
      ? report.plantProfiles.reduce((s, p) => s + p.learningMaturity, 0) /
        report.plantProfiles.length
      : 50;

  const verificationBoost = report.learningMetrics.evolutionStability * 0.2;
  const learningInfluence = clamp(
    Math.round(priority.learningInfluence + plantMaturity * template.optimizationFactor * 0.3),
    -50,
    50
  );

  const baseScore = PRIORITY_LEVEL_SCORE[priority.adaptivePriority];
  const optimizedScore = clamp(
    baseScore + learningInfluence + verificationBoost - priority.riskScore * 0.25,
    0,
    100
  );
  const optimizedPriority = scoreToPriority(optimizedScore);

  return {
    id: generateId(),
    targetCode: priority.targetCode,
    category: priority.category,
    previousPriority: priority.adaptivePriority,
    optimizedPriority,
    riskScore: priority.riskScore,
    learningInfluence,
    optimizationReason: `${template.title}: plant maturity ${Math.round(plantMaturity)}, verification boost ${Math.round(verificationBoost)}`,
  };
}

/** Optimizes all priorities from adaptive intelligence report. */
export function optimizeAllPriorities(
  report: AdaptiveIntelligenceReport,
  templates: OptimizationTemplate[]
): OptimizedPriority[] {
  const priTemplates = templates.filter((t) => t.category === "PRIORITY");
  const defaultTemplate = priTemplates[0];

  return report.adaptivePriorities.map((priority) =>
    optimizePriority(defaultTemplate ?? templates[0], report, priority)
  );
}

export const priorityOptimizer = {
  optimize: optimizePriority,
  optimizeAll: optimizeAllPriorities,
};
