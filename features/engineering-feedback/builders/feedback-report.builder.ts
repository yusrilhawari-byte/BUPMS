import type { VerificationReport } from "@/features/engineering-verification/types/verification.types";
import { MAX_FEEDBACK_SUMMARY_LINES } from "@/features/engineering-feedback/constants/feedback-config";
import { buildFeedbackSnapshot } from "@/features/engineering-feedback/builders/feedback.builder";
import type {
  FeedbackReport,
  FeedbackSnapshot,
} from "@/features/engineering-feedback/types/feedback.types";

function buildSummary(snapshot: FeedbackSnapshot, verificationCount: number): string[] {
  const summary: string[] = [];

  if (verificationCount === 0) {
    summary.push("No verification data — no feedback generated.");
    return summary;
  }

  summary.push(
    `Feedback generated from ${verificationCount} verification(s) — learning score: ${snapshot.learningScore.score}, maturity: ${snapshot.learningScore.maturityLevel}.`
  );

  if (snapshot.lessonsLearned.length > 0) {
    summary.push(
      `${snapshot.lessonsLearned.length} lesson(s) learned — top: ${snapshot.lessonsLearned[0].title}`
    );
  }

  if (snapshot.recurringPatterns.length > 0) {
    summary.push(
      `${snapshot.recurringPatterns.length} recurring pattern(s) detected — primary: ${snapshot.recurringPatterns[0].pattern}`
    );
  }

  if (snapshot.sopRecommendations.length > 0) {
    const highPriority = snapshot.sopRecommendations.filter((s) => s.priority === "HIGH");
    if (highPriority.length > 0) {
      summary.push(`${highPriority.length} high-priority SOP revision(s) recommended.`);
    }
  }

  const retireKnowledge = snapshot.knowledgeFeedback.filter(
    (k) => k.retirementRecommendation
  );
  if (retireKnowledge.length > 0) {
    summary.push(`${retireKnowledge.length} knowledge article(s) flagged for retirement.`);
  }

  return summary.slice(0, MAX_FEEDBACK_SUMMARY_LINES);
}

/** Builds a full FeedbackReport from verification report. */
export function buildFeedbackReport(report: VerificationReport): FeedbackReport {
  const snapshot = buildFeedbackSnapshot(report);

  return {
    lessonsLearned: snapshot.lessonsLearned,
    recurringPatterns: snapshot.recurringPatterns,
    skillAssessments: snapshot.skillAssessments,
    sopRecommendations: snapshot.sopRecommendations,
    knowledgeFeedback: snapshot.knowledgeFeedback,
    improvementSuggestions: snapshot.improvementSuggestions,
    learningScore: snapshot.learningScore,
    maturityLevel: snapshot.learningScore.maturityLevel,
    summary: buildSummary(snapshot, report.verifications.length),
    timestamp: new Date().toISOString(),
    metadata: {
      totalLessons: snapshot.lessonsLearned.length,
      totalPatterns: snapshot.recurringPatterns.length,
      totalSkillAssessments: snapshot.skillAssessments.length,
      totalSopRecommendations: snapshot.sopRecommendations.length,
      totalKnowledgeFeedback: snapshot.knowledgeFeedback.length,
      totalImprovements: snapshot.improvementSuggestions.length,
      learningScore: snapshot.learningScore.score,
      maturityLevel: snapshot.learningScore.maturityLevel,
      verificationCount: report.verifications.length,
      overallVerificationScore: report.overallScore,
      sourceReportTimestamp: report.timestamp,
    },
  };
}

export const feedbackReportBuilder = {
  build: buildFeedbackReport,
};
