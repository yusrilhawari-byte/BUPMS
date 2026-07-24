/**
 * Recommendation Builder — final engineering recommendation from correlation analysis.
 */

import type {
  BusinessImpact,
  CapabilityResult,
  ConfidenceResult,
  Correlation,
  CorrelationSummary,
  EngineeringRecommendation,
  PriorityResult,
} from "./types";

export function buildEngineeringRecommendation(
  capabilities: CapabilityResult[],
  correlations: Correlation[],
  correlationSummary: CorrelationSummary,
  confidence: ConfidenceResult,
  priority: PriorityResult,
  businessImpact: BusinessImpact
): EngineeringRecommendation {
  const degradedCapabilities = capabilities.filter(
    (c) => c.signal === "degraded"
  );

  const primaryAction = selectPrimaryAction(
    degradedCapabilities,
    correlationSummary
  );

  const inspectionOrder = buildInspectionOrder(degradedCapabilities, correlations);

  const recommendation = [
    `[${priority.level.toUpperCase()} PRIORITY] ${primaryAction}`,
    `Supported by ${confidence.supportingCorrelationCount} correlation(s) at ${confidence.score}% confidence.`,
    `Address ${degradedCapabilities.map((c) => c.title).join(" and ")} in sequence.`,
  ].join(" ");

  const expectedBenefit = [
    `Restoring correlated parameters is expected to recover`,
    `~${businessImpact.additionalGasNm3PerH} Nm³/h gas consumption`,
    `and improve boiler house performance ranking.`,
  ].join(" ");

  const estimatedSaving = [
    `Estimated saving: ~${businessImpact.additionalFuelCostPerHour} USD/h fuel cost reduction.`,
    `Monthly projection: ~${businessImpact.monthlyCost.toLocaleString()} USD — placeholder.`,
  ].join(" ");

  return {
    recommendation,
    inspectionOrder,
    expectedBenefit,
    estimatedSaving,
    priority: priority.level,
  };
}

function selectPrimaryAction(
  degraded: CapabilityResult[],
  summary: CorrelationSummary
): string {
  const efficiency = degraded.find(
    (c) => c.capabilityId === "boiler-efficiency"
  );
  const gas = degraded.find((c) => c.capabilityId === "specific-gas");

  if (efficiency && gas) {
    return "Reduce excess combustion air on Boiler B to address correlated efficiency decline and rising specific gas consumption.";
  }

  if (degraded.length > 0) {
    return degraded[0].recommendation;
  }

  return summary.mostProbableCause;
}

function buildInspectionOrder(
  degraded: CapabilityResult[],
  correlations: Correlation[]
): string[] {
  const order: string[] = [];

  const strongCorrelation = correlations.find((c) => c.strength === "strong");
  if (strongCorrelation) {
    order.push(
      `Verify ${strongCorrelation.capabilityA} and ${strongCorrelation.capabilityB} correlation on operating floor`
    );
  }

  for (const cap of degraded) {
    for (const cause of cap.possibleCauses.slice(0, 2)) {
      if (!order.includes(cause)) {
        order.push(cause);
      }
    }
  }

  order.push("Monitor correlated parameters for 30-minute confirmation window");
  order.push("Escalate to combustion specialist if no improvement detected");

  return order.slice(0, 6);
}
