import type { KnowledgeReinjectionReport } from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import { MAX_ADAPTIVE_SUMMARY_LINES } from "@/features/engineering-adaptive-intelligence/constants/adaptive-config";
import { buildAdaptiveSnapshot } from "@/features/engineering-adaptive-intelligence/builders/adaptive.builder";
import type {
  AdaptiveIntelligenceReport,
  AdaptiveSnapshot,
} from "@/features/engineering-adaptive-intelligence/types/adaptive.types";

function buildSummary(snapshot: AdaptiveSnapshot): string[] {
  const summary: string[] = [];
  const metrics = snapshot.learningMetrics;

  if (metrics.totalLearningEvents === 0) {
    summary.push("No learning events — adaptive intelligence baseline established.");
    return summary;
  }

  summary.push(
    `Adaptive intelligence generated — learning score: ${metrics.overallLearningScore}, readiness: ${metrics.adaptiveReadiness}%.`
  );

  if (snapshot.plantProfiles.length > 0) {
    summary.push(
      `${snapshot.plantProfiles.length} plant profile(s) — maturity: ${Math.round(snapshot.plantProfiles.reduce((s, p) => s + p.learningMaturity, 0) / snapshot.plantProfiles.length)}`
    );
  }

  if (snapshot.recommendationLearning.length > 0) {
    summary.push(`${snapshot.recommendationLearning.length} recommendation adaptation(s) applied.`);
  }

  if (snapshot.behaviorPatterns.length > 0) {
    summary.push(
      `Behavior patterns: ${snapshot.behaviorPatterns.map((b) => b.patternType).join(", ")}`
    );
  }

  if (snapshot.adaptiveProfiles.length > 0) {
    summary.push(`${snapshot.adaptiveProfiles.length} adaptive profile(s) generated.`);
  }

  const weightChanges = snapshot.adaptiveWeights.filter(
    (w) => w.adaptiveWeight !== w.previousWeight
  );
  if (weightChanges.length > 0) {
    summary.push(`${weightChanges.length} layer weight(s) adapted.`);
  }

  return summary.slice(0, MAX_ADAPTIVE_SUMMARY_LINES);
}

/** Builds a full AdaptiveIntelligenceReport from reinjection report. */
export function buildAdaptiveIntelligenceReport(
  report: KnowledgeReinjectionReport
): AdaptiveIntelligenceReport {
  const snapshot = buildAdaptiveSnapshot(report);

  return {
    adaptiveProfiles: snapshot.adaptiveProfiles,
    adaptiveWeights: snapshot.adaptiveWeights,
    adaptiveConfidence: snapshot.adaptiveConfidence,
    adaptivePriorities: snapshot.adaptivePriorities,
    recommendationLearning: snapshot.recommendationLearning,
    predictionLearning: snapshot.predictionLearning,
    decisionLearning: snapshot.decisionLearning,
    behaviorPatterns: snapshot.behaviorPatterns,
    plantProfiles: snapshot.plantProfiles,
    learningMetrics: snapshot.learningMetrics,
    summary: buildSummary(snapshot),
    timestamp: new Date().toISOString(),
    metadata: {
      totalProfiles: snapshot.adaptiveProfiles.length,
      totalPlantProfiles: snapshot.plantProfiles.length,
      totalBehaviorPatterns: snapshot.behaviorPatterns.length,
      totalWeightAdaptations: snapshot.adaptiveWeights.length,
      totalConfidenceAdaptations: snapshot.adaptiveConfidence.length,
      totalPriorityAdaptations: snapshot.adaptivePriorities.length,
      recommendationLearningCount: snapshot.recommendationLearning.length,
      predictionLearningCount: snapshot.predictionLearning.length,
      decisionLearningCount: snapshot.decisionLearning.length,
      overallLearningScore: snapshot.learningMetrics.overallLearningScore,
      adaptiveReadiness: snapshot.learningMetrics.adaptiveReadiness,
      sourceReportTimestamp: report.timestamp,
    },
  };
}

export const adaptiveReportBuilder = {
  build: buildAdaptiveIntelligenceReport,
};
