import type {
  DecisionReport,
  EngineeringDecision,
} from "@/features/engineering-decision/types/decision.types";
import { MAX_DECISION_SUMMARY_LINES } from "@/features/engineering-decision/constants/decision-config";
import { buildDecisionQueues } from "@/features/engineering-decision/builders/decision-queue.builder";
import { buildShutdownPlan } from "@/features/engineering-decision/shutdown/shutdown.planner";

function buildExecutiveSummary(
  decisions: EngineeringDecision[],
  estimatedAnnualSaving: number
): string[] {
  const summary: string[] = [];

  if (decisions.length === 0) {
    summary.push("No decisions generated — no recommendations to evaluate.");
    return summary;
  }

  summary.push(`${decisions.length} engineering decision(s) evaluated.`);

  const critical = decisions.filter((d) => d.priority === "CRITICAL");
  if (critical.length > 0) {
    summary.push(`Critical actions: ${critical.map((d) => d.title).join(", ")}`);
  }

  if (estimatedAnnualSaving > 0) {
    summary.push(`Total estimated annual saving: ${estimatedAnnualSaving.toLocaleString()}`);
  }

  const topDecision = decisions[0];
  if (topDecision) {
    summary.push(
      `Top priority: ${topDecision.title} — ROI ${topDecision.estimatedROI}%`
    );
  }

  const shutdownCount = decisions.filter((d) => d.shutdownRequired).length;
  if (shutdownCount > 0) {
    summary.push(`${shutdownCount} decision(s) require planned shutdown.`);
  }

  return summary.slice(0, MAX_DECISION_SUMMARY_LINES);
}

/** Builds a DecisionReport from ranked decisions. */
export function buildDecisionReport(decisions: EngineeringDecision[]): DecisionReport {
  const queues = buildDecisionQueues(decisions);
  const shutdownPlan = buildShutdownPlan(decisions);

  const estimatedAnnualSaving = decisions.reduce((sum, d) => sum + d.estimatedSaving, 0);
  const estimatedImplementationCost = decisions.reduce((sum, d) => sum + d.estimatedCost, 0);

  return {
    decisions,
    criticalActions: queues.criticalActions,
    immediateActions: queues.immediateActions,
    plannedActions: queues.plannedActions,
    deferredActions: queues.deferredActions,
    acceptedRisks: queues.acceptedRisks,
    shutdownPlan,
    estimatedAnnualSaving,
    estimatedImplementationCost,
    executiveSummary: buildExecutiveSummary(decisions, estimatedAnnualSaving),
    timestamp: new Date().toISOString(),
    metadata: {
      totalDecisions: decisions.length,
      avgROI:
        decisions.length > 0
          ? Math.round(
              (decisions.reduce((acc, d) => acc + d.estimatedROI, 0) / decisions.length) * 100
            ) / 100
          : 0,
      shutdownRequiredCount: decisions.filter((d) => d.shutdownRequired).length,
      strategyBreakdown: decisions.reduce<Record<string, number>>((acc, d) => {
        const strategy = (d.metadata?.strategy as string) ?? "unknown";
        acc[strategy] = (acc[strategy] ?? 0) + 1;
        return acc;
      }, {}),
    },
  };
}

export const decisionReportBuilder = {
  build: buildDecisionReport,
};
