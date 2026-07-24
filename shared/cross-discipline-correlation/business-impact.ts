/**
 * Cross discipline correlation business impact.
 * Reuses shared/business contracts — no duplicated estimation logic.
 */

import type { BusinessImpactEstimate } from "../business/impact-types";

import type {
  CrossDisciplineCorrelationRule,
  NormalizedCrossDisciplineContext,
  RuleEvaluationResult,
} from "./types";

const IMPACT_SEVERITY_MAP: Record<
  string,
  BusinessImpactEstimate["severityLabel"]
> = {
  "fuel-efficiency": "High",
  "fuel-cost": "High",
  "steam-availability": "Moderate",
  reliability: "High",
  "water-energy": "Moderate",
  corrosion: "High",
  "water-cost": "Moderate",
  efficiency: "Moderate",
};

const IMPACT_RESOURCE_MAP: Record<
  string,
  BusinessImpactEstimate["resourceImpacts"][0]["resource"]
> = {
  "fuel-efficiency": "gas",
  "fuel-cost": "gas",
  "steam-availability": "steam",
  reliability: "other",
  "water-energy": "water",
  corrosion: "chemical",
  "water-cost": "water",
  efficiency: "gas",
};

export function buildCorrelationBusinessImpact(
  rule: CrossDisciplineCorrelationRule,
  result: RuleEvaluationResult,
  context: NormalizedCrossDisciplineContext
): BusinessImpactEstimate {
  const severity =
    IMPACT_SEVERITY_MAP[rule.businessImpactType] ?? "Moderate";
  const resource = IMPACT_RESOURCE_MAP[rule.businessImpactType] ?? "other";

  const baseDaily = context.aggregatedBusinessImpact.dailyCostEstimate ?? 0;
  const dailyEstimate =
    baseDaily > 0
      ? Math.round(baseDaily * (rule.priority <= 3 ? 0.35 : 0.15))
      : rule.priority <= 3
        ? 1200
        : 400;

  return {
    severityLabel: severity,
    resourceImpacts: [
      {
        resource,
        additionalAmount: rule.priority <= 3 ? 45 : 15,
        unit: resource === "gas" ? "Nm³/h" : resource === "steam" ? "t/h" : "units",
        period: "hourly",
        description: `Cross-discipline impact from rule: ${rule.title}`,
        isPlaceholder: true,
      },
    ],
    dailyCostEstimate: dailyEstimate,
    monthlyCostEstimate: dailyEstimate * 30,
    annualProjection: Math.round(dailyEstimate * 365 * 0.7),
    currency: context.aggregatedBusinessImpact.currency ?? "USD",
    summary: [
      `Cross-discipline finding: ${rule.title}.`,
      result.matchReason,
      `Supporting disciplines: ${result.supportingDisciplines.join(", ")}.`,
    ].join(" "),
    isPlaceholder: true,
  };
}

export function aggregateCorrelationBusinessImpact(
  impacts: BusinessImpactEstimate[]
): BusinessImpactEstimate {
  if (impacts.length === 0) {
    return {
      severityLabel: "Low",
      resourceImpacts: [],
      dailyCostEstimate: null,
      monthlyCostEstimate: null,
      annualProjection: null,
      currency: "USD",
      summary: "No cross-discipline correlations matched.",
      isPlaceholder: true,
    };
  }

  const severityOrder = ["Low", "Moderate", "High", "Critical"] as const;
  const maxSeverity = impacts
    .map((i) => i.severityLabel)
    .sort((a, b) => severityOrder.indexOf(b) - severityOrder.indexOf(a))[0];

  const daily = impacts.reduce((s, i) => s + (i.dailyCostEstimate ?? 0), 0);
  const monthly = impacts.reduce((s, i) => s + (i.monthlyCostEstimate ?? 0), 0);
  const annual = impacts.reduce((s, i) => s + (i.annualProjection ?? 0), 0);

  return {
    severityLabel: maxSeverity,
    resourceImpacts: impacts.flatMap((i) => i.resourceImpacts),
    dailyCostEstimate: daily > 0 ? daily : null,
    monthlyCostEstimate: monthly > 0 ? monthly : null,
    annualProjection: annual > 0 ? annual : null,
    currency: impacts[0].currency,
    summary: impacts.map((i) => i.summary).join(" "),
    isPlaceholder: impacts.some((i) => i.isPlaceholder),
  };
}
