// Types
export type {
  ReferenceCategory,
  KnowledgeCategory,
  KnowledgeReference,
  EngineeringKnowledge,
  KnowledgeReport,
  KnowledgeTemplate,
  ResolvedKnowledge,
} from "@/features/engineering-knowledge/types";

// Constants
export {
  REFERENCE_CATEGORY_LABELS,
  KNOWLEDGE_RANK_WEIGHTS,
  REC_PRIORITY_SCORE,
  MAX_KNOWLEDGE_SUMMARY_LINES,
  DEFAULT_KNOWLEDGE_REVISION,
} from "@/features/engineering-knowledge/constants";

// Shared
export {
  validateRecommendationReportInput,
  deduplicateByCode,
} from "@/features/engineering-knowledge/shared";

// References
export {
  createReference,
  mapStringReferences,
  inferReferenceCategory,
  formatReference,
  referenceMapper,
} from "@/features/engineering-knowledge/references/reference.mapper";

// Ranking
export {
  computeKnowledgeRankScore,
  rankKnowledge,
  knowledgeRankingEngine,
} from "@/features/engineering-knowledge/ranking/knowledge-ranking.engine";

// Resolver
export {
  buildKnowledgeFromTemplate,
  resolveKnowledgeForRecommendation,
  resolveKnowledgeFromRecommendations,
  knowledgeResolver,
} from "@/features/engineering-knowledge/resolver/knowledge.resolver";

// Builders
export {
  buildKnowledgeArticle,
  mergeKnowledgeArticles,
  enrichKnowledgeWithRecommendation,
  knowledgeBuilder,
} from "@/features/engineering-knowledge/builders/knowledge.builder";

export {
  buildKnowledgeReport,
  knowledgeReportBuilder,
} from "@/features/engineering-knowledge/builders/knowledge-report.builder";

// Registry
export {
  KnowledgeRegistry,
  knowledgeRegistry,
} from "@/features/engineering-knowledge/registry/knowledge-registry";

export { SEED_KNOWLEDGE_TEMPLATES } from "@/features/engineering-knowledge/registry/seed-knowledge";

// Services
export {
  KnowledgeService,
  knowledgeService,
  buildKnowledgeReportFromRecommendations,
} from "@/features/engineering-knowledge/services/knowledge.service";
