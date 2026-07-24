import { fail, ok, type Result } from "@/lib/core/application/result";
import { DomainError } from "@/lib/core/domain/domain-error";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { KnowledgeReport } from "@/features/engineering-knowledge/types/knowledge.types";
import type {
  EngineeringPrediction,
  PredictionReport,
} from "@/features/engineering-prediction/types/prediction.types";
import { buildPredictionsFromKnowledge } from "@/features/engineering-prediction/builders/prediction.builder";
import { buildPredictionReport } from "@/features/engineering-prediction/builders/prediction-report.builder";
import { estimateImpactLoss } from "@/features/engineering-prediction/estimators/impact.estimator";
import {
  computeUrgencyFactor,
  estimateRiskLevel,
} from "@/features/engineering-prediction/estimators/risk.estimator";
import { rankPredictions } from "@/features/engineering-prediction/ranking/prediction-ranking.engine";
import { predictionRegistry } from "@/features/engineering-prediction/registry/prediction-registry";
import { validateKnowledgeReportInput } from "@/features/engineering-prediction/shared/validation.helper";

/**
 * Stateless prediction service — consumes KnowledgeReport only.
 */
export class PredictionService {
  buildPredictions(report: KnowledgeReport): Result<EngineeringPrediction[]> {
    const validation = validateKnowledgeReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid knowledge report.");
    }

    if (report.knowledge.length === 0) {
      return ok([], "No knowledge articles — no predictions generated.");
    }

    const templates = predictionRegistry.list();
    const predictions = buildPredictionsFromKnowledge(report.knowledge, templates);
    const ranked = rankPredictions(predictions);

    return ok(ranked, `${ranked.length} prediction(s) built.`);
  }

  predict(report: KnowledgeReport): Result<PredictionReport> {
    const predictionsResult = this.buildPredictions(report);
    if (!predictionsResult.success) {
      return fail(predictionsResult.error, predictionsResult.message);
    }

    const predictionReport = buildPredictionReport(predictionsResult.data);
    return ok(predictionReport, "Prediction report built.");
  }

  estimateRisk(
    probability: number,
    impactLoss: number,
    templateCode: string
  ): Result<{ riskLevel: ReturnType<typeof estimateRiskLevel>; urgency: number }> {
    const template = predictionRegistry.getByCode(templateCode);
    if (!template) {
      return fail(
        new DomainError("TEMPLATE_NOT_FOUND", `Template ${templateCode} not found.`),
        "Prediction template not found."
      );
    }

    const riskLevel = estimateRiskLevel(probability, impactLoss, template);
    const urgency = computeUrgencyFactor(riskLevel, template);

    return ok({ riskLevel, urgency }, "Risk estimated.");
  }

  estimateImpact(
    knowledgeCode: string,
    templateCode: string,
    probability: number
  ): Result<{ loss: number; impact: string }> {
    const template = predictionRegistry.getByCode(templateCode);
    if (!template) {
      return fail(
        new DomainError("TEMPLATE_NOT_FOUND", `Template ${templateCode} not found.`),
        "Prediction template not found."
      );
    }

    const loss = estimateImpactLoss(
      { code: knowledgeCode, rankScore: 50, relatedRules: [], difficulty: "medium" },
      template,
      probability
    );

    return ok(
      { loss, impact: `Estimated loss: ${loss.toLocaleString()}` },
      "Impact estimated."
    );
  }

  summarize(predictions: EngineeringPrediction[]): string[] {
    const report = buildPredictionReport(predictions);
    return report.summary;
  }
}

export const predictionService = new PredictionService();

/** Convenience: build PredictionReport directly from KnowledgeReport. */
export function buildPredictionReportFromKnowledge(
  report: KnowledgeReport
): Result<PredictionReport> {
  return predictionService.predict(report);
}
