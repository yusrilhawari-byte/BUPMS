import { generateId } from "@/lib/core/utils/id";
import type { FeedbackReport } from "@/features/engineering-feedback/types/feedback.types";
import { EVOLUTION_THRESHOLDS } from "@/features/engineering-knowledge-reinjection/constants/reinjection-config";
import type {
  EvolutionHistoryEntry,
  KnowledgeLifecycleStage,
  KnowledgeTrend,
  ReinjectionTemplate,
} from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import { clamp } from "@/features/engineering-knowledge-reinjection/shared/validation.helper";

/** Resolves lifecycle stage from learning score and effectiveness. */
function resolveLifecycleStage(
  learningScore: number,
  effectiveness: number
): KnowledgeLifecycleStage {
  const combined = (learningScore + effectiveness) / 2;
  if (combined >= EVOLUTION_THRESHOLDS.mature) return "MATURE";
  if (combined >= EVOLUTION_THRESHOLDS.active) return "ACTIVE";
  if (combined >= EVOLUTION_THRESHOLDS.declining) return "DECLINING";
  return "EMERGING";
}

/** Resolves knowledge trend from patterns and learning score. */
function resolveTrend(
  report: FeedbackReport
): KnowledgeTrend {
  const increasing = report.recurringPatterns.filter((p) => p.trend === "INCREASING").length;
  const decreasing = report.recurringPatterns.filter((p) => p.trend === "DECREASING").length;

  if (report.learningScore.score > 75 && decreasing >= increasing) return "IMPROVING";
  if (increasing > decreasing) return "DECLINING";
  return "STABLE";
}

/** Tracks evolution for a knowledge area. */
export function trackEvolution(
  template: ReinjectionTemplate,
  report: FeedbackReport,
  knowledgeCode: string
): EvolutionHistoryEntry {
  const avgEffectiveness =
    report.knowledgeFeedback.length > 0
      ? report.knowledgeFeedback.reduce((s, kf) => s + kf.knowledgeEffectiveness, 0) /
        report.knowledgeFeedback.length
      : 50;

  const stabilityScore = clamp(
    Math.round(
      100 -
        report.recurringPatterns.filter((p) => p.trend === "INCREASING").length * 10 -
        report.knowledgeFeedback.filter((kf) => kf.retirementRecommendation).length * 15
    ),
    0,
    100
  );

  const maturityScore = clamp(
    Math.round(report.learningScore.score * 0.5 + avgEffectiveness * 0.5),
    0,
    100
  );

  return {
    id: generateId(),
    knowledgeCode,
    stage: resolveLifecycleStage(report.learningScore.score, avgEffectiveness),
    trend: resolveTrend(report),
    stabilityScore,
    maturityScore,
    timestamp: new Date().toISOString(),
  };
}

/** Tracks evolution for all evolution templates and knowledge areas. */
export function trackAllEvolution(
  report: FeedbackReport,
  templates: ReinjectionTemplate[]
): EvolutionHistoryEntry[] {
  const evolutionTemplates = templates.filter((t) => t.category === "EVOLUTION");
  const entries: EvolutionHistoryEntry[] = [];

  for (const template of evolutionTemplates) {
    entries.push(trackEvolution(template, report, template.code));
  }

  for (const kf of report.knowledgeFeedback) {
    entries.push(trackEvolution(
      templates.find((t) => t.category === "EVOLUTION") ?? evolutionTemplates[0],
      report,
      kf.code
    ));
  }

  const seen = new Set<string>();
  return entries.filter((e) => {
    if (seen.has(e.knowledgeCode)) return false;
    seen.add(e.knowledgeCode);
    return true;
  });
}

export const knowledgeEvolutionEngine = {
  track: trackEvolution,
  trackAll: trackAllEvolution,
};
