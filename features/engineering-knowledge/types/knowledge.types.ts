import type { Timestamp } from "@/lib/core/types/common";

/** Reference standard category. */
export type ReferenceCategory =
  | "ASME"
  | "ISO_50001"
  | "ISO_50002"
  | "OEM_MANUAL"
  | "PLANT_SOP"
  | "BEST_PRACTICE"
  | "INTERNAL_EXPERIENCE";

/** Knowledge article category. */
export type KnowledgeCategory =
  | "combustion"
  | "boiler"
  | "heat-transfer"
  | "water"
  | "energy"
  | "steam"
  | "maintenance"
  | "operations"
  | "safety";

/** Structured knowledge reference. */
export type KnowledgeReference = {
  category: ReferenceCategory;
  title: string;
  identifier: string;
};

/** Engineering knowledge article output. */
export type EngineeringKnowledge = {
  id: string;
  code: string;
  title: string;
  category: KnowledgeCategory;
  summary: string;
  description: string;
  why: string;
  how: string;
  risk: string;
  benefit: string;
  references: KnowledgeReference[];
  relatedRecommendations: string[];
  relatedFindings: string[];
  relatedRules: string[];
  relatedAssets: string[];
  difficulty: string;
  estimatedReadingTime: string;
  revision: string;
  tags: string[];
  rankScore?: number;
  metadata?: Record<string, unknown>;
};

/** Knowledge report output. */
export type KnowledgeReport = {
  totalArticles: number;
  matchedArticles: number;
  unresolvedRecommendations: string[];
  summary: string[];
  knowledge: EngineeringKnowledge[];
  generatedAt: Timestamp;
  metadata?: Record<string, unknown>;
};

/** Knowledge template in registry. */
export type KnowledgeTemplate = {
  id: string;
  code: string;
  title: string;
  category: KnowledgeCategory;
  summary: string;
  description: string;
  why: string;
  how: string;
  risk: string;
  benefit: string;
  recommendationCodes: string[];
  relatedFindings: string[];
  relatedRules: string[];
  relatedAssets: string[];
  references: KnowledgeReference[];
  difficulty: string;
  estimatedReadingTime: string;
  revision: string;
  tags: string[];
};

/** Resolver output for a single recommendation. */
export type ResolvedKnowledge = {
  recommendationCode: string;
  articles: EngineeringKnowledge[];
  resolved: boolean;
};
