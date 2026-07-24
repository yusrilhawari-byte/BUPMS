/**
 * Business impact attachment for recommendations.
 * Reuses shared/business contracts — no duplicated estimation logic.
 */

import type { BusinessImpactEstimate } from "@/shared/business/impact-types";

import type { RecommendationSeverity } from "./recommendation";

const SEVERITY_FROM_IMPACT: Record<
  BusinessImpactEstimate["severityLabel"],
  RecommendationSeverity
> = {
  Low: "low",
  Moderate: "medium",
  High: "high",
  Critical: "critical",
};

export function severityFromBusinessImpact(
  impact: BusinessImpactEstimate | null | undefined
): RecommendationSeverity {
  if (!impact) return "low";
  return SEVERITY_FROM_IMPACT[impact.severityLabel] ?? "medium";
}

export function formatCostSaving(
  impact: BusinessImpactEstimate | null | undefined
): string | null {
  if (!impact?.annualProjection) return null;
  return `${impact.currency} ${impact.annualProjection.toLocaleString()}/yr (placeholder)`;
}

export function formatEnergySaving(
  impact: BusinessImpactEstimate | null | undefined
): string | null {
  if (!impact) return null;
  const gas = impact.resourceImpacts.find((r) => r.resource === "gas");
  if (gas && gas.additionalAmount > 0) {
    return `~${gas.additionalAmount} ${gas.unit} recoverable (placeholder)`;
  }
  const steam = impact.resourceImpacts.find((r) => r.resource === "steam");
  if (steam && steam.additionalAmount > 0) {
    return `~${steam.additionalAmount} ${steam.unit} steam recoverable (placeholder)`;
  }
  return null;
}

export function formatProductionImpact(
  impact: BusinessImpactEstimate | null | undefined,
  disciplineStatus?: string
): string | null {
  if (disciplineStatus === "critical" || disciplineStatus === "warning") {
    return "Production capacity at risk — review load vs output.";
  }
  if (!impact) return null;
  if (impact.severityLabel === "Critical" || impact.severityLabel === "High") {
    return impact.summary.slice(0, 120);
  }
  return null;
}

export function deriveDowntimeRisk(
  severity: RecommendationSeverity,
  priority: string
): RecommendationSeverity {
  if (severity === "critical" && priority === "immediate") return "critical";
  if (severity === "high" || priority === "immediate") return "high";
  if (severity === "medium") return "medium";
  return "low";
}

export function attachBusinessImpactFields(
  impact: BusinessImpactEstimate | null | undefined,
  disciplineStatus?: string
) {
  return {
    estimatedBusinessImpact: impact ?? null,
    estimatedEngineeringRisk: severityFromBusinessImpact(impact),
    estimatedCostSaving: formatCostSaving(impact),
    estimatedEnergySaving: formatEnergySaving(impact),
    estimatedProductionImpact: formatProductionImpact(impact, disciplineStatus),
    estimatedDowntimeRisk: deriveDowntimeRisk(
      severityFromBusinessImpact(impact),
      disciplineStatus ?? "observation"
    ),
  };
}
