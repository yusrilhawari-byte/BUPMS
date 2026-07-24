import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { VerificationReport } from "@/features/engineering-verification/types/verification.types";
import type {
  FeedbackReport,
  FeedbackSnapshot,
  LessonLearned,
} from "@/features/engineering-feedback/types/feedback.types";
import { buildFeedbackSnapshot } from "@/features/engineering-feedback/builders/feedback.builder";
import { buildFeedbackReport } from "@/features/engineering-feedback/builders/feedback-report.builder";
import { rankLessons } from "@/features/engineering-feedback/lesson/lesson.engine";
import { calculateLearningScoreFromTemplates } from "@/features/engineering-feedback/learning/learning-score.engine";
import { feedbackRegistry } from "@/features/engineering-feedback/registry/feedback-registry";
import { validateVerificationReportInput } from "@/features/engineering-feedback/shared/validation.helper";

/**
 * Stateless feedback service — consumes VerificationReport only.
 */
export class FeedbackService {
  buildFeedback(report: VerificationReport): Result<FeedbackSnapshot> {
    const validation = validateVerificationReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid verification report.");
    }

    if (report.verifications.length === 0) {
      const emptySnapshot = buildFeedbackSnapshot(report);
      return ok(emptySnapshot, "No verifications — empty feedback snapshot.");
    }

    const snapshot = buildFeedbackSnapshot(report);
    return ok(snapshot, "Feedback snapshot built.");
  }

  buildFeedbackReport(report: VerificationReport): Result<FeedbackReport> {
    const validation = validateVerificationReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid verification report.");
    }

    const feedbackReport = buildFeedbackReport(report);
    return ok(feedbackReport, "Feedback report built.");
  }

  rankLessons(lessons: LessonLearned[]): LessonLearned[] {
    return rankLessons(lessons);
  }

  calculateLearningScore(report: VerificationReport) {
    const snapshot = buildFeedbackSnapshot(report);
    return calculateLearningScoreFromTemplates(
      report,
      feedbackRegistry.list(),
      snapshot.lessonsLearned,
      snapshot.recurringPatterns,
      snapshot.skillAssessments
    );
  }

  summarize(report: VerificationReport): string[] {
    const feedbackReport = buildFeedbackReport(report);
    return feedbackReport.summary;
  }
}

export const feedbackService = new FeedbackService();

/** Convenience: build FeedbackReport directly from VerificationReport. */
export function buildFeedbackReportFromVerification(
  report: VerificationReport
): Result<FeedbackReport> {
  return feedbackService.buildFeedbackReport(report);
}
