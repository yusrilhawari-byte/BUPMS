import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { RecommendationReport } from "@/features/engineering-recommendation/types/recommendation.types";
import type {
  EngineeringKnowledge,
  KnowledgeReport,
} from "@/features/engineering-knowledge/types/knowledge.types";
import { buildKnowledgeReport } from "@/features/engineering-knowledge/builders/knowledge-report.builder";
import { mergeKnowledgeArticles } from "@/features/engineering-knowledge/builders/knowledge.builder";
import { rankKnowledge } from "@/features/engineering-knowledge/ranking/knowledge-ranking.engine";
import { resolveKnowledgeFromRecommendations } from "@/features/engineering-knowledge/resolver/knowledge.resolver";
import { knowledgeRegistry } from "@/features/engineering-knowledge/registry/knowledge-registry";
import { validateRecommendationReportInput } from "@/features/engineering-knowledge/shared/validation.helper";

/**
 * Stateless knowledge service — consumes RecommendationReport only.
 */
export class KnowledgeService {
  resolve(report: RecommendationReport): Result<{
    articles: EngineeringKnowledge[];
    unresolved: string[];
  }> {
    const validation = validateRecommendationReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid recommendation report.");
    }

    if (report.recommendations.length === 0) {
      return ok({ articles: [], unresolved: [] }, "No recommendations — no knowledge resolved.");
    }

    const templates = knowledgeRegistry.list();
    const { articles, unresolved } = resolveKnowledgeFromRecommendations(
      report.recommendations,
      templates
    );

    const merged = mergeKnowledgeArticles(articles);
    return ok({ articles: merged, unresolved }, `${merged.length} knowledge article(s) resolved.`);
  }

  buildKnowledge(report: RecommendationReport): Result<EngineeringKnowledge[]> {
    const resolveResult = this.resolve(report);
    if (!resolveResult.success) {
      return fail(resolveResult.error, resolveResult.message);
    }

    const ranked = this.rank(resolveResult.data.articles, report.recommendations);
    return ok(ranked, `${ranked.length} knowledge article(s) built.`);
  }

  rank(
    articles: EngineeringKnowledge[],
    recommendations: RecommendationReport["recommendations"]
  ): EngineeringKnowledge[] {
    return rankKnowledge(articles, recommendations);
  }

  summarize(
    knowledge: EngineeringKnowledge[],
    unresolved: string[] = []
  ): string[] {
    const report = buildKnowledgeReport(knowledge, unresolved);
    return report.summary;
  }

  buildReport(report: RecommendationReport): Result<KnowledgeReport> {
    const resolveResult = this.resolve(report);
    if (!resolveResult.success) {
      return fail(resolveResult.error, resolveResult.message);
    }

    const ranked = this.rank(resolveResult.data.articles, report.recommendations);
    const knowledgeReport = buildKnowledgeReport(ranked, resolveResult.data.unresolved);
    return ok(knowledgeReport, "Knowledge report built.");
  }
}

export const knowledgeService = new KnowledgeService();

/** Convenience: build KnowledgeReport directly from RecommendationReport. */
export function buildKnowledgeReportFromRecommendations(
  report: RecommendationReport
): Result<KnowledgeReport> {
  return knowledgeService.buildReport(report);
}
