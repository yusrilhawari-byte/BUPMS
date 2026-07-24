/**
 * Opportunity category classification and queue splitting.
 */

import { CATEGORY_LABELS } from "./registry";
import type { OpportunityCategory, OpportunityItem } from "./types";

const FUEL_CATEGORIES: OpportunityCategory[] = [
  "fuel-optimization",
  "combustion-optimization",
  "efficiency-improvement",
];

const STEAM_CATEGORIES: OpportunityCategory[] = [
  "steam-optimization",
  "capacity-improvement",
];

const WATER_CATEGORIES: OpportunityCategory[] = [
  "water-optimization",
  "feedwater-optimization",
];

const CHEMICAL_CATEGORIES: OpportunityCategory[] = [
  "chemical-optimization",
  "water-treatment-optimization",
];

const MAINTENANCE_CATEGORIES: OpportunityCategory[] = [
  "maintenance-optimization",
];

const AVAILABILITY_CATEGORIES: OpportunityCategory[] = [
  "availability-improvement",
  "capacity-improvement",
];

const RELIABILITY_CATEGORIES: OpportunityCategory[] = [
  "reliability-improvement",
];

const FUTURE_CATEGORIES: OpportunityCategory[] = [
  "capacity-improvement",
  "maintenance-optimization",
];

export function classifyOpportunity(
  text: string,
  defaultCategory: OpportunityCategory = "efficiency-improvement"
): OpportunityCategory {
  const lower = text.toLowerCase();
  if (
    lower.includes("excess air") ||
    lower.includes("combustion") ||
    lower.includes("burner")
  ) {
    return "combustion-optimization";
  }
  if (lower.includes("fuel") || lower.includes("specific gas")) {
    return "fuel-optimization";
  }
  if (lower.includes("steam")) return "steam-optimization";
  if (
    lower.includes("condensate") ||
    lower.includes("makeup") ||
    lower.includes("feedwater")
  ) {
    return lower.includes("feedwater") || lower.includes("economizer")
      ? "feedwater-optimization"
      : "water-optimization";
  }
  if (
    lower.includes("blowdown") ||
    lower.includes("conductivity") ||
    lower.includes("hardness") ||
    lower.includes("water treatment")
  ) {
    return "water-treatment-optimization";
  }
  if (lower.includes("chemical") || lower.includes("dosing")) {
    return "chemical-optimization";
  }
  if (lower.includes("maintenance") || lower.includes("preventive")) {
    return "maintenance-optimization";
  }
  if (lower.includes("capacity") || lower.includes("production")) {
    return "capacity-improvement";
  }
  if (lower.includes("reliability")) return "reliability-improvement";
  if (lower.includes("availability")) return "availability-improvement";
  if (lower.includes("efficiency")) return "efficiency-improvement";
  return defaultCategory;
}

export function getCategoryLabel(category: OpportunityCategory): string {
  return CATEGORY_LABELS[category] ?? category;
}

export function splitOpportunityQueue(queue: OpportunityItem[]): {
  fuel: OpportunityItem[];
  steam: OpportunityItem[];
  water: OpportunityItem[];
  chemical: OpportunityItem[];
  maintenance: OpportunityItem[];
  availability: OpportunityItem[];
  reliability: OpportunityItem[];
  future: OpportunityItem[];
} {
  return {
    fuel: queue.filter((i) => FUEL_CATEGORIES.includes(i.category)),
    steam: queue.filter((i) => STEAM_CATEGORIES.includes(i.category)),
    water: queue.filter((i) => WATER_CATEGORIES.includes(i.category)),
    chemical: queue.filter((i) => CHEMICAL_CATEGORIES.includes(i.category)),
    maintenance: queue.filter((i) => MAINTENANCE_CATEGORIES.includes(i.category)),
    availability: queue.filter((i) => AVAILABILITY_CATEGORIES.includes(i.category)),
    reliability: queue.filter((i) => RELIABILITY_CATEGORIES.includes(i.category)),
    future: queue.filter((i) => FUTURE_CATEGORIES.includes(i.category)),
  };
}

export function isOpportunityCandidate(
  severity: string,
  priority: string,
  executionCategory: string
): boolean {
  const crisisSeverities = ["critical"];
  const crisisPriorities = ["immediate", "current-shift"];
  if (crisisSeverities.includes(severity)) return false;
  if (crisisPriorities.includes(executionCategory)) return false;
  if (priority === "immediate") return false;
  return true;
}
