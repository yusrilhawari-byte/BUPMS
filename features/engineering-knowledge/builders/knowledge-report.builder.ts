import type {
  EngineeringKnowledge,
  KnowledgeReport,
} from "@/features/engineering-knowledge/types/knowledge.types";
import { MAX_KNOWLEDGE_SUMMARY_LINES } from "@/features/engineering-knowledge/constants/knowledge-config";
import { knowledgeRegistry } from "@/features/engineering-knowledge/registry/knowledge-registry";

function buildSummary(
  knowledge: EngineeringKnowledge[],
  unresolved: string[]
): string[] {
  const summary: string[] = [];

  if (knowledge.length === 0) {
    summary.push("No knowledge articles matched — no recommendations to resolve.");
    return summary;
  }

  summary.push(`${knowledge.length} knowledge article(s) matched from registry.`);

  const categories = [...new Set(knowledge.map((k) => k.category))];
  if (categories.length > 0) {
    summary.push(`Categories covered: ${categories.join(", ")}`);
  }

  if (unresolved.length > 0) {
    summary.push(`${unresolved.length} recommendation(s) without knowledge mapping.`);
  }

  for (const article of knowledge.slice(0, 2)) {
    if (summary.length >= MAX_KNOWLEDGE_SUMMARY_LINES) break;
    summary.push(`${article.title}: ${article.summary}`);
  }

  return summary.slice(0, MAX_KNOWLEDGE_SUMMARY_LINES);
}

/** Builds a KnowledgeReport from resolved knowledge articles. */
export function buildKnowledgeReport(
  knowledge: EngineeringKnowledge[],
  unresolvedRecommendations: string[] = []
): KnowledgeReport {
  const totalArticles = knowledgeRegistry.count();

  return {
    totalArticles,
    matchedArticles: knowledge.length,
    unresolvedRecommendations,
    summary: buildSummary(knowledge, unresolvedRecommendations),
    knowledge,
    generatedAt: new Date().toISOString(),
    metadata: {
      registrySize: totalArticles,
      unresolvedCount: unresolvedRecommendations.length,
      categoryBreakdown: knowledge.reduce<Record<string, number>>((acc, k) => {
        acc[k.category] = (acc[k.category] ?? 0) + 1;
        return acc;
      }, {}),
    },
  };
}

export const knowledgeReportBuilder = {
  build: buildKnowledgeReport,
};
