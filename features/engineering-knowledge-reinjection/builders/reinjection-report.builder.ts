import type { FeedbackReport } from "@/features/engineering-feedback/types/feedback.types";
import { MAX_REINJECTION_SUMMARY_LINES } from "@/features/engineering-knowledge-reinjection/constants/reinjection-config";
import { buildReinjectionSnapshot } from "@/features/engineering-knowledge-reinjection/builders/reinjection.builder";
import type {
  KnowledgeReinjectionReport,
  ReinjectionSnapshot,
} from "@/features/engineering-knowledge-reinjection/types/reinjection.types";

function buildSummary(snapshot: ReinjectionSnapshot, learningScore: number): string[] {
  const summary: string[] = [];
  const totalActions = snapshot.reinjectionActions.length;

  if (totalActions === 0) {
    summary.push("No reinjection actions — insufficient feedback data.");
    return summary;
  }

  summary.push(
    `${totalActions} reinjection action(s) from feedback — learning score: ${learningScore}.`
  );

  if (snapshot.promotedKnowledge.length > 0) {
    summary.push(
      `Promoted: ${snapshot.promotedKnowledge.length} knowledge article(s) — top: ${snapshot.promotedKnowledge[0].title}`
    );
  }

  if (snapshot.retiredKnowledge.length > 0) {
    summary.push(
      `Retired: ${snapshot.retiredKnowledge.length} obsolete knowledge article(s).`
    );
  }

  if (snapshot.confidenceUpdates.length > 0) {
    const avgAdjustment = Math.round(
      snapshot.confidenceUpdates.reduce((s, u) => s + u.adjustment, 0) /
        snapshot.confidenceUpdates.length
    );
    summary.push(`${snapshot.confidenceUpdates.length} confidence calibration(s) — avg adjustment: ${avgAdjustment}.`);
  }

  if (snapshot.knowledgeVersions.length > 0) {
    summary.push(`${snapshot.knowledgeVersions.length} knowledge version revision(s) created.`);
  }

  const evolving = snapshot.evolutionHistory.filter((e) => e.trend === "IMPROVING");
  if (evolving.length > 0) {
    summary.push(`${evolving.length} knowledge area(s) showing improving trend.`);
  }

  return summary.slice(0, MAX_REINJECTION_SUMMARY_LINES);
}

/** Builds a full KnowledgeReinjectionReport from feedback report. */
export function buildKnowledgeReinjectionReport(
  report: FeedbackReport
): KnowledgeReinjectionReport {
  const snapshot = buildReinjectionSnapshot(report);

  return {
    promotedKnowledge: snapshot.promotedKnowledge,
    retiredKnowledge: snapshot.retiredKnowledge,
    confidenceUpdates: snapshot.confidenceUpdates,
    recommendationUpdates: snapshot.recommendationUpdates,
    predictionUpdates: snapshot.predictionUpdates,
    decisionUpdates: snapshot.decisionUpdates,
    knowledgeVersions: snapshot.knowledgeVersions,
    evolutionHistory: snapshot.evolutionHistory,
    reinjectionActions: snapshot.reinjectionActions,
    summary: buildSummary(snapshot, report.learningScore.score),
    timestamp: new Date().toISOString(),
    metadata: {
      totalActions: snapshot.reinjectionActions.length,
      promotedCount: snapshot.promotedKnowledge.length,
      retiredCount: snapshot.retiredKnowledge.length,
      confidenceUpdateCount: snapshot.confidenceUpdates.length,
      recommendationUpdateCount: snapshot.recommendationUpdates.length,
      predictionUpdateCount: snapshot.predictionUpdates.length,
      decisionUpdateCount: snapshot.decisionUpdates.length,
      versionCount: snapshot.knowledgeVersions.length,
      evolutionEntryCount: snapshot.evolutionHistory.length,
      learningScore: report.learningScore.score,
      maturityLevel: report.maturityLevel,
      sourceReportTimestamp: report.timestamp,
    },
  };
}

export const reinjectionReportBuilder = {
  build: buildKnowledgeReinjectionReport,
};
