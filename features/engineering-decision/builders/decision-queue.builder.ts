import type { EngineeringDecision } from "@/features/engineering-decision/types/decision.types";
import { filterByPriority, filterByUrgency } from "@/features/engineering-decision/ranking/decision-ranking.engine";
import { filterAcceptedRisks } from "@/features/engineering-decision/risk-acceptance/risk-acceptance.engine";

export type DecisionQueues = {
  criticalActions: EngineeringDecision[];
  immediateActions: EngineeringDecision[];
  plannedActions: EngineeringDecision[];
  deferredActions: EngineeringDecision[];
  acceptedRisks: EngineeringDecision[];
};

/** Builds categorized decision queues from ranked decisions. */
export function buildDecisionQueues(decisions: EngineeringDecision[]): DecisionQueues {
  const criticalActions = filterByPriority(decisions, "CRITICAL");

  const immediateActions = decisions.filter(
    (d) => d.priority !== "CRITICAL" && (d.urgency === "IMMEDIATE" || d.urgency === "TODAY")
  );

  const plannedActions = filterByUrgency(decisions, ["THIS_WEEK", "PLANNED"]);

  const deferredActions = filterByUrgency(decisions, ["DEFERRED"]);

  const acceptedRisks = filterAcceptedRisks(decisions);

  return {
    criticalActions: deduplicateQueue(criticalActions),
    immediateActions: deduplicateQueue(immediateActions),
    plannedActions: deduplicateQueue(plannedActions),
    deferredActions: deduplicateQueue(deferredActions),
    acceptedRisks: deduplicateQueue(acceptedRisks),
  };
}

/** Deduplicates decisions by code within a queue. */
function deduplicateQueue(decisions: EngineeringDecision[]): EngineeringDecision[] {
  const seen = new Set<string>();
  return decisions.filter((d) => {
    if (seen.has(d.code)) return false;
    seen.add(d.code);
    return true;
  });
}

export const decisionQueueBuilder = {
  build: buildDecisionQueues,
};
