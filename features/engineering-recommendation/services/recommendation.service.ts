import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { FindingReport } from "@/features/engineering-finding/types/finding.types";
import type {
  ActionPlan,
  BenefitEstimate,
  Recommendation,
  RecommendationReport,
} from "@/features/engineering-recommendation/types/recommendation.types";
import { buildRecommendationsFromFindings } from "@/features/engineering-recommendation/builders/recommendation.builder";
import { buildRecommendationReport } from "@/features/engineering-recommendation/builders/recommendation-report.builder";
import {
  estimateBenefits,
  estimateTotalAnnualSaving,
} from "@/features/engineering-recommendation/estimators/benefit.estimator";
import { rankRecommendations } from "@/features/engineering-recommendation/ranking/ranking.engine";
import { buildActionPlan } from "@/features/engineering-recommendation/planner/action-plan.builder";
import { recommendationRegistry } from "@/features/engineering-recommendation/registry/recommendation-registry";
import { validateFindingReportInput } from "@/features/engineering-recommendation/shared/validation.helper";

/**
 * Stateless recommendation service — consumes FindingReport only.
 */
export class RecommendationService {
  buildRecommendations(report: FindingReport): Result<Recommendation[]> {
    const validation = validateFindingReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid finding report.");
    }

    if (report.findings.length === 0) {
      return ok([], "No findings — no recommendations generated.");
    }

    const templates = recommendationRegistry.list();
    const recommendations = buildRecommendationsFromFindings(report.findings, templates);
    const ranked = rankRecommendations(recommendations);

    return ok(ranked, `${ranked.length} recommendation(s) built.`);
  }

  buildReport(report: FindingReport): Result<RecommendationReport> {
    const recsResult = this.buildRecommendations(report);
    if (!recsResult.success) {
      return fail(recsResult.error, recsResult.message);
    }

    const recommendationReport = buildRecommendationReport(recsResult.data);
    return ok(recommendationReport, "Recommendation report built.");
  }

  rank(recommendations: Recommendation[]): Recommendation[] {
    return rankRecommendations(recommendations);
  }

  estimateBenefits(
    templateId: string,
    findingCode: string,
    report: FindingReport
  ): Result<BenefitEstimate> {
    const template = recommendationRegistry.get(templateId);
    const finding = report.findings.find((f) => f.code === findingCode);

    if (!template || !finding) {
      return fail("Template or finding not found.");
    }

    return ok(estimateBenefits(template, finding), "Benefits estimated.");
  }

  buildActionPlan(
    templateId: string,
    findingCode: string,
    report: FindingReport
  ): Result<ActionPlan> {
    const template = recommendationRegistry.get(templateId);
    const finding = report.findings.find((f) => f.code === findingCode);

    if (!template || !finding) {
      return fail("Template or finding not found.");
    }

    return ok(buildActionPlan(template, finding), "Action plan built.");
  }

  summarize(report: FindingReport): Result<string[]> {
    const reportResult = this.buildReport(report);
    if (!reportResult.success) {
      return fail(reportResult.error, reportResult.message);
    }

    return ok(reportResult.data.summary, "Summary generated.");
  }

  listTemplates(): ReturnType<typeof recommendationRegistry.list> {
    return recommendationRegistry.list();
  }

  templateCount(): number {
    return recommendationRegistry.count();
  }

  estimateTotalSaving(recommendations: Recommendation[]): number {
    return estimateTotalAnnualSaving(recommendations.map((r) => r.benefits));
  }
}

export const recommendationService = new RecommendationService();

/** Convenience function to build recommendation report from finding report. */
export function buildRecommendationReportFromFindings(
  report: FindingReport
): Result<RecommendationReport> {
  return recommendationService.buildReport(report);
}
