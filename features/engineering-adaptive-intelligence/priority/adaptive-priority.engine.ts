import { generateId } from "@/lib/core/utils/id";
import type { KnowledgeReinjectionReport } from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import { PRIORITY_LEVEL_SCORE } from "@/features/engineering-adaptive-intelligence/constants/adaptive-config";
import type {
  AdaptivePriority,
  AdaptivePriorityLevel,
  AdaptiveTemplate,
} from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import { clamp } from "@/features/engineering-adaptive-intelligence/shared/validation.helper";

/** Maps numeric score to priority level. */
function scoreToPriority(score: number): AdaptivePriorityLevel {
  if (score >= 85) return "CRITICAL";
  if (score >= 65) return "HIGH";
  if (score >= 40) return "MEDIUM";
  return "LOW";
}

/** Calculates adaptive priority for a target. */
export function calculateAdaptivePriority(
  template: AdaptiveTemplate,
  report: KnowledgeReinjectionReport,
  targetCode: string,
  category: string,
  previousPriority: AdaptivePriorityLevel
): AdaptivePriority {
  const retiredCount = report.retiredKnowledge.length;
  const promotedCount = report.promotedKnowledge.length;
  const increasingEvolution = report.evolutionHistory.filter(
    (e) => e.trend === "IMPROVING"
  ).length;

  const riskScore = clamp(
    Math.round(
      retiredCount * 10 +
        increasingEvolution * 15 +
        (report.reinjectionActions.filter((a) => !a.success).length * 20)
    ),
    0,
    100
  );

  const learningInfluence = clamp(
    Math.round(
      promotedCount * 8 -
        retiredCount * 5 +
        report.confidenceUpdates.reduce((s, u) => s + u.adjustment, 0) / Math.max(report.confidenceUpdates.length, 1)
    ),
    -50,
    50
  );

  const baseScore = PRIORITY_LEVEL_SCORE[previousPriority];
  const adaptiveScore = clamp(baseScore + learningInfluence - riskScore * 0.3, 0, 100);
  const adaptivePriority = scoreToPriority(adaptiveScore);

  return {
    id: generateId(),
    targetCode,
    category,
    previousPriority,
    adaptivePriority,
    riskScore,
    learningInfluence,
    reason: `Risk ${riskScore}, learning influence ${learningInfluence} — ${template.title}`,
  };
}

/** Calculates adaptive priorities from decision updates and templates. */
export function calculateAllAdaptivePriorities(
  report: KnowledgeReinjectionReport,
  templates: AdaptiveTemplate[]
): AdaptivePriority[] {
  const priorityTemplate = templates.find((t) => t.category === "PRIORITY") ?? templates[0];
  const priorities: AdaptivePriority[] = [];

  for (const update of report.decisionUpdates) {
    priorities.push(
      calculateAdaptivePriority(
        priorityTemplate,
        report,
        update.decisionCode,
        "decision",
        (update.newPriority as AdaptivePriorityLevel) ?? "MEDIUM"
      )
    );
  }

  for (const promoted of report.promotedKnowledge) {
    priorities.push(
      calculateAdaptivePriority(
        priorityTemplate,
        report,
        promoted.code,
        promoted.engineeringCategory,
        "MEDIUM"
      )
    );
  }

  return priorities;
}

export const adaptivePriorityEngine = {
  calculate: calculateAdaptivePriority,
  calculateAll: calculateAllAdaptivePriorities,
};
