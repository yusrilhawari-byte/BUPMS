/**
 * Steam discipline business impact.
 */

import type { BusinessImpactEstimate } from "@/shared/business/impact-types";

import type {
  NormalizedSteamCapability,
  SteamBusinessImpactDetail,
  SteamDisciplineStatus,
  SteamEngineeringSummary,
} from "./types";

function mapSeverity(status: SteamDisciplineStatus): BusinessImpactEstimate["severityLabel"] {
  const map: Record<SteamDisciplineStatus, BusinessImpactEstimate["severityLabel"]> = {
    excellent: "Low", healthy: "Low", attention: "Moderate", warning: "High", critical: "Critical",
  };
  return map[status];
}

export function buildSteamBusinessImpact(
  overallStatus: SteamDisciplineStatus,
  capabilities: NormalizedSteamCapability[],
  summary: SteamEngineeringSummary
): SteamBusinessImpactDetail {
  const prodCap = capabilities.find((c) => c.capabilityId === "steam-production");
  const demandCap = capabilities.find((c) => c.capabilityId === "steam-demand");
  const flashCap = capabilities.find((c) => c.capabilityId === "flash-tank-performance");
  const distCap = capabilities.find((c) => c.capabilityId === "steam-distribution");

  const steamLoss = prodCap?.signal === "degraded" ? 3.5 : 0;
  const fuelIncrease = distCap?.signal === "degraded" ? 85 : flashCap?.signal === "degraded" ? 60 : 0;
  const energyLoss = flashCap?.signal === "degraded" ? 2.8 : 0;
  const productionCapacityLoss = demandCap?.signal === "degraded" ? 5.6 : 0;
  const condensateRecoveryLoss = flashCap?.signal === "degraded" ? 8 : 0;
  const flashSteamRecoveryLoss = flashCap?.deviation ? Math.round(Math.max(0, -flashCap.deviation)) : 0;

  const hourlyCost = steamLoss * 18 + fuelIncrease * 0.42 + energyLoss * 12;
  const dailyCostProjection = hourlyCost > 0 ? Math.round(hourlyCost * 24) : null;
  const monthlyCostProjection = dailyCostProjection ? dailyCostProjection * 30 : null;
  const annualCostProjection = dailyCostProjection ? Math.round(dailyCostProjection * 365 * 0.65) : null;

  const estimate: BusinessImpactEstimate = {
    severityLabel: mapSeverity(overallStatus),
    resourceImpacts: [
      { resource: "steam", additionalAmount: steamLoss, unit: "t/h", period: "hourly", description: "Steam production shortfall vs demand.", isPlaceholder: true },
      { resource: "gas", additionalAmount: fuelIncrease, unit: "Nm³/h", period: "hourly", description: "Fuel penalty from steam distribution and recovery losses.", isPlaceholder: true },
      { resource: "fuel", additionalAmount: energyLoss, unit: "GJ/h", period: "hourly", description: "Energy loss from flash tank and distribution.", isPlaceholder: true },
    ],
    dailyCostEstimate: dailyCostProjection,
    monthlyCostEstimate: monthlyCostProjection,
    annualProjection: annualCostProjection,
    currency: "USD",
    summary: [
      `Steam loss: ${steamLoss > 0 ? `~${steamLoss} t/h` : "minimal"}.`,
      `Energy loss: ${energyLoss > 0 ? `~${energyLoss} GJ/h` : "minimal"}.`,
      `Production capacity loss: ${productionCapacityLoss > 0 ? `~${productionCapacityLoss}%` : "minimal"}.`,
      `Flash recovery loss: ${flashSteamRecoveryLoss > 0 ? `${flashSteamRecoveryLoss} index points` : "within target"}.`,
      `Issue: ${summary.mostProbableEngineeringIssue}`,
    ].join(" "),
    isPlaceholder: true,
  };

  const potentialSaving =
    flashCap?.signal === "degraded" || distCap?.signal === "degraded"
      ? "Flash tank optimization and distribution loss reduction could recover 2–6% steam energy savings."
      : prodCap?.signal === "degraded"
        ? "Steam side restriction remediation could restore production capacity."
        : null;

  return {
    estimate,
    fuelIncrease,
    steamLoss,
    energyLoss,
    productionCapacityLoss,
    condensateRecoveryLoss,
    flashSteamRecoveryLoss,
    operatingCostIncrease: dailyCostProjection,
    dailyCostProjection,
    monthlyCostProjection,
    annualCostProjection,
    potentialSaving,
  };
}
