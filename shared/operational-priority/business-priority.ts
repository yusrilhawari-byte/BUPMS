/**
 * Business priority evaluation.
 * Consumes shared/business outputs only — no duplicated estimation.
 */

import type { BusinessImpactEstimate } from "../business/impact-types";
import { BUSINESS_CATEGORY_KEYWORDS } from "./registry";
import type {
  BusinessPriorityCategory,
  BusinessPrioritySummary,
} from "./types";

const CATEGORY_PRIORITY: BusinessPriorityCategory[] = [
  "safety",
  "production",
  "availability",
  "fuel",
  "steam",
  "reliability",
  "water",
  "chemical",
  "maintenance",
];

function detectCategoryFromText(text: string): BusinessPriorityCategory[] {
  const lower = text.toLowerCase();
  const matched: BusinessPriorityCategory[] = [];
  for (const [category, keywords] of Object.entries(
    BUSINESS_CATEGORY_KEYWORDS
  )) {
    if (keywords.some((kw) => lower.includes(kw))) {
      matched.push(category as BusinessPriorityCategory);
    }
  }
  return matched.length > 0 ? matched : ["reliability"];
}

function detectCategoryFromImpact(
  impact: BusinessImpactEstimate
): BusinessPriorityCategory[] {
  const categories: BusinessPriorityCategory[] = [];
  for (const resource of impact.resourceImpacts) {
    if (resource.resource === "gas" || resource.resource === "fuel") {
      categories.push("fuel");
    } else if (resource.resource === "steam") {
      categories.push("steam");
    } else if (resource.resource === "water") {
      categories.push("water");
    } else if (resource.resource === "chemical") {
      categories.push("chemical");
    }
  }
  return categories.length > 0 ? categories : detectCategoryFromText(impact.summary);
}

export function evaluateBusinessPriority(
  impacts: BusinessImpactEstimate[],
  itemText: string
): BusinessPriorityCategory[] {
  const fromText = detectCategoryFromText(itemText);
  const fromImpacts = impacts.flatMap(detectCategoryFromImpact);
  return [...new Set([...fromText, ...fromImpacts])];
}

export function buildBusinessPrioritySummary(
  impacts: BusinessImpactEstimate[],
  primaryItemText: string
): BusinessPrioritySummary {
  const categories = evaluateBusinessPriority(impacts, primaryItemText);
  const sorted = [...categories].sort(
    (a, b) => CATEGORY_PRIORITY.indexOf(a) - CATEGORY_PRIORITY.indexOf(b)
  );
  const primary = sorted[0] ?? "reliability";

  const dailyTotal = impacts.reduce(
    (sum, i) => sum + (i.dailyCostEstimate ?? 0),
    0
  );
  const currency = impacts[0]?.currency ?? "USD";

  return {
    primaryCategory: primary,
    categories: sorted,
    summary: `Primary business priority: ${primary}. ${impacts[0]?.summary?.slice(0, 100) ?? "Operational impact under review."}`,
    totalDailyImpact: dailyTotal > 0 ? dailyTotal : null,
    currency,
  };
}

export function pickHighestBusinessCategory(
  categories: BusinessPriorityCategory[]
): BusinessPriorityCategory {
  const sorted = [...categories].sort(
    (a, b) => CATEGORY_PRIORITY.indexOf(a) - CATEGORY_PRIORITY.indexOf(b)
  );
  return sorted[0] ?? "reliability";
}
