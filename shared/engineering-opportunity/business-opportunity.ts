/**
 * Business opportunity evaluation — reuses shared/business only.
 */

import type { BusinessImpactEstimate } from "../business/impact-types";
import type {
  BusinessValueCategory,
  EstimatedBusinessValue,
  OpportunityItem,
} from "./types";

const VALUE_CATEGORY_KEYWORDS: Record<BusinessValueCategory, string[]> = {
  fuel: ["fuel", "gas", "combustion", "burner", "specific gas"],
  steam: ["steam", "header", "pressure", "distribution"],
  water: ["water", "condensate", "makeup", "feedwater"],
  chemical: ["chemical", "dosing", "blowdown", "treatment"],
  maintenance: ["maintenance", "preventive", "inspect"],
  production: ["production", "capacity", "throughput"],
  availability: ["availability", "uptime", "pump"],
  reliability: ["reliability", "scaling", "tube"],
};

export function detectBusinessValueCategory(
  text: string
): BusinessValueCategory {
  const lower = text.toLowerCase();
  for (const [category, keywords] of Object.entries(VALUE_CATEGORY_KEYWORDS)) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return category as BusinessValueCategory;
    }
  }
  return "reliability";
}

export function formatPotentialSaving(
  impact: BusinessImpactEstimate | null,
  template: string | null
): string | null {
  if (template) return template;
  if (!impact) return null;
  const gas = impact.resourceImpacts.find(
    (r) => r.resource === "gas" || r.resource === "fuel"
  );
  if (gas && gas.additionalAmount > 0) {
    return `~${gas.additionalAmount} ${gas.unit} recoverable (placeholder)`;
  }
  if (impact.monthlyCostEstimate) {
    return `${impact.currency} ${impact.monthlyCostEstimate.toLocaleString()}/month savings potential (placeholder)`;
  }
  return impact.summary.slice(0, 80);
}

export function formatROI(
  impact: BusinessImpactEstimate | null,
  template: string | null
): string | null {
  if (template) return template;
  if (!impact?.annualProjection) return "Payback analysis pending (placeholder)";
  if (impact.annualProjection > 100000) return "Payback < 6 months (placeholder)";
  if (impact.annualProjection > 50000) return "Payback < 12 months (placeholder)";
  return "Payback < 18 months (placeholder)";
}

export function buildEstimatedBusinessValue(
  items: OpportunityItem[],
  impacts: BusinessImpactEstimate[]
): EstimatedBusinessValue {
  const itemImpacts = items
    .map((i) => i.businessValue)
    .filter((v): v is BusinessImpactEstimate => v !== null);

  const all = [...impacts, ...itemImpacts];
  const annual = all.reduce((s, i) => s + (i.annualProjection ?? 0), 0);
  const monthly = all.reduce((s, i) => s + (i.monthlyCostEstimate ?? 0), 0);
  const currency = all[0]?.currency ?? "USD";

  const categories = [
    ...new Set(
      items.map((i) =>
        detectBusinessValueCategory(`${i.title} ${i.description}`)
      )
    ),
  ];

  return {
    totalAnnualProjection: annual > 0 ? annual : null,
    totalMonthlyProjection: monthly > 0 ? monthly : null,
    currency,
    summary:
      annual > 0
        ? `Estimated opportunity value: ${currency} ${annual.toLocaleString()}/yr across ${items.length} opportunities (placeholder).`
        : `Optimization opportunities identified — business value quantification pending.`,
    categories,
  };
}

export function collectBusinessImpacts(
  input: import("./types").EngineeringOpportunityInput
): BusinessImpactEstimate[] {
  const impacts: BusinessImpactEstimate[] = [
    input.boilerHealth.businessImpactSummary,
  ];
  if (input.businessImpacts) impacts.push(...input.businessImpacts);
  if (input.rootCauseReasoning)
    impacts.push(input.rootCauseReasoning.businessImpact);
  if (input.crossDisciplineCorrelation)
    impacts.push(input.crossDisciplineCorrelation.aggregatedBusinessImpact);
  for (const rec of input.recommendations) {
    if (rec.estimatedBusinessImpact) impacts.push(rec.estimatedBusinessImpact);
  }
  return impacts;
}
