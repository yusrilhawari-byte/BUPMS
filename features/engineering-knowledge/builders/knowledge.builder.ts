import type { Recommendation } from "@/features/engineering-recommendation/types/recommendation.types";
import type {
  EngineeringKnowledge,
  KnowledgeTemplate,
} from "@/features/engineering-knowledge/types/knowledge.types";
import { DEFAULT_KNOWLEDGE_REVISION } from "@/features/engineering-knowledge/constants/knowledge-config";
import { generateId } from "@/lib/core/utils/id";

/** Builds an EngineeringKnowledge article from a template without recommendation context. */
export function buildKnowledgeArticle(
  template: KnowledgeTemplate
): EngineeringKnowledge {
  return {
    id: generateId(),
    code: template.code,
    title: template.title,
    category: template.category,
    summary: template.summary,
    description: template.description,
    why: template.why,
    how: template.how,
    risk: template.risk,
    benefit: template.benefit,
    references: template.references,
    relatedRecommendations: template.recommendationCodes,
    relatedFindings: template.relatedFindings,
    relatedRules: template.relatedRules,
    relatedAssets: template.relatedAssets,
    difficulty: template.difficulty,
    estimatedReadingTime: template.estimatedReadingTime,
    revision: template.revision ?? DEFAULT_KNOWLEDGE_REVISION,
    tags: template.tags,
  };
}

/** Merges duplicate knowledge articles by code, combining related recommendations. */
export function mergeKnowledgeArticles(
  articles: EngineeringKnowledge[]
): EngineeringKnowledge[] {
  const merged = new Map<string, EngineeringKnowledge>();

  for (const article of articles) {
    const existing = merged.get(article.code);
    if (!existing) {
      merged.set(article.code, article);
      continue;
    }

    merged.set(article.code, {
      ...existing,
      relatedRecommendations: [
        ...new Set([
          ...existing.relatedRecommendations,
          ...article.relatedRecommendations,
        ]),
      ],
      relatedFindings: [
        ...new Set([...existing.relatedFindings, ...article.relatedFindings]),
      ],
    });
  }

  return Array.from(merged.values());
}

/** Enriches knowledge articles with recommendation metadata. */
export function enrichKnowledgeWithRecommendation(
  article: EngineeringKnowledge,
  recommendation: Recommendation
): EngineeringKnowledge {
  return {
    ...article,
    metadata: {
      ...article.metadata,
      sourceRecommendation: recommendation.code,
      recommendationPriority: recommendation.priority,
      recommendationConfidence: recommendation.confidence,
    },
  };
}

export const knowledgeBuilder = {
  build: buildKnowledgeArticle,
  merge: mergeKnowledgeArticles,
  enrich: enrichKnowledgeWithRecommendation,
};
