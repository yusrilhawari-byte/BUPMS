import { generateId } from "@/lib/core/utils/id";
import type { Recommendation } from "@/features/engineering-recommendation/types/recommendation.types";
import type {
  EngineeringKnowledge,
  KnowledgeTemplate,
  ResolvedKnowledge,
} from "@/features/engineering-knowledge/types/knowledge.types";
import { mapStringReferences } from "@/features/engineering-knowledge/references/reference.mapper";
import { knowledgeRegistry } from "@/features/engineering-knowledge/registry/knowledge-registry";

/** Builds an EngineeringKnowledge article from a template and recommendation context. */
export function buildKnowledgeFromTemplate(
  template: KnowledgeTemplate,
  recommendation: Recommendation
): EngineeringKnowledge {
  const recReferences = mapStringReferences(recommendation.references);
  const mergedReferences = [...template.references, ...recReferences];

  const uniqueRefs = mergedReferences.filter(
    (ref, index, arr) =>
      arr.findIndex((r) => r.identifier === ref.identifier) === index
  );

  const relatedFindings = [
    ...new Set([...template.relatedFindings, recommendation.findingReference]),
  ].filter(Boolean);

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
    references: uniqueRefs,
    relatedRecommendations: [recommendation.code],
    relatedFindings,
    relatedRules: template.relatedRules,
    relatedAssets: template.relatedAssets,
    difficulty: template.difficulty,
    estimatedReadingTime: template.estimatedReadingTime,
    revision: template.revision,
    tags: template.tags,
    metadata: {
      sourceRecommendation: recommendation.code,
      recommendationPriority: recommendation.priority,
      recommendationConfidence: recommendation.confidence,
      knowledgeReference: recommendation.knowledgeReference,
    },
  };
}

/** Resolves knowledge articles for a single recommendation. */
export function resolveKnowledgeForRecommendation(
  recommendation: Recommendation,
  templates?: KnowledgeTemplate[]
): ResolvedKnowledge {
  const registry = templates ?? knowledgeRegistry.list();
  const matched = registry.filter((t) =>
    t.recommendationCodes.includes(recommendation.code)
  );

  const articles = matched.map((template) =>
    buildKnowledgeFromTemplate(template, recommendation)
  );

  return {
    recommendationCode: recommendation.code,
    articles,
    resolved: articles.length > 0,
  };
}

/** Resolves knowledge for all recommendations in a report. */
export function resolveKnowledgeFromRecommendations(
  recommendations: Recommendation[],
  templates?: KnowledgeTemplate[]
): { articles: EngineeringKnowledge[]; unresolved: string[] } {
  const allArticles: EngineeringKnowledge[] = [];
  const unresolved: string[] = [];

  for (const recommendation of recommendations) {
    const result = resolveKnowledgeForRecommendation(recommendation, templates);
    if (result.resolved) {
      allArticles.push(...result.articles);
    } else {
      unresolved.push(recommendation.code);
    }
  }

  return { articles: allArticles, unresolved };
}

export const knowledgeResolver = {
  buildFromTemplate: buildKnowledgeFromTemplate,
  resolveForRecommendation: resolveKnowledgeForRecommendation,
  resolveFromRecommendations: resolveKnowledgeFromRecommendations,
};
