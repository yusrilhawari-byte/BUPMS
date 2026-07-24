import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { PerformanceSnapshot } from "@/features/engineering-performance/types/performance.types";
import type {
  RuleEvaluationReport,
  TriggeredRule,
} from "@/features/engineering-rule/types/rule.types";
import { buildRuleEvaluationReport } from "@/features/engineering-rule/builders/report.builder";
import {
  evaluateRuleById,
  evaluateRules,
  evaluateRulesByCategory,
} from "@/features/engineering-rule/evaluators/rule-evaluator";
import { ruleRegistry } from "@/features/engineering-rule/registry/rule-registry";
import { validateSnapshotInput } from "@/features/engineering-rule/shared/validation.helper";

/**
 * Stateless rule service — consumes PerformanceSnapshot only.
 */
export class RuleService {
  evaluate(snapshot: PerformanceSnapshot): Result<TriggeredRule[]> {
    const validation = validateSnapshotInput(snapshot);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid snapshot input.");
    }

    const result = evaluateRules(snapshot);
    return ok(result.triggered, `${result.triggered.length} rule(s) triggered.`);
  }

  buildReport(snapshot: PerformanceSnapshot): Result<RuleEvaluationReport> {
    const validation = validateSnapshotInput(snapshot);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid snapshot input.");
    }

    const result = evaluateRules(snapshot);
    const report = buildRuleEvaluationReport(result);
    return ok(report, "Rule evaluation report built.");
  }

  evaluateByCategory(
    snapshot: PerformanceSnapshot,
    category: TriggeredRule["category"]
  ): Result<TriggeredRule[]> {
    const validation = validateSnapshotInput(snapshot);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid snapshot input.");
    }

    const result = evaluateRulesByCategory(category, snapshot);
    return ok(result.triggered, `${result.triggered.length} rule(s) triggered in ${category}.`);
  }

  evaluateSingle(
    snapshot: PerformanceSnapshot,
    ruleId: string
  ): Result<TriggeredRule> {
    const validation = validateSnapshotInput(snapshot);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid snapshot input.");
    }

    const triggered = evaluateRuleById(ruleId, snapshot);
    if (!triggered) {
      return fail(`Rule "${ruleId}" not found in registry.`);
    }

    return ok(triggered, `Rule "${triggered.ruleName}" evaluated.`);
  }

  listRules(): ReturnType<typeof ruleRegistry.list> {
    return ruleRegistry.list();
  }

  ruleCount(): number {
    return ruleRegistry.count();
  }
}

export const ruleService = new RuleService();

/** Convenience function to evaluate rules and build report. */
export function evaluateAndReport(
  snapshot: PerformanceSnapshot
): Result<RuleEvaluationReport> {
  return ruleService.buildReport(snapshot);
}
