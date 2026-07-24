import { generateId } from "@/lib/core/utils/id";
import type { AdaptiveIntelligenceReport } from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import { RESOURCE_ALLOCATION_BOUNDS } from "@/features/engineering-ai-optimization/constants/optimization-config";
import type {
  OptimizationTemplate,
  ResourceOptimization,
} from "@/features/engineering-ai-optimization/types/optimization.types";
import { clamp, roundTo } from "@/features/engineering-ai-optimization/shared/validation.helper";

/** Base allocation percentages per resource type. */
const BASE_ALLOCATION: Record<ResourceOptimization["resourceType"], number> = {
  OPERATORS: 30,
  MAINTENANCE: 25,
  SHUTDOWN: 15,
  ENGINEERING: 30,
};

/** Optimizes resource allocation for a single resource type. */
export function optimizeResource(
  resourceType: ResourceOptimization["resourceType"],
  report: AdaptiveIntelligenceReport,
  template: OptimizationTemplate
): ResourceOptimization {
  const currentAllocation = BASE_ALLOCATION[resourceType];

  const behaviorInfluence = report.behaviorPatterns.filter((b) => {
    if (resourceType === "OPERATORS") return b.patternType === "OPERATOR";
    if (resourceType === "MAINTENANCE") return b.patternType === "MAINTENANCE";
    if (resourceType === "SHUTDOWN") return b.patternType === "FAILURE_RECURRENCE";
    return b.patternType === "BEST_PRACTICE";
  }).length;

  const plantLoad =
    report.plantProfiles.length > 0
      ? report.plantProfiles.reduce((s, p) => s + (100 - p.historicalSuccessRate), 0) /
        report.plantProfiles.length
      : 0;

  const adjustment = roundTo(
    (behaviorInfluence * 2 + plantLoad * template.optimizationFactor * 0.1) *
      (report.learningMetrics.adaptiveReadiness / 100),
    1
  );

  const optimizedAllocation = clamp(
    currentAllocation + adjustment,
    RESOURCE_ALLOCATION_BOUNDS.min,
    RESOURCE_ALLOCATION_BOUNDS.max
  );

  const utilizationScore = clamp(
    Math.round(70 + adjustment * 2 + report.learningMetrics.overallLearningScore * 0.1),
    0,
    100
  );

  return {
    id: generateId(),
    resourceType,
    currentAllocation,
    optimizedAllocation,
    utilizationScore,
    optimizationReason: `${template.title}: behavior influence ${behaviorInfluence}, plant load ${Math.round(plantLoad)}`,
  };
}

/** Optimizes all resource allocations. */
export function optimizeAllResources(
  report: AdaptiveIntelligenceReport,
  templates: OptimizationTemplate[]
): ResourceOptimization[] {
  const resourceTemplates = templates.filter((t) => t.category === "RESOURCE");
  const resourceTypes: ResourceOptimization["resourceType"][] = [
    "OPERATORS",
    "MAINTENANCE",
    "SHUTDOWN",
    "ENGINEERING",
  ];

  return resourceTypes.map((type, idx) =>
    optimizeResource(type, report, resourceTemplates[idx] ?? resourceTemplates[0] ?? templates[0])
  );
}

export const resourceOptimizer = {
  optimize: optimizeResource,
  optimizeAll: optimizeAllResources,
};
