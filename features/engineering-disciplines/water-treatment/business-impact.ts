/**
 * Water Treatment discipline business impact.
 */

import type { BusinessImpactEstimate } from "@/shared/business/impact-types";

import type {
  NormalizedWaterTreatmentCapability,
  WaterTreatmentBusinessImpactDetail,
  WaterTreatmentDisciplineStatus,
  WaterTreatmentEngineeringSummary,
} from "./types";

function mapSeverity(
  status: WaterTreatmentDisciplineStatus
): BusinessImpactEstimate["severityLabel"] {
  const map: Record<
    WaterTreatmentDisciplineStatus,
    BusinessImpactEstimate["severityLabel"]
  > = {
    excellent: "Low",
    healthy: "Low",
    attention: "Moderate",
    warning: "High",
    critical: "Critical",
  };
  return map[status];
}

export function buildWaterTreatmentBusinessImpact(
  overallStatus: WaterTreatmentDisciplineStatus,
  capabilities: NormalizedWaterTreatmentCapability[],
  summary: WaterTreatmentEngineeringSummary
): WaterTreatmentBusinessImpactDetail {
  const hardnessCap = capabilities.find((c) => c.capabilityId === "water-hardness");
  const blowdownCap = capabilities.find(
    (c) => c.capabilityId === "blowdown-optimization"
  );
  const chemicalCap = capabilities.find((c) => c.capabilityId === "chemical-dosing");
  const cyclesCap = capabilities.find(
    (c) => c.capabilityId === "cycles-of-concentration"
  );
  const deaeratorCap = capabilities.find(
    (c) => c.capabilityId === "deaerator-water-quality"
  );

  const fuelIncrease =
    blowdownCap?.signal === "degraded" ? 45 : hardnessCap?.signal === "degraded" ? 35 : 0;
  const steamLoss = cyclesCap?.signal === "degraded" ? 1.8 : 0;
  const chemicalCost = chemicalCap?.signal === "degraded" ? 120 : 0;
  const waterCost = cyclesCap?.signal === "degraded" ? 85 : blowdownCap?.signal === "degraded" ? 65 : 0;
  const resinCost = hardnessCap?.signal === "degraded" ? 2500 : 0;
  const maintenanceCost = deaeratorCap?.signal === "degraded" ? 180 : 0;
  const scaleCleaningCost = hardnessCap?.signal === "degraded" ? 3500 : 0;
  const corrosionCost = deaeratorCap?.signal === "degraded" ? 1200 : 0;

  const hourlyCost =
    fuelIncrease * 0.38 +
    steamLoss * 15 +
    chemicalCost * 0.05 +
    waterCost * 0.12;
  const dailyCostProjection =
    hourlyCost > 0 ? Math.round(hourlyCost * 24) : null;
  const monthlyCostProjection = dailyCostProjection
    ? dailyCostProjection * 30
    : null;
  const annualCostProjection = dailyCostProjection
    ? Math.round(dailyCostProjection * 365 * 0.7)
    : null;

  const tubeFailureRisk =
    hardnessCap?.signal === "degraded" || deaeratorCap?.signal === "degraded"
      ? "Elevated — scale and corrosion risk from water treatment degradation."
      : null;
  const shutdownRisk =
    overallStatus === "critical"
      ? "High — uncontrolled water chemistry may force unplanned shutdown."
      : overallStatus === "warning"
        ? "Moderate — schedule corrective action before next outage."
        : null;

  const estimate: BusinessImpactEstimate = {
    severityLabel: mapSeverity(overallStatus),
    resourceImpacts: [
      {
        resource: "gas",
        additionalAmount: fuelIncrease,
        unit: "Nm³/h",
        period: "hourly",
        description: "Fuel penalty from blowdown and efficiency losses.",
        isPlaceholder: true,
      },
      {
        resource: "steam",
        additionalAmount: steamLoss,
        unit: "t/h",
        period: "hourly",
        description: "Steam loss from poor water efficiency.",
        isPlaceholder: true,
      },
      {
        resource: "water",
        additionalAmount: waterCost,
        unit: "m³/h",
        period: "hourly",
        description: "Makeup and blowdown water cost.",
        isPlaceholder: true,
      },
      {
        resource: "chemical",
        additionalAmount: chemicalCost,
        unit: "USD/day",
        period: "daily",
        description: "Excess chemical program cost.",
        isPlaceholder: true,
      },
    ],
    dailyCostEstimate: dailyCostProjection,
    monthlyCostEstimate: monthlyCostProjection,
    annualProjection: annualCostProjection,
    currency: "USD",
    summary: [
      `Fuel increase: ${fuelIncrease > 0 ? `~${fuelIncrease} Nm³/h` : "minimal"}.`,
      `Chemical cost: ${chemicalCost > 0 ? `~$${chemicalCost}/day` : "within target"}.`,
      `Water cost: ${waterCost > 0 ? `~$${waterCost}/day` : "within target"}.`,
      `Scale/cleaning risk: ${scaleCleaningCost > 0 ? `$${scaleCleaningCost} estimated` : "low"}.`,
      `Issue: ${summary.mostProbableEngineeringIssue}`,
    ].join(" "),
    isPlaceholder: true,
  };

  const potentialSaving =
    blowdownCap?.signal === "degraded" || cyclesCap?.signal === "degraded"
      ? "Blowdown optimization and cycles improvement could recover 3–8% water and fuel savings."
      : hardnessCap?.signal === "degraded"
        ? "Softener regeneration and resin recovery could reduce chemical and maintenance cost."
        : null;

  return {
    estimate,
    fuelIncrease,
    steamLoss,
    chemicalCost,
    waterCost,
    resinCost,
    maintenanceCost,
    tubeFailureRisk,
    scaleCleaningCost,
    corrosionCost,
    shutdownRisk,
    operatingCostIncrease: dailyCostProjection,
    dailyCostProjection,
    monthlyCostProjection,
    annualCostProjection,
    potentialSaving,
  };
}
