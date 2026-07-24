import type { ReferenceCategory } from "@/features/engineering-knowledge/types/knowledge.types";

/** Human-readable labels for reference categories. */
export const REFERENCE_CATEGORY_LABELS: Record<ReferenceCategory, string> = {
  ASME: "ASME Performance Test Codes",
  ISO_50001: "ISO 50001 Energy Management",
  ISO_50002: "ISO 50002 Energy Audits",
  OEM_MANUAL: "OEM Equipment Manual",
  PLANT_SOP: "Plant Standard Operating Procedure",
  BEST_PRACTICE: "Industry Best Practice",
  INTERNAL_EXPERIENCE: "Internal Plant Experience",
};

/** Priority weights for knowledge ranking. */
export const KNOWLEDGE_RANK_WEIGHTS = {
  priority: 0.35,
  confidence: 0.25,
  relevance: 0.25,
  recency: 0.15,
} as const;

/** Recommendation priority scores for ranking. */
export const REC_PRIORITY_SCORE: Record<string, number> = {
  CRITICAL: 100,
  HIGH: 75,
  MEDIUM: 50,
  LOW: 25,
};

/** Maximum summary lines in KnowledgeReport. */
export const MAX_KNOWLEDGE_SUMMARY_LINES = 5;

/** Default knowledge revision. */
export const DEFAULT_KNOWLEDGE_REVISION = "1.0.0";
