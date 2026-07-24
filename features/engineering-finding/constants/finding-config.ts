import type {
  FindingPriority,
  FindingSeverity,
  ImpactArea,
  ImpactLevel,
  UrgencyCategory,
} from "@/features/engineering-finding/types/finding.types";

/** Severity to numeric weight for aggregation. */
export const SEVERITY_WEIGHT: Record<FindingSeverity, number> = {
  low: 1,
  medium: 2,
  high: 3,
  critical: 4,
};

/** Priority to urgency mapping base. */
export const PRIORITY_URGENCY_MAP: Record<FindingPriority, UrgencyCategory> = {
  CRITICAL: "IMMEDIATE",
  HIGH: "TODAY",
  MEDIUM: "THIS_WEEK",
  LOW: "PLANNED",
};

/** Severity to default urgency override. */
export const SEVERITY_URGENCY_OVERRIDE: Partial<Record<FindingSeverity, UrgencyCategory>> = {
  critical: "IMMEDIATE",
  high: "TODAY",
};

/** Impact area defaults by finding category. */
export const CATEGORY_IMPACT_DEFAULTS: Record<string, ImpactArea[]> = {
  boiler: ["production", "energy", "reliability"],
  combustion: ["energy", "environment", "safety"],
  "heat-transfer": ["energy", "cost"],
  water: ["energy", "cost", "reliability"],
  energy: ["cost", "energy"],
  safety: ["safety", "production", "reliability"],
  steam: ["production", "energy"],
  utilities: ["production"],
};

/** Severity to impact level mapping. */
export const SEVERITY_TO_IMPACT: Record<FindingSeverity, ImpactLevel> = {
  low: "LOW",
  medium: "MEDIUM",
  high: "HIGH",
  critical: "CRITICAL",
};

/** Default knowledge reference placeholder. */
export const DEFAULT_KNOWLEDGE_REF = "BUPMS Knowledge Base — Pending";

/** Maximum summary lines in FindingReport. */
export const MAX_FINDING_SUMMARY_LINES = 5;
