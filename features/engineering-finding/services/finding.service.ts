import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { RuleEvaluationReport } from "@/features/engineering-rule/types/rule.types";
import type {
  EngineeringFinding,
  FindingReport,
} from "@/features/engineering-finding/types/finding.types";
import { aggregateFindings } from "@/features/engineering-finding/aggregation/finding.aggregator";
import { buildFindingReport } from "@/features/engineering-finding/builders/finding-report.builder";
import { groupTriggeredRules } from "@/features/engineering-finding/grouping/grouping.engine";
import { findingRegistry } from "@/features/engineering-finding/registry/finding-registry";
import { validateReportInput } from "@/features/engineering-finding/shared/validation.helper";

/**
 * Stateless finding service — consumes RuleEvaluationReport only.
 */
export class FindingService {
  buildFindings(report: RuleEvaluationReport): Result<EngineeringFinding[]> {
    const validation = validateReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid rule evaluation report.");
    }

    const findings = aggregateFindings(report);
    return ok(findings, `${findings.length} finding(s) built.`);
  }

  buildReport(report: RuleEvaluationReport): Result<FindingReport> {
    const findingsResult = this.buildFindings(report);
    if (!findingsResult.success) {
      return fail(findingsResult.error, findingsResult.message);
    }

    const findingReport = buildFindingReport(findingsResult.data);
    return ok(findingReport, "Finding report built.");
  }

  group(report: RuleEvaluationReport): Result<EngineeringFinding[]> {
    const validation = validateReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid rule evaluation report.");
    }

    const triggered = report.triggeredRules.filter((r) => r.status === "triggered");
    const { findings } = groupTriggeredRules(triggered);
    return ok(findings, `${findings.length} grouped finding(s).`);
  }

  summarize(report: RuleEvaluationReport): Result<string[]> {
    const reportResult = this.buildReport(report);
    if (!reportResult.success) {
      return fail(reportResult.error, reportResult.message);
    }

    return ok(reportResult.data.summary, "Finding summary generated.");
  }

  listTemplates(): ReturnType<typeof findingRegistry.list> {
    return findingRegistry.list();
  }

  templateCount(): number {
    return findingRegistry.count();
  }
}

export const findingService = new FindingService();

/** Convenience function to build findings from rule evaluation report. */
export function buildFindingsFromReport(
  report: RuleEvaluationReport
): Result<FindingReport> {
  return findingService.buildReport(report);
}
