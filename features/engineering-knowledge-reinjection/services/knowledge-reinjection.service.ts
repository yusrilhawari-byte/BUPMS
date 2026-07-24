import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { FeedbackReport } from "@/features/engineering-feedback/types/feedback.types";
import type {
  ConfidenceUpdate,
  KnowledgeReinjectionReport,
  PromotedKnowledge,
  ReinjectionSnapshot,
  RetiredKnowledge,
} from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import { buildReinjectionSnapshot } from "@/features/engineering-knowledge-reinjection/builders/reinjection.builder";
import { buildKnowledgeReinjectionReport } from "@/features/engineering-knowledge-reinjection/builders/reinjection-report.builder";
import { calibrateAllConfidence } from "@/features/engineering-knowledge-reinjection/confidence/confidence-calibration.engine";
import {
  promoteAllKnowledge,
  rankPromotedKnowledge,
} from "@/features/engineering-knowledge-reinjection/promotion/knowledge-promotion.engine";
import { retireAllKnowledge } from "@/features/engineering-knowledge-reinjection/retirement/knowledge-retirement.engine";
import { reinjectionRegistry } from "@/features/engineering-knowledge-reinjection/registry/reinjection-registry";
import { validateFeedbackReportInput } from "@/features/engineering-knowledge-reinjection/shared/validation.helper";

/**
 * Stateless knowledge reinjection service — consumes FeedbackReport only.
 */
export class KnowledgeReinjectionService {
  buildKnowledgeReinjection(report: FeedbackReport): Result<ReinjectionSnapshot> {
    const validation = validateFeedbackReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid feedback report.");
    }

    const snapshot = buildReinjectionSnapshot(report);
    return ok(snapshot, `${snapshot.reinjectionActions.length} reinjection action(s) built.`);
  }

  buildKnowledgeReinjectionReport(report: FeedbackReport): Result<KnowledgeReinjectionReport> {
    const validation = validateFeedbackReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid feedback report.");
    }

    const reinjectionReport = buildKnowledgeReinjectionReport(report);
    return ok(reinjectionReport, "Knowledge reinjection report built.");
  }

  rankKnowledge(promoted: PromotedKnowledge[]): PromotedKnowledge[] {
    return rankPromotedKnowledge(promoted);
  }

  promoteKnowledge(report: FeedbackReport): PromotedKnowledge[] {
    return rankPromotedKnowledge(
      promoteAllKnowledge(report, reinjectionRegistry.list())
    );
  }

  retireKnowledge(report: FeedbackReport): RetiredKnowledge[] {
    return retireAllKnowledge(report, reinjectionRegistry.list());
  }

  updateConfidence(report: FeedbackReport): ConfidenceUpdate[] {
    return calibrateAllConfidence(report, reinjectionRegistry.list());
  }

  summarize(report: FeedbackReport): string[] {
    const reinjectionReport = buildKnowledgeReinjectionReport(report);
    return reinjectionReport.summary;
  }
}

export const knowledgeReinjectionService = new KnowledgeReinjectionService();

/** Convenience: build KnowledgeReinjectionReport directly from FeedbackReport. */
export function buildKnowledgeReinjectionReportFromFeedback(
  report: FeedbackReport
): Result<KnowledgeReinjectionReport> {
  return knowledgeReinjectionService.buildKnowledgeReinjectionReport(report);
}
