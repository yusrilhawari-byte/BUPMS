/**
 * Combustion discipline business impact.
 * Uses shared/business contracts.
 */

import type { BusinessImpactEstimate } from "@/shared/business/impact-types";

import type {
  CombustionEngineeringSummary,
  DisciplineHealthCategory,
  NormalizedCombustionCapability,
} from "./types";

function mapSeverityLabel(
  status: DisciplineHealthCategory
): BusinessImpactEstimate["severityLabel"] {
  if (status === "critical") return "Critical";
  if (status === "warning") return "High";
  if (status === "good") return "Moderate";
  return "Low";
}

export function buildCombustionBusinessImpact(
  overallStatus: DisciplineHealthCategory,
  capabilities: NormalizedCombustionCapability[],
  summary: CombustionEngineeringSummary
): BusinessImpactEstimate {
  const gasCap = capabilities.find((c) => c.capabilityId === "specific-gas");
  const additionalGas = gasCap?.deviation
    ? Math.round(Math.max(0, gasCap.deviation) * 42.8)
    : 0;

  const dailyCost = additionalGas > 0 ? Math.round(additionalGas * 0.42 * 24) : null;

  return {
    severityLabel: mapSeverityLabel(overallStatus),
    resourceImpacts: [
      {
        resource: "gas",
        additionalAmount: additionalGas,
        unit: "Nm³/h",
        period: "hourly",
        description: "Estimated additional gas from combustion inefficiency.",
        isPlaceholder: true,
      },
      {
        resource: "fuel",
        additionalAmount: additionalGas > 0 ? Math.round(additionalGas * 0.718) : 0,
        unit: "kg/h",
        period: "hourly",
        description: "Fuel mass equivalent of excess gas consumption.",
        isPlaceholder: true,
      },
    ],
    dailyCostEstimate: dailyCost,
    monthlyCostEstimate: dailyCost ? Math.round(dailyCost * 30) : null,
    annualProjection: dailyCost ? Math.round(dailyCost * 365 * 0.65) : null,
    currency: "USD",
    summary: [
      `Fuel waste: ~${additionalGas} Nm³/h additional gas above benchmark.`,
      `Energy loss: combustion-side heat transfer and stack losses elevated.`,
      `Operating risk: ${summary.mostProbableIssue}`,
      `Inspection priority: ${summary.priorityLevel}.`,
      `Cost impact: ${dailyCost ? `~${dailyCost} USD/day` : "minimal"} — placeholder.`,
      `Carbon impact: placeholder for sustainability module integration.`,
    ].join(" "),
    isPlaceholder: true,
  };
}
