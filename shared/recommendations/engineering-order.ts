/**
 * Deterministic priority scoring engine.
 * Factors: severity, business impact, safety, production, availability, health.
 */

import type { BusinessImpactEstimate } from "@/shared/business/impact-types";

import { severityFromBusinessImpact } from "./impact";
import {
  comparePriority,
  mapDisciplinePriorityToCategory,
  type RecommendationExecutionCategory,
} from "./priority";
import type { RecommendationSeverity } from "./recommendation";

export type PriorityScoreFactors = {
  engineeringSeverity: RecommendationSeverity;
  businessImpact: BusinessImpactEstimate | null;
  safetyRisk: RecommendationSeverity;
  productionRisk: RecommendationSeverity;
  availabilityRisk: RecommendationSeverity;
  equipmentHealthRisk: RecommendationSeverity;
  confidence: number;
  executionCategory: RecommendationExecutionCategory;
};

const SEVERITY_SCORE: Record<RecommendationSeverity, number> = {
  critical: 100,
  high: 75,
  medium: 50,
  low: 25,
  informational: 10,
};

const IMPACT_SCORE: Record<BusinessImpactEstimate["severityLabel"], number> = {
  Critical: 90,
  High: 70,
  Moderate: 45,
  Low: 20,
};

export function deriveSafetyRisk(
  relatedSignals: string[],
  rationale: string
): RecommendationSeverity {
  const text = `${relatedSignals.join(" ")} ${rationale}`.toLowerCase();
  if (text.includes("carbon-monoxide") || text.includes("co ") || text.includes("safety")) {
    return "critical";
  }
  if (text.includes("wet-steam") || text.includes("poor-deaeration")) {
    return "high";
  }
  return "low";
}

export function deriveProductionRisk(
  disciplineStatus: string | undefined,
  rationale: string
): RecommendationSeverity {
  if (disciplineStatus === "critical") return "critical";
  const lower = rationale.toLowerCase();
  if (
    lower.includes("capacity") ||
    lower.includes("demand") ||
    lower.includes("production low")
  ) {
    return "high";
  }
  if (disciplineStatus === "warning" || disciplineStatus === "attention") {
    return "medium";
  }
  return "low";
}

export function deriveAvailabilityRisk(
  disciplineStatus: string | undefined,
  relatedSignals: string[]
): RecommendationSeverity {
  if (relatedSignals.some((s) => s.includes("capacity") || s.includes("critical"))) {
    return "high";
  }
  if (disciplineStatus === "critical") return "critical";
  if (disciplineStatus === "warning") return "medium";
  return "low";
}

export function deriveEquipmentHealthRisk(
  disciplineStatus: string | undefined,
  confidence: number
): RecommendationSeverity {
  if (disciplineStatus === "critical") return "high";
  if (disciplineStatus === "warning" && confidence < 60) return "medium";
  return "low";
}

export function buildPriorityScoreFactors(input: {
  disciplineStatus?: string;
  businessImpact?: BusinessImpactEstimate | null;
  relatedSignals?: string[];
  rationale: string;
  confidence: number;
  priority: string;
}): PriorityScoreFactors {
  const executionCategory = mapDisciplinePriorityToCategory(input.priority);
  const engineeringSeverity = input.disciplineStatus === "critical"
    ? "critical"
    : input.disciplineStatus === "warning" || input.disciplineStatus === "attention"
      ? "high"
      : input.disciplineStatus === "good" || input.disciplineStatus === "healthy"
        ? "low"
        : "medium";

  return {
    engineeringSeverity,
    businessImpact: input.businessImpact ?? null,
    safetyRisk: deriveSafetyRisk(input.relatedSignals ?? [], input.rationale),
    productionRisk: deriveProductionRisk(input.disciplineStatus, input.rationale),
    availabilityRisk: deriveAvailabilityRisk(
      input.disciplineStatus,
      input.relatedSignals ?? []
    ),
    equipmentHealthRisk: deriveEquipmentHealthRisk(
      input.disciplineStatus,
      input.confidence
    ),
    confidence: input.confidence,
    executionCategory,
  };
}

/**
 * Deterministic ranking score (0–1000). Higher = more urgent.
 * Weights: safety 25%, severity 20%, business 20%, production 15%, availability 10%, health 10%.
 */
export function calculateRankingScore(factors: PriorityScoreFactors): number {
  const businessScore = factors.businessImpact
    ? IMPACT_SCORE[factors.businessImpact.severityLabel] ?? 30
    : 20;

  const urgencyBonus =
    (9 - Math.max(0, comparePriority(factors.executionCategory, "future-improvement"))) * 8;

  const raw =
    SEVERITY_SCORE[factors.safetyRisk] * 0.25 +
    SEVERITY_SCORE[factors.engineeringSeverity] * 0.2 +
    businessScore * 0.2 +
    SEVERITY_SCORE[factors.productionRisk] * 0.15 +
    SEVERITY_SCORE[factors.availabilityRisk] * 0.1 +
    SEVERITY_SCORE[factors.equipmentHealthRisk] * 0.1 +
    urgencyBonus;

  const confidenceFactor = 0.7 + (factors.confidence / 100) * 0.3;
  return Math.round(Math.min(1000, raw * confidenceFactor));
}

export function severityFromRankingScore(score: number): RecommendationSeverity {
  if (score >= 800) return "critical";
  if (score >= 600) return "high";
  if (score >= 400) return "medium";
  if (score >= 200) return "low";
  return "informational";
}
