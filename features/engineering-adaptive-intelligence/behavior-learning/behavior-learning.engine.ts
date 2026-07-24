import { generateId } from "@/lib/core/utils/id";
import type { KnowledgeReinjectionReport } from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import { BEHAVIOR_MIN_FREQUENCY } from "@/features/engineering-adaptive-intelligence/constants/adaptive-config";
import type {
  AdaptiveTemplate,
  BehaviorPattern,
  BehaviorPatternType,
} from "@/features/engineering-adaptive-intelligence/types/adaptive.types";

/** Maps template to behavior pattern type. */
function mapBehaviorType(template: AdaptiveTemplate): BehaviorPatternType {
  if (template.code.includes("OPERATOR")) return "OPERATOR";
  if (template.code.includes("MAINTENANCE")) return "MAINTENANCE";
  if (template.code.includes("FAILURE")) return "FAILURE_RECURRENCE";
  if (template.code.includes("BEST")) return "BEST_PRACTICE";
  return "OPERATIONAL";
}

/** Detects behavior pattern from template and report. */
export function detectBehaviorPattern(
  template: AdaptiveTemplate,
  report: KnowledgeReinjectionReport
): BehaviorPattern | null {
  const promotions = report.promotedKnowledge.filter(
    (p) => p.engineeringCategory === template.engineeringCategory || template.engineeringCategory === "general"
  );
  const retirements = report.retiredKnowledge.filter(
    (r) => r.engineeringCategory === template.engineeringCategory || template.engineeringCategory === "general"
  );
  const evolutions = report.evolutionHistory.filter(
    (e) => e.trend === "IMPROVING" || e.trend === "DECLINING"
  );

  const frequency = promotions.length + retirements.length;
  if (frequency < BEHAVIOR_MIN_FREQUENCY && evolutions.length === 0) return null;

  const patternType = mapBehaviorType(template);
  const increasing = evolutions.filter((e) => e.trend === "IMPROVING").length;
  const decreasing = evolutions.filter((e) => e.trend === "DECLINING").length;

  let description: string;
  let recommendation: string;

  switch (patternType) {
    case "OPERATOR":
      description = `${frequency} operator-related learning events in ${template.engineeringCategory}`;
      recommendation = "Review operator training program for identified gaps";
      break;
    case "MAINTENANCE":
      description = `${retirements.length} maintenance knowledge retirements detected`;
      recommendation = "Update maintenance procedures based on retired knowledge";
      break;
    case "FAILURE_RECURRENCE":
      description = `${increasing} improving/declining evolution trends indicate recurring failures`;
      recommendation = "Implement preventive measures for recurring failure patterns";
      break;
    case "BEST_PRACTICE":
      description = `${promotions.length} promoted knowledge areas represent best practices`;
      recommendation = "Document and standardize promoted best practices";
      break;
    default:
      description = `${frequency} operational learning events detected`;
      recommendation = "Review operational procedures for continuous improvement";
  }

  return {
    id: generateId(),
    code: template.code,
    patternType,
    description,
    frequency: Math.max(frequency, 1),
    confidence: template.baseConfidence,
    trend: increasing > decreasing ? "IMPROVING" : decreasing > increasing ? "DECLINING" : "STABLE",
    recommendation,
  };
}

/** Detects all behavior patterns. */
export function detectAllBehaviorPatterns(
  report: KnowledgeReinjectionReport,
  templates: AdaptiveTemplate[]
): BehaviorPattern[] {
  return templates
    .filter((t) => t.category === "BEHAVIOR")
    .map((template) => detectBehaviorPattern(template, report))
    .filter((p): p is BehaviorPattern => p !== null);
}

export const behaviorLearningEngine = {
  detect: detectBehaviorPattern,
  detectAll: detectAllBehaviorPatterns,
};
