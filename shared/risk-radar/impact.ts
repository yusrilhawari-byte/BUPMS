/**
 * Business impact interpretation — consumes shared/business outputs only.
 */

import type { BusinessImpactEstimate } from "../business/impact-types";
import type { EmergingRisk, RiskBusinessImpact } from "./types";

export function selectBusinessImpact(
  impacts: (BusinessImpactEstimate | null)[]
): BusinessImpactEstimate | null {
  const valid = impacts.filter((i): i is BusinessImpactEstimate => i !== null);
  const severityOrder = ["Critical", "High", "Moderate", "Low"];
  const sorted = [...valid].sort(
    (a, b) =>
      severityOrder.indexOf(a.severityLabel) -
      severityOrder.indexOf(b.severityLabel)
  );
  return sorted[0] ?? null;
}

export function buildRiskBusinessImpact(
  highest: EmergingRisk | null,
  impacts: (BusinessImpactEstimate | null)[]
): RiskBusinessImpact {
  const primary =
    highest?.businessImpact ?? selectBusinessImpact(impacts);
  return {
    summary: primary?.summary ?? "Business impact assessment pending.",
    currency: primary?.currency ?? "USD",
    highestSeverity: primary?.severityLabel ?? null,
  };
}

export function collectBusinessImpactsFromInput(
  input: import("./types").RiskRadarInput
): BusinessImpactEstimate[] {
  const impacts: BusinessImpactEstimate[] = [
    input.boilerHealth.businessImpactSummary,
  ];
  if (input.rootCauseReasoning)
    impacts.push(input.rootCauseReasoning.businessImpact);
  if (input.crossDisciplineCorrelation)
    impacts.push(input.crossDisciplineCorrelation.aggregatedBusinessImpact);
  for (const item of input.operationalPriority.priorityQueue) {
    if (item.businessImpact) impacts.push(item.businessImpact);
  }
  return impacts;
}
