import { generateId } from "@/lib/core/utils/id";
import type { EngineeringKnowledge } from "@/features/engineering-knowledge/types/knowledge.types";
import type {
  EngineeringPrediction,
  PredictionTemplate,
} from "@/features/engineering-prediction/types/prediction.types";
import {
  estimateConfidence,
  estimateProbability,
} from "@/features/engineering-prediction/estimators/confidence.estimator";
import { applyDegradationModel } from "@/features/engineering-prediction/estimators/degradation.estimator";
import {
  estimateImpactLoss,
  estimateOccurrence,
  estimateSavingIfPrevented,
  formatEstimatedImpact,
} from "@/features/engineering-prediction/estimators/impact.estimator";
import {
  computeUrgencyFactor,
  estimateRiskLevel,
} from "@/features/engineering-prediction/estimators/risk.estimator";

/** Builds an EngineeringPrediction from a template and knowledge article. */
export function buildPredictionFromKnowledge(
  template: PredictionTemplate,
  knowledge: EngineeringKnowledge
): EngineeringPrediction {
  const degradation = applyDegradationModel(knowledge, template);
  const confidence = estimateConfidence(knowledge, template);
  const probability = estimateProbability(
    knowledge,
    template,
    degradation.slope,
    degradation.currentSignal
  );
  const estimatedLoss = estimateImpactLoss(knowledge, template, probability);
  const estimatedSavingIfPrevented = estimateSavingIfPrevented(knowledge, template);
  const riskLevel = estimateRiskLevel(probability, estimatedLoss, template);

  const recommendationRef = knowledge.relatedRecommendations[0] ?? "";

  return {
    id: generateId(),
    code: template.code,
    title: template.title,
    description: template.description,
    category: template.category,
    confidence,
    predictionWindow: template.predictionWindow,
    estimatedOccurrence: estimateOccurrence(
      degradation.currentSignal,
      template.degradationRatePerMonth,
      template.predictionWindow
    ),
    estimatedImpact: formatEstimatedImpact(estimatedLoss, template),
    estimatedLoss,
    estimatedSavingIfPrevented,
    riskLevel,
    probability,
    trend: degradation.trend,
    drivers: template.drivers,
    assumptions: template.assumptions,
    recommendedMonitoring: template.recommendedMonitoring,
    knowledgeReference: knowledge.code,
    recommendationReference: recommendationRef,
    metadata: {
      model: template.model,
      slope: degradation.slope,
      currentSignal: degradation.currentSignal,
      movingAverage: degradation.movingAverage,
      thresholdCrossing: degradation.thresholdCrossing,
      periodsToThreshold: degradation.periodsToThreshold,
      urgencyFactor: computeUrgencyFactor(riskLevel, template),
      sourceKnowledge: knowledge.code,
      relatedRules: template.relatedRules,
      relatedAssets: template.relatedAssets,
    },
  };
}

/** Builds predictions for all knowledge articles using registry templates. */
export function buildPredictionsFromKnowledge(
  knowledge: EngineeringKnowledge[],
  templates: PredictionTemplate[]
): EngineeringPrediction[] {
  const predictions: EngineeringPrediction[] = [];

  for (const article of knowledge) {
    const matched = templates.filter((t) => t.knowledgeCodes.includes(article.code));
    for (const template of matched) {
      predictions.push(buildPredictionFromKnowledge(template, article));
    }
  }

  return predictions;
}

export const predictionBuilder = {
  build: buildPredictionFromKnowledge,
  buildFromKnowledge: buildPredictionsFromKnowledge,
};
