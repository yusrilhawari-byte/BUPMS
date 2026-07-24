import type { CalculationResult, CalculationStatus } from "@/features/engineering-calculation/types/calculation.types";
import { findingService } from "@/features/engineering-finding/services/finding.service";
import { knowledgeService } from "@/features/engineering-knowledge/services/knowledge.service";
import { buildSnapshotFromResults } from "@/features/engineering-performance/snapshot/snapshot.builder";
import { predictionService } from "@/features/engineering-prediction/services/prediction.service";
import { recommendationService } from "@/features/engineering-recommendation/services/recommendation.service";
import { ruleService } from "@/features/engineering-rule/services/rule.service";
import type { FindingReport } from "@/features/engineering-finding/types/finding.types";
import type { KnowledgeReport } from "@/features/engineering-knowledge/types/knowledge.types";
import type { PredictionReport } from "@/features/engineering-prediction/types/prediction.types";
import type { RecommendationReport } from "@/features/engineering-recommendation/types/recommendation.types";
import type { RuleEvaluationReport } from "@/features/engineering-rule/types/rule.types";

export type EngineeringPipelineChainResult = {
  ruleReport: RuleEvaluationReport | null;
  findingReport: FindingReport | null;
  recommendationReport: RecommendationReport | null;
  knowledgeReport: KnowledgeReport | null;
  predictionReport: PredictionReport | null;
};

function statusFromScore(score: number): CalculationStatus {
  if (score >= 90) return "EXCELLENT";
  if (score >= 80) return "GOOD";
  if (score >= 70) return "WARNING";
  return "CRITICAL";
}

function ratingFromStatus(status: CalculationStatus): CalculationResult["rating"] {
  if (status === "EXCELLENT") return "A";
  if (status === "GOOD") return "B";
  if (status === "WARNING") return "C";
  return "D";
}

/** Builds calculation results from boiler health score for pipeline chain. */
function buildResultsFromHealthScore(healthScore: number): CalculationResult[] {
  const now = new Date().toISOString();
  const status = statusFromScore(healthScore);
  const rating = ratingFromStatus(status);

  const formulas: Array<{ name: string; value: number; unit: string }> = [
    { name: "Boiler Efficiency", value: healthScore, unit: "%" },
    { name: "Stack Loss", value: 100 - healthScore > 15 ? 14 : 9, unit: "%" },
    { name: "Excess Air", value: 100 - healthScore > 20 ? 18 : 10, unit: "%" },
    { name: "Blowdown Percentage", value: 4.2, unit: "%" },
    { name: "Steam Fuel Ratio", value: 12.5, unit: "kg/kg" },
    { name: "Combustion Efficiency", value: healthScore - 2, unit: "%" },
  ];

  return formulas.map((f) => ({
    formulaName: f.name,
    value: f.value,
    unit: f.unit,
    status,
    rating,
    interpretation: `${f.name} at ${f.value}${f.unit}`,
    reference: "GENERIC_ENGINEERING" as const,
    timestamp: now,
  }));
}

const EMPTY_CHAIN: EngineeringPipelineChainResult = {
  ruleReport: null,
  findingReport: null,
  recommendationReport: null,
  knowledgeReport: null,
  predictionReport: null,
};

/**
 * Runs Calculation → Performance → Rule → Finding → Recommendation → Knowledge → Prediction chain.
 * Lives in platform-integration — not consumed directly by Mission Control UI.
 */
export function runEngineeringPipelineChain(healthScore: number): EngineeringPipelineChainResult {
  const results = buildResultsFromHealthScore(healthScore);
  const snapshot = buildSnapshotFromResults(results);

  const ruleResult = ruleService.buildReport(snapshot);
  if (!ruleResult.success || !ruleResult.data) return EMPTY_CHAIN;

  const findingResult = findingService.buildReport(ruleResult.data);
  if (!findingResult.success || !findingResult.data) {
    return { ...EMPTY_CHAIN, ruleReport: ruleResult.data };
  }

  const recResult = recommendationService.buildReport(findingResult.data);
  if (!recResult.success || !recResult.data) {
    return {
      ruleReport: ruleResult.data,
      findingReport: findingResult.data,
      recommendationReport: null,
      knowledgeReport: null,
      predictionReport: null,
    };
  }

  const knowledgeResult = knowledgeService.buildReport(recResult.data);
  if (!knowledgeResult.success || !knowledgeResult.data) {
    return {
      ruleReport: ruleResult.data,
      findingReport: findingResult.data,
      recommendationReport: recResult.data,
      knowledgeReport: null,
      predictionReport: null,
    };
  }

  const predictionResult = predictionService.predict(knowledgeResult.data);
  if (!predictionResult.success || !predictionResult.data) {
    return {
      ruleReport: ruleResult.data,
      findingReport: findingResult.data,
      recommendationReport: recResult.data,
      knowledgeReport: knowledgeResult.data,
      predictionReport: null,
    };
  }

  return {
    ruleReport: ruleResult.data,
    findingReport: findingResult.data,
    recommendationReport: recResult.data,
    knowledgeReport: knowledgeResult.data,
    predictionReport: predictionResult.data,
  };
}
