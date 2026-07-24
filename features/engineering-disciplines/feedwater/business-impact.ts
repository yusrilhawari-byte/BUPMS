/**
 * Feedwater discipline business impact.
 * Reuses shared/business contracts.
 */

import type { BusinessImpactEstimate } from "@/shared/business/impact-types";

import type {
  FeedwaterBusinessImpactDetail,
  FeedwaterDisciplineStatus,
  FeedwaterEngineeringSummary,
  NormalizedFeedwaterCapability,
} from "./types";

function mapSeverity(
  status: FeedwaterDisciplineStatus
): BusinessImpactEstimate["severityLabel"] {
  const severityMap: Record<
    FeedwaterDisciplineStatus,
    BusinessImpactEstimate["severityLabel"]
  > = {
    excellent: "Low",
    healthy: "Low",
    attention: "Moderate",
    warning: "High",
    critical: "Critical",
  };
  return severityMap[status];
}

export function buildFeedwaterBusinessImpact(
  overallStatus: FeedwaterDisciplineStatus,
  capabilities: NormalizedFeedwaterCapability[],
  summary: FeedwaterEngineeringSummary
): FeedwaterBusinessImpactDetail {
  const tempCap = capabilities.find((c) => c.capabilityId === "feedwater-temperature");
  const condCap = capabilities.find((c) => c.capabilityId === "condensate-return");
  const makeupCap = capabilities.find((c) => c.capabilityId === "makeup-water-ratio");
  const econCap = capabilities.find((c) => c.capabilityId === "economizer-performance");

  const fuelIncrease = tempCap?.signal === "degraded" ? 120 : 0;
  const steamLoss = condCap?.signal === "degraded" ? 5 : 0;
  const waterConsumptionIncrease = makeupCap?.deviation
    ? Math.round(Math.max(0, makeupCap.deviation) * 0.5)
    : 0;
  const condensateRecoveryLoss = condCap?.deviation
    ? Math.round(Math.max(0, condCap.deviation))
    : 0;
  const chemicalConsumptionIncrease =
    makeupCap?.signal === "degraded" ? Math.round(waterConsumptionIncrease * 0.08) : 0;

  const hourlyCost =
    fuelIncrease * 0.42 +
    steamLoss * 18 +
    waterConsumptionIncrease * 12 +
    chemicalConsumptionIncrease * 4;
  const dailyCostProjection =
    hourlyCost > 0 ? Math.round(hourlyCost * 24) : null;
  const monthlyCostProjection = dailyCostProjection
    ? dailyCostProjection * 30
    : null;
  const annualCostProjection = dailyCostProjection
    ? Math.round(dailyCostProjection * 365 * 0.65)
    : null;

  const estimate: BusinessImpactEstimate = {
    severityLabel: mapSeverity(overallStatus),
    resourceImpacts: [
      {
        resource: "gas",
        additionalAmount: fuelIncrease,
        unit: "Nm³/h",
        period: "hourly",
        description: "Fuel penalty from low feedwater temperature.",
        isPlaceholder: true,
      },
      {
        resource: "steam",
        additionalAmount: steamLoss,
        unit: "t/h",
        period: "hourly",
        description: "Steam loss from condensate system degradation.",
        isPlaceholder: true,
      },
      {
        resource: "water",
        additionalAmount: waterConsumptionIncrease,
        unit: "t/h",
        period: "hourly",
        description: "Additional makeup water from condensate loss.",
        isPlaceholder: true,
      },
      {
        resource: "chemical",
        additionalAmount: chemicalConsumptionIncrease,
        unit: "kg/h",
        period: "hourly",
        description: "Chemical treatment increase from higher makeup ratio.",
        isPlaceholder: true,
      },
    ],
    dailyCostEstimate: dailyCostProjection,
    monthlyCostEstimate: monthlyCostProjection,
    annualProjection: annualCostProjection,
    currency: "USD",
    summary: [
      `Fuel increase: ${fuelIncrease > 0 ? `~${fuelIncrease} Nm³/h` : "minimal"}.`,
      `Steam loss: ${steamLoss > 0 ? `~${steamLoss} t/h` : "minimal"}.`,
      `Water consumption increase: ${waterConsumptionIncrease > 0 ? `~${waterConsumptionIncrease} t/h makeup` : "minimal"}.`,
      `Condensate recovery loss: ${condensateRecoveryLoss > 0 ? `${condensateRecoveryLoss}% below target` : "within target"}.`,
      `Maintenance risk: ${summary.mostProbableEngineeringIssue}`,
    ].join(" "),
    isPlaceholder: true,
  };

  const potentialSavingOpportunity =
    econCap?.signal === "degraded" || tempCap?.signal === "degraded"
      ? "Economizer restoration and condensate recovery optimization could recover 3–8% fuel savings."
      : condCap?.signal === "degraded"
        ? "Condensate return system repair could reduce makeup water and chemical costs."
        : null;

  return {
    estimate,
    fuelIncrease,
    steamLoss,
    waterConsumptionIncrease,
    condensateRecoveryLoss,
    chemicalConsumptionIncrease,
    operatingCostIncrease: dailyCostProjection,
    dailyCostProjection,
    monthlyCostProjection,
    annualCostProjection,
    potentialSavingOpportunity,
  };
}
