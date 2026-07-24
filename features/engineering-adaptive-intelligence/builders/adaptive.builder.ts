import type { KnowledgeReinjectionReport } from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import { ADAPTIVE_READINESS_THRESHOLDS } from "@/features/engineering-adaptive-intelligence/constants/adaptive-config";
import { detectAllBehaviorPatterns } from "@/features/engineering-adaptive-intelligence/behavior-learning/behavior-learning.engine";
import { calculateAllAdaptiveConfidence } from "@/features/engineering-adaptive-intelligence/confidence/adaptive-confidence.engine";
import { learnAllDecisions } from "@/features/engineering-adaptive-intelligence/decision-learning/decision-learning.engine";
import { learnAllPlantProfiles } from "@/features/engineering-adaptive-intelligence/plant-learning/plant-learning.engine";
import { learnAllPredictions } from "@/features/engineering-adaptive-intelligence/prediction-learning/prediction-learning.engine";
import { generateAllProfiles } from "@/features/engineering-adaptive-intelligence/profile/adaptive-profile.builder";
import { calculateAllAdaptivePriorities } from "@/features/engineering-adaptive-intelligence/priority/adaptive-priority.engine";
import { learnAllRecommendations } from "@/features/engineering-adaptive-intelligence/recommendation-learning/recommendation-learning.engine";
import { adaptiveRegistry } from "@/features/engineering-adaptive-intelligence/registry/adaptive-registry";
import type {
  AdaptiveSnapshot,
  AdaptiveTemplate,
  LearningMetrics,
} from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import { calculateAllAdaptiveWeights } from "@/features/engineering-adaptive-intelligence/weights/adaptive-weight.engine";
import { clamp, roundTo } from "@/features/engineering-adaptive-intelligence/shared/validation.helper";

/** Computes learning metrics from reinjection report. */
export function computeLearningMetrics(
  report: KnowledgeReinjectionReport,
  snapshot: Omit<AdaptiveSnapshot, "learningMetrics">
): LearningMetrics {
  const totalEvents = report.reinjectionActions.length;
  const promotionRate =
    totalEvents > 0
      ? roundTo(report.promotedKnowledge.length / totalEvents)
      : 0;
  const retirementRate =
    totalEvents > 0
      ? roundTo(report.retiredKnowledge.length / totalEvents)
      : 0;

  const confidenceImprovement =
    report.confidenceUpdates.length > 0
      ? roundTo(
          report.confidenceUpdates.reduce((s, u) => s + u.adjustment, 0) /
            report.confidenceUpdates.length
        )
      : 0;

  const evolutionStability =
    report.evolutionHistory.length > 0
      ? roundTo(
          report.evolutionHistory.reduce((s, e) => s + e.stabilityScore, 0) /
            report.evolutionHistory.length
        )
      : 50;

  const avgMaturity =
    snapshot.plantProfiles.length > 0
      ? snapshot.plantProfiles.reduce((s, p) => s + p.learningMaturity, 0) /
        snapshot.plantProfiles.length
      : 50;

  const overallLearningScore = clamp(
    Math.round(avgMaturity * 0.4 + evolutionStability * 0.3 + confidenceImprovement * 0.3),
    0,
    100
  );

  const adaptiveReadiness =
    overallLearningScore >= ADAPTIVE_READINESS_THRESHOLDS.ready
      ? 100
      : overallLearningScore >= ADAPTIVE_READINESS_THRESHOLDS.partial
        ? 60
        : 20;

  return {
    overallLearningScore,
    promotionRate,
    retirementRate,
    confidenceImprovement,
    evolutionStability,
    adaptiveReadiness,
    totalLearningEvents: totalEvents,
  };
}

/** Builds a complete adaptive snapshot from reinjection report. */
export function buildAdaptiveSnapshot(
  report: KnowledgeReinjectionReport,
  templates?: AdaptiveTemplate[]
): AdaptiveSnapshot {
  const registry = templates ?? adaptiveRegistry.list();

  const plantProfiles = learnAllPlantProfiles(report, registry);
  const recommendationLearning = learnAllRecommendations(report, registry);
  const predictionLearning = learnAllPredictions(report, registry);
  const decisionLearning = learnAllDecisions(report, registry);
  const behaviorPatterns = detectAllBehaviorPatterns(report, registry);
  const adaptiveWeights = calculateAllAdaptiveWeights(report, registry);
  const adaptivePriorities = calculateAllAdaptivePriorities(report, registry);
  const adaptiveConfidence = calculateAllAdaptiveConfidence(report, registry);
  const adaptiveProfiles = generateAllProfiles(
    report,
    registry,
    plantProfiles,
    recommendationLearning,
    decisionLearning
  );

  const partialSnapshot = {
    adaptiveProfiles,
    adaptiveWeights,
    adaptiveConfidence,
    adaptivePriorities,
    recommendationLearning,
    predictionLearning,
    decisionLearning,
    behaviorPatterns,
    plantProfiles,
  };

  const learningMetrics = computeLearningMetrics(report, partialSnapshot);

  return {
    ...partialSnapshot,
    learningMetrics,
  };
}

export const adaptiveBuilder = {
  build: buildAdaptiveSnapshot,
  computeMetrics: computeLearningMetrics,
};
