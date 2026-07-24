import type {
  RuleEvaluationReport,
  TriggeredRule,
} from "@/features/engineering-rule/types/rule.types";
import type { RuleEvaluationResult } from "@/features/engineering-rule/evaluators/rule-evaluator";

const MAX_SUMMARY_LINES = 5;

function countBySeverity(rules: TriggeredRule[], severity: TriggeredRule["severity"]): number {
  return rules.filter((r) => r.severity === severity && r.status === "triggered").length;
}

function buildReportSummary(result: RuleEvaluationResult): string[] {
  const summary: string[] = [];

  if (result.triggered.length === 0) {
    summary.push("All engineering rules passed — no violations detected.");
    return summary;
  }

  summary.push(
    `${result.triggered.length} rule(s) triggered out of ${result.all.length} evaluated.`
  );

  const critical = result.triggered.filter((r) => r.severity === "critical");
  if (critical.length > 0) {
    summary.push(`Critical: ${critical.map((r) => r.ruleName).join(", ")}`);
  }

  const high = result.triggered.filter((r) => r.severity === "high");
  if (high.length > 0) {
    summary.push(`High: ${high.map((r) => r.ruleName).join(", ")}`);
  }

  for (const triggered of result.triggered.slice(0, 2)) {
    if (summary.length >= MAX_SUMMARY_LINES) break;
    summary.push(`${triggered.ruleName}: ${triggered.recommendedAction}`);
  }

  return summary.slice(0, MAX_SUMMARY_LINES);
}

/** Builds a RuleEvaluationReport from evaluation results. */
export function buildRuleEvaluationReport(
  result: RuleEvaluationResult
): RuleEvaluationReport {
  const triggered = result.triggered;

  return {
    totalRules: result.all.length,
    triggered: triggered.length,
    passed: result.passed.length,
    ignored: result.ignored.length,
    critical: countBySeverity(triggered, "critical"),
    high: countBySeverity(triggered, "high"),
    medium: countBySeverity(triggered, "medium"),
    low: countBySeverity(triggered, "low"),
    summary: buildReportSummary(result),
    triggeredRules: triggered.sort((a, b) => b.confidence - a.confidence),
    evaluatedAt: new Date().toISOString(),
    metadata: {
      passRate:
        result.all.length > 0
          ? Math.round((result.passed.length / result.all.length) * 100)
          : 0,
    },
  };
}
