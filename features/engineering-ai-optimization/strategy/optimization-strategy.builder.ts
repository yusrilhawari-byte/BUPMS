import { generateId } from "@/lib/core/utils/id";
import type { AdaptiveIntelligenceReport } from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import { STRATEGY_IMPACT_MULTIPLIERS } from "@/features/engineering-ai-optimization/constants/optimization-config";
import type {
  OptimizationStrategy,
  OptimizationStrategyType,
  OptimizationTemplate,
} from "@/features/engineering-ai-optimization/types/optimization.types";
import { clamp } from "@/features/engineering-ai-optimization/shared/validation.helper";

/** Maps strategy template code to strategy type. */
const STRATEGY_TYPE_MAP: Record<string, OptimizationStrategyType> = {
  "OPT-STRATEGY-001": "FUEL",
  "OPT-STRATEGY-002": "RELIABILITY",
  "OPT-STRATEGY-003": "AVAILABILITY",
  "OPT-STRATEGY-004": "MAINTENANCE",
  "OPT-STRATEGY-005": "SAFETY",
  "OPT-STRATEGY-006": "PRODUCTION",
};

/** Builds actions for a strategy type based on adaptive report. */
function buildStrategyActions(
  strategyType: OptimizationStrategyType,
  report: AdaptiveIntelligenceReport
): string[] {
  const actions: string[] = [];

  switch (strategyType) {
    case "FUEL":
      actions.push("Optimize combustion efficiency from recommendation learning");
      if (report.plantProfiles.some((p) => p.dominantCategories.includes("combustion"))) {
        actions.push("Apply plant-specific fuel optimization profile");
      }
      break;
    case "RELIABILITY":
      actions.push("Elevate reliability-focused recommendations");
      actions.push("Increase prediction confidence for failure-prone assets");
      break;
    case "AVAILABILITY":
      actions.push("Optimize shutdown window allocation");
      actions.push("Balance maintenance vs operational availability");
      break;
    case "MAINTENANCE":
      actions.push("Prioritize maintenance decisions from learning history");
      if (report.behaviorPatterns.some((b) => b.patternType === "MAINTENANCE")) {
        actions.push("Adjust maintenance scheduling from behavior patterns");
      }
      break;
    case "SAFETY":
      actions.push("Elevate safety-critical decision priorities");
      actions.push("Increase safety prediction confidence thresholds");
      break;
    case "PRODUCTION":
      actions.push("Optimize production throughput recommendations");
      actions.push("Balance production vs maintenance resource allocation");
      break;
  }

  if (actions.length === 0) {
    actions.push(`Apply ${strategyType.toLowerCase()} optimization from adaptive intelligence`);
  }

  return actions;
}

/** Builds a single optimization strategy from template. */
export function buildOptimizationStrategy(
  template: OptimizationTemplate,
  report: AdaptiveIntelligenceReport
): OptimizationStrategy {
  const strategyType = STRATEGY_TYPE_MAP[template.code] ?? "RELIABILITY";
  const impactMultiplier = STRATEGY_IMPACT_MULTIPLIERS[strategyType];
  const readinessFactor = report.learningMetrics.adaptiveReadiness / 100;

  const expectedImpact = clamp(
    Math.round(template.baseScore * impactMultiplier * readinessFactor),
    0,
    100
  );
  const confidence = clamp(
    Math.round(
      template.baseScore * 0.8 +
        report.learningMetrics.overallLearningScore * 0.2
    ),
    0,
    100
  );

  return {
    id: generateId(),
    code: template.code,
    strategyType,
    title: template.title,
    description: template.description,
    priority: template.priorityBias,
    expectedImpact,
    confidence,
    actions: buildStrategyActions(strategyType, report),
  };
}

/** Generates all enterprise optimization strategies. */
export function generateAllStrategies(
  report: AdaptiveIntelligenceReport,
  templates: OptimizationTemplate[]
): OptimizationStrategy[] {
  const strategyTemplates = templates.filter((t) => t.category === "STRATEGY");
  return strategyTemplates.map((template) => buildOptimizationStrategy(template, report));
}

export const optimizationStrategyBuilder = {
  build: buildOptimizationStrategy,
  generateAll: generateAllStrategies,
};
