import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { RecommendationReport } from "@/features/engineering-recommendation/types/recommendation.types";
import type {
  DecisionReport,
  EngineeringDecision,
} from "@/features/engineering-decision/types/decision.types";
import { buildDecisionsFromRecommendations } from "@/features/engineering-decision/builders/decision.builder";
import { buildDecisionReport } from "@/features/engineering-decision/builders/decision-report.builder";
import { rankDecisions } from "@/features/engineering-decision/ranking/decision-ranking.engine";
import { validateRecommendationReportInput } from "@/features/engineering-decision/shared/validation.helper";

/**
 * Stateless decision service — consumes RecommendationReport only.
 */
export class DecisionService {
  buildDecisions(report: RecommendationReport): Result<EngineeringDecision[]> {
    const validation = validateRecommendationReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid recommendation report.");
    }

    if (report.recommendations.length === 0) {
      return ok([], "No recommendations — no decisions generated.");
    }

    const decisions = buildDecisionsFromRecommendations(report.recommendations);
    const ranked = rankDecisions(decisions);

    return ok(ranked, `${ranked.length} decision(s) built.`);
  }

  buildDecisionReport(report: RecommendationReport): Result<DecisionReport> {
    const decisionsResult = this.buildDecisions(report);
    if (!decisionsResult.success) {
      return fail(decisionsResult.error, decisionsResult.message);
    }

    const decisionReport = buildDecisionReport(decisionsResult.data);
    return ok(decisionReport, "Decision report built.");
  }

  rank(decisions: EngineeringDecision[]): EngineeringDecision[] {
    return rankDecisions(decisions);
  }

  summarize(decisions: EngineeringDecision[]): string[] {
    const report = buildDecisionReport(decisions);
    return report.executiveSummary;
  }
}

export const decisionService = new DecisionService();

/** Convenience: build DecisionReport directly from RecommendationReport. */
export function buildDecisionReportFromRecommendations(
  report: RecommendationReport
): Result<DecisionReport> {
  return decisionService.buildDecisionReport(report);
}
